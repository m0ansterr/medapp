'use client';

import { useState } from 'react';
import { Card, Tabs, Typography, Tag, Collapse, Space, Button, Row, Col, Carousel } from 'antd';
import { 
  ApiOutlined, 
  BookOutlined, 
  CodeOutlined, 
  SafetyOutlined,
  ThunderboltOutlined,
  DatabaseOutlined,
  RocketOutlined
} from '@ant-design/icons';
import { Pill, Shield, Zap, Database, Code, Globe, Lock } from 'lucide-react';

const { Title, Text, Paragraph } = Typography;
const { Panel } = Collapse;

export default function APIDocumentation() {
  const [activeTab, setActiveTab] = useState('overview');

  const features = [
    {
      icon: Shield,
      title: 'Secure Authentication',
      description: 'JWT-based authentication with access and refresh tokens for maximum security',
      color: 'text-green-600'
    },
    {
      icon: Zap,
      title: 'High Performance',
      description: 'Optimized endpoints with intelligent caching and efficient pagination',
      color: 'text-blue-600'
    },
    {
      icon: Database,
      title: 'Reliable Data',
      description: 'Consistent data structure with comprehensive validation and error handling',
      color: 'text-purple-600'
    },
    {
      icon: Globe,
      title: 'RESTful Design',
      description: 'Clean, intuitive API design following REST principles and best practices',
      color: 'text-indigo-600'
    },
    {
      icon: Code,
      title: 'Developer Friendly',
      description: 'Comprehensive documentation with examples and interactive testing',
      color: 'text-pink-600'
    },
    {
      icon: Lock,
      title: 'Enterprise Ready',
      description: 'Rate limiting, monitoring, and enterprise-grade security features',
      color: 'text-red-600'
    }
  ];

  const authEndpoints = [
    {
      method: 'POST',
      endpoint: '/api/auth/register',
      description: 'Register a new user account with email and phone verification',
      body: {
        email: 'string (required) - Valid email address',
        phone: 'string (required) - 10-digit phone number',
        password: 'string (required) - Minimum 6 characters with complexity requirements',
      },
      response: {
        success: {
          message: 'Registration successful',
          user: 'Complete user object with profile data and permissions',
          accessToken: 'JWT access token (10 days expiry)',
          refreshToken: 'JWT refresh token (30 days expiry)',
        },
        error: {
          error: 'Descriptive error message with validation details',
        },
      },
      example: `curl -X POST '/api/auth/register' \\
  -H 'Content-Type: application/json' \\
  -d '{
    "email": "user@example.com",
    "phone": "9876543210",
    "password": "SecurePass123!"
  }'`,
    },
    {
      method: 'POST',
      endpoint: '/api/auth/login',
      description: 'Authenticate user with email and password, returns JWT tokens',
      body: {
        email: 'string (required) - Registered email address',
        password: 'string (required) - User password',
      },
      response: {
        success: {
          message: 'Login successful',
          user: 'User object with profile, role, and preference information',
          accessToken: 'JWT access token (10 days expiry)',
          refreshToken: 'JWT refresh token (30 days expiry)',
        },
      },
      example: `curl -X POST '/api/auth/login' \\
  -H 'Content-Type: application/json' \\
  -d '{
    "email": "user@example.com",
    "password": "SecurePass123!"
  }'`,
    },
  ];

  const medicineEndpoints = [
    {
      method: 'GET',
      endpoint: '/api/medicines',
      description: 'Get paginated list of medicines with advanced filtering, search, and sorting capabilities',
      params: {
        search: 'string (optional) - Full-text search across name, description, composition',
        category: 'string (optional) - Filter by specific medicine category',
        featured: 'boolean (optional) - Get top-rated and featured medicines',
        page: 'number (optional, default: 1) - Page number for pagination',
        limit: 'number (optional, default: 20) - Items per page (max: 100)',
        sort: 'string (optional) - Sort by: newest, oldest, price-low, price-high, rating, popular',
      },
      response: {
        medicines: 'Array of medicine objects with complete details, ratings, and availability',
        pagination: 'Comprehensive pagination metadata (page, limit, total, pages, hasNext, hasPrev)',
      },
      example: `curl '/api/medicines?search=paracetamol&category=Pain%20Relief&page=1&limit=10&sort=rating'`,
    },
    {
      method: 'GET',
      endpoint: '/api/medicines/{id}',
      description: 'Get comprehensive information about a specific medicine including reviews',
      response: {
        medicine: 'Complete medicine object with detailed specifications, stock, and ratings',
        comments: 'Array of approved customer reviews with user information',
        relatedMedicines: 'Suggested similar medicines in the same category',
      },
      example: `curl '/api/medicines/123e4567-e89b-12d3-a456-426614174000'`,
    },
  ];

  const renderEndpoint = (endpoint) => (
    <Card key={endpoint.endpoint} className="supabase-card mb-6 supabase-hover-lift border-0">
      <Space direction="vertical" className="w-full">
        <div className="flex items-center space-x-3 mb-4">
          <Tag
            color={
              endpoint.method === 'GET'
                ? 'blue'
                : endpoint.method === 'POST'
                ? 'green'
                : endpoint.method === 'PUT'
                ? 'orange'
                : 'red'
            }
            className="font-semibold px-3 py-1 supabase-badge"
          >
            {endpoint.method}
          </Tag>
          <Text code className="text-lg font-semibold bg-gray-100 px-4 py-2 rounded-lg">
            {endpoint.endpoint}
          </Text>
        </div>

        <Paragraph className="text-gray-700 text-base leading-relaxed">
          {endpoint.description}
        </Paragraph>

        <Collapse ghost className="supabase-card border border-gray-200">
          <Panel header="Request Details" key="request" className="font-medium">
            {endpoint.params && (
              <div className="mb-4">
                <Text strong className="text-green-600 block mb-2">Query Parameters:</Text>
                <Card className="bg-gray-50 border-0">
                  <pre className="text-sm text-gray-800 whitespace-pre-wrap">
                    {JSON.stringify(endpoint.params, null, 2)}
                  </pre>
                </Card>
              </div>
            )}

            {endpoint.headers && (
              <div className="mb-4">
                <Text strong className="text-green-600 block mb-2">Headers:</Text>
                <Card className="bg-gray-50 border-0">
                  <pre className="text-sm text-gray-800 whitespace-pre-wrap">
                    {JSON.stringify(endpoint.headers, null, 2)}
                  </pre>
                </Card>
              </div>
            )}

            {endpoint.body && (
              <div className="mb-4">
                <Text strong className="text-green-600 block mb-2">Request Body:</Text>
                <Card className="bg-gray-50 border-0">
                  <pre className="text-sm text-gray-800 whitespace-pre-wrap">
                    {JSON.stringify(endpoint.body, null, 2)}
                  </pre>
                </Card>
              </div>
            )}
          </Panel>

          <Panel header="Response Format" key="response" className="font-medium">
            <Text strong className="text-green-600 block mb-2">Response Structure:</Text>
            <Card className="bg-gray-50 border-0">
              <pre className="text-sm text-gray-800 whitespace-pre-wrap">
                {JSON.stringify(endpoint.response, null, 2)}
              </pre>
            </Card>
          </Panel>

          {endpoint.example && (
            <Panel header="Example Request" key="example" className="font-medium">
              <Text strong className="text-green-600 block mb-2">cURL Example:</Text>
              <Card className="bg-gray-900 border-0">
                <pre className="text-green-400 text-sm overflow-x-auto whitespace-pre-wrap">
                  {endpoint.example}
                </pre>
              </Card>
            </Panel>
          )}
        </Collapse>
      </Space>
    </Card>
  );

  const tabItems = [
    {
      key: 'overview',
      label: 'Overview',
      icon: <ApiOutlined />,
      children: (
        <div>
          <Title level={2} className="supabase-text-gradient mb-8">
            MediStore API Overview
          </Title>
          
          {/* Feature Carousel */}
          <Card className="supabase-card border-0 mb-8 overflow-hidden">
            <Carousel autoplay className="supabase-carousel">
              {features.map((feature, index) => (
                <div key={index}>
                  <div className="text-center p-12 supabase-gradient-light-bg">
                    <div className="supabase-feature-icon w-16 h-16 mx-auto mb-6">
                      <feature.icon className="h-8 w-8" />
                    </div>
                    <Title level={3} className="mb-4">{feature.title}</Title>
                    <Paragraph className="supabase-text-large max-w-2xl mx-auto">
                      {feature.description}
                    </Paragraph>
                  </div>
                </div>
              ))}
            </Carousel>
          </Card>

          <Row gutter={[24, 24]} className="mb-8">
            {features.map((feature, index) => (
              <Col xs={12} md={8} lg={4} key={index}>
                <Card className="supabase-card supabase-hover-lift text-center border-0 h-full">
                  <div className="supabase-feature-icon w-12 h-12 mx-auto mb-4">
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <Title level={5} className="mb-2">{feature.title}</Title>
                  <Text className="text-gray-600 text-sm">{feature.description}</Text>
                </Card>
              </Col>
            ))}
          </Row>

          <Row gutter={[24, 24]}>
            <Col xs={24} md={12}>
              <Card className="supabase-card border-0 h-full">
                <Title level={3} className="mb-4">Base URL</Title>
                <Card className="bg-gray-50 border-0">
                  <Text code className="text-lg supabase-text-gradient">
                    https://your-domain.com
                  </Text>
                </Card>
                
                <Title level={4} className="mt-6 mb-4">Authentication</Title>
                <Paragraph>
                  MediStore API uses JWT (JSON Web Tokens) for secure authentication. After successful 
                  login or registration, you'll receive an access token (valid for 10 days) and a 
                  refresh token (valid for 30 days).
                </Paragraph>
                
                <Card className="bg-gray-900 border-0 mt-4">
                  <Text code className="text-green-400">
                    Authorization: Bearer your_access_token_here
                  </Text>
                </Card>
              </Card>
            </Col>
            
            <Col xs={24} md={12}>
              <Card className="supabase-card border-0 h-full">
                <Title level={3} className="mb-4">Rate Limiting</Title>
                <Paragraph>
                  API requests are intelligently rate-limited to ensure optimal performance:
                </Paragraph>
                
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                    <Text className="font-medium">Public endpoints</Text>
                    <Tag color="blue" className="supabase-badge">100/min</Tag>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                    <Text className="font-medium">Authenticated endpoints</Text>
                    <Tag color="green" className="supabase-badge">1,000/min</Tag>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
                    <Text className="font-medium">Admin endpoints</Text>
                    <Tag color="purple" className="supabase-badge">5,000/min</Tag>
                  </div>
                </div>
              </Card>
            </Col>
          </Row>
        </div>
      ),
    },
    {
      key: 'auth',
      label: 'Authentication',
      icon: <SafetyOutlined />,
      children: (
        <div>
          <Title level={3} className="supabase-text-gradient mb-6">Authentication Endpoints</Title>
          <Card className="supabase-card border border-green-200 bg-green-50 mb-8">
            <div className="flex items-center space-x-3">
              <Shield className="h-6 w-6 text-green-600" />
              <div>
                <Title level={5} className="mb-1 text-green-800">Secure Authentication System</Title>
                <Text className="text-green-700">
                  Enterprise-grade security with JWT tokens, automatic refresh, and comprehensive validation.
                  Access tokens expire in 10 days, refresh tokens in 30 days.
                </Text>
              </div>
            </div>
          </Card>
          {authEndpoints.map(renderEndpoint)}
        </div>
      ),
    },
    {
      key: 'medicines',
      label: 'Medicines',
      icon: <BookOutlined />,
      children: (
        <div>
          <Title level={3} className="supabase-text-gradient mb-6">Medicine Endpoints</Title>
          <Card className="supabase-card border border-blue-200 bg-blue-50 mb-8">
            <div className="flex items-center space-x-3">
              <Pill className="h-6 w-6 text-blue-600" />
              <div>
                <Title level={5} className="mb-1 text-blue-800">Comprehensive Medicine Catalog</Title>
                <Text className="text-blue-700">
                  Browse medicines with advanced filtering, search capabilities, and detailed product information.
                  Supports pagination, sorting, and real-time inventory management.
                </Text>
              </div>
            </div>
          </Card>
          {medicineEndpoints.map(renderEndpoint)}
        </div>
      ),
    },
  ];

  return (
    <div className="min-h-screen supabase-gradient-light-bg">
      <div className="supabase-container py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-8">
            <div className="supabase-card p-8 border-0">
              <div className="supabase-feature-icon w-20 h-20 mx-auto mb-0">
                <Pill className="h-10 w-10" />
              </div>
            </div>
          </div>
          
          <Title level={1} className="supabase-heading-1 mb-6">
            MediStore API Documentation
          </Title>
          
          <Paragraph className="supabase-text-large max-w-4xl mx-auto mb-8">
            Complete API reference for the MediStore eCommerce platform. 
            Build powerful healthcare applications with our robust, secure, and scalable REST API.
          </Paragraph>

          <Space size="large" wrap className="justify-center">
            <Button 
              type="primary" 
              size="large"
              icon={<RocketOutlined />}
              className="btn-supabase supabase-hover-lift"
            >
              Get Started
            </Button>
            <Button 
              size="large"
              icon={<CodeOutlined />}
              className="btn-supabase-outline supabase-hover-lift"
            >
              View Examples
            </Button>
          </Space>
        </div>

        {/* Main Documentation */}
        <Card className="supabase-card border-0 overflow-hidden">
          <Tabs
            activeKey={activeTab}
            onChange={setActiveTab}
            items={tabItems}
            size="large"
            className="api-tabs"
          />
        </Card>

        {/* Additional Information */}
        <Row gutter={[24, 24]} className="mt-12">
          <Col xs={24} md={12}>
            <Card className="supabase-card supabase-hover-lift border-0 h-full">
              <Title level={3} className="flex items-center mb-6">
                <ThunderboltOutlined className="text-green-600 mr-2" />
                Quick Start Guide
              </Title>
              
              <Collapse className="supabase-card border border-gray-200">
                <Panel header="Getting Started" key="1" className="font-medium">
                  <Space direction="vertical" className="w-full">
                    <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
                      <div className="w-6 h-6 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-bold">1</div>
                      <Text><strong>Register:</strong> Create an account using the registration endpoint</Text>
                    </div>
                    <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
                      <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">2</div>
                      <Text><strong>Authenticate:</strong> Store the received JWT tokens securely</Text>
                    </div>
                    <div className="flex items-center space-x-3 p-3 bg-purple-50 rounded-lg">
                      <div className="w-6 h-6 bg-purple-600 text-white rounded-full flex items-center justify-center text-sm font-bold">3</div>
                      <Text><strong>Make Requests:</strong> Include the access token in Authorization headers</Text>
                    </div>
                    <div className="flex items-center space-x-3 p-3 bg-yellow-50 rounded-lg">
                      <div className="w-6 h-6 bg-yellow-600 text-white rounded-full flex items-center justify-center text-sm font-bold">4</div>
                      <Text><strong>Handle Refresh:</strong> Automatically refresh tokens when they expire</Text>
                    </div>
                  </Space>
                </Panel>
                
                <Panel header="Error Handling" key="2" className="font-medium">
                  <Space direction="vertical" className="w-full">
                    <div className="p-3 border-l-4 border-red-500 bg-red-50">
                      <Text><strong>400 Bad Request:</strong> Invalid request data or validation errors</Text>
                    </div>
                    <div className="p-3 border-l-4 border-yellow-500 bg-yellow-50">
                      <Text><strong>401 Unauthorized:</strong> Invalid or expired authentication token</Text>
                    </div>
                    <div className="p-3 border-l-4 border-orange-500 bg-orange-50">
                      <Text><strong>403 Forbidden:</strong> Insufficient permissions for the requested resource</Text>
                    </div>
                    <div className="p-3 border-l-4 border-blue-500 bg-blue-50">
                      <Text><strong>404 Not Found:</strong> Requested resource does not exist</Text>
                    </div>
                    <div className="p-3 border-l-4 border-gray-500 bg-gray-50">
                      <Text><strong>500 Internal Server Error:</strong> Server-side error occurred</Text>
                    </div>
                  </Space>
                </Panel>
              </Collapse>
            </Card>
          </Col>
          
          <Col xs={24} md={12}>
            <Card className="supabase-card supabase-hover-lift border-0 h-full">
              <Title level={3} className="flex items-center mb-6">
                <SafetyOutlined className="text-green-600 mr-2" />
                Security Features
              </Title>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-3 p-4 supabase-gradient-light-bg rounded-lg">
                  <Shield className="h-5 w-5 text-green-600" />
                  <div>
                    <Text className="font-medium block">JWT Authentication</Text>
                    <Text className="text-gray-600 text-sm">Secure token-based authentication system</Text>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3 p-4 bg-blue-50 rounded-lg">
                  <Lock className="h-5 w-5 text-blue-600" />
                  <div>
                    <Text className="font-medium block">Role-Based Access</Text>
                    <Text className="text-gray-600 text-sm">Different permission levels for users and admins</Text>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3 p-4 bg-purple-50 rounded-lg">
                  <Database className="h-5 w-5 text-purple-600" />
                  <div>
                    <Text className="font-medium block">Data Validation</Text>
                    <Text className="text-gray-600 text-sm">Comprehensive input validation and sanitization</Text>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3 p-4 bg-yellow-50 rounded-lg">
                  <Zap className="h-5 w-5 text-yellow-600" />
                  <div>
                    <Text className="font-medium block">Rate Limiting</Text>
                    <Text className="text-gray-600 text-sm">Protection against abuse and excessive requests</Text>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3 p-4 bg-green-50 rounded-lg">
                  <Globe className="h-5 w-5 text-green-600" />
                  <div>
                    <Text className="font-medium block">HTTPS Only</Text>
                    <Text className="text-gray-600 text-sm">All API communications encrypted in transit</Text>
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