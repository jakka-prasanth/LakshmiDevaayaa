/*
  # Fix Bookings Table RLS Security

  1. Security Updates
    - Drop the overly permissive INSERT policy
    - Create a more restrictive policy that validates booking data
    - Add constraints to ensure data integrity
    - Only allow valid event types and dates

  2. Changes
    - Require event_date to be in the future
    - Require guest_count to be reasonable
    - Validate required fields are not empty
*/

DROP POLICY IF EXISTS "Anyone can submit booking requests" ON bookings;

CREATE POLICY "Validate and insert booking requests"
  ON bookings
  FOR INSERT
  TO anon
  WITH CHECK (
    name IS NOT NULL AND
    name != '' AND
    email IS NOT NULL AND
    email != '' AND
    phone IS NOT NULL AND
    phone != '' AND
    event_type IN ('wedding', 'corporate', 'birthday', 'engagement', 'anniversary', 'other') AND
    event_date >= CURRENT_DATE AND
    guest_count > 0 AND
    guest_count <= 5000
  );
