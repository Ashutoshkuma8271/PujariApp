import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to .env.local.');
}

export const supabase = createClient(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseAnonKey || 'placeholder-anon-key'
);

export const toAppUser = (authUser, profile = {}) => ({
  id: authUser.id,
  name: profile.full_name || authUser.user_metadata?.full_name || authUser.email?.split('@')[0] || 'User',
  email: authUser.email,
  phone: profile.phone || authUser.user_metadata?.phone || '',
  city: profile.city || authUser.user_metadata?.city || '',
  state: profile.state || authUser.user_metadata?.state || '',
  authorizationStatus: profile.authorization_status || 'none',
  panditExperience: profile.pandit_experience,
  panditSpecializations: profile.pandit_specializations || [],
  panditAbout: profile.pandit_about || '',
});
