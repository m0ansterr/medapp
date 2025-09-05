import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function GET(request, { params }) {
  try {
    const { id } = params;

    // Get medicine
    const { data: medicine, error: medicineError } = await supabase
      .from('medicines')
      .select('*')
      .eq('id', id)
      .single();

    if (medicineError || !medicine) {
      return NextResponse.json(
        { error: 'Medicine not found' },
        { status: 404 }
      );
    }

    // Get reviews with user profiles
    const { data: reviews, error: reviewsError } = await supabase
      .from('reviews')
      .select(`
        *,
        profiles!inner(full_name, email)
      `)
      .eq('medicine_id', id)
      .eq('is_approved', true)
      .order('created_at', { ascending: false })
      .limit(20);

    if (reviewsError) {
      console.error('Reviews fetch error:', reviewsError);
    }

    // Transform reviews to match expected format
    const transformedReviews = (reviews || []).map(review => ({
      _id: review.id,
      rating: review.rating,
      comment: review.comment,
      createdAt: review.created_at,
      userId: {
        profile: {
          fullName: review.profiles?.full_name
        },
        email: review.profiles?.email
      }
    }));

    // Transform medicine to match expected format
    const transformedMedicine = {
      _id: medicine.id,
      name: medicine.name,
      description: medicine.description,
      composition: medicine.composition,
      price: medicine.price,
      quantity: medicine.quantity,
      images: medicine.images || [],
      category: medicine.category,
      tags: medicine.tags || [],
      averageRating: medicine.average_rating || 0,
      totalRatings: medicine.total_ratings || 0,
      isActive: medicine.is_active,
      createdAt: medicine.created_at
    };

    return NextResponse.json({
      medicine: transformedMedicine,
      comments: transformedReviews
    });

  } catch (error) {
    console.error('Medicine fetch error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}