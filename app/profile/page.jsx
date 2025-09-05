'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { calculateBMI, getBMICategory, getBMIColor } from '@/utils/bmi';
import LoadingSpinner from '@/components/LoadingSpinner';
import { 
  Card,
  Button,
  Form,
  Input,
  Select,
  Typography,
  Row,
  Col,
  Space,
  Divider,
  Tag,
  Progress,
  Avatar,
  Tabs,
  message, 
} from 'antd';
import { 
  User, 
  Mail, 
  Phone, 
  Heart, 
  MapPin, 
  Scale, 
  Ruler, 
  Edit,
  Save,
  X,
  Plus,
  Shield,
  Activity,
  Calendar
} from 'lucide-react';

const { Title, Text } = Typography;
const { TextArea } = Input;
const { Option } = Select;

export default function ProfilePage() {
  const { user, updateProfile, loading: authLoading } = useAuth();
  const router = useRouter();
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [form] = Form.useForm();
  const [bmi, setBmi] = useState(null);

  const commonAllergies = [
    'Penicillin', 'Aspirin', 'Ibuprofen', 'Sulfa drugs', 
    'Latex', 'Shellfish', 'Nuts', 'Dairy', 'None'
  ];

  const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/auth/login');
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    if (user?.profile) {
      const profileData = {
        fullName: user.profile.full_name || '',
        age: user.profile.age || '',
        gender: user.profile.gender || '',
        allergies: user.profile.allergies || [],
        bloodGroup: user.profile.blood_group || '',
        ongoingMedications: user.profile.ongoing_medications || '',
        weight: user.profile.weight || '',
        height: user.profile.height || '',
        phone: user.phone || ''
      };

      form.setFieldsValue(profileData);

      if (user.profile.weight && user.profile.height) {
        setBmi(calculateBMI(user.profile.weight, user.profile.height));
      }
    }
  }, [user, form]);

  const handleFormChange = (changedFields, allFields) => {
    const weight = allFields.find(f => f.name[0] === 'weight')?.value;
    const height = allFields.find(f => f.name[0] === 'height')?.value;
    
    if (weight && height) {
      const calculatedBMI = calculateBMI(parseFloat(weight), parseFloat(height));
      setBmi(calculatedBMI);
    }
  };

  const handleSubmit = async (values) => {
    setLoading(true);

    try {
      const profileData = {
        ...values,
        age: parseInt(values.age),
        weight: parseFloat(values.weight),
        height: parseFloat(values.height),
        bmi: bmi,
        addresses: user.profile?.addresses || []
      };

      const result = await updateProfile(profileData);
      
      if (result.success) {
        setEditing(false);
        message.success('Profile updated successfully!');
      } else {
        message.error(result.error || 'Failed to update profile');
      }
    } catch (error) {
      console.error('Profile update error:', error);
      message.error('Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const getProfileCompleteness = () => {
    if (!user?.profile) return 0;
    const fields = [
      user.profile.full_name,
      user.profile.age,
      user.profile.gender,
      user.profile.blood_group,
      user.profile.weight,
      user.profile.height,
      user.phone
    ];
    const completed = fields.filter(field => field).length;
    return Math.round((completed / fields.length) * 100);
  };

  const tabItems = [
    {
      key: 'overview',
      label: 'Overview',
      icon: <User className="h-4 w-4" />,
    },
    {
      key: 'health',
      label: 'Health Data',
      icon: <Activity className="h-4 w-4" />,
    },
    {
      key: 'addresses',
      label: 'Addresses',
      icon: <MapPin className="h-4 w-4" />,
    },
  ];

  if (authLoading) {
    return (
      <div className="min-h-screen supabase-gradient-light-bg flex items-center justify-center">
        <LoadingSpinner size="lg" tip="Loading profile..." />
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const completeness = getProfileCompleteness();

  return (
    <div className="min-h-screen supabase-gradient-light-bg">
      <div className="supabase-container py-8">
        {/* Profile Header */}
        <Card className="supabase-card border-0 mb-8 overflow-hidden">
          <div className="supabase-gradient-bg p-8 -m-6 mb-6">
            <Row gutter={[24, 24]} align="middle">
              <Col xs={24} sm={8} md={6}>
                <div className="text-center">
                  <Avatar 
                    size={120}
                    icon={<User className="h-12 w-12" />}
                    className="bg-white text-green-600 border-4 border-white shadow-lg"
                  />
                </div>
              </Col>
              
              <Col xs={24} sm={16} md={18}>
                <div className="text-center sm:text-left">
                  <Title level={2} className="text-white mb-2">
                    {user.profile?.full_name || 'Complete Your Profile'}
                  </Title>
                  <Text className="text-green-100 text-lg block mb-4">
                    {user.email}
                  </Text>
                  
                  <div className="mb-4">
                    <Text className="text-green-100 block mb-2">
                      Profile Completeness: {completeness}%
                    </Text>
                    <Progress 
                      percent={completeness} 
                      strokeColor={{
                        '0%': '#ef4444',
                        '50%': '#f59e0b',
                        '100%': '#10b981',
                      }}
                      className="max-w-xs"
                    />
                  </div>

                  <Space wrap>
                    <Button
                      onClick={() => setEditing(!editing)}
                      icon={editing ? <X className="h-4 w-4" /> : <Edit className="h-4 w-4" />}
                      className="bg-white bg-opacity-20 text-white border-white hover:bg-white hover:text-green-600 supabase-hover-lift"
                    >
                      {editing ? 'Cancel' : 'Edit Profile'}
                    </Button>
                    
                    {user.role === 'admin' && (
                      <Button
                        href="/admin"
                        icon={<Shield className="h-4 w-4" />}
                        className="bg-white bg-opacity-20 text-white border-white hover:bg-white hover:text-green-600 supabase-hover-lift"
                      >
                        Admin Dashboard
                      </Button>
                    )}
                  </Space>
                </div>
              </Col>
            </Row>
          </div>

          {/* Profile Content */}
          <Tabs
            activeKey={activeTab}
            onChange={setActiveTab}
            items={tabItems.map(tab => ({
              ...tab,
              children: (
                <div className="mt-6">
                  {tab.key === 'overview' && (
                    <Row gutter={[24, 24]}>
                      <Col xs={24} md={12}>
                        <Card className="supabase-card border-0 h-full">
                          <Title level={4} className="mb-4 flex items-center">
                            <User className="h-5 w-5 mr-2 text-green-600" />
                            Basic Information
                          </Title>
                          
                          {editing ? (
                            <Form
                              form={form}
                              onFinish={handleSubmit}
                              onFieldsChange={handleFormChange}
                              layout="vertical"
                              className="space-y-4"
                            >
                              <Row gutter={[16, 16]}>
                                <Col xs={24} sm={12}>
                                  <Form.Item
                                    name="fullName"
                                    label="Full Name"
                                    rules={[{ required: true, message: 'Please enter your full name' }]}
                                  >
                                    <Input className="supabase-input" />
                                  </Form.Item>
                                </Col>
                                
                                <Col xs={24} sm={12}>
                                  <Form.Item
                                    name="phone"
                                    label="Phone Number"
                                    rules={[{ required: true, message: 'Please enter your phone number' }]}
                                  >
                                    <Input className="supabase-input" />
                                  </Form.Item>
                                </Col>
                                
                                <Col xs={24} sm={12}>
                                  <Form.Item
                                    name="age"
                                    label="Age"
                                    rules={[{ required: true, message: 'Please enter your age' }]}
                                  >
                                    <Input type="number" min="1" max="120" className="supabase-input" />
                                  </Form.Item>
                                </Col>
                                
                                <Col xs={24} sm={12}>
                                  <Form.Item
                                    name="gender"
                                    label="Gender"
                                    rules={[{ required: true, message: 'Please select your gender' }]}
                                  >
                                    <Select className="w-full">
                                      <Option value="male">Male</Option>
                                      <Option value="female">Female</Option>
                                      <Option value="other">Other</Option>
                                    </Select>
                                  </Form.Item>
                                </Col>
                                
                                <Col xs={24} sm={12}>
                                  <Form.Item
                                    name="bloodGroup"
                                    label="Blood Group"
                                    rules={[{ required: true, message: 'Please select your blood group' }]}
                                  >
                                    <Select className="w-full">
                                      {bloodGroups.map(group => (
                                        <Option key={group} value={group}>{group}</Option>
                                      ))}
                                    </Select>
                                  </Form.Item>
                                </Col>
                              </Row>

                              <div className="flex justify-end space-x-4 pt-4">
                                <Button
                                  onClick={() => setEditing(false)}
                                  disabled={loading}
                                  className="supabase-interactive"
                                >
                                  Cancel
                                </Button>
                                <Button
                                  type="primary"
                                  htmlType="submit"
                                  loading={loading}
                                  icon={<Save className="h-4 w-4" />}
                                  className="btn-supabase supabase-hover-lift"
                                >
                                  Save Changes
                                </Button>
                              </div>
                            </Form>
                          ) : (
                            <div className="space-y-4">
                              <div className="flex items-center space-x-3">
                                <User className="h-5 w-5 text-gray-400" />
                                <div>
                                  <Text className="text-sm text-gray-500 block">Full Name</Text>
                                  <Text className="font-medium">{user.profile?.full_name || 'Not provided'}</Text>
                                </div>
                              </div>

                              <div className="flex items-center space-x-3">
                                <Mail className="h-5 w-5 text-gray-400" />
                                <div>
                                  <Text className="text-sm text-gray-500 block">Email</Text>
                                  <Text className="font-medium">{user.email}</Text>
                                </div>
                              </div>

                              <div className="flex items-center space-x-3">
                                <Phone className="h-5 w-5 text-gray-400" />
                                <div>
                                  <Text className="text-sm text-gray-500 block">Phone</Text>
                                  <Text className="font-medium">{user.phone || 'Not provided'}</Text>
                                </div>
                              </div>

                              <div className="flex items-center space-x-3">
                                <Calendar className="h-5 w-5 text-gray-400" />
                                <div>
                                  <Text className="text-sm text-gray-500 block">Age & Gender</Text>
                                  <Text className="font-medium">
                                    {user.profile?.age ? `${user.profile.age} years` : 'Not provided'}
                                    {user.profile?.gender && `, ${user.profile.gender}`}
                                  </Text>
                                </div>
                              </div>
                            </div>
                          )}
                        </Card>
                      </Col>

                      <Col xs={24} md={12}>
                        <Card className="supabase-card border-0 h-full">
                          <Title level={4} className="mb-4 flex items-center">
                            <Activity className="h-5 w-5 mr-2 text-green-600" />
                            Health Metrics
                          </Title>
                          
                          {user.profile?.weight && user.profile?.height ? (
                            <div className="space-y-4">
                              <Row gutter={[16, 16]}>
                                <Col xs={12}>
                                  <div className="text-center p-4 supabase-gradient-light-bg rounded-lg">
                                    <Scale className="h-6 w-6 text-green-600 mx-auto mb-2" />
                                    <Text className="text-sm text-gray-500 block">Weight</Text>
                                    <Title level={4} className="mb-0">{user.profile.weight} kg</Title>
                                  </div>
                                </Col>
                                
                                <Col xs={12}>
                                  <div className="text-center p-4 supabase-gradient-light-bg rounded-lg">
                                    <Ruler className="h-6 w-6 text-green-600 mx-auto mb-2" />
                                    <Text className="text-sm text-gray-500 block">Height</Text>
                                    <Title level={4} className="mb-0">{user.profile.height} cm</Title>
                                  </div>
                                </Col>
                              </Row>

                              {user.profile.bmi && (
                                <Card className="border border-green-200 bg-green-50">
                                  <div className="text-center">
                                    <Title level={4} className={`mb-2 ${getBMIColor(user.profile.bmi)}`}>
                                      BMI: {user.profile.bmi}
                                    </Title>
                                    <div className={`supabase-badge ${
                                      user.profile.bmi < 18.5 ? 'supabase-badge-warning' :
                                      user.profile.bmi < 25 ? 'supabase-badge-success' :
                                      user.profile.bmi < 30 ? 'supabase-badge-warning' : 'supabase-badge-error'
                                    }`}>
                                      {getBMICategory(user.profile.bmi)}
                                    </div>
                                  </div>
                                </Card>
                              )}

                              {user.profile.blood_group && (
                                <div className="text-center p-4 border border-red-200 bg-red-50 rounded-lg">
                                  <Heart className="h-6 w-6 text-red-500 mx-auto mb-2" />
                                  <Text className="text-sm text-gray-500 block">Blood Group</Text>
                                  <Title level={4} className="mb-0 text-red-600">
                                    {user.profile.blood_group}
                                  </Title>
                                </div>
                              )}
                            </div>
                          ) : (
                            <div className="text-center py-8">
                              <Activity className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                              <Text className="text-gray-500">
                                Complete your health metrics to get personalized recommendations
                              </Text>
                            </div>
                          )}
                        </Card>
                      </Col>
                    </Row>
                  )}

                  {tab.key === 'health' && (
                    <Row gutter={[24, 24]}>
                      <Col xs={24} md={12}>
                        <Card className="supabase-card border-0">
                          <Title level={4} className="mb-4 flex items-center">
                            <Heart className="h-5 w-5 mr-2 text-red-500" />
                            Allergies & Medications
                          </Title>
                          
                          <div className="space-y-4">
                            <div>
                              <Text className="font-semibold text-gray-700 block mb-2">Allergies</Text>
                              {user.profile?.allergies && user.profile.allergies.length > 0 ? (
                                <div className="flex flex-wrap gap-2">
                                  {user.profile.allergies.map((allergy, index) => (
                                    <Tag 
                                      key={index} 
                                      color={allergy === 'None' ? 'green' : 'orange'}
                                      className="supabase-badge"
                                    >
                                      {allergy}
                                    </Tag>
                                  ))}
                                </div>
                              ) : (
                                <Text className="text-gray-500">No allergies recorded</Text>
                              )}
                            </div>

                            <Divider />

                            <div>
                              <Text className="font-semibold text-gray-700 block mb-2">Ongoing Medications</Text>
                              <Text className="text-gray-600">
                                {user.profile?.ongoing_medications || 'No ongoing medications'}
                              </Text>
                            </div>
                          </div>
                        </Card>
                      </Col>

                      <Col xs={24} md={12}>
                        <Card className="supabase-card border-0">
                          <Title level={4} className="mb-4">Health Recommendations</Title>
                          
                          <div className="space-y-4">
                            <div className="p-4 supabase-gradient-light-bg rounded-lg">
                              <Text className="font-medium text-green-800 block mb-2">
                                Based on your profile:
                              </Text>
                              <ul className="space-y-2 text-sm text-green-700">
                                <li>• Regular health checkups recommended</li>
                                <li>• Maintain a balanced diet</li>
                                <li>• Stay hydrated and exercise regularly</li>
                              </ul>
                            </div>
                          </div>
                        </Card>
                      </Col>
                    </Row>
                  )}

                  {tab.key === 'addresses' && (
                    <Card className="supabase-card border-0">
                      <div className="flex items-center justify-between mb-6">
                        <Title level={4} className="mb-0 flex items-center">
                          <MapPin className="h-5 w-5 mr-2 text-green-600" />
                          Delivery Addresses
                        </Title>
                        <Button 
                          type="primary" 
                          icon={<Plus className="h-4 w-4" />}
                          className="btn-supabase"
                        >
                          Add Address
                        </Button>
                      </div>

                      {user.profile?.addresses && user.profile.addresses.length > 0 ? (
                        <div className="supabase-grid supabase-grid-2 gap-4">
                          {user.profile.addresses.map((address, index) => (
                            <Card 
                              key={index}
                              className="supabase-card border border-gray-200 supabase-hover-lift"
                            >
                              <div className="flex items-start justify-between">
                                <div className="flex-1">
                                  <div className="supabase-badge supabase-badge-primary mb-3 capitalize">
                                    {address.type}
                                  </div>
                                  <Text className="text-gray-700">
                                    {address.address}
                                  </Text>
                                </div>
                                <Button 
                                  type="text" 
                                  icon={<Edit className="h-4 w-4" />}
                                  className="supabase-interactive"
                                />
                              </div>
                            </Card>
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-8">
                          <MapPin className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                          <Text className="text-gray-500">
                            No addresses added yet. Add your first delivery address.
                          </Text>
                        </div>
                      )}
                    </Card>
                  )}
                </div>
              )
            }))}
          />

          {!user.isProfileComplete && (
            <Card className="border border-yellow-200 bg-yellow-50 mt-6">
              <div className="flex items-center space-x-3">
                <Shield className="h-5 w-5 text-yellow-600" />
                <div>
                  <Text className="font-medium text-yellow-800 block">
                    Complete your profile to unlock all features
                  </Text>
                  <Text className="text-yellow-700 text-sm">
                    Get personalized recommendations and place orders by completing your health profile.
                  </Text>
                </div>
              </div>
            </Card>
          )}
        </Card>
      </div>
    </div>
  );
}