-- Migration: Add pincs_with_city column to servicemen table
-- This stores [{pincode, city, area}] objects so city-broadcast matching
-- works correctly even when the user's pincode differs from the SM's covered pincode.
--
-- Run this once in Supabase SQL editor.

ALTER TABLE servicemen
  ADD COLUMN IF NOT EXISTS pincs_with_city jsonb DEFAULT '[]'::jsonb;

-- Backfill existing rows: populate pincs_with_city from the pincs array
-- using a hardcoded city map for known pincodes.
-- SMs with unknown pincodes get an empty city; they will be backfilled
-- next time they save their profile.

UPDATE servicemen
SET pincs_with_city = (
  SELECT jsonb_agg(
    jsonb_build_object(
      'pincode', p,
      'city', COALESCE(city_map.city, ''),
      'area',  COALESCE(city_map.area, '')
    )
  )
  FROM unnest(
    CASE
      WHEN jsonb_typeof(pincs::jsonb) = 'array' THEN
        ARRAY(SELECT jsonb_array_elements_text(pincs::jsonb))
      ELSE
        string_to_array(pincs::text, ',')
    END
  ) AS p
  LEFT JOIN (
    VALUES
      ('400058','Mumbai','Andheri West'),
      ('400051','Mumbai','Bandra East'),
      ('400001','Mumbai','Fort / CST'),
      ('400070','Mumbai','Kurla West'),
      ('400002','Mumbai','Kalbadevi'),
      ('400069','Mumbai','Andheri East'),
      ('400053','Mumbai','Andheri West (Ext)'),
      ('400052','Mumbai','Khar West'),
      ('400050','Mumbai','Bandra West'),
      ('395006','Surat','Varachha, Surat'),
      ('395010','Surat','Ghod Dod Road, Surat'),
      ('388315','Anand','Dharampur, Anand'),
      ('388001','Anand','Anand Town'),
      ('388120','Anand','Anklav, Anand'),
      ('388430','Anand','Borsad, Anand'),
      ('110001','New Delhi','Connaught Place'),
      ('110011','New Delhi','Rashtrapati Bhawan'),
      ('110020','New Delhi','Okhla'),
      ('560001','Bengaluru','Bangalore G.P.O.'),
      ('560008','Bengaluru','Halasuru'),
      ('560037','Bengaluru','Marathahalli'),
      ('600001','Chennai','Chennai G.P.O.'),
      ('700001','Kolkata','Kolkata G.P.O.')
  ) AS city_map(pincode, city, area) ON city_map.pincode = trim(p)
)
WHERE pincs IS NOT NULL AND pincs::text <> '' AND pincs::text <> '[]';
