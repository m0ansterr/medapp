'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { Form, Input, Button, Card, Typography, message, Space, Row, Col, Progress, Divider } from 'antd';
import {
  EyeInvisibleOutlined,
  EyeTwoTone,
  MailOutlined,
  LockOutlined,
  PhoneOutlined,
  UserAddOutlined,
} from '@ant-design/icons';
import { Pill, Shield, Heart, Users, Star, CheckCircle, Zap, Globe } from 'lucide-react';

const { Title, Text } = Typography;

export default function RegisterPage() {
  const router = useRouter();
  const { register } = useAuth();
  const [loading, setLoading] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(0);

  const calculatePasswordStrength = (password) => {
    let strength = 0;
    if (password.length >= 6) strength += 25;
    if (password.length >= 8) strength += 25;
    if (/[A-Z]/.test(password)) strength += 25;
    if (/[0-9]/.test(password)) strength += 25;
    return strength;
  };

  const onFinish = async (values) => {
    setLoading(true);

    const result = await register(values.email, values.phone, values.password);

    if (result.success) {
      message.success('Registration successful! Welcome to MediStore!');
      router.push('/');
    } else {
      message.error(result.error || 'Registration failed');
    }

    setLoading(false);
  };

  const benefits = [
    { icon: Shield, text: 'Quality assured medicines from certified manufacturers', color: 'text-green-600' },
    { icon: Heart, text: 'Personalized health recommendations based on your profile', color: 'text-red-500' },
    { icon: Users, text: '24/7 customer support and medical consultation', color: 'text-blue-600' },
    { icon: Zap, text: 'Lightning-fast delivery within 2-3 business days', color: 'text-yellow-600' },
    { icon: Globe, text: 'Access to global medicine database and reviews', color: 'text-purple-600' },
    { icon: Star, text: 'Exclusive member discounts and loyalty rewards', color: 'text-indigo-600' },
  ];

  const testimonials = [
    {
      text: "MediStore changed how I manage my family's health. Reliable and trustworthy!",
      author: "Sarah M.",
      rating: 5
    },
    {
      text: "Fast delivery and genuine medicines. Highly recommended for everyone.",
      author: "Dr. James K.",
      rating: 5
    }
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
                Join MediStore Family
              </Title>
              
              <Text className="supabase-text-large mb-8 block max-w-lg">
                Your trusted partner for quality generic medicines. Join thousands of satisfied 
                customers and start your journey to better health today.
              </Text>

              {/* Benefits Grid */}
              <div className="supabase-grid supabase-grid-2 gap-4 mb-8">
                {benefits.map((benefit, index) => (
                  <div 
                    key={index}
                    className="flex items-start space-x-3 p-4 supabase-card border-0 bg-white/50 supabase-animate-slide-in-right"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="supabase-feature-icon w-8 h-8 mb-0 flex-shrink-0">
                      <benefit.icon className="h-4 w-4" />
                    </div>
                    <Text className="text-gray-700 text-sm leading-relaxed">
                      {benefit.text}
                    </Text>
                  </div>
                ))}
              </div>

              {/* Testimonials */}
              <div className="space-y-4">
                {testimonials.map((testimonial, index) => (
                  <Card 
                    key={index}
                    className="supabase-card border-0 bg-white/70 text-left"
                  >
                    <div className="flex items-center mb-2">
                      {Array.from({ length: testimonial.rating }, (_, i) => (
                        <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                      ))}
                    </div>
                    <Text className="text-gray-700 italic mb-2 block">
                      "{testimonial.text}"
                    </Text>
                    <Text className="text-gray-600 font-medium">
                      — {testimonial.author}
                    </Text>
                  </Card>
                ))}
              </div>
            </div>
          </Col>

          {/* Right side - Registration Form */}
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
                    Create your account
                  </Title>
                  <Text type="secondary" className="text-base">
                    Start your journey to better health
                  </Text>
                </div>

                <Form
                  name="register"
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
                    name="phone"
                    label={<Text className="font-semibold text-gray-700">Phone Number</Text>}
                    rules={[
                      { required: true, message: 'Please input your phone number!' },
                      {
                        pattern: /^[0-9]{10}$/,
                        message: 'Please enter a valid 10-digit phone number!',
                      },
                    ]}
                  >
                    <Input
                      prefix={<PhoneOutlined className="text-green-600" />}
                      placeholder="Enter 10-digit phone number"
                      autoComplete="tel"
                      className="supabase-input"
                    />
                  </Form.Item>

                  <Form.Item
                    name="password"
                    label={<Text className="font-semibold text-gray-700">Password</Text>}
                    rules={[
                      { required: true, message: 'Please input your password!' },
                      {
                        min: 6,
                        message: 'Password must be at least 6 characters long!',
                      },
                    ]}
                  >
                    <Input.Password
                      prefix={<LockOutlined className="text-green-600" />}
                      placeholder="Create a strong password"
                      iconRender={(visible) =>
                        visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />
                      }
                      autoComplete="new-password"
                      className="supabase-input"
                      onChange={(e) => setPasswordStrength(calculatePasswordStrength(e.target.value))}
                    />
                  </Form.Item>

                  {/* Password Strength Indicator */}
                  {passwordStrength > 0 && (
                    <div className="mb-4">
                      <Progress
                        percent={passwordStrength}
                        size="small"
                        strokeColor={{
                          '0%': '#ef4444',
                          '50%': '#f59e0b',
                          '100%': '#10b981',
                        }}
                        showInfo={false}
                      />
                      <Text className="text-xs text-gray-500">
                        Password strength: {
                          passwordStrength < 50 ? 'Weak' :
                          passwordStrength < 75 ? 'Medium' : 'Strong'
                        }
                      </Text>
                    </div>
                  )}

                  <Form.Item
                    name="confirmPassword"
                    label={<Text className="font-semibold text-gray-700">Confirm Password</Text>}
                    dependencies={['password']}
                    rules={[
                      { required: true, message: 'Please confirm your password!' },
                      ({ getFieldValue }) => ({
                        validator(_, value) {
                          if (!value || getFieldValue('password') === value) {
                            return Promise.resolve();
                          }
                          return Promise.reject(new Error('Passwords do not match!'));
                        },
                      }),
                    ]}
                  >
                    <Input.Password
                      prefix={<LockOutlined className="text-green-600" />}
                      placeholder="Confirm your password"
                      iconRender={(visible) =>
                        visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />
                      }
                      autoComplete="new-password"
                      className="supabase-input"
                    />
                  </Form.Item>

                  <Form.Item className="mb-6">
                    <Button
                      type="primary"
                      htmlType="submit"
                      loading={loading}
                      icon={<UserAddOutlined />}
                      className="w-full h-12 text-lg font-semibold btn-supabase supabase-hover-lift"
                    >
                      Create Account
                    </Button>
                  </Form.Item>
                </Form>

                <Divider>
                  <Text type="secondary">Already have an account?</Text>
                </Divider>

                <div className="text-center">
                  <Link href="/auth/login">
                    <Button 
                      type="default" 
                      size="large" 
                      className="w-full btn-supabase-outline supabase-hover-lift"
                    >
                      Sign In Here
                    </Button>
                  </Link>
                </div>

                <div className="mt-6 pt-6 border-t border-gray-200">
                  <div className="flex items-center justify-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <Text type="secondary" className="text-sm text-center">
                      By creating an account, you agree to our Terms of Service and Privacy Policy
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