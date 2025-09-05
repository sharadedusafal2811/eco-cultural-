import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Profile {
  id: string;
  email: string;
  full_name: string;
  role: string;
  phone: string;
  city: string;
  bio: string;
  avatar_url: string;
  is_verified: boolean;
  created_at: string;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  category: string;
  city: string;
  event_date: string;
  image_url: string;
  created_by: string;
  created_at: string;
  venue?: string;
  address?: string;
  end_date?: string;
  ticket_price?: number;
  is_free?: boolean;
  contact_phone?: string;
  contact_email?: string;
  website?: string;
  capacity?: number;
  tags?: string;
  organizer?: string;
  event_type?: string;
  status?: string;
  is_featured?: boolean;
  view_count?: number;
  booking_count?: number;
  approved_at?: string;
  approved_by?: string;
  age_restriction?: string;
  language?: string;
  dresscode?: string;
  facilities?: string;
  social_media?: string;
  profiles?: Profile;
}