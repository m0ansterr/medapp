import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import { authenticateUser } from '@/middleware/auth';
import { calculateBMI } from '@/utils/bmi';

export async function PUT(request) {
  try {
    const { authenticated, user } = await authenticateUser(request);

    if (!authenticated) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      );
    }

    const profileData = await request.json();

    // Calculate BMI if weight and height are provided
    if (profileData.weight && profileData.height) {
      const bmi = calculateBMI(profileData.weight, profileData.height);
      profileData.bmi = bmi;
    }

    // Update profile
    const { error: profileError } = await supabase.from('profiles').upsert({
      id: user.id,
      full_name: profileData.fullName,
      age: profileData.age,
      gender: profileData.gender,
      allergies: profileData.allergies,
      blood_group: profileData.bloodGroup,
      ongoing_medications: profileData.ongoingMedications,
      weight: profileData.weight,
      height: profileData.height,
      bmi: profileData.bmi,
      phone: profileData.phone || user.phone,
      is_profile_complete: true,
      updated_at: new Date().toISOString(),
    });

    if (profileError) {
      return { success: false, error: profileError.message };
    }

    // Update addresses
    if (profileData.addresses) {
      // Delete existing addresses
      await supabase.from('addresses').delete().eq('user_id', user.id);

      // Insert new addresses
      const addressInserts = profileData.addresses
        .filter((addr) => addr.address.trim())
        .map((addr) => ({
          user_id: user.id,
          type: addr.type,
          address: addr.address,
        }));

      if (addressInserts.length > 0) {
        const { error: addressError } = await supabase
          .from('addresses')
          .insert(addressInserts);

        if (addressError) {
          console.error('Address update error:', addressError);
        }
      }
    }

    // Fetch updated user data
    const { data: updatedProfile } = await supabase
      .from('profiles')
      .select(
        `
        *,
        addresses(*)
      `
      )
      .eq('id', user.id)
      .single();

    const updatedUser = {
      ...user,
      isProfileComplete: true,
      profile: {
        ...updatedProfile,
        addresses: updatedProfile.addresses || [],
      },
    };

    return NextResponse.json({
      message: 'Profile updated successfully',
      user: updatedUser,
    });
  } catch (error) {
    console.error('Profile update error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET(request) {
  try {
    const { authenticated, user } = await authenticateUser(request);

    if (!authenticated) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      );
    }

    return NextResponse.json(user);
  } catch (error) {
    console.error('Profile fetch error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
