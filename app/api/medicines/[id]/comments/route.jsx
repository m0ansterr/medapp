import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function POST(request, { params }) {
  try {
    const { id } = params;
    const { rating, comment } = await request.json();

    // Get user from session
    const { data: { session }, error: sessionError } = await supabase.auth.getSession();
    
    if (sessionError || !session?.user) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      );
    }

    // Validation
    if (!rating || !comment || rating < 1 || rating > 5) {
      return NextResponse.json(
        { error: 'Valid rating (1-5) and comment are required' },
        { status: 400 }
      );
    }

    // Check if medicine exists
    const { data: medicine, error: medicineError } = await supabase
      .from('medicines')
      .select('id')
      .eq('id', id)
      .single();

    if (medicineError || !medicine) {
      return NextResponse.json(
        { error: 'Medicine not found' },
        { status: 404 }
      );
    }

    // Check if user already reviewed this medicine
    const { data: existingReview } = await supabase
      .from('reviews')
      .select('id')
      .eq('user_id', session.user.id)
      .eq('medicine_id', id)
      .single();

    if (existingReview) {
      return NextResponse.json(
        { error: 'You have already reviewed this medicine' },
        { status: 400 }
      );
    }

    // Create review
    const { data: newReview, error: reviewError } = await supabase
      .from('reviews')
      .insert({
        user_id: session.user.id,
        medicine_id: id,
        rating,
        comment
      })
      .select(`
        *,
        profiles!inner(full_name, email)
      `)
      .single();

    if (reviewError) {
      console.error('Review creation error:', reviewError);
      return NextResponse.json(
        { error: 'Failed to create review' },
        { status: 500 }
      );
    }

    // Transform review to match expected format
    const transformedReview = {
      _id: newReview.id,
      rating: newReview.rating,
      comment: newReview.comment,
      createdAt: newReview.created_at,
      userId: {
        profile: {
          fullName: newReview.profiles?.full_name
        },
        email: newReview.profiles?.email
      }
    };

    return NextResponse.json({
      message: 'Review added successfully',
      comment: transformedReview
    });

  } catch (error) {
    console.error('Comment creation error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}