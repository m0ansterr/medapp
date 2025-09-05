'use client';

import { useEffect, useState, Suspense } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import MedicineCard from '@/components/MedicineCard';
import ProfileCompletionModal from '@/components/ProfileCompletionModal';
import LoadingSpinner from '@/components/LoadingSpinner';
import HeroCarousel from '@/components/HeroCarousel';
import FeaturedMedicinesCarousel from '@/components/FeaturedMedicinesCarousel';
import SkeletonCard from '@/components/SkeletonCard';
import { Card, Button, Typography, Row, Col, Statistic, Space, Divider } from 'antd';
import { 
  Pill, 
  Shield, 
  Truck, 
  Clock, 
  Star, 
  ArrowRight, 
  Heart,
  Users,
  Award,
  CheckCircle,
  Zap,
  Globe,
  Phone,
  TrendingUp,
  Target,
  Sparkles
} from 'lucide-react';

const { Title, Paragraph, Text } = Typography;

function HomePageContent() {
  const { user } = useAuth();
  const [featuredMedicines, setFeaturedMedicines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showProfileModal, setShowProfileModal] = useState(false);

  useEffect(() => {
    fetchFeaturedMedicines();
  }, []);

  useEffect(() => {
    if (user && !user.isProfileComplete) {
      setShowProfileModal(true);
    }
  }, [user]);

  const fetchFeaturedMedicines = async () => {
    try {
      const response = await fetch('/api/medicines?featured=true&limit=12');
      if (response.ok) {
        const data = await response.json();
        setFeaturedMedicines(data.medicines || []);
      }
    } catch (error) {
      console.error('Failed to fetch featured medicines:', error);
    } finally {
      setLoading(false);
    }
  };

  const features = [
    {
      icon: Shield,
      title: 'Quality Assured',
      description: 'All medicines sourced from certified manufacturers with quality guarantees and batch testing',
      color: 'from-green-500 to-emerald-500',
      stats: '100% Verified'
    },
    {
      icon: Truck,
      title: 'Express Delivery',
      description: 'Lightning-fast delivery within 2-3 business days to your doorstep with real-time tracking',
      color: 'from-blue-500 to-cyan-500',
      stats: '2-3 Days'
    },
    {
      icon: Clock,
      title: '24/7 Support',
      description: 'Round-the-clock customer support and medical consultation from certified professionals',
      color: 'from-purple-500 to-violet-500',
      stats: 'Always Available'
    },
    {
      icon: Star,
      title: 'Trusted Reviews',
      description: 'Verified customer reviews and ratings to help you make informed healthcare decisions',
      color: 'from-yellow-500 to-orange-500',
      stats: '50K+ Reviews'
    },
    {
      icon: Zap,
      title: 'Smart Recommendations',
      description: 'AI-powered medicine recommendations based on your health profile and medical history',
      color: 'from-indigo-500 to-purple-500',
      stats: '98% Accuracy'
    },
    {
      icon: Globe,
      title: 'Nationwide Coverage',
      description: 'Serving customers across the country with extensive network and reliable logistics',
      color: 'from-pink-500 to-rose-500',
      stats: '500+ Cities'
    },
  ];

  const stats = [
    { 
      title: '50,000+', 
      description: 'Happy Customers', 
      icon: Users, 
      color: 'text-blue-600',
      growth: '+15% this month'
    },
    { 
      title: '1,000+', 
      description: 'Quality Medicines', 
      icon: Pill, 
      color: 'text-green-600',
      growth: '+25 new this week'
    },
    { 
      title: '99.9%', 
      description: 'Customer Satisfaction', 
      icon: Heart, 
      color: 'text-red-500',
      growth: 'Consistently high'
    },
    { 
      title: '24/7', 
      description: 'Support Available', 
      icon: Phone, 
      color: 'text-purple-600',
      growth: 'Always here'
    },
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Regular Customer',
      content: 'MediStore has been a lifesaver! Fast delivery, genuine medicines, and excellent customer service. I trust them completely with my family\'s health needs.',
      rating: 5,
      avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150',
      verified: true
    },
    {
      name: 'Dr. Michael Chen',
      role: 'Healthcare Professional',
      content: 'As a doctor, I recommend MediStore to my patients. Their quality assurance and authentic medicines give me confidence in their service.',
      rating: 5,
      avatar: 'https://images.pexels.com/photos/612608/pexels-photo-612608.jpeg?auto=compress&cs=tinysrgb&w=150',
      verified: true
    },
    {
      name: 'Emily Rodriguez',
      role: 'Chronic Care Patient',
      content: 'The prescription refill service is amazing. I never miss my medications anymore, and the personalized recommendations are spot-on.',
      rating: 5,
      avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150',
      verified: true
    },
  ];

  const benefits = [
    {
      icon: Target,
      title: 'Personalized Healthcare',
      description: 'Get medicine recommendations tailored to your health profile',
      color: 'text-blue-600'
    },
    {
      icon: Award,
      title: 'Certified Quality',
      description: 'All medicines are certified and tested for safety and efficacy',
      color: 'text-green-600'
    },
    {
      icon: Sparkles,
      title: 'Smart Technology',
      description: 'AI-powered health insights and medication management',
      color: 'text-purple-600'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section with Carousel */}
      <section className="hero relative">
        <HeroCarousel />
      </section>

      {/* Stats Section */}
      <section className="section bg-white">
        <div className="container">
          <div className="text-center mb-12 animate-fade-in">
            <Title level={2} className="text-h2 mb-4">
              Trusted by Thousands
            </Title>
            <Paragraph className="text-subtitle-1 text-gray-600 max-w-2xl mx-auto">
              Join our growing community of satisfied customers who trust MediStore for their healthcare needs
            </Paragraph>
          </div>

          <div className="grid grid-4 gap-6">
            {stats.map((stat, index) => (
              <Card 
                key={index} 
                className="card hover-lift text-center animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-16 h-16 bg-gradient-to-br from-primary-100 to-primary-200 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <stat.icon className={`h-8 w-8 ${stat.color}`} />
                </div>
                
                <Statistic 
                  title={stat.description}
                  value={stat.title}
                  valueStyle={{ 
                    color: 'var(--primary-300)', 
                    fontWeight: 'bold',
                    fontSize: '2rem',
                    fontFamily: 'var(--font-family)'
                  }}
                  className="mb-2"
                />
                
                <Text className="text-small-1 text-green-600 font-medium">
                  {stat.growth}
                </Text>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section bg-gradient-to-br from-primary-50 to-primary-100">
        <div className="container">
          <div className="text-center mb-16 animate-fade-in">
            <Title level={2} className="text-h2 mb-4">
              Why Choose MediStore?
            </Title>
            <Paragraph className="text-subtitle-1 text-gray-600 max-w-3xl mx-auto">
              We're committed to providing you with the best healthcare experience through 
              innovation, quality, and personalized service that you can trust.
            </Paragraph>
          </div>

          <div className="grid grid-3 gap-8">
            {features.map((feature, index) => (
              <Card 
                key={index} 
                className="card hover-lift h-full text-center animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mx-auto mb-6`}>
                  <feature.icon className="h-8 w-8 text-white" />
                </div>
                
                <Title level={4} className="text-h4 text-gray-900 mb-3">
                  {feature.title}
                </Title>
                
                <Paragraph className="text-body-2 text-gray-600 mb-4 leading-relaxed">
                  {feature.description}
                </Paragraph>
                
                <div className="badge badge-primary">
                  {feature.stats}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Medicines Section */}
      <section className="section bg-white">
        <div className="container">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-12">
            <div className="mb-6 lg:mb-0">
              <Title level={2} className="text-h2 mb-2">
                Featured Medicines
              </Title>
              <Paragraph className="text-subtitle-1 text-gray-600">
                Top-rated medicines trusted by our customers worldwide
              </Paragraph>
            </div>
            
            <Link href="/medicines">
              <Button 
                type="primary" 
                size="large"
                className="btn-primary btn-lg font-semibold hover-lift flex items-center gap-2"
              >
                View All Medicines
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
          </div>

          <FeaturedMedicinesCarousel 
            medicines={featuredMedicines} 
            loading={loading}
          />
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="container">
          <div className="text-center mb-16">
            <Title level={2} className="text-h2 mb-4">
              Healthcare Made Simple
            </Title>
            <Paragraph className="text-subtitle-1 text-gray-600 max-w-3xl mx-auto">
              Experience the future of healthcare with our innovative platform designed for your convenience
            </Paragraph>
          </div>

          <div className="grid grid-3 gap-8">
            {benefits.map((benefit, index) => (
              <div 
                key={index}
                className="text-center animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg hover-lift">
                  <benefit.icon className={`h-10 w-10 ${benefit.color}`} />
                </div>
                <Title level={4} className="text-h4 mb-3">{benefit.title}</Title>
                <Paragraph className="text-body-2 text-gray-600">
                  {benefit.description}
                </Paragraph>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <Title level={2} className="text-h2 mb-4">
              What Our Customers Say
            </Title>
            <Paragraph className="text-subtitle-1 text-gray-600 max-w-3xl mx-auto">
              Join thousands of satisfied customers who trust MediStore for their healthcare needs
            </Paragraph>
          </div>

          <div className="grid grid-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card 
                key={index} 
                className="card hover-lift animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-center mb-6">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover mx-auto mb-4 border-4 border-primary-100"
                  />
                  <div className="flex justify-center mb-4">
                    {Array.from({ length: testimonial.rating }, (_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  {testimonial.verified && (
                    <div className="badge badge-success mb-4">
                      <CheckCircle className="h-3 w-3 mr-1" />
                      Verified Customer
                    </div>
                  )}
                </div>
                
                <Paragraph className="text-body-1 text-gray-700 mb-6 italic leading-relaxed">
                  "{testimonial.content}"
                </Paragraph>
                
                <div className="text-center">
                  <Title level={5} className="text-h5 text-gray-900 mb-1">
                    {testimonial.name}
                  </Title>
                  <Text className="text-small-1 text-gray-500">
                    {testimonial.role}
                  </Text>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="hero text-white relative overflow-hidden">
        <div className="container text-center py-20 relative z-10">
          <Title level={2} className="text-h1 mb-6 text-white">
            Ready to Start Your Health Journey?
          </Title>
          <Paragraph className="text-subtitle-1 text-blue-100 mb-8 max-w-3xl mx-auto leading-relaxed">
            Join thousands of satisfied customers who trust MediStore for their healthcare needs. 
            Get personalized recommendations, fast delivery, and expert support.
          </Paragraph>
          
          <Space size="large" className="flex-wrap justify-center">
            {!user ? (
              <>
                <Link href="/auth/register">
                  <Button 
                    size="large"
                    className="btn-lg bg-white text-primary-600 border-0 font-semibold px-8 py-4 h-auto rounded-xl hover:bg-gray-100 hover-lift flex items-center gap-2"
                  >
                    <CheckCircle className="h-5 w-5" />
                    Create Free Account
                  </Button>
                </Link>
                <Link href="/medicines">
                  <Button 
                    size="large"
                    className="btn-secondary btn-lg border-2 border-white text-white bg-transparent font-semibold px-8 py-4 h-auto rounded-xl hover:bg-white hover:text-primary-600 hover-lift flex items-center gap-2"
                  >
                    <Pill className="h-5 w-5" />
                    Browse Medicines
                  </Button>
                </Link>
              </>
            ) : (
              <Link href="/medicines">
                <Button 
                  size="large"
                  className="btn-lg bg-white text-primary-600 border-0 font-semibold px-8 py-4 h-auto rounded-xl hover:bg-gray-100 hover-lift flex items-center gap-2"
                >
                  Continue Shopping
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
            )}
          </Space>

          {/* Trust Indicators */}
          <div className="mt-12 pt-8 border-t border-white/20">
            <div className="flex flex-wrap justify-center items-center gap-8 text-blue-100">
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                <span className="text-small-1">SSL Secured</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5" />
                <span className="text-small-1">Quality Certified</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                <span className="text-small-1">50K+ Customers</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="h-5 w-5" />
                <span className="text-small-1">4.9/5 Rating</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Profile Completion Modal */}
      <ProfileCompletionModal
        isOpen={showProfileModal}
        onClose={() => setShowProfileModal(false)}
      />
    </div>
  );
}

export default function HomePage() {
  return (
    <Suspense fallback={<LoadingSpinner size="lg" />}>
      <HomePageContent />
    </Suspense>
  );
}