/*
  # Update events table with extended fields

  1. New Columns Added
    - `venue` (text) - Event venue name
    - `address` (text) - Complete address of the event
    - `end_date` (timestamptz) - Event end date and time
    - `ticket_price` (decimal) - Ticket price in rupees
    - `is_free` (boolean) - Whether the event is free
    - `contact_phone` (text) - Contact phone number
    - `contact_email` (text) - Contact email address
    - `website` (text) - Event website URL
    - `capacity` (integer) - Maximum event capacity
    - `tags` (text) - Comma-separated tags
    - `organizer` (text) - Event organizer name
    - `event_type` (text) - Type of event (public, private, corporate)

  2. Security
    - All existing RLS policies remain unchanged
    - New columns follow the same security model
*/

-- Add new columns to events table
DO $$
BEGIN
  -- Add venue column
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'events' AND column_name = 'venue'
  ) THEN
    ALTER TABLE events ADD COLUMN venue text DEFAULT '';
  END IF;

  -- Add address column
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'events' AND column_name = 'address'
  ) THEN
    ALTER TABLE events ADD COLUMN address text DEFAULT '';
  END IF;

  -- Add end_date column
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'events' AND column_name = 'end_date'
  ) THEN
    ALTER TABLE events ADD COLUMN end_date timestamptz;
  END IF;

  -- Add ticket_price column
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'events' AND column_name = 'ticket_price'
  ) THEN
    ALTER TABLE events ADD COLUMN ticket_price decimal(10,2) DEFAULT 0;
  END IF;

  -- Add is_free column
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'events' AND column_name = 'is_free'
  ) THEN
    ALTER TABLE events ADD COLUMN is_free boolean DEFAULT true;
  END IF;

  -- Add contact_phone column
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'events' AND column_name = 'contact_phone'
  ) THEN
    ALTER TABLE events ADD COLUMN contact_phone text DEFAULT '';
  END IF;

  -- Add contact_email column
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'events' AND column_name = 'contact_email'
  ) THEN
    ALTER TABLE events ADD COLUMN contact_email text DEFAULT '';
  END IF;

  -- Add website column
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'events' AND column_name = 'website'
  ) THEN
    ALTER TABLE events ADD COLUMN website text DEFAULT '';
  END IF;

  -- Add capacity column
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'events' AND column_name = 'capacity'
  ) THEN
    ALTER TABLE events ADD COLUMN capacity integer;
  END IF;

  -- Add tags column
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'events' AND column_name = 'tags'
  ) THEN
    ALTER TABLE events ADD COLUMN tags text DEFAULT '';
  END IF;

  -- Add organizer column
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'events' AND column_name = 'organizer'
  ) THEN
    ALTER TABLE events ADD COLUMN organizer text DEFAULT '';
  END IF;

  -- Add event_type column
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'events' AND column_name = 'event_type'
  ) THEN
    ALTER TABLE events ADD COLUMN event_type text DEFAULT 'public';
  END IF;
END $$;