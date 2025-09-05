'use client';

import { useState } from 'react';
import { Carousel, Card, Button, Typography, Rate, Space, Tabs } from 'antd';
import { ShoppingCart, Eye, Heart, TrendingUp, Award, Zap } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';
import MedicineCard from './MedicineCard';
import SkeletonCard from './SkeletonCard';
import Link from 'next/link';

const { Title, Text } = Typography;

export default function FeaturedMedicinesCarousel({ medicines, loading = false }) {
  const { user } = useAuth();
  const { addToCart } = useCart();
  const [activeTab, setActiveTab] = useState('featured');

  const handleAddToCart = (medicine, e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!user) {
      window.location.href = '/auth/login';
      return;
    }
    
    addToCart(medicine);
  };

  // Filter medicines by category for tabs
  const featuredMedicines = medicines.filter(m => m.averageRating >= 4.0);
  const trendingMedicines = medicines.filter(m => m.totalRatings > 20);
  const topRatedMedicines = medicines.filter(m => m.averageRating >= 4.5);

  const tabItems = [
    {
      key: 'featured',
      label: (
        <div className="flex items-center gap-2">
          <Award className="h-4 w-4" />
          Featured
        </div>
      ),
      children: featuredMedicines
    },
    {
      key: 'trending',
      label: (
        <div className="flex items-center gap-2">
          <TrendingUp className="h-4 w-4" />
          Trending
        </div>
      ),
      children: trendingMedicines
    },
    {
      key: 'top-rated',
      label: (
        <div className="flex items-center gap-2">
          <Zap className="h-4 w-4" />
          Top Rated
        </div>
      ),
      children: topRatedMedicines
    }
  ];

  const getCurrentMedicines = () => {
    switch (activeTab) {
      case 'trending':
        return trendingMedicines;
      case 'top-rated':
        return topRatedMedicines;
      default:
        return featuredMedicines;
    }
  };

  const currentMedicines = getCurrentMedicines();

  // Responsive settings for carousel
  const responsive = [
    {
      breakpoint: 1200,
      settings: {
        slidesToShow: 4,
        slidesToScroll: 2,
      }
    },
    {
      breakpoint: 992,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 2,
      }
    },
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1,
      }
    },
    {
      breakpoint: 576,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
      }
    }
  ];

  if (loading) {
    return (
      <div className="space-y-6">
        {/* Skeleton Tabs */}
        <div className="flex gap-4 mb-6">
          {[1, 2, 3].map(i => (
            <div key={i} className="skeleton w-24 h-10"></div>
          ))}
        </div>
        
        {/* Skeleton Cards */}
        <div className="grid grid-4 gap-6">
          {[1, 2, 3, 4].map(i => (
            <SkeletonCard key={i} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Tabs */}
      <Tabs
        activeKey={activeTab}
        onChange={setActiveTab}
        items={tabItems.map(tab => ({
          ...tab,
          children: null
        }))}
        className="featured-tabs"
        size="large"
      />

      {/* Comparison Section */}
      <div className="comparison-container">
        <div className="text-center mb-8">
          <Title level={3} className="text-h3 mb-4">
            Why Choose Our Medicines?
          </Title>
          <Text className="text-subtitle-1 text-gray-600">
            Compare our quality medicines with market alternatives
          </Text>
        </div>

        <div className="comparison-grid">
          <div className="comparison-card">
            <div className="w-16 h-16 bg-gradient-to-br from-red-400 to-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Text className="text-white font-bold text-h4">40%</Text>
            </div>
            <Title level={4} className="text-h5 mb-2">Higher Price</Title>
            <Text className="text-body-2 text-gray-600">Brand medicines cost significantly more</Text>
          </div>

          <div className="comparison-card featured">
            <div className="w-16 h-16 bg-gradient-to-br from-primary-300 to-primary-400 rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="h-8 w-8 text-white" />
            </div>
            <Title level={4} className="text-h5 mb-2 text-primary-300">Our Medicines</Title>
            <Text className="text-body-2 text-gray-600">Same quality, better price, trusted source</Text>
          </div>

          <div className="comparison-card">
            <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Text className="text-white font-bold text-h4">?</Text>
            </div>
            <Title level={4} className="text-h5 mb-2">Unknown Quality</Title>
            <Text className="text-body-2 text-gray-600">Unverified online sources may lack quality assurance</Text>
          </div>
        </div>
      </div>

      {/* Medicine Carousel */}
      {currentMedicines.length > 0 ? (
        <div className="carousel-container">
          <Carousel
            autoplay
            autoplaySpeed={4000}
            dots={{ className: 'custom-carousel-dots' }}
            arrows
            infinite
            responsive={responsive}
            slidesToShow={4}
            slidesToScroll={2}
            className="medicine-carousel"
          >
            {currentMedicines.map((medicine) => (
              <div key={medicine._id} className="px-3">
                <MedicineCard medicine={medicine} showComparison={true} />
              </div>
            ))}
          </Carousel>
        </div>
      ) : (
        <Card className="card text-center py-16">
          <div className="w-16 h-16 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
            <Award className="h-8 w-8 text-gray-400" />
          </div>
          <Title level={4} className="text-h5 text-gray-600 mb-2">
            No {activeTab} medicines available
          </Title>
          <Text className="text-body-2 text-gray-500 mb-6">
            Check back soon for our latest {activeTab} products.
          </Text>
          <Link href="/medicines">
            <Button type="primary" className="btn-primary">
              Browse All Medicines
            </Button>
          </Link>
        </Card>
      )}

      <style jsx>{`
        .custom-carousel-dots {
          bottom: -50px !important;
        }
        .custom-carousel-dots li button {
          width: 12px !important;
          height: 12px !important;
          border-radius: 50% !important;
          background: var(--bg-grey-light) !important;
          border: none !important;
        }
        .custom-carousel-dots li.slick-active button {
          background: var(--primary-300) !important;
        }
        .medicine-carousel .slick-prev,
        .medicine-carousel .slick-next {
          width: 44px !important;
          height: 44px !important;
          background: white !important;
          border: 2px solid var(--bg-grey-light) !important;
          border-radius: 50% !important;
          z-index: 2 !important;
          box-shadow: var(--shadow-md) !important;
        }
        .medicine-carousel .slick-prev:hover,
        .medicine-carousel .slick-next:hover {
          border-color: var(--primary-300) !important;
          box-shadow: var(--shadow-lg) !important;
        }
        .medicine-carousel .slick-prev {
          left: -22px !important;
        }
        .medicine-carousel .slick-next {
          right: -22px !important;
        }
        .featured-tabs .ant-tabs-tab {
          font-weight: 600 !important;
          font-size: 16px !important;
        }
        .featured-tabs .ant-tabs-tab-active {
          color: var(--primary-300) !important;
        }
        .featured-tabs .ant-tabs-ink-bar {
          background: var(--primary-300) !important;
          height: 3px !important;
        }
      `}</style>
    </div>
  );
}