-- ============================================================
-- NeonServe — Server-side Background Auto-Reassignment Cron
-- Run this SQL in your Supabase SQL Editor to enable 
-- 10-minute job transfer timers to work even when all 
-- customer, serviceman, and admin devices are completely offline.
-- ============================================================

-- 1. Enable pg_cron extension (Supabase cloud scheduler)
CREATE EXTENSION IF NOT EXISTS pg_cron;

-- 2. Create the Background Auto-Reassignment PL/pgSQL Engine
CREATE OR REPLACE FUNCTION public.auto_reassign_expired_orders()
RETURNS void AS $$
DECLARE
    r_order RECORD;
    v_eligible_sm_ids TEXT[];
    v_queue TEXT[];
    v_queue_index INT;
    v_cycle INT;
    v_next_index INT;
    v_next_sm_id TEXT;
    v_next_sm_name TEXT;
    v_prev_sm_id TEXT;
    v_wrap_around BOOLEAN;
    v_position INT;
    v_total_in_queue INT;
    v_rejection_log JSONB;
    v_new_rejection JSONB;
    v_svc_name TEXT;
BEGIN
    -- Loop over standard orders that are in 'assigned' state and have exceeded their 10-minute accept window
    FOR r_order IN 
        SELECT * FROM public.orders 
        WHERE status = 'assigned' 
          AND "assignedAt" IS NOT NULL 
          -- Check if 10-minute window has elapsed since assignedAt (ISO string or timestamp)
          AND ("assignedAt"::TIMESTAMPTZ) < (NOW() - INTERVAL '10 minutes')
    LOOP
        v_prev_sm_id := r_order."smId";
        v_queue := ARRAY(SELECT jsonb_array_elements_text(COALESCE(r_order."reassignQueue", '[]'::jsonb)));
        v_queue_index := COALESCE(r_order."reassignIndex", 0);
        v_cycle := COALESCE(r_order."reassignCycle", 0);
        
        -- If queue is empty, build it using Tier 1-5 logic
        IF array_length(v_queue, 1) IS NULL THEN
            -- Normalize service name (strip leading non-alphanumeric chars)
            v_svc_name := regexp_replace(COALESCE(r_order.service, ''), '^[^a-zA-Z0-9]+', '');
            v_svc_name := trim(v_svc_name);
            
            -- Filter eligible servicemen matching standard specifications
            -- Tier 1: spec + pincode + timeslot match
            WITH candidate_pool AS (
                SELECT s.*,
                       -- count active standard jobs
                       (SELECT count(*) FROM public.orders o 
                        WHERE o."smId" = s.id 
                          AND (o.type IS NULL OR o.type LIKE '%Standard%')
                          AND o.status IN ('pending', 'assigned', 'accepted_by_sm')
                       ) AS std_active,
                       -- count active IP/Priority jobs
                       (SELECT count(*) FROM public.orders o 
                        WHERE o."smId" = s.id 
                          AND (o.type LIKE '%Instant%' OR o.type LIKE '%Priority%')
                          AND o.status IN ('pending', 'assigned', 'accepted_by_sm')
                       ) AS ip_active,
                       -- count completed jobs
                       (SELECT count(*) FROM public.orders o 
                        WHERE o."smId" = s.id 
                          AND o.status = 'completed'
                       ) AS completed_count
                FROM public.servicemen s
                WHERE s.status = 'active'
                  AND s.is_online IS NOT FALSE
                  AND (
                      s.spec IS NOT NULL AND (
                          lower(v_svc_name) LIKE '%' || lower(s.spec) || '%'
                          OR lower(s.spec) LIKE '%' || split_part(lower(v_svc_name), ' ', 1) || '%'
                      )
                  )
                  -- pincode array match (pincs is jsonb array)
                  AND (
                      CASE 
                          WHEN jsonb_typeof(s.pincs) = 'array' THEN s.pincs @> jsonb_build_array(r_order.pincode)
                          ELSE FALSE
                      END
                  )
                  -- slot array match (slots is jsonb array)
                  AND (
                      CASE 
                          WHEN jsonb_typeof(s.slots) = 'array' THEN s.slots @> jsonb_build_array(r_order.time)
                          ELSE FALSE
                      END
                  )
                  -- Relocation vehicle check
                  AND (
                      CASE 
                          WHEN r_order.service = 'Relocation' AND r_order."vehicleType" IS NOT NULL THEN s.vehicle = r_order."vehicleType"
                          ELSE TRUE
                      END
                  )
            )
            SELECT array_agg(id) INTO v_eligible_sm_ids
            FROM (
                SELECT id FROM candidate_pool
                WHERE std_active < 2 -- Tier 2: load limit
                ORDER BY 
                    completed_count ASC, -- Tier 3: fewest completed
                    ip_active ASC,      -- Tier 4: fewest IP
                    COALESCE(rating, 0) DESC -- Tier 5: highest rating
            ) AS sorted_sms;
            
            -- Fallback: if no servicemen met load limits, use full active list
            IF v_eligible_sm_ids IS NULL OR array_length(v_eligible_sm_ids, 1) = 0 THEN
                WITH candidate_pool AS (
                    SELECT s.*,
                           (SELECT count(*) FROM public.orders o 
                            WHERE o."smId" = s.id 
                              AND (o.type IS NULL OR o.type LIKE '%Standard%')
                              AND o.status IN ('pending', 'assigned', 'accepted_by_sm')
                           ) AS std_active,
                           (SELECT count(*) FROM public.orders o 
                            WHERE o."smId" = s.id 
                              AND (o.type LIKE '%Instant%' OR o.type LIKE '%Priority%')
                              AND o.status IN ('pending', 'assigned', 'accepted_by_sm')
                           ) AS ip_active,
                           (SELECT count(*) FROM public.orders o 
                            WHERE o."smId" = s.id 
                              AND o.status = 'completed'
                           ) AS completed_count
                    FROM public.servicemen s
                    WHERE s.status = 'active'
                      AND s.is_online IS NOT FALSE
                      AND (
                          s.spec IS NOT NULL AND (
                              lower(v_svc_name) LIKE '%' || lower(s.spec) || '%'
                              OR lower(s.spec) LIKE '%' || split_part(lower(v_svc_name), ' ', 1) || '%'
                          )
                      )
                      AND (
                          CASE 
                              WHEN jsonb_typeof(s.pincs) = 'array' THEN s.pincs @> jsonb_build_array(r_order.pincode)
                              ELSE FALSE
                          END
                      )
                      AND (
                          CASE 
                              WHEN jsonb_typeof(s.slots) = 'array' THEN s.slots @> jsonb_build_array(r_order.time)
                              ELSE FALSE
                          END
                      )
                      AND (
                          CASE 
                              WHEN r_order.service = 'Relocation' AND r_order."vehicleType" IS NOT NULL THEN s.vehicle = r_order."vehicleType"
                              ELSE TRUE
                          END
                      )
                )
                SELECT array_agg(id) INTO v_eligible_sm_ids
                FROM (
                    SELECT id FROM candidate_pool
                    ORDER BY 
                        completed_count ASC,
                        ip_active ASC,
                        COALESCE(rating, 0) DESC
                ) AS sorted_sms;
            END IF;
            
            v_queue := COALESCE(v_eligible_sm_ids, ARRAY[]::TEXT[]);
            v_queue_index := 0;
            
            -- Move current assigned SM to front if they exist inside the computed queue
            IF v_prev_sm_id IS NOT NULL AND v_prev_sm_id = ANY(v_queue) THEN
                v_queue := v_prev_sm_id || array_remove(v_queue, v_prev_sm_id);
            END IF;
        END IF;
        
        -- Standard cycle logic
        v_next_index := v_queue_index + 1;
        v_wrap_around := FALSE;
        v_next_sm_id := NULL;
        v_next_sm_name := 'Pending';
        
        IF array_length(v_queue, 1) > 0 THEN
            IF v_next_index >= array_length(v_queue, 1) THEN
                v_next_index := 0;
                v_wrap_around := TRUE;
                v_cycle := v_cycle + 1;
            END IF;
            
            v_next_sm_id := v_queue[v_next_index + 1]; -- PL/pgSQL arrays are 1-indexed
            
            -- Fetch newly assigned SM details
            IF v_next_sm_id IS NOT NULL THEN
                SELECT name INTO v_next_sm_name FROM public.servicemen WHERE id = v_next_sm_id;
            END IF;
        END IF;
        
        -- Compile and append rejection log details
        v_rejection_log := COALESCE(r_order."rejectionLog", '[]'::jsonb);
        v_position := v_queue_index + 1;
        v_total_in_queue := COALESCE(array_length(v_queue, 1), 0);
        
        v_new_rejection := jsonb_build_object(
            'smId', v_prev_sm_id,
            'smName', r_order."smName",
            'reason', CASE 
                WHEN v_wrap_around THEN 'System Auto-Timeout: All servicemen in queue timed out. Restarting assignment (Cycle ' || v_cycle || ').'
                ELSE 'System Auto-Timeout: 10-minute acceptance window expired (Queue position ' || v_position || '/' || v_total_in_queue || ').'
            END,
            'timestamp', to_char(NOW(), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"')
        );
        
        v_rejection_log := v_rejection_log || jsonb_build_array(v_new_rejection);
        
        -- Commit state update for order
        UPDATE public.orders
        SET "smId" = v_next_sm_id,
            "smName" = COALESCE(v_next_sm_name, 'Pending'),
            status = CASE WHEN v_next_sm_id IS NOT NULL THEN 'assigned' ELSE 'pending' END,
            "assignedAt" = CASE WHEN v_next_sm_id IS NOT NULL THEN to_char(NOW(), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"') ELSE NULL END,
            "reassignQueue" = to_jsonb(v_queue),
            "reassignIndex" = v_next_index,
            "reassignCycle" = v_cycle,
            "rejectionLog" = v_rejection_log
        WHERE id = r_order.id;
        
        -- Log notifications to notify servicemen asynchronously on reconnect
        IF v_prev_sm_id IS NOT NULL THEN
            INSERT INTO public.notifications (user_id, user_type, title, message, created_at)
            VALUES (
                v_prev_sm_id,
                'serviceman',
                '⏰ Job Transfer Timeout',
                'Job (' || r_order.id || ') not accepted within 10 min — transferred to next serviceman.',
                NOW()
            ) ON CONFLICT DO NOTHING;
        END IF;
        
        IF v_next_sm_id IS NOT NULL THEN
            INSERT INTO public.notifications (user_id, user_type, title, message, created_at)
            VALUES (
                v_next_sm_id,
                'serviceman',
                '🔔 New Job Assigned (Backup Cron)',
                'Order ' || r_order.id || '. You have 10 minutes to accept before it is transferred.',
                NOW()
            ) ON CONFLICT DO NOTHING;
        END IF;
    END LOOP;
END;
$$ LANGUAGE plpgsql;

-- 3. Schedule the Cron Job to run every minute safely
-- (Checks the assigned orders database every minute 24/7)
DO $$
BEGIN
    PERFORM cron.unschedule('auto-reassign-expired-orders-cron');
EXCEPTION
    WHEN OTHERS THEN
        NULL; -- Ignore exception if job does not exist yet
END;
$$;

SELECT cron.schedule('auto-reassign-expired-orders-cron', '* * * * *', 'SELECT public.auto_reassign_expired_orders();');

