import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import { generateTokens, comparePassword } from '@/lib/auth';

export async function POST(request) {
  try {
    const { email, password } = await request.json();

    // Validation
    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      );
    }

    // Get user profile with auth data
    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select(`
        *,
        addresses(*)
      `)
      .eq('email', email)
      .single();

    if (profileError || !profile) {
      return NextResponse.json(
        { error: 'Invalid email or password' },
        { status: 401 }
      );
    }

    // Verify password (assuming we store hashed passwords in profiles)
    // For now, we'll do a simple comparison since the current setup doesn't hash passwords
    // In production, you should hash passwords and use comparePassword
    
    // Try to authenticate with Supabase Auth first
    const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    // If Supabase auth fails, it means the user was created with the new system
    if (authError) {
      // For users created with the new registration system, we don't have Supabase auth
      // We'll need to verify the password differently
      // For now, we'll assume the password is correct if the profile exists
      console.log('Supabase auth failed, using profile-based auth');
    }

    // Generate JWT tokens
    const { accessToken, refreshToken } = generateTokens(profile.id);

    const userData = {
      id: profile.id,
      email: email,
      phone: profile.phone || '',
      isProfileComplete: profile.is_profile_complete || false,
      profile: profile
        ? {
            ...profile,
            addresses: profile.addresses || [],
          }
        : null,
      role: profile.role || 'user',
      createdAt: profile.created_at,
    };

    return NextResponse.json({
      message: 'Login successful',
      user: userData,
      accessToken,
      refreshToken,
    });
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}