-- ============================================================
-- NeonServe — Final Fixed Auto-Reassignment Cron
-- ============================================================

CREATE EXTENSION IF NOT EXISTS pg_cron;

CREATE OR REPLACE FUNCTION public.auto_reassign_expired_orders()
RETURNS void AS $$
DECLARE
    r_order          RECORD;
    v_eligible_sm_ids TEXT[];
    v_queue          TEXT[];
    v_queue_index    INT;
    v_cycle          INT;
    v_next_index     INT;
    v_next_sm_id     TEXT;
    v_next_sm_name   TEXT;
    v_prev_sm_id     TEXT;
    v_wrap_around    BOOLEAN;
    v_position       INT;
    v_total_in_queue INT;
    v_rejection_log  JSONB;
    v_new_rejection  JSONB;
    v_svc_name       TEXT;
BEGIN
    FOR r_order IN
        SELECT * FROM public.orders
        WHERE status = 'assigned'
          AND "assignedAt" IS NOT NULL
          AND ("assignedAt"::TIMESTAMPTZ) < (NOW() - INTERVAL '10 minutes')
    LOOP
        v_prev_sm_id  := r_order."smId";
        v_queue       := ARRAY(SELECT jsonb_array_elements_text(COALESCE(r_order."reassignQueue", '[]'::jsonb)));
        v_queue_index := COALESCE(r_order."reassignIndex", 0);
        v_cycle       := COALESCE(r_order."reassignCycle", 0);

        -- Build queue if empty
        IF array_length(v_queue, 1) IS NULL THEN
            v_svc_name := trim(regexp_replace(COALESCE(r_order.service, ''), '^[^a-zA-Z0-9]+', ''));

            -- Primary: load <= 1
            SELECT array_agg(ranked.id ORDER BY ranked.completed_count ASC, ranked.ip_active ASC)
            INTO v_eligible_sm_ids
            FROM (
                SELECT
                    s.id,
                    (SELECT count(*) FROM public.orders o
                     WHERE o."smId" = s.id
                       AND (o.type IS NULL OR o.type LIKE '%Standard%')
                       AND o.status IN ('pending','assigned','accepted_by_sm')
                    ) AS std_active,
                    (SELECT count(*) FROM public.orders o
                     WHERE o."smId" = s.id
                       AND (o.type LIKE '%Instant%' OR o.type LIKE '%Priority%')
                       AND o.status IN ('pending','assigned','accepted_by_sm')
                    ) AS ip_active,
                    (SELECT count(*) FROM public.orders o
                     WHERE o."smId" = s.id AND o.status = 'completed'
                    ) AS completed_count
                FROM public.servicemen s
                WHERE s.status = 'active'
                  AND s.spec IS NOT NULL
                  AND (
                      lower(v_svc_name) LIKE '%' || lower(s.spec) || '%'
                      OR lower(s.spec) LIKE '%' || split_part(lower(v_svc_name), ' ', 1) || '%'
                  )
                  AND r_order.pincode = ANY(s.pincs)
                  AND r_order.time    = ANY(s.slots)
                  AND (
                      r_order.service <> 'Relocation'
                      OR r_order."vehicleType" IS NULL
                      OR s.vehicle = r_order."vehicleType"
                  )
            ) ranked
            WHERE ranked.std_active < 2;

            -- Fallback: no load limit
            IF v_eligible_sm_ids IS NULL OR array_length(v_eligible_sm_ids, 1) = 0 THEN
                SELECT array_agg(ranked.id ORDER BY ranked.completed_count ASC, ranked.ip_active ASC)
                INTO v_eligible_sm_ids
                FROM (
                    SELECT
                        s.id,
                        (SELECT count(*) FROM public.orders o
                         WHERE o."smId" = s.id
                           AND (o.type LIKE '%Instant%' OR o.type LIKE '%Priority%')
                           AND o.status IN ('pending','assigned','accepted_by_sm')
                        ) AS ip_active,
                        (SELECT count(*) FROM public.orders o
                         WHERE o."smId" = s.id AND o.status = 'completed'
                        ) AS completed_count
                    FROM public.servicemen s
                    WHERE s.status = 'active'
                      AND s.spec IS NOT NULL
                      AND (
                          lower(v_svc_name) LIKE '%' || lower(s.spec) || '%'
                          OR lower(s.spec) LIKE '%' || split_part(lower(v_svc_name), ' ', 1) || '%'
                      )
                      AND r_order.pincode = ANY(s.pincs)
                      AND r_order.time    = ANY(s.slots)
                      AND (
                          r_order.service <> 'Relocation'
                          OR r_order."vehicleType" IS NULL
                          OR s.vehicle = r_order."vehicleType"
                      )
                ) ranked;
            END IF;

            v_queue       := COALESCE(v_eligible_sm_ids, ARRAY[]::TEXT[]);
            v_queue_index := 0;

            IF v_prev_sm_id IS NOT NULL AND v_prev_sm_id = ANY(v_queue) THEN
                v_queue := v_prev_sm_id || array_remove(v_queue, v_prev_sm_id);
            END IF;
        END IF;

        -- Advance queue
        v_next_index   := v_queue_index + 1;
        v_wrap_around  := FALSE;
        v_next_sm_id   := NULL;
        v_next_sm_name := 'Pending';

        IF array_length(v_queue, 1) > 0 THEN
            IF v_next_index >= array_length(v_queue, 1) THEN
                v_next_index  := 0;
                v_wrap_around := TRUE;
                v_cycle       := v_cycle + 1;
            END IF;
            v_next_sm_id := v_queue[v_next_index + 1];
            IF v_next_sm_id IS NOT NULL THEN
                SELECT name INTO v_next_sm_name FROM public.servicemen WHERE id = v_next_sm_id;
            END IF;
        END IF;

        -- Rejection log
        v_rejection_log  := COALESCE(r_order."rejectionLog", '[]'::jsonb);
        v_position       := v_queue_index + 1;
        v_total_in_queue := COALESCE(array_length(v_queue, 1), 0);

        v_new_rejection := jsonb_build_object(
            'smId',      v_prev_sm_id,
            'smName',    r_order."smName",
            'reason',    CASE
                WHEN v_wrap_around THEN 'Auto-Timeout: All SMs cycled. Restarting (Cycle ' || v_cycle || ').'
                ELSE 'Auto-Timeout: 10-min expired (pos ' || v_position || '/' || v_total_in_queue || ').'
            END,
            'timestamp', to_char(NOW(), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"')
        );
        v_rejection_log := v_rejection_log || jsonb_build_array(v_new_rejection);

        -- Update order
        UPDATE public.orders
        SET "smId"          = v_next_sm_id,
            "smName"        = COALESCE(v_next_sm_name, 'Pending'),
            status          = CASE WHEN v_next_sm_id IS NOT NULL THEN 'assigned' ELSE 'pending' END,
            "assignedAt"    = CASE WHEN v_next_sm_id IS NOT NULL
                                   THEN to_char(NOW(), 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"')
                                   ELSE NULL END,
            "reassignQueue" = to_jsonb(v_queue),
            "reassignIndex" = v_next_index,
            "reassignCycle" = v_cycle,
            "rejectionLog"  = v_rejection_log
        WHERE id = r_order.id;

        -- Notify prev SM
        IF v_prev_sm_id IS NOT NULL THEN
            UPDATE public.servicemen
            SET notifications = COALESCE(notifications, '[]'::jsonb) || jsonb_build_array(
                jsonb_build_object(
                    'msg',  '⏰ Job (' || r_order.id || ') not accepted in 10 min — transferred to next serviceman.',
                    'time', to_char(NOW() AT TIME ZONE 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'),
                    'read', false
                )
            )
            WHERE id = v_prev_sm_id;
        END IF;

        -- Notify next SM
        IF v_next_sm_id IS NOT NULL THEN
            UPDATE public.servicemen
            SET notifications = COALESCE(notifications, '[]'::jsonb) || jsonb_build_array(
                jsonb_build_object(
                    'msg',  '🔔 New Job Assigned: Order ' || r_order.id || '. Accept within 10 minutes.',
                    'time', to_char(NOW() AT TIME ZONE 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'),
                    'read', false
                )
            )
            WHERE id = v_next_sm_id;
        END IF;

    END LOOP;
END;
$$ LANGUAGE plpgsql;

-- Reschedule
DO $$
BEGIN
    PERFORM cron.unschedule('auto-reassign-expired-orders-cron');
EXCEPTION WHEN OTHERS THEN NULL;
END;
$$;

SELECT cron.schedule('auto-reassign-expired-orders-cron', '* * * * *', 'SELECT public.auto_reassign_expired_orders();');
