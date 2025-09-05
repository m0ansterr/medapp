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
  Statistic,
  Table,
  Tag,
  Button,
  Space,
  Progress,
  Carousel
} from 'antd';
import { 
  Users, 
  Pill, 
  ShoppingBag, 
  DollarSign, 
  MessageCircle, 
  TrendingUp,
  BarChart3,
  Calendar,
  Eye,
  Edit,
  ArrowUp,
  ArrowDown
} from 'lucide-react';

const { Title, Text } = Typography;

export default function AdminDashboard() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading) {
      if (!user) {
        router.push('/auth/login');
        return;
      }
      
      if (user.role !== 'admin') {
        router.push('/');
        return;
      }

      fetchAnalytics();
    }
  }, [user, authLoading, router]);

  const fetchAnalytics = async () => {
    try {
      const token = localStorage.getItem('accessToken');
      const response = await fetch('/api/admin/analytics', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setAnalytics(data);
      }
    } catch (error) {
      console.error('Failed to fetch analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen supabase-gradient-light-bg flex items-center justify-center">
        <LoadingSpinner size="lg" tip="Loading admin dashboard..." />
      </div>
    );
  }

  if (!user || user.role !== 'admin') {
    return null;
  }

  const statCards = [
    {
      title: 'Total Users',
      value: analytics?.overview?.totalUsers || 0,
      icon: Users,
      color: 'text-blue-600',
      change: '+12%',
      trend: 'up'
    },
    {
      title: 'Total Medicines',
      value: analytics?.overview?.totalMedicines || 0,
      icon: Pill,
      color: 'text-green-600',
      change: '+5%',
      trend: 'up'
    },
    {
      title: 'Total Orders',
      value: analytics?.overview?.totalOrders || 0,
      icon: ShoppingBag,
      color: 'text-purple-600',
      change: '+18%',
      trend: 'up'
    },
    {
      title: 'Total Revenue',
      value: `₹${analytics?.overview?.totalRevenue?.toLocaleString() || 0}`,
      icon: DollarSign,
      color: 'text-yellow-600',
      change: '+25%',
      trend: 'up'
    },
    {
      title: 'Total Reviews',
      value: analytics?.overview?.totalComments || 0,
      icon: MessageCircle,
      color: 'text-indigo-600',
      change: '+8%',
      trend: 'up'
    },
    {
      title: 'Avg Order Value',
      value: `₹${analytics?.overview?.avgOrderValue || 0}`,
      icon: TrendingUp,
      color: 'text-pink-600',
      change: '+3%',
      trend: 'up'
    }
  ];

  const quickActions = [
    {
      title: 'Manage Medicines',
      description: 'Add, edit, or remove medicines from catalog',
      icon: Pill,
      color: 'text-blue-600',
      href: '/admin/medicines',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'View Users',
      description: 'Manage user accounts and profiles',
      icon: Users,
      color: 'text-green-600',
      href: '/admin/users',
      bgColor: 'bg-green-50'
    },
    {
      title: 'View Orders',
      description: 'Track and manage customer orders',
      icon: ShoppingBag,
      color: 'text-purple-600',
      href: '/admin/orders',
      bgColor: 'bg-purple-50'
    },
    {
      title: 'Moderate Reviews',
      description: 'Review and moderate customer feedback',
      icon: MessageCircle,
      color: 'text-indigo-600',
      href: '/admin/comments',
      bgColor: 'bg-indigo-50'
    },
  ];

  const orderColumns = [
    {
      title: 'Order Number',
      dataIndex: 'orderNumber',
      key: 'orderNumber',
      render: (text) => <Text className="font-medium">{text}</Text>
    },
    {
      title: 'Customer',
      dataIndex: ['userId'],
      key: 'customer',
      render: (userId) => (
        <Text>{userId?.profile?.fullName || userId?.email || 'Unknown'}</Text>
      )
    },
    {
      title: 'Amount',
      dataIndex: 'totalAmount',
      key: 'amount',
      render: (amount) => (
        <Text className="font-semibold supabase-text-gradient">₹{amount}</Text>
      )
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status) => (
        <Tag color={getStatusColor(status)} className="supabase-badge">
          {status.charAt(0).toUpperCase() + status.slice(1)}
        </Tag>
      )
    },
    {
      title: 'Date',
      dataIndex: 'createdAt',
      key: 'date',
      render: (date) => new Date(date).toLocaleDateString()
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_, record) => (
        <Space>
          <Button 
            type="text" 
            icon={<Eye className="h-4 w-4" />}
            className="supabase-interactive"
          >
            View
          </Button>
          <Button 
            type="text" 
            icon={<Edit className="h-4 w-4" />}
            className="supabase-interactive"
          >
            Edit
          </Button>
        </Space>
      )
    }
  ];

  return (
    <div className="min-h-screen supabase-gradient-light-bg">
      <div className="supabase-container py-8">
        {/* Header */}
        <div className="mb-8">
          <Title level={1} className="supabase-heading-2 mb-2">
            Admin Dashboard
          </Title>
          <Text className="supabase-text-large">
            Welcome back, {user.profile?.fullName || user.email}
          </Text>
        </div>

        {/* Stats Grid */}
        <Row gutter={[24, 24]} className="mb-8">
          {statCards.map((stat, index) => (
            <Col xs={12} sm={8} lg={4} key={index}>
              <Card className="supabase-card supabase-hover-lift border-0 text-center">
                <div className="supabase-feature-icon w-12 h-12 mb-4 mx-auto">
                  <stat.icon className="h-6 w-6" />
                </div>
                
                <Statistic
                  title={stat.title}
                  value={stat.value}
                  valueStyle={{ 
                    color: 'var(--supabase-brand)',
                    fontSize: '1.5rem',
                    fontWeight: 'bold'
                  }}
                />
                
                <div className="flex items-center justify-center mt-2">
                  {stat.trend === 'up' ? (
                    <ArrowUp className="h-3 w-3 text-green-500 mr-1" />
                  ) : (
                    <ArrowDown className="h-3 w-3 text-red-500 mr-1" />
                  )}
                  <Text className={`text-sm ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                    {stat.change} from last month
                  </Text>
                </div>
              </Card>
            </Col>
          ))}
        </Row>

        {/* Quick Actions */}
        <Card className="supabase-card border-0 mb-8">
          <Title level={3} className="mb-6">Quick Actions</Title>
          
          <Row gutter={[24, 24]}>
            {quickActions.map((action, index) => (
              <Col xs={12} sm={6} key={index}>
                <Button
                  onClick={() => router.push(action.href)}
                  className="w-full h-auto p-6 text-left supabase-card border border-gray-200 supabase-hover-lift"
                  style={{ background: action.bgColor }}
                >
                  <div className="text-center">
                    <action.icon className={`h-8 w-8 ${action.color} mx-auto mb-3`} />
                    <Title level={5} className="mb-2">{action.title}</Title>
                    <Text className="text-gray-600 text-sm">{action.description}</Text>
                  </div>
                </Button>
              </Col>
            ))}
          </Row>
        </Card>

        <Row gutter={[24, 24]}>
          {/* Recent Orders */}
          <Col xs={24} lg={14}>
            <Card className="supabase-card border-0">
              <Title level={3} className="mb-6 flex items-center">
                <Calendar className="h-5 w-5 mr-2 text-green-600" />
                Recent Orders
              </Title>
              
              {analytics?.recentOrders?.length > 0 ? (
                <Table
                  dataSource={analytics.recentOrders}
                  columns={orderColumns}
                  pagination={{ pageSize: 5 }}
                  className="supabase-table"
                  rowKey="_id"
                />
              ) : (
                <div className="text-center py-8">
                  <ShoppingBag className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <Text className="text-gray-500">No recent orders</Text>
                </div>
              )}
            </Card>
          </Col>

          {/* Top Medicines */}
          <Col xs={24} lg={10}>
            <Card className="supabase-card border-0">
              <Title level={3} className="mb-6 flex items-center">
                <BarChart3 className="h-5 w-5 mr-2 text-green-600" />
                Top Rated Medicines
              </Title>
              
              {analytics?.topMedicines?.length > 0 ? (
                <div className="space-y-4">
                  {analytics.topMedicines.map((medicine, index) => (
                    <Card 
                      key={medicine._id} 
                      className="supabase-card border border-gray-200 supabase-hover-lift"
                      size="small"
                    >
                      <Row gutter={[16, 16]} align="middle">
                        <Col xs={6}>
                          <div className="supabase-image-container h-12 w-full">
                            {medicine.images && medicine.images.length > 0 ? (
                              <img
                                src={medicine.images[0]}
                                alt={medicine.name}
                                className="supabase-image w-full h-full object-cover rounded-lg"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center supabase-gradient-light-bg rounded-lg">
                                <Pill className="h-4 w-4 text-green-400" />
                              </div>
                            )}
                          </div>
                        </Col>
                        
                        <Col xs={18}>
                          <div className="flex justify-between items-start">
                            <div className="flex-1">
                              <Title level={5} className="mb-1 line-clamp-1">
                                {medicine.name}
                              </Title>
                              <div className="flex items-center space-x-2 mb-1">
                                <Text className="text-sm font-medium">
                                  {medicine.averageRating?.toFixed(1)} ★
                                </Text>
                                <Text className="text-sm text-gray-500">
                                  ({medicine.totalRatings} reviews)
                                </Text>
                              </div>
                              <div className="supabase-badge supabase-badge-secondary text-xs">
                                {medicine.category}
                              </div>
                            </div>
                            
                            <div className="text-right">
                              <Text className="font-semibold supabase-text-gradient">
                                ₹{medicine.price}
                              </Text>
                            </div>
                          </div>
                        </Col>
                      </Row>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Pill className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <Text className="text-gray-500">No medicines data available</Text>
                </div>
              )}
            </Card>
          </Col>
        </Row>
      </div>
    </div>
  );
}