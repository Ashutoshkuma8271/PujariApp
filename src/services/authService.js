import { supabase, toAppUser } from './supabaseClient';

const getRedirectUrl = (path = '') => {
  if (typeof window === 'undefined') return path;
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${window.location.origin}${normalizedPath}`;
};

export async function signIn({ email, password }) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;
  return getCurrentUser(data.user);
}

export async function signUp({ email, password, profile }) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: profile,
      emailRedirectTo: getRedirectUrl('/login'),
    },
  });
  if (error) throw error;
  return data;
}

export async function getCurrentUser(authUser) {
  const { data: profile, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', authUser.id)
    .single();

  if (error && error.code !== 'PGRST116') throw error;
  return {
    user: toAppUser(authUser, profile),
    userType: profile?.user_type || authUser.user_metadata?.user_type || 'bhakt',
    authorizationStatus: profile?.authorization_status || 'none',
  };
}

export async function submitPanditProfile(userId, profileData) {
  const { data, error } = await supabase
    .from('profiles')
    .update({
      pandit_experience: profileData.experience,
      pandit_specializations: profileData.specializations,
      pandit_about: profileData.about,
      authorization_status: 'pending',
      updated_at: new Date().toISOString(),
    })
    .eq('id', userId)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function signInWithGoogle(userType = 'bhakt') {
  localStorage.setItem('pendingOAuthUserType', userType);
  const { error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: { redirectTo: getRedirectUrl('/login') },
  });
  if (error) {
    localStorage.removeItem('pendingOAuthUserType');
    throw error;
  }
}

export async function resetPassword(email) {
  const { data, error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: getRedirectUrl('/reset-password'),
  });
  if (error) throw error;
  return data;
}

export async function updatePassword(newPassword) {
  const { data, error } = await supabase.auth.updateUser({
    password: newPassword,
  });
  if (error) throw error;
  return data;
}

export async function updatePanditAuthorizationStatus(userId, status) {
  const { data, error } = await supabase
    .from('profiles')
    .update({
      authorization_status: status,
      updated_at: new Date().toISOString(),
    })
    .eq('id', userId)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export function getAuthErrorMessage(error) {
  const message = error?.message || 'Authentication failed. Please try again.';
  if (error?.code === 'over_email_send_rate_limit' || /rate limit|email rate/i.test(message)) {
    return 'Too many email requests were sent. Please wait a few minutes before trying again, or continue with Google.';
  }
  if (/email not confirmed/i.test(message)) {
    return 'Please confirm your email before signing in, or use Google sign-in.';
  }
  return message;
}

export const signOut = () => supabase.auth.signOut();
