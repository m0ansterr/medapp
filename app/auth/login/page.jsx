'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { Form, Input, Button, Card, Typography, message, Divider, Space, Row, Col } from 'antd';
import {
  EyeInvisibleOutlined,
  EyeTwoTone,
  MailOutlined,
  LockOutlined,
  LoginOutlined,
} from '@ant-design/icons';
import { Pill, Shield, Clock, Truck, Users, Star, CheckCircle } from 'lucide-react';

const { Title, Text } = Typography;

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [loading, setLoading] = useState(false);

  const onFinish = async (values) => {
    setLoading(true);

    const result = await login(values.email, values.password);

    if (result.success) {
      message.success('Welcome back to MediStore!');
      router.push('/');
    } else {
      message.error(result.error || 'Login failed');
    }

    setLoading(false);
  };

  const features = [
    { icon: Shield, text: 'Secure and encrypted transactions', color: 'text-green-600' },
    { icon: Clock, text: '24/7 access to your health records', color: 'text-blue-600' },
    { icon: Truck, text: 'Fast delivery to your doorstep', color: 'text-purple-600' },
    { icon: Users, text: 'Join 50,000+ satisfied customers', color: 'text-indigo-600' },
  ];

  const stats = [
    { number: '50K+', label: 'Happy Customers' },
    { number: '1K+', label: 'Quality Medicines' },
    { number: '99.9%', label: 'Satisfaction Rate' },
    { number: '24/7', label: 'Support Available' },
  ];

  return (
    <div className="min-h-screen supabase-gradient-light-bg">
      <div className="supabase-container py-12">
        <Row gutter={[48, 32]} align="middle" className="min-h-screen">
          {/* Left side - Branding */}
          <Col xs={24} lg={12}>
            <div className="text-center lg:text-left supabase-animate-fade-in">
              <div className="flex items-center justify-center lg:justify-start mb-8">
                <div className="supabase-card p-6 border-0">
                  <div className="supabase-feature-icon w-16 h-16 mb-0 mx-auto lg:mx-0">
                    <Pill className="h-8 w-8" />
                  </div>
                </div>
              </div>
              
              <Title level={1} className="supabase-heading-1 mb-6">
                Welcome Back
              </Title>
              
              <Text className="supabase-text-large mb-8 block max-w-lg">
                Sign in to access your personalized medicine store and continue your health journey 
                with trusted healthcare solutions.
              </Text>

              {/* Stats */}
              <Row gutter={[16, 16]} className="mb-8">
                {stats.map((stat, index) => (
                  <Col xs={12} sm={6} key={index}>
                    <Card className="supabase-card text-center border-0 bg-white/50">
                      <Title level={4} className="supabase-text-gradient mb-1">
                        {stat.number}
                      </Title>
                      <Text className="text-gray-600 text-sm">{stat.label}</Text>
                    </Card>
                  </Col>
                ))}
              </Row>

              {/* Features */}
              <div className="space-y-4">
                {features.map((feature, index) => (
                  <div 
                    key={index} 
                    className="flex items-center space-x-3 supabase-animate-slide-in-right"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="supabase-feature-icon w-10 h-10 mb-0">
                      <feature.icon className="h-5 w-5" />
                    </div>
                    <Text className="text-gray-700">{feature.text}</Text>
                  </div>
                ))}
              </div>
            </div>
          </Col>

          {/* Right side - Login Form */}
          <Col xs={24} lg={12}>
            <Card className="supabase-form border-0 max-w-md mx-auto">
              <div className="p-8">
                <div className="text-center mb-8">
                  <div className="lg:hidden flex justify-center mb-4">
                    <div className="supabase-feature-icon w-12 h-12 mb-0">
                      <Pill className="h-6 w-6" />
                    </div>
                  </div>
                  
                  <Title level={2} className="mb-2">
                    Sign in to your account
                  </Title>
                  <Text type="secondary" className="text-base">
                    Access your personalized medicine store
                  </Text>
                </div>

                <Form
                  name="login"
                  onFinish={onFinish}
                  layout="vertical"
                  size="large"
                  className="space-y-2"
                >
                  <Form.Item
                    name="email"
                    label={<Text className="font-semibold text-gray-700">Email address</Text>}
                    rules={[
                      { required: true, message: 'Please input your email!' },
                      { type: 'email', message: 'Please enter a valid email!' },
                    ]}
                  >
                    <Input
                      prefix={<MailOutlined className="text-green-600" />}
                      placeholder="Enter your email address"
                      autoComplete="email"
                      className="supabase-input"
                    />
                  </Form.Item>

                  <Form.Item
                    name="password"
                    label={<Text className="font-semibold text-gray-700">Password</Text>}
                    rules={[{ required: true, message: 'Please input your password!' }]}
                  >
                    <Input.Password
                      prefix={<LockOutlined className="text-green-600" />}
                      placeholder="Enter your password"
                      iconRender={(visible) =>
                        visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />
                      }
                      autoComplete="current-password"
                      className="supabase-input"
                    />
                  </Form.Item>

                  <Form.Item className="mb-6">
                    <Button
                      type="primary"
                      htmlType="submit"
                      loading={loading}
                      icon={<LoginOutlined />}
                      className="w-full h-12 text-lg font-semibold btn-supabase supabase-hover-lift"
                    >
                      Sign In
                    </Button>
                  </Form.Item>
                </Form>

                <Divider>
                  <Text type="secondary">New to MediStore?</Text>
                </Divider>

                <div className="text-center">
                  <Link href="/auth/register">
                    <Button 
                      type="default" 
                      size="large" 
                      className="w-full btn-supabase-outline supabase-hover-lift"
                    >
                      Create New Account
                    </Button>
                  </Link>
                </div>

                <div className="mt-6 pt-6 border-t border-gray-200">
                  <div className="flex items-center justify-center space-x-2">
                    <Shield className="h-4 w-4 text-green-600" />
                    <Text type="secondary" className="text-sm">
                      Secure login protected by industry-standard encryption
                    </Text>
                  </div>
                </div>
              </div>
            </Card>
          </Col>
        </Row>
      </div>
    </div>
  );
}