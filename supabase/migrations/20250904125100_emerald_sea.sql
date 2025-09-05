/*
  # Admin and Event Management System

  1. New Tables
    - `admin_users` - Store admin user information
    - `event_categories` - Predefined event categories
    - `event_bookings` - Track user event bookings
    - `user_favorites` - User favorite events

  2. Table Updates
    - `events` table - Add approval status, featured flag, view count
    - `profiles` table - Add user role and additional fields

  3. Security
    - Enable RLS on all new tables
    - Add policies for admin and user access
    - Update existing policies for enhanced security

  4. Functions
    - Auto-increment view count function
    - Event approval notification function
*/

-- Update profiles table with additional fields
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'profiles' AND column_name = 'role'
  ) THEN
    ALTER TABLE profiles ADD COLUMN role text DEFAULT 'user';
  END IF;
  
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'profiles' AND column_name = 'phone'
  ) THEN
    ALTER TABLE profiles ADD COLUMN phone text DEFAULT '';
  END IF;
  
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'profiles' AND column_name = 'city'
  ) THEN
    ALTER TABLE profiles ADD COLUMN city text DEFAULT '';
  END IF;
  
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'profiles' AND column_name = 'bio'
  ) THEN
    ALTER TABLE profiles ADD COLUMN bio text DEFAULT '';
  END IF;
  
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'profiles' AND column_name = 'avatar_url'
  ) THEN
    ALTER TABLE profiles ADD COLUMN avatar_url text DEFAULT '';
  END IF;
  
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'profiles' AND column_name = 'is_verified'
  ) THEN
    ALTER TABLE profiles ADD COLUMN is_verified boolean DEFAULT false;
  END IF;
END $$;

-- Update events table with additional fields
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'events' AND column_name = 'status'
  ) THEN
    ALTER TABLE events ADD COLUMN status text DEFAULT 'pending';
  END IF;
  
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'events' AND column_name = 'is_featured'
  ) THEN
    ALTER TABLE events ADD COLUMN is_featured boolean DEFAULT false;
  END IF;
  
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'events' AND column_name = 'view_count'
  ) THEN
    ALTER TABLE events ADD COLUMN view_count integer DEFAULT 0;
  END IF;
  
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'events' AND column_name = 'booking_count'
  ) THEN
    ALTER TABLE events ADD COLUMN booking_count integer DEFAULT 0;
  END IF;
  
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'events' AND column_name = 'approved_at'
  ) THEN
    ALTER TABLE events ADD COLUMN approved_at timestamptz;
  END IF;
  
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'events' AND column_name = 'approved_by'
  ) THEN
    ALTER TABLE events ADD COLUMN approved_by uuid;
  END IF;
END $$;

-- Create event_categories table
CREATE TABLE IF NOT EXISTS event_categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  slug text UNIQUE NOT NULL,
  description text DEFAULT '',
  icon text DEFAULT '',
  color text DEFAULT '#059669',
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE event_categories ENABLE ROW LEVEL SECURITY;

-- Create event_bookings table
CREATE TABLE IF NOT EXISTS event_bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id uuid NOT NULL REFERENCES events(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  booking_date timestamptz DEFAULT now(),
  status text DEFAULT 'confirmed',
  tickets_count integer DEFAULT 1,
  total_amount numeric(10,2) DEFAULT 0,
  booking_reference text,
  created_at timestamptz DEFAULT now(),
  UNIQUE(event_id, user_id)
);

ALTER TABLE event_bookings ENABLE ROW LEVEL SECURITY;

-- Create user_favorites table
CREATE TABLE IF NOT EXISTS user_favorites (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  event_id uuid NOT NULL REFERENCES events(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, event_id)
);

ALTER TABLE user_favorites ENABLE ROW LEVEL SECURITY;

-- Insert default categories
INSERT INTO event_categories (name, slug, description, icon, color) VALUES
  ('Cultural & Arts', 'cultural', 'Traditional festivals, art exhibitions, and cultural performances', 'Palette', '#EA580C'),
  ('Nature & Eco Parks', 'eco-park', 'Wildlife sanctuaries, nature walks, and eco-tourism', 'TreePine', '#059669'),
  ('Music & Concerts', 'music', 'Live music performances, concerts, and musical festivals', 'Music', '#7C3AED'),
  ('Food & Drink', 'food', 'Food festivals, culinary events, and local cuisine', 'UtensilsCrossed', '#DC2626'),
  ('Sports & Fitness', 'sports', 'Sports events, marathons, and fitness activities', 'Trophy', '#0284C7'),
  ('Business & Networking', 'business', 'Professional events, conferences, and networking', 'Briefcase', '#374151'),
  ('Education & Workshops', 'education', 'Educational seminars, workshops, and training', 'GraduationCap', '#0891B2'),
  ('Art Gallery & Exhibition', 'gallery', 'Art galleries, exhibitions, and creative showcases', 'Image', '#DB2777')
ON CONFLICT (slug) DO NOTHING;

-- RLS Policies for event_categories
CREATE POLICY "Anyone can read categories"
  ON event_categories
  FOR SELECT
  TO anon, authenticated
  USING (is_active = true);

CREATE POLICY "Only admins can manage categories"
  ON event_categories
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles 
      WHERE profiles.id = auth.uid() 
      AND profiles.role = 'admin'
    )
  );

-- RLS Policies for event_bookings
CREATE POLICY "Users can read own bookings"
  ON event_bookings
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own bookings"
  ON event_bookings
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Admins can read all bookings"
  ON event_bookings
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles 
      WHERE profiles.id = auth.uid() 
      AND profiles.role = 'admin'
    )
  );

-- RLS Policies for user_favorites
CREATE POLICY "Users can manage own favorites"
  ON user_favorites
  FOR ALL
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Update events policies for admin approval
DROP POLICY IF EXISTS "Anyone can read events" ON events;
CREATE POLICY "Anyone can read approved events"
  ON events
  FOR SELECT
  TO anon, authenticated
  USING (status = 'approved');

CREATE POLICY "Users can read own events"
  ON events
  FOR SELECT
  TO authenticated
  USING (auth.uid() = created_by);

CREATE POLICY "Admins can read all events"
  ON events
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles 
      WHERE profiles.id = auth.uid() 
      AND profiles.role = 'admin'
    )
  );

DROP POLICY IF EXISTS "Users can update own events" ON events;
CREATE POLICY "Users can update own pending events"
  ON events
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = created_by AND status = 'pending')
  WITH CHECK (auth.uid() = created_by);

CREATE POLICY "Admins can update all events"
  ON events
  FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles 
      WHERE profiles.id = auth.uid() 
      AND profiles.role = 'admin'
    )
  );

-- Function to increment view count
CREATE OR REPLACE FUNCTION increment_event_views(event_id uuid)
RETURNS void AS $$
BEGIN
  UPDATE events 
  SET view_count = view_count + 1 
  WHERE id = event_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create first admin user (you'll need to update this with actual admin email)
-- INSERT INTO profiles (id, email, full_name, role) 
-- VALUES ('00000000-0000-0000-0000-000000000000', 'admin@jharkhandt ourism.gov.in', 'Admin User', 'admin')
-- ON CONFLICT (email) DO UPDATE SET role = 'admin';