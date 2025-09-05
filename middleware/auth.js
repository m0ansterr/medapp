import { verifyToken } from '@/lib/auth';
import { supabase } from '@/lib/supabase';

export const authenticateUser = async (request) => {
  try {
    const authHeader = request.headers.get('authorization');

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return { authenticated: false, error: 'Authorization header required' };
    }

    const token = authHeader.substring(7);
    const decoded = verifyToken(token);

    if (!decoded || decoded.type !== 'access') {
      return { authenticated: false, error: 'Invalid or expired token' };
    }

    // Get user profile
    const { data: profile, error } = await supabase
      .from('profiles')
      .select(
        `
        *,
        addresses(*)
      `
      )
      .eq('id', decoded.userId)
      .single();

    if (error && error.code !== 'PGRST116') {
      return { authenticated: false, error: 'User not found' };
    }

    const userData = {
      id: decoded.userId,
      email: profile?.email || '',
      phone: profile?.phone || '',
      isProfileComplete: profile?.is_profile_complete || false,
      profile: profile
        ? {
            ...profile,
            addresses: profile.addresses || [],
          }
        : null,
      role: profile?.role || 'user',
    };

    return { authenticated: true, user: userData };
  } catch (error) {
    console.error('Authentication error:', error);
    return { authenticated: false, error: 'Authentication failed' };
  }
};
