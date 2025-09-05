import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

async function checkAdminAccess() {
  const { data: { session }, error: sessionError } = await supabase.auth.getSession();
  
  if (sessionError || !session?.user) {
    return { authenticated: false, error: 'Authentication required' };
  }

  const { data: profile, error: profileError } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', session.user.id)
    .single();

  if (profileError || profile?.role !== 'admin') {
    return { authenticated: false, error: 'Admin access required' };
  }

  return { authenticated: true, user: session.user };
}

export async function GET(request) {
  try {
    const { authenticated, error } = await checkAdminAccess();
    
    if (!authenticated) {
      return NextResponse.json(
        { error },
        { status: 403 }
      );
    }

    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page')) || 1;
    const limit = parseInt(searchParams.get('limit')) || 20;
    const offset = (page - 1) * limit;

    const { data: medicines, error: medicinesError, count } = await supabase
      .from('medicines')
      .select('*', { count: 'exact' })
      .order('created_at', { ascending: false })
      .range(offset, offset + limit - 1);

    if (medicinesError) {
      console.error('Admin medicines fetch error:', medicinesError);
      return NextResponse.json(
        { error: 'Failed to fetch medicines' },
        { status: 500 }
      );
    }

    // Transform medicines to match expected format
    const transformedMedicines = (medicines || []).map(medicine => ({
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
    }));

    return NextResponse.json({
      medicines: transformedMedicines,
      pagination: {
        page,
        limit,
        total: count || 0,
        pages: Math.ceil((count || 0) / limit)
      }
    });

  } catch (error) {
    console.error('Admin medicines fetch error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const { authenticated, error } = await checkAdminAccess();
    
    if (!authenticated) {
      return NextResponse.json(
        { error },
        { status: 403 }
      );
    }

    const medicineData = await request.json();

    // Validation
    const requiredFields = ['name', 'description', 'composition', 'price', 'quantity', 'category'];
    for (const field of requiredFields) {
      if (!medicineData[field]) {
        return NextResponse.json(
          { error: `${field} is required` },
          { status: 400 }
        );
      }
    }

    const { data: medicine, error: medicineError } = await supabase
      .from('medicines')
      .insert({
        name: medicineData.name,
        description: medicineData.description,
        composition: medicineData.composition,
        price: medicineData.price,
        quantity: medicineData.quantity,
        category: medicineData.category,
        tags: medicineData.tags || [],
        images: medicineData.images || []
      })
      .select()
      .single();

    if (medicineError) {
      console.error('Medicine creation error:', medicineError);
      return NextResponse.json(
        { error: 'Failed to create medicine' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      message: 'Medicine created successfully',
      medicine
    });

  } catch (error) {
    console.error('Medicine creation error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}