'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';
import { 
  Card, 
  Button, 
  Typography, 
  Row, 
  Col, 
  InputNumber, 
  Space, 
  Divider, 
  Select, 
  Empty,
  Steps,
  Radio
} from 'antd';
import { 
  ShoppingCart, 
  Plus, 
  Minus, 
  Trash2, 
  CreditCard, 
  Pill, 
  ArrowRight,
  Shield,
  Truck,
  CheckCircle
} from 'lucide-react';

const { Title, Text } = Typography;
const { Option } = Select;

export default function CartPage() {
  const router = useRouter();
  const { user } = useAuth();
  const { cartItems, updateQuantity, removeFromCart, getTotalPrice, clearCart } = useCart();
  const [selectedAddress, setSelectedAddress] = useState('');
  const [loading, setLoading] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  const handleQuantityChange = (medicineId, newQuantity) => {
    updateQuantity(medicineId, newQuantity);
  };

  const handleCheckout = async () => {
    if (!user) {
      router.push('/auth/login');
      return;
    }

    if (!user.isProfileComplete) {
      alert('Please complete your profile before placing an order');
      return;
    }

    if (!selectedAddress) {
      alert('Please select a delivery address');
      return;
    }

    setLoading(true);

    try {
      const token = localStorage.getItem('accessToken');
      const orderData = {
        medicines: cartItems.map(item => ({
          medicineId: item._id,
          quantity: item.quantity
        })),
        addressUsed: selectedAddress
      };

      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(orderData)
      });

      if (response.ok) {
        const data = await response.json();
        clearCart();
        router.push('/orders');
      } else {
        const error = await response.json();
        console.error(error.error || 'Failed to place order');
      }
    } catch (error) {
      console.error('Checkout error:', error);
    } finally {
      setLoading(false);
    }
  };

  const steps = [
    {
      title: 'Review Cart',
      description: 'Check your items',
      icon: <ShoppingCart className="h-4 w-4" />
    },
    {
      title: 'Delivery Details',
      description: 'Select address',
      icon: <Truck className="h-4 w-4" />
    },
    {
      title: 'Payment',
      description: 'Complete order',
      icon: <CreditCard className="h-4 w-4" />
    }
  ];

  if (!user) {
    return (
      <div className="min-h-screen supabase-gradient-light-bg flex items-center justify-center">
        <Card className="supabase-card text-center border-0 max-w-md">
          <Empty
            image={<ShoppingCart className="h-16 w-16 text-gray-400 mx-auto" />}
            description={
              <div>
                <Title level={4} className="text-gray-600 mb-2">Please log in</Title>
                <Text className="text-gray-500">You need to be logged in to view your cart</Text>
              </div>
            }
          >
            <Button
              type="primary"
              onClick={() => router.push('/auth/login')}
              className="btn-supabase"
            >
              Log In
            </Button>
          </Empty>
        </Card>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen supabase-gradient-light-bg flex items-center justify-center">
        <Card className="supabase-card text-center border-0 max-w-md">
          <Empty
            image={<ShoppingCart className="h-16 w-16 text-gray-400 mx-auto" />}
            description={
              <div>
                <Title level={4} className="text-gray-600 mb-2">Your cart is empty</Title>
                <Text className="text-gray-500">Add some medicines to get started</Text>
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
        <Title level={1} className="supabase-heading-2 mb-8">Shopping Cart</Title>

        {/* Progress Steps */}
        <Card className="supabase-card mb-8 border-0">
          <Steps
            current={currentStep}
            items={steps}
            className="mb-0"
          />
        </Card>

        <Row gutter={[32, 32]}>
          {/* Cart Items */}
          <Col xs={24} lg={16}>
            <Card className="supabase-card border-0">
              <div className="flex items-center justify-between mb-6">
                <Title level={4} className="mb-0">
                  Cart Items ({cartItems.length})
                </Title>
                <Button 
                  type="text" 
                  danger 
                  onClick={() => clearCart()}
                  className="supabase-interactive"
                >
                  Clear Cart
                </Button>
              </div>

              <div className="space-y-4">
                {cartItems.map((item, index) => (
                  <Card 
                    key={item._id} 
                    className="supabase-card border border-gray-200 supabase-animate-fade-in"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <Row gutter={[16, 16]} align="middle">
                      <Col xs={24} sm={6} md={4}>
                        <div className="supabase-image-container h-20 w-full">
                          {item.images && item.images.length > 0 ? (
                            <img
                              src={item.images[0]}
                              alt={item.name}
                              className="supabase-image w-full h-full object-cover rounded-lg"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center supabase-gradient-light-bg rounded-lg">
                              <Pill className="h-8 w-8 text-green-400" />
                            </div>
                          )}
                        </div>
                      </Col>

                      <Col xs={24} sm={18} md={20}>
                        <div className="flex flex-col md:flex-row md:items-center justify-between">
                          <div className="flex-1 mb-4 md:mb-0">
                            <Title level={5} className="mb-1">{item.name}</Title>
                            <Text className="text-gray-600 block mb-2">₹{item.price} per unit</Text>
                            <div className="supabase-badge supabase-badge-secondary">
                              {item.category}
                            </div>
                          </div>

                          <div className="flex items-center justify-between md:justify-end space-x-4">
                            <div className="flex items-center space-x-2">
                              <Text className="font-medium">Qty:</Text>
                              <InputNumber
                                min={1}
                                max={item.quantity + 10} // Available stock + current cart quantity
                                value={item.quantity}
                                onChange={(value) => handleQuantityChange(item._id, value)}
                                className="w-20"
                              />
                            </div>

                            <div className="text-right">
                              <Text className="font-semibold text-lg supabase-text-gradient">
                                ₹{(item.price * item.quantity).toFixed(2)}
                              </Text>
                              <Button
                                type="text"
                                danger
                                icon={<Trash2 className="h-4 w-4" />}
                                onClick={() => removeFromCart(item._id)}
                                className="block mt-1 supabase-interactive"
                              >
                                Remove
                              </Button>
                            </div>
                          </div>
                        </div>
                      </Col>
                    </Row>
                  </Card>
                ))}
              </div>
            </Card>
          </Col>

          {/* Order Summary */}
          <Col xs={24} lg={8}>
            <div className="sticky top-24 space-y-6">
              {/* Order Summary Card */}
              <Card className="supabase-card border-0">
                <Title level={4} className="mb-4">Order Summary</Title>

                <div className="space-y-3 mb-6">
                  <div className="flex justify-between">
                    <Text className="text-gray-600">Subtotal ({cartItems.length} items)</Text>
                    <Text className="font-medium">₹{getTotalPrice().toFixed(2)}</Text>
                  </div>
                  <div className="flex justify-between">
                    <Text className="text-gray-600">Shipping</Text>
                    <Text className="font-medium text-green-600">Free</Text>
                  </div>
                  <div className="flex justify-between">
                    <Text className="text-gray-600">Tax</Text>
                    <Text className="font-medium">₹{(getTotalPrice() * 0.18).toFixed(2)}</Text>
                  </div>
                  
                  <Divider />
                  
                  <div className="flex justify-between">
                    <Title level={5}>Total</Title>
                    <Title level={4} className="supabase-text-gradient">
                      ₹{(getTotalPrice() * 1.18).toFixed(2)}
                    </Title>
                  </div>
                </div>

                {/* Address Selection */}
                {user.profile?.addresses && user.profile.addresses.length > 0 && (
                  <div className="mb-6">
                    <Text className="font-semibold text-gray-700 block mb-3">
                      Delivery Address
                    </Text>
                    <Radio.Group
                      value={selectedAddress}
                      onChange={(e) => setSelectedAddress(e.target.value)}
                      className="w-full"
                    >
                      <div className="space-y-3">
                        {user.profile.addresses.map((address, index) => (
                          <Radio 
                            key={index} 
                            value={address.address}
                            className="w-full"
                          >
                            <div className="ml-2">
                              <Text className="font-medium capitalize">
                                {address.type}
                              </Text>
                              <Text className="text-gray-600 block text-sm">
                                {address.address}
                              </Text>
                            </div>
                          </Radio>
                        ))}
                      </div>
                    </Radio.Group>
                  </div>
                )}

                <Button
                  type="primary"
                  size="large"
                  onClick={handleCheckout}
                  disabled={loading || !selectedAddress}
                  loading={loading}
                  icon={<CreditCard className="h-5 w-5" />}
                  className="w-full btn-supabase font-semibold supabase-hover-lift"
                >
                  {loading ? 'Processing...' : 'Proceed to Checkout'}
                </Button>

                {!user.isProfileComplete && (
                  <Text className="text-yellow-600 mt-3 text-center block text-sm">
                    Complete your profile to place orders
                  </Text>
                )}
              </Card>

              {/* Security Features */}
              <Card className="supabase-card border-0 bg-green-50">
                <Title level={5} className="mb-4 text-green-800">
                  Secure Checkout
                </Title>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <Shield className="h-4 w-4 text-green-600" />
                    <Text className="text-green-700 text-sm">SSL Encrypted</Text>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Truck className="h-4 w-4 text-green-600" />
                    <Text className="text-green-700 text-sm">Free Delivery</Text>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <Text className="text-green-700 text-sm">Quality Guaranteed</Text>
                  </div>
                </div>
              </Card>
            </div>
          </Col>
        </Row>
      </div>
    </div>
  );
}