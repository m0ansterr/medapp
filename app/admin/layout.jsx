'use client';

import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import Link from 'next/link';
import { Card, Menu, Typography } from 'antd';
import { 
  DashboardOutlined,
  MedicineBoxOutlined,
  UserOutlined,
  ShoppingCartOutlined,
  MessageOutlined,
  DatabaseOutlined
} from '@ant-design/icons';
import { 
  LayoutDashboard, 
  Pill, 
  Users, 
  ShoppingBag, 
  MessageCircle, 
  Database,
  Settings
} from 'lucide-react';

const { Title } = Typography;

export default function AdminLayout({ children }) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && (!user || user.role !== 'admin')) {
      router.push('/');
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen supabase-gradient-light-bg flex items-center justify-center">
        <div className="supabase-spinner w-8 h-8"></div>
      </div>
    );
  }

  if (!user || user.role !== 'admin') {
    return null;
  }

  const menuItems = [
    {
      key: '/admin',
      icon: <DashboardOutlined />,
      label: <Link href="/admin">Dashboard</Link>,
    },
    {
      key: '/admin/medicines',
      icon: <MedicineBoxOutlined />,
      label: <Link href="/admin/medicines">Medicines</Link>,
    },
    {
      key: '/admin/seed-data',
      icon: <DatabaseOutlined />,
      label: <Link href="/admin/seed-data">Seed Data</Link>,
    },
    {
      key: '/admin/orders',
      icon: <ShoppingCartOutlined />,
      label: <Link href="/admin/orders">Orders</Link>,
    },
    {
      key: '/admin/users',
      icon: <UserOutlined />,
      label: <Link href="/admin/users">Users</Link>,
    },
    {
      key: '/admin/reviews',
      icon: <MessageOutlined />,
      label: <Link href="/admin/reviews">Reviews</Link>,
    },
  ];

  return (
    <div className="min-h-screen supabase-gradient-light-bg">
      <div className="flex">
        {/* Sidebar */}
        <div className="w-64 min-h-screen bg-white shadow-lg">
          <div className="p-6 border-b border-gray-200">
            <Title level={4} className="mb-0 flex items-center">
              <Settings className="h-5 w-5 mr-2 text-green-600" />
              Admin Panel
            </Title>
          </div>
          
          <Menu
            mode="inline"
            selectedKeys={[window.location.pathname]}
            items={menuItems}
            className="border-0 bg-transparent"
            style={{ height: 'calc(100vh - 80px)' }}
          />
        </div>

        {/* Main Content */}
        <div className="flex-1">
          {children}
        </div>
      </div>
    </div>
  );
}