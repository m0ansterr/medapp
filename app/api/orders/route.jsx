import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function POST(request) {
  try {
    const { medicines, addressUsed } = await request.json();

    // Get user from session
    const { data: { session }, error: sessionError } = await supabase.auth.getSession();
    
    if (sessionError || !session?.user) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      );
    }

    // Validation
    if (!medicines || !Array.isArray(medicines) || medicines.length === 0) {
      return NextResponse.json(
        { error: 'Medicines are required' },
        { status: 400 }
      );
    }

    if (!addressUsed) {
      return NextResponse.json(
        { error: 'Delivery address is required' },
        { status: 400 }
      );
    }

    // Verify medicines and calculate total
    let totalAmount = 0;
    const orderItems = [];

    for (const item of medicines) {
      const { data: medicine, error } = await supabase
        .from('medicines')
        .select('*')
        .eq('id', item.medicineId)
        .single();

      if (error || !medicine) {
        return NextResponse.json(
          { error: `Medicine not found: ${item.medicineId}` },
          { status: 404 }
        );
      }

      if (medicine.quantity < item.quantity) {
        return NextResponse.json(
          { error: `Insufficient stock for ${medicine.name}` },
          { status: 400 }
        );
      }

      const itemTotal = medicine.price * item.quantity;
      totalAmount += itemTotal;

      orderItems.push({
        medicine_id: medicine.id,
        quantity: item.quantity,
        price: medicine.price
      });

      // Update medicine quantity
      await supabase
        .from('medicines')
        .update({ 
          quantity: medicine.quantity - item.quantity,
          updated_at: new Date().toISOString()
        })
        .eq('id', medicine.id);
    }

    // Create order
    const { data: order, error: orderError } = await supabase
      .from('orders')
      .insert({
        user_id: session.user.id,
        total_amount: totalAmount,
        address_used: addressUsed,
        status: 'confirmed',
        payment_status: 'completed'
      })
      .select()
      .single();

    if (orderError) {
      console.error('Order creation error:', orderError);
      return NextResponse.json(
        { error: 'Failed to create order' },
        { status: 500 }
      );
    }

    // Create order items
    const orderItemsWithOrderId = orderItems.map(item => ({
      ...item,
      order_id: order.id
    }));

    const { error: itemsError } = await supabase
      .from('order_items')
      .insert(orderItemsWithOrderId);

    if (itemsError) {
      console.error('Order items creation error:', itemsError);
      return NextResponse.json(
        { error: 'Failed to create order items' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      message: 'Order placed successfully',
      order: {
        _id: order.id,
        orderNumber: order.order_number,
        totalAmount: order.total_amount,
        status: order.status
      }
    });

  } catch (error) {
    console.error('Order creation error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET(request) {
  try {
    // Get user from session
    const { data: { session }, error: sessionError } = await supabase.auth.getSession();
    
    if (sessionError || !session?.user) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      );
    }

    // Get orders with items and medicine details
    const { data: orders, error } = await supabase
      .from('orders')
      .select(`
        *,
        order_items(
          *,
          medicines(name, images)
        )
      `)
      .eq('user_id', session.user.id)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Orders fetch error:', error);
      return NextResponse.json(
        { error: 'Failed to fetch orders' },
        { status: 500 }
      );
    }

    // Transform orders to match expected format
    const transformedOrders = (orders || []).map(order => ({
      _id: order.id,
      orderNumber: order.order_number,
      totalAmount: order.total_amount,
      addressUsed: order.address_used,
      status: order.status,
      paymentStatus: order.payment_status,
      createdAt: order.created_at,
      medicines: order.order_items.map(item => ({
        medicineId: {
          name: item.medicines.name,
          images: item.medicines.images
        },
        quantity: item.quantity,
        price: item.price
      }))
    }));

    return NextResponse.json({ orders: transformedOrders });

  } catch (error) {
    console.error('Orders fetch error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}