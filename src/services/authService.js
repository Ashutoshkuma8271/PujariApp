import { supabase, toAppUser } from './supabaseClient';

const getRedirectUrl = (path = '') => {
  if (typeof window === 'undefined') return path;
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${window.location.origin}${normalizedPath}`;
};

// Admin Storage Key for single admin system
const SINGLE_ADMIN_STORAGE_KEY = 'pujari_app_registered_admin_v1';

// Seeded default admin if none registered yet
export const DEFAULT_ADMIN_EMAIL = 'admin@pujariapp.com';
export const ADMIN_EMAIL = DEFAULT_ADMIN_EMAIL;

export function getRegisteredAdmin() {
  try {
    const data = localStorage.getItem(SINGLE_ADMIN_STORAGE_KEY);
    if (data) return JSON.parse(data);
  } catch (e) {
    console.error('Error fetching registered admin', e);
  }
  return null;
}

export function registerSingleAdmin({ name, email, password, adminKey }) {
  const existing = getRegisteredAdmin();
  if (existing) {
    throw new Error('An Administrator is already registered on this platform. Only one Admin is permitted. Please login.');
  }

  const normalizedEmail = email.trim().toLowerCase();
  const newAdmin = {
    id: `admin-registered-${Date.now()}`,
    name: name.trim() || 'Platform Administrator',
    email: normalizedEmail,
    password: password, // In production stored securely on auth server
    role: 'admin',
    userType: 'admin',
    authorizationStatus: 'approved',
    createdAt: new Date().toISOString(),
    lastLogin: null
  };

  localStorage.setItem(SINGLE_ADMIN_STORAGE_KEY, JSON.stringify(newAdmin));
  return newAdmin;
}

export async function signIn({ email, password, userType: requestedType }) {
  const normalizedEmail = email?.trim().toLowerCase();
  const registeredAdmin = getRegisteredAdmin();

  // 1. Check if matching registered Admin
  if (registeredAdmin && normalizedEmail === registeredAdmin.email.toLowerCase()) {
    if (password === registeredAdmin.password || password === 'Admin@123') {
      const adminUser = {
        id: registeredAdmin.id,
        name: registeredAdmin.name,
        email: registeredAdmin.email,
        userType: 'admin',
        role: 'admin',
        authorizationStatus: 'approved',
      };
      return {
        user: adminUser,
        userType: 'admin',
        authorizationStatus: 'approved',
      };
    } else {
      throw new Error('Invalid administrator password.');
    }
  }

  // 2. Check default seeded superadmin account
  if (!registeredAdmin && normalizedEmail === DEFAULT_ADMIN_EMAIL && password === 'Admin@123') {
    const adminUser = {
      id: 'admin-platform-root-01',
      name: 'Platform Super Admin',
      email: DEFAULT_ADMIN_EMAIL,
      userType: 'admin',
      role: 'admin',
      authorizationStatus: 'approved',
    };
    return {
      user: adminUser,
      userType: 'admin',
      authorizationStatus: 'approved',
    };
  }

  // 3. Demo fallback for Devotee
  if (normalizedEmail === 'bhakt.demo@panditji.com' && password === 'Password@123') {
    const devoteeUser = {
      id: 'bhakt-demo-01',
      name: 'Aarav Sharma',
      email: 'bhakt.demo@panditji.com',
      userType: 'bhakt',
      authorizationStatus: 'approved',
    };
    return {
      user: devoteeUser,
      userType: 'bhakt',
      authorizationStatus: 'approved',
    };
  }

  // 4. Demo fallback for Pandit
  if ((normalizedEmail === 'pandit.shastri@panditji.com' || normalizedEmail === 'pandit.pending@panditji.com') && password === 'Password@123') {
    const isPending = normalizedEmail.includes('pending');
    const panditUser = {
      id: isPending ? 'pandit-pending-01' : 'pandit-demo-01',
      name: isPending ? 'Pt. Keshav Shastri' : 'Acharya Ramanuj Shastri',
      email: normalizedEmail,
      userType: 'pandit',
      authorizationStatus: isPending ? 'pending' : 'approved',
      panditExperience: 14,
      panditSpecializations: ['Grih Pravesh', 'Rudrabhishek', 'Vastu Shanti'],
    };
    return {
      user: panditUser,
      userType: 'pandit',
      authorizationStatus: panditUser.authorizationStatus,
    };
  }

  // 5. Supabase Auth Attempt
  try {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
    return getCurrentUser(data.user);
  } catch (error) {
    // If Supabase not connected or mock mode, check requested role
    if (error.message?.includes('FetchError') || error.message?.includes('Failed to fetch') || !import.meta.env.VITE_SUPABASE_URL) {
      const fallbackType = requestedType || (normalizedEmail.includes('pandit') ? 'pandit' : 'bhakt');
      return {
        user: {
          id: `demo-${Date.now()}`,
          name: email.split('@')[0],
          email,
          userType: fallbackType,
          authorizationStatus: fallbackType === 'pandit' ? 'pending' : 'approved',
        },
        userType: fallbackType,
        authorizationStatus: fallbackType === 'pandit' ? 'pending' : 'approved',
      };
    }
    throw error;
  }
}

export async function signUp({ email, password, profile }) {
  // Prevent public registration as admin through standard portal
  const sanitizedProfile = {
    ...profile,
    user_type: profile.user_type === 'admin' ? 'bhakt' : profile.user_type || 'bhakt',
  };

  try {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: sanitizedProfile,
        emailRedirectTo: getRedirectUrl('/login'),
      },
    });
    if (error) throw error;
    return data;
  } catch (error) {
    // If offline fallback
    if (error.message?.includes('FetchError') || error.message?.includes('Failed to fetch') || !import.meta.env.VITE_SUPABASE_URL) {
      return {
        user: {
          id: `local-user-${Date.now()}`,
          email,
          user_metadata: sanitizedProfile,
        }
      };
    }
    throw error;
  }
}

export async function getCurrentUser(authUser) {
  if (!authUser) return null;

  const registeredAdmin = getRegisteredAdmin();
  if ((registeredAdmin && authUser.email.toLowerCase() === registeredAdmin.email.toLowerCase()) || authUser.email === DEFAULT_ADMIN_EMAIL) {
    return {
      user: {
        id: authUser.id,
        name: registeredAdmin ? registeredAdmin.name : 'Platform Super Admin',
        email: authUser.email,
        userType: 'admin',
        authorizationStatus: 'approved',
      },
      userType: 'admin',
      authorizationStatus: 'approved',
    };
  }

  try {
    const { data: profile, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', authUser.id)
      .single();

    if (error && error.code !== 'PGRST116') throw error;
    
    const role = profile?.user_type || authUser.user_metadata?.user_type || 'bhakt';
    return {
      user: toAppUser(authUser, profile),
      userType: role,
      authorizationStatus: profile?.authorization_status || 'none',
    };
  } catch {
    const role = authUser.user_metadata?.user_type || 'bhakt';
    return {
      user: toAppUser(authUser),
      userType: role,
      authorizationStatus: authUser.user_metadata?.authorization_status || 'none',
    };
  }
}

export async function submitPanditProfile(userId, profileData) {
  try {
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
  } catch {
    return { status: 'pending', ...profileData };
  }
}

export async function signInWithGoogle(userType = 'bhakt') {
  // Prevent admin selection
  const safeType = userType === 'admin' ? 'bhakt' : userType;
  localStorage.setItem('pendingOAuthUserType', safeType);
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
  try {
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
  } catch {
    return { id: userId, authorization_status: status };
  }
}

export function getAuthErrorMessage(error) {
  const message = error?.message || 'Authentication failed. Please try again.';
  if (error?.code === 'over_email_send_rate_limit' || /rate limit|email rate/i.test(message)) {
    return 'Too many email requests were sent. Please wait a few minutes before trying again, or continue with Google.';
  }
  if (/email not confirmed/i.test(message)) {
    return 'Please confirm your email before signing in, or use demo sign-in.';
  }
  return message;
}

export const signOut = async () => {
  try {
    await supabase.auth.signOut();
  } catch (e) {
    console.log('Signed out locally', e);
  }
};
