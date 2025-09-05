'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';
import LoadingSpinner from '@/components/LoadingSpinner';
import { 
  Card, 
  Button, 
  Rate, 
  Typography, 
  Space, 
  Row, 
  Col, 
  Carousel, 
  Form, 
  Input, 
  Divider,
  Avatar,
  Empty,
  Tooltip,
  InputNumber
} from 'antd';
import { 
  Star, 
  ShoppingCart, 
  Heart, 
  MessageCircle, 
  Plus, 
  Minus, 
  Pill, 
  Shield,
  Truck,
  Clock,
  CheckCircle,
  Share2,
  Eye
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const { Title, Text, Paragraph } = Typography;
const { TextArea } = Input;

export default function MedicineDetailPage() {
  const params = useParams();
  const { user } = useAuth();
  const { addToCart } = useCart();
  const [medicine, setMedicine] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [newComment, setNewComment] = useState({ rating: 5, comment: '' });
  const [submittingComment, setSubmittingComment] = useState(false);
  const [showAllReviews, setShowAllReviews] = useState(false);

  useEffect(() => {
    if (params.id) {
      fetchMedicineDetails();
    }
  }, [params.id]);

  const fetchMedicineDetails = async () => {
    try {
      const response = await fetch(`/api/medicines/${params.id}`);
      if (response.ok) {
        const data = await response.json();
        setMedicine(data.medicine);
        setComments(data.comments || []);
      }
    } catch (error) {
      console.error('Failed to fetch medicine details:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    if (!user) {
      window.location.href = '/auth/login';
      return;
    }
    
    addToCart(medicine, quantity);
    // Show success message
  };

  const handleCommentSubmit = async (values) => {
    if (!user) {
      window.location.href = '/auth/login';
      return;
    }

    setSubmittingComment(true);

    try {
      const token = localStorage.getItem('accessToken');
      const response = await fetch(`/api/medicines/${params.id}/comments`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(values)
      });

      if (response.ok) {
        const data = await response.json();
        setComments(prev => [data.comment, ...prev]);
        setNewComment({ rating: 5, comment: '' });
        fetchMedicineDetails(); // Refresh to update ratings
      } else {
        const error = await response.json();
        console.error(error.error || 'Failed to submit review');
      }
    } catch (error) {
      console.error('Comment submission error:', error);
    } finally {
      setSubmittingComment(false);
    }
  };

  const features = [
    { icon: Shield, text: 'Quality Assured', color: 'text-green-600' },
    { icon: Truck, text: 'Fast Delivery', color: 'text-blue-600' },
    { icon: Clock, text: '24/7 Support', color: 'text-purple-600' },
    { icon: CheckCircle, text: 'Genuine Product', color: 'text-emerald-600' },
  ];

  if (loading) {
    return (
      <div className="min-h-screen supabase-gradient-light-bg flex items-center justify-center">
        <LoadingSpinner size="lg" tip="Loading medicine details..." />
      </div>
    );
  }

  if (!medicine) {
    return (
      <div className="min-h-screen supabase-gradient-light-bg flex items-center justify-center">
        <Card className="supabase-card text-center border-0 max-w-md">
          <Empty
            image={<Pill className="h-16 w-16 text-gray-400 mx-auto" />}
            description={
              <div>
                <Title level={4} className="text-gray-600 mb-2">Medicine not found</Title>
                <Text className="text-gray-500">The medicine you're looking for doesn't exist.</Text>
              </div>
            }
          >
            <Button type="primary" href="/medicines" className="btn-supabase">
              Browse Medicines
            </Button>
          </Empty>
        </Card>
      </div>
    );
  }

  const displayedComments = showAllReviews ? comments : comments.slice(0, 3);

  return (
    <div className="min-h-screen supabase-gradient-light-bg">
      <div className="supabase-container py-8">
        {/* Breadcrumb */}
        <div className="mb-6">
          <Space split={<Text className="text-gray-400">/</Text>}>
            <Button type="link" href="/" className="p-0 h-auto text-gray-600">
              Home
            </Button>
            <Button type="link" href="/medicines" className="p-0 h-auto text-gray-600">
              Medicines
            </Button>
            <Text className="text-gray-400">{medicine.name}</Text>
          </Space>
        </div>

        <Row gutter={[32, 32]}>
          {/* Product Images */}
          <Col xs={24} lg={12}>
            <Card className="supabase-card border-0 overflow-hidden">
              <div className="supabase-carousel">
                {medicine.images && medicine.images.length > 0 ? (
                  <Carousel 
                    dots={{ className: 'supabase-carousel-dots' }}
                    arrows
                    afterChange={setActiveImageIndex}
                  >
                    {medicine.images.map((image, index) => (
                      <div key={index} className="aspect-square">
                        <img
                          src={image}
                          alt={`${medicine.name} ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
                  </Carousel>
                ) : (
                  <div className="aspect-square supabase-gradient-light-bg flex items-center justify-center">
                    <Pill className="h-24 w-24 text-green-400" />
                  </div>
                )}
              </div>

              {/* Thumbnail Navigation */}
              {medicine.images && medicine.images.length > 1 && (
                <div className="flex space-x-2 mt-4 overflow-x-auto">
                  {medicine.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setActiveImageIndex(index)}
                      className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all supabase-interactive ${
                        index === activeImageIndex 
                          ? 'border-green-600 ring-2 ring-green-200' 
                          : 'border-gray-200 hover:border-green-300'
                      }`}
                    >
                      <img
                        src={image}
                        alt={`${medicine.name} ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </Card>
          </Col>

          {/* Product Details */}
          <Col xs={24} lg={12}>
            <div className="space-y-6">
              {/* Basic Info */}
              <Card className="supabase-card border-0">
                <Space direction="vertical" size="middle" className="w-full">
                  <div>
                    <div className="supabase-badge supabase-badge-primary mb-4">
                      {medicine.category}
                    </div>
                    
                    <Title level={1} className="supabase-heading-2 mb-4">
                      {medicine.name}
                    </Title>

                    <div className="flex items-center mb-4">
                      <Rate 
                        disabled 
                        value={medicine.averageRating || 0} 
                        className="supabase-rating-stars"
                      />
                      <Text className="ml-2 text-gray-600">
                        ({medicine.totalRatings || 0} reviews)
                      </Text>
                    </div>

                    <div className="mb-6">
                      <span className="supabase-price text-4xl">
                        ₹{medicine.price}
                      </span>
                      <Text className="text-gray-500 ml-2 text-lg">per unit</Text>
                    </div>
                  </div>

                  {/* Stock Status */}
                  <div className={`supabase-badge ${
                    medicine.quantity > 10 ? 'supabase-badge-success' : 
                    medicine.quantity > 0 ? 'supabase-badge-warning' : 'supabase-badge-error'
                  }`}>
                    {medicine.quantity > 10 
                      ? 'In Stock' 
                      : medicine.quantity > 0 
                      ? `Only ${medicine.quantity} left in stock` 
                      : 'Out of Stock'
                    }
                  </div>

                  {/* Quantity and Add to Cart */}
                  {medicine.quantity > 0 && (
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center">
                        <Text className="mr-3 font-medium">Quantity:</Text>
                        <InputNumber
                          min={1}
                          max={medicine.quantity}
                          value={quantity}
                          onChange={setQuantity}
                          className="w-24"
                          size="large"
                        />
                      </div>

                      <Button
                        type="primary"
                        size="large"
                        icon={<ShoppingCart className="h-5 w-5" />}
                        onClick={handleAddToCart}
                        className="btn-supabase font-semibold flex-1 supabase-hover-lift"
                      >
                        Add to Cart
                      </Button>

                      <Tooltip title="Add to Wishlist">
                        <Button
                          size="large"
                          icon={<Heart className="h-5 w-5" />}
                          className="supabase-interactive"
                        />
                      </Tooltip>

                      <Tooltip title="Share">
                        <Button
                          size="large"
                          icon={<Share2 className="h-5 w-5" />}
                          className="supabase-interactive"
                        />
                      </Tooltip>
                    </div>
                  )}

                  {/* Features */}
                  <div className="supabase-grid supabase-grid-2 gap-3">
                    {features.map((feature, index) => (
                      <div key={index} className="flex items-center space-x-2 p-3 bg-gray-50 rounded-lg">
                        <feature.icon className={`h-4 w-4 ${feature.color}`} />
                        <Text className="text-sm font-medium text-gray-700">{feature.text}</Text>
                      </div>
                    ))}
                  </div>
                </Space>
              </Card>

              {/* Product Information */}
              <Card className="supabase-card border-0">
                <Title level={4} className="mb-4">Product Information</Title>
                
                <div className="space-y-4">
                  <div>
                    <Text className="font-semibold text-gray-700 block mb-2">Description</Text>
                    <Paragraph className="text-gray-600 leading-relaxed">
                      {medicine.description}
                    </Paragraph>
                  </div>

                  <Divider />

                  <div>
                    <Text className="font-semibold text-gray-700 block mb-2">Composition</Text>
                    <Text className="text-gray-600">
                      {medicine.composition}
                    </Text>
                  </div>

                  {medicine.tags && medicine.tags.length > 0 && (
                    <>
                      <Divider />
                      <div>
                        <Text className="font-semibold text-gray-700 block mb-2">Tags</Text>
                        <div className="flex flex-wrap gap-2">
                          {medicine.tags.map((tag, index) => (
                            <div key={index} className="supabase-badge supabase-badge-secondary">
                              {tag}
                            </div>
                          ))}
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </Card>
            </div>
          </Col>
        </Row>

        {/* Reviews Section */}
        <Card className="supabase-card mt-8 border-0">
          <Title level={3} className="mb-6 flex items-center">
            <MessageCircle className="h-6 w-6 mr-2 text-green-600" />
            Reviews & Ratings
          </Title>

          {/* Add Review Form */}
          {user ? (
            <Card className="supabase-card mb-8 border border-green-200 bg-green-50">
              <Title level={4} className="mb-4">Write a Review</Title>
              
              <Form
                onFinish={handleCommentSubmit}
                initialValues={newComment}
                layout="vertical"
              >
                <Form.Item
                  name="rating"
                  label="Rating"
                  rules={[{ required: true, message: 'Please provide a rating' }]}
                >
                  <Rate className="supabase-rating-stars text-lg" />
                </Form.Item>

                <Form.Item
                  name="comment"
                  label="Your Review"
                  rules={[{ required: true, message: 'Please write a review' }]}
                >
                  <TextArea
                    placeholder="Share your experience with this medicine..."
                    rows={4}
                    className="supabase-input"
                  />
                </Form.Item>

                <Form.Item>
                  <Button
                    type="primary"
                    htmlType="submit"
                    loading={submittingComment}
                    className="btn-supabase supabase-hover-lift"
                  >
                    Submit Review
                  </Button>
                </Form.Item>
              </Form>
            </Card>
          ) : (
            <Card className="supabase-card mb-8 text-center border-0 bg-gray-50">
              <Title level={5} className="text-gray-600 mb-4">
                Share Your Experience
              </Title>
              <Text className="text-gray-500 mb-4 block">
                Please log in to write a review and help other customers
              </Text>
              <Button 
                type="primary" 
                href="/auth/login"
                className="btn-supabase"
              >
                Log In to Review
              </Button>
            </Card>
          )}

          {/* Comments List */}
          <div className="space-y-6">
            {displayedComments.length > 0 ? (
              <>
                {displayedComments.map((comment, index) => (
                  <Card 
                    key={comment._id} 
                    className="supabase-card border-0 supabase-animate-fade-in"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="flex items-start space-x-4">
                      <Avatar 
                        size={48}
                        className="supabase-gradient-bg flex-shrink-0"
                        icon={<Eye className="h-5 w-5" />}
                      />
                      
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <div>
                            <Title level={5} className="mb-1">
                              {comment.userId?.profile?.fullName || comment.userId?.email || 'Anonymous'}
                            </Title>
                            <div className="flex items-center space-x-3">
                              <Rate 
                                disabled 
                                value={comment.rating} 
                                className="supabase-rating-stars text-sm"
                              />
                              <Text className="text-sm text-gray-500">
                                {new Date(comment.createdAt).toLocaleDateString('en-US', {
                                  year: 'numeric',
                                  month: 'long',
                                  day: 'numeric'
                                })}
                              </Text>
                            </div>
                          </div>
                        </div>
                        
                        <Paragraph className="text-gray-700 leading-relaxed mb-0">
                          {comment.comment}
                        </Paragraph>
                      </div>
                    </div>
                  </Card>
                ))}

                {/* Show More Reviews Button */}
                {comments.length > 3 && !showAllReviews && (
                  <div className="text-center">
                    <Button 
                      onClick={() => setShowAllReviews(true)}
                      className="supabase-interactive"
                    >
                      Show All {comments.length} Reviews
                    </Button>
                  </div>
                )}
              </>
            ) : (
              <Empty
                image={<MessageCircle className="h-12 w-12 text-gray-400 mx-auto" />}
                description={
                  <div>
                    <Title level={5} className="text-gray-600 mb-2">No reviews yet</Title>
                    <Text className="text-gray-500">Be the first to review this medicine!</Text>
                  </div>
                }
              />
            )}
          </div>
        </Card>

        {/* Related Medicines */}
        <Card className="supabase-card mt-8 border-0">
          <Title level={3} className="mb-6">
            Related Medicines
          </Title>
          <Text className="text-gray-600">
            Discover similar medicines in the {medicine.category} category
          </Text>
          {/* Add related medicines carousel here */}
        </Card>
      </div>
    </div>
  );
}