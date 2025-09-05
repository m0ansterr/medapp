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

export async function PUT(request, { params }) {
  try {
    const { authenticated, error } = await checkAdminAccess();
    
    if (!authenticated) {
      return NextResponse.json(
        { error },
        { status: 403 }
      );
    }

    const { id } = params;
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
      .update({
        name: medicineData.name,
        description: medicineData.description,
        composition: medicineData.composition,
        price: medicineData.price,
        quantity: medicineData.quantity,
        category: medicineData.category,
        tags: medicineData.tags || [],
        images: medicineData.images || [],
        updated_at: new Date().toISOString()
      })
      .eq('id', id)
      .select()
      .single();

    if (medicineError) {
      console.error('Medicine update error:', medicineError);
      return NextResponse.json(
        { error: 'Failed to update medicine' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      message: 'Medicine updated successfully',
      medicine
    });

  } catch (error) {
    console.error('Medicine update error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function DELETE(request, { params }) {
  try {
    const { authenticated, error } = await checkAdminAccess();
    
    if (!authenticated) {
      return NextResponse.json(
        { error },
        { status: 403 }
      );
    }

    const { id } = params;

    const { error: medicineError } = await supabase
      .from('medicines')
      .update({ 
        is_active: false,
        updated_at: new Date().toISOString()
      })
      .eq('id', id);

    if (medicineError) {
      console.error('Medicine deletion error:', medicineError);
      return NextResponse.json(
        { error: 'Failed to delete medicine' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      message: 'Medicine deleted successfully'
    });

  } catch (error) {
    console.error('Medicine deletion error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}