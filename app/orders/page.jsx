'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import LoadingSpinner from '@/components/LoadingSpinner';
import { 
  Card,
  Typography,
  Row,
  Col,
  Timeline,
  Tag,
  Button,
  Space,
  Empty,
  Tabs,
  Statistic
} from 'antd';
import { 
  ShoppingBag, 
  Package, 
  Truck, 
  CheckCircle, 
  Clock, 
  Pill, 
  MapPin,
  Calendar,
  DollarSign,
  Eye
} from 'lucide-react';

const { Title, Text } = Typography;

export default function OrdersPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('all');

  useEffect(() => {
    if (!authLoading) {
      if (!user) {
        router.push('/auth/login');
        return;
      }
      fetchOrders();
    }
  }, [user, authLoading, router]);

  const fetchOrders = async () => {
    try {
      const token = localStorage.getItem('accessToken');
      const response = await fetch('/api/orders', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setOrders(data.orders || []);
      }
    } catch (error) {
      console.error('Failed to fetch orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending':
        return <Clock className="h-5 w-5 text-yellow-500" />;
      case 'confirmed':
        return <Package className="h-5 w-5 text-blue-500" />;
      case 'shipped':
        return <Truck className="h-5 w-5 text-purple-500" />;
      case 'delivered':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      default:
        return <Clock className="h-5 w-5 text-gray-500" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'warning';
      case 'confirmed':
        return 'processing';
      case 'shipped':
        return 'purple';
      case 'delivered':
        return 'success';
      case 'cancelled':
        return 'error';
      default:
        return 'default';
    }
  };

  const getOrdersByStatus = (status) => {
    if (status === 'all') return orders;
    return orders.filter(order => order.status === status);
  };

  const orderStats = {
    total: orders.length,
    pending: orders.filter(o => o.status === 'pending').length,
    confirmed: orders.filter(o => o.status === 'confirmed').length,
    shipped: orders.filter(o => o.status === 'shipped').length,
    delivered: orders.filter(o => o.status === 'delivered').length,
  };

  const tabItems = [
    { key: 'all', label: `All Orders (${orderStats.total})` },
    { key: 'pending', label: `Pending (${orderStats.pending})` },
    { key: 'confirmed', label: `Confirmed (${orderStats.confirmed})` },
    { key: 'shipped', label: `Shipped (${orderStats.shipped})` },
    { key: 'delivered', label: `Delivered (${orderStats.delivered})` },
  ];

  if (authLoading || loading) {
    return (
      <div className="min-h-screen supabase-gradient-light-bg flex items-center justify-center">
        <LoadingSpinner size="lg" tip="Loading your orders..." />
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const filteredOrders = getOrdersByStatus(activeTab);

  if (orders.length === 0) {
    return (
      <div className="min-h-screen supabase-gradient-light-bg flex items-center justify-center">
        <Card className="supabase-card text-center border-0 max-w-md">
          <Empty
            image={<ShoppingBag className="h-16 w-16 text-gray-400 mx-auto" />}
            description={
              <div>
                <Title level={4} className="text-gray-600 mb-2">No orders yet</Title>
                <Text className="text-gray-500">Start shopping to see your orders here</Text>
              </div>
            }
          >
            <Button
              type="primary"
              onClick={() => router.push('/medicines')}
              className="btn-supabase"
            >
              Browse Medicines
            </Button>
          </Empty>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen supabase-gradient-light-bg">
      <div className="supabase-container py-8">
        <Title level={1} className="supabase-heading-2 mb-8">My Orders</Title>

        {/* Order Statistics */}
        <Row gutter={[24, 24]} className="mb-8">
          <Col xs={12} sm={6}>
            <Card className="supabase-card text-center border-0">
              <Statistic
                title="Total Orders"
                value={orderStats.total}
                valueStyle={{ color: 'var(--supabase-brand)' }}
                prefix={<ShoppingBag className="h-4 w-4" />}
              />
            </Card>
          </Col>
          <Col xs={12} sm={6}>
            <Card className="supabase-card text-center border-0">
              <Statistic
                title="Delivered"
                value={orderStats.delivered}
                valueStyle={{ color: '#10b981' }}
                prefix={<CheckCircle className="h-4 w-4" />}
              />
            </Card>
          </Col>
          <Col xs={12} sm={6}>
            <Card className="supabase-card text-center border-0">
              <Statistic
                title="In Transit"
                value={orderStats.shipped}
                valueStyle={{ color: '#8b5cf6' }}
                prefix={<Truck className="h-4 w-4" />}
              />
            </Card>
          </Col>
          <Col xs={12} sm={6}>
            <Card className="supabase-card text-center border-0">
              <Statistic
                title="Processing"
                value={orderStats.pending + orderStats.confirmed}
                valueStyle={{ color: '#f59e0b' }}
                prefix={<Package className="h-4 w-4" />}
              />
            </Card>
          </Col>
        </Row>

        {/* Orders List */}
        <Card className="supabase-card border-0">
          <Tabs
            activeKey={activeTab}
            onChange={setActiveTab}
            items={tabItems}
            className="mb-6"
          />

          <div className="space-y-6">
            {filteredOrders.length > 0 ? (
              filteredOrders.map((order, index) => (
                <Card 
                  key={order._id} 
                  className="supabase-card border border-gray-200 overflow-hidden supabase-animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {/* Order Header */}
                  <div className="supabase-gradient-light-bg p-6 -m-6 mb-6">
                    <Row gutter={[16, 16]} align="middle">
                      <Col xs={24} sm={12} md={8}>
                        <div>
                          <Title level={5} className="mb-1">
                            Order #{order.orderNumber}
                          </Title>
                          <Text className="text-gray-600 flex items-center">
                            <Calendar className="h-4 w-4 mr-1" />
                            {new Date(order.createdAt).toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric'
                            })}
                          </Text>
                        </div>
                      </Col>
                      
                      <Col xs={24} sm={12} md={8}>
                        <div className="text-center sm:text-left">
                          <Tag 
                            color={getStatusColor(order.status)}
                            icon={getStatusIcon(order.status)}
                            className="supabase-badge font-medium"
                          >
                            {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                          </Tag>
                        </div>
                      </Col>
                      
                      <Col xs={24} sm={24} md={8}>
                        <div className="text-center md:text-right">
                          <Title level={4} className="supabase-text-gradient mb-1">
                            ₹{order.totalAmount}
                          </Title>
                          <Text className="text-gray-600">
                            {order.medicines.length} items
                          </Text>
                        </div>
                      </Col>
                    </Row>
                  </div>

                  {/* Order Items */}
                  <div className="space-y-4 mb-6">
                    {order.medicines.map((item, itemIndex) => (
                      <Row key={itemIndex} gutter={[16, 16]} align="middle">
                        <Col xs={6} sm={4} md={3}>
                          <div className="supabase-image-container h-16 w-full">
                            {item.medicineId.images && item.medicineId.images.length > 0 ? (
                              <img
                                src={item.medicineId.images[0]}
                                alt={item.medicineId.name}
                                className="supabase-image w-full h-full object-cover rounded-lg"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center supabase-gradient-light-bg rounded-lg">
                                <Pill className="h-6 w-6 text-green-400" />
                              </div>
                            )}
                          </div>
                        </Col>

                        <Col xs={18} sm={20} md={21}>
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                            <div className="flex-1 mb-2 sm:mb-0">
                              <Title level={5} className="mb-1">{item.medicineId.name}</Title>
                              <Text className="text-gray-600">Quantity: {item.quantity}</Text>
                            </div>

                            <div className="text-right">
                              <Text className="font-semibold text-lg">
                                ₹{(item.price * item.quantity).toFixed(2)}
                              </Text>
                              <Text className="text-sm text-gray-500 block">
                                ₹{item.price} each
                              </Text>
                            </div>
                          </div>
                        </Col>
                      </Row>
                    ))}
                  </div>

                  {/* Delivery Address */}
                  <div className="pt-4 border-t border-gray-200">
                    <div className="flex items-start space-x-3">
                      <MapPin className="h-5 w-5 text-gray-400 mt-0.5" />
                      <div className="flex-1">
                        <Text className="font-medium text-gray-700 block">Delivery Address</Text>
                        <Text className="text-gray-600">{order.addressUsed}</Text>
                      </div>
                      
                      <Button 
                        type="primary" 
                        icon={<Eye className="h-4 w-4" />}
                        className="btn-supabase"
                      >
                        Track Order
                      </Button>
                    </div>
                  </div>

                  {/* Order Timeline */}
                  <div className="mt-6 pt-4 border-t border-gray-200">
                    <Timeline
                      items={[
                        {
                          color: 'green',
                          children: (
                            <div>
                              <Text className="font-medium">Order Placed</Text>
                              <Text className="text-gray-500 block text-sm">
                                {new Date(order.createdAt).toLocaleString()}
                              </Text>
                            </div>
                          ),
                        },
                        ...(order.status !== 'pending' ? [{
                          color: order.status === 'confirmed' ? 'blue' : 'green',
                          children: (
                            <div>
                              <Text className="font-medium">Order Confirmed</Text>
                              <Text className="text-gray-500 block text-sm">
                                Your order has been confirmed and is being prepared
                              </Text>
                            </div>
                          ),
                        }] : []),
                        ...(order.status === 'shipped' || order.status === 'delivered' ? [{
                          color: order.status === 'shipped' ? 'purple' : 'green',
                          children: (
                            <div>
                              <Text className="font-medium">Order Shipped</Text>
                              <Text className="text-gray-500 block text-sm">
                                Your order is on the way
                              </Text>
                            </div>
                          ),
                        }] : []),
                        ...(order.status === 'delivered' ? [{
                          color: 'green',
                          children: (
                            <div>
                              <Text className="font-medium">Order Delivered</Text>
                              <Text className="text-gray-500 block text-sm">
                                Your order has been successfully delivered
                              </Text>
                            </div>
                          ),
                        }] : []),
                      ]}
                    />
                  </div>
                </Card>
              ))
            ) : (
              <div className="text-center py-12">
                <Empty
                  image={<ShoppingBag className="h-16 w-16 text-gray-400 mx-auto" />}
                  description={
                    <div>
                      <Title level={4} className="text-gray-600 mb-2">
                        No {activeTab === 'all' ? '' : activeTab} orders found
                      </Title>
                      <Text className="text-gray-500">
                        {activeTab === 'all' 
                          ? 'Start shopping to see your orders here'
                          : `You don't have any ${activeTab} orders`
                        }
                      </Text>
                    </div>
                  }
                >
                  <Button
                    type="primary"
                    onClick={() => router.push('/medicines')}
                    className="btn-supabase"
                  >
                    Browse Medicines
                  </Button>
                </Empty>
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}