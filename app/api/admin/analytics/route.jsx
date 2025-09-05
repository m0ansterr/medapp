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

    // Get analytics data
    const [
      { count: totalUsers },
      { count: totalMedicines },
      { count: totalOrders },
      { data: revenueData },
      { count: totalComments },
      { data: recentOrders },
      { data: topMedicines }
    ] = await Promise.all([
      supabase.from('profiles').select('*', { count: 'exact', head: true }).eq('role', 'user'),
      supabase.from('medicines').select('*', { count: 'exact', head: true }).eq('is_active', true),
      supabase.from('orders').select('*', { count: 'exact', head: true }),
      supabase.from('orders').select('total_amount'),
      supabase.from('reviews').select('*', { count: 'exact', head: true }).eq('is_approved', true),
      supabase
        .from('orders')
        .select(`
          *,
          profiles!inner(email, full_name)
        `)
        .order('created_at', { ascending: false })
        .limit(10),
      supabase
        .from('medicines')
        .select('*')
        .eq('is_active', true)
        .order('total_ratings', { ascending: false })
        .order('average_rating', { ascending: false })
        .limit(5)
    ]);

    const totalRevenue = revenueData?.reduce((sum, order) => sum + (order.total_amount || 0), 0) || 0;
    const avgOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;

    // Transform recent orders
    const transformedRecentOrders = (recentOrders || []).map(order => ({
      _id: order.id,
      orderNumber: order.order_number,
      totalAmount: order.total_amount,
      status: order.status,
      createdAt: order.created_at,
      userId: {
        email: order.profiles?.email,
        profile: {
          fullName: order.profiles?.full_name
        }
      }
    }));

    // Transform top medicines
    const transformedTopMedicines = (topMedicines || []).map(medicine => ({
      _id: medicine.id,
      name: medicine.name,
      price: medicine.price,
      category: medicine.category,
      averageRating: medicine.average_rating || 0,
      totalRatings: medicine.total_ratings || 0,
      images: medicine.images || []
    }));

    return NextResponse.json({
      overview: {
        totalUsers: totalUsers || 0,
        totalMedicines: totalMedicines || 0,
        totalOrders: totalOrders || 0,
        totalRevenue,
        totalComments: totalComments || 0,
        avgOrderValue: Math.round(avgOrderValue * 100) / 100
      },
      recentOrders: transformedRecentOrders,
      topMedicines: transformedTopMedicines
    });

  } catch (error) {
    console.error('Analytics fetch error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}