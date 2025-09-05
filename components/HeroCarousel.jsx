'use client';

import { Carousel, Button, Typography, Space } from 'antd';
import { ArrowRight, Shield, Truck, Heart, Star, CheckCircle, Play } from 'lucide-react';
import Link from 'next/link';

const { Title, Paragraph } = Typography;

export default function HeroCarousel() {
  const slides = [
    {
      title: 'Your Trusted Medicine Store',
      subtitle: 'Quality Healthcare Solutions',
      description: 'Discover high-quality generic medicines with personalized health recommendations and fast, secure delivery to your doorstep.',
      image: 'https://images.pexels.com/photos/3683074/pexels-photo-3683074.jpeg?auto=compress&cs=tinysrgb&w=1200',
      cta: 'Browse Medicines',
      ctaLink: '/medicines',
      features: ['Quality Assured', 'Fast Delivery', '24/7 Support'],
      stats: { customers: '50K+', medicines: '1K+', satisfaction: '99.9%' }
    },
    {
      title: 'Personalized Health Recommendations',
      subtitle: 'AI-Powered Medicine Matching',
      description: 'Get personalized medicine recommendations based on your health profile, allergies, and medical history with our advanced AI system.',
      image: 'https://images.pexels.com/photos/3786126/pexels-photo-3786126.jpeg?auto=compress&cs=tinysrgb&w=1200',
      cta: 'Complete Profile',
      ctaLink: '/profile',
      features: ['Smart Matching', 'Health Tracking', 'Safe Recommendations'],
      stats: { accuracy: '98%', profiles: '25K+', recommendations: '100K+' }
    },
    {
      title: 'Express Delivery Nationwide',
      subtitle: 'Fast & Secure Shipping',
      description: 'Get your medicines delivered within 2-3 business days with our express delivery service across the country. Track your order in real-time.',
      image: 'https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg?auto=compress&cs=tinysrgb&w=1200',
      cta: 'Track Orders',
      ctaLink: '/orders',
      features: ['Express Shipping', 'Real-time Tracking', 'Secure Packaging'],
      stats: { delivery: '2-3 Days', coverage: '500+ Cities', success: '99.5%' }
    }
  ];

  return (
    <div className="carousel-container">
      <Carousel 
        autoplay 
        autoplaySpeed={6000}
        dots={{ className: 'custom-carousel-dots' }}
        arrows
        infinite
        effect="fade"
        className="hero-carousel"
      >
        {slides.map((slide, index) => (
          <div key={index} className="relative">
            <div 
              className="carousel-slide"
              style={{ backgroundImage: `url(${slide.image})` }}
            >
              <div className="carousel-overlay"></div>
              
              {/* Content */}
              <div className="container relative z-10">
                <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[500px]">
                  {/* Left Content */}
                  <div className="text-white animate-fade-in-up">
                    <div className="badge badge-primary mb-6 bg-white/20 backdrop-blur-sm border border-white/30">
                      {slide.subtitle}
                    </div>
                    
                    <Title level={1} className="text-h1 text-white mb-6 leading-tight">
                      {slide.title}
                    </Title>
                    
                    <Paragraph className="text-subtitle-1 text-blue-100 mb-8 max-w-2xl leading-relaxed">
                      {slide.description}
                    </Paragraph>

                    {/* Features */}
                    <div className="flex flex-wrap gap-4 mb-8">
                      {slide.features.map((feature, featureIndex) => (
                        <div 
                          key={featureIndex}
                          className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-white text-small-1 font-medium border border-white/20"
                        >
                          <CheckCircle className="h-4 w-4" />
                          {feature}
                        </div>
                      ))}
                    </div>
                    
                    <Space size="large" className="flex-wrap">
                      <Link href={slide.ctaLink}>
                        <Button 
                          size="large"
                          className="btn-primary btn-lg font-semibold hover-lift flex items-center gap-2"
                        >
                          {slide.cta}
                          <ArrowRight className="h-5 w-5" />
                        </Button>
                      </Link>
                      
                      <Link href="/api-docs">
                        <Button 
                          size="large"
                          className="btn-secondary btn-lg border-2 border-white text-white bg-transparent font-semibold hover:bg-white hover:text-primary-300 hover-lift flex items-center gap-2"
                        >
                          <Play className="h-4 w-4" />
                          Watch Demo
                        </Button>
                      </Link>
                    </Space>
                  </div>

                  {/* Right Stats */}
                  <div className="hidden lg:block animate-fade-in">
                    <div className="grid grid-cols-1 gap-6">
                      {Object.entries(slide.stats).map(([key, value], statIndex) => (
                        <div 
                          key={statIndex}
                          className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 text-center hover-lift"
                        >
                          <div className="text-h2 font-bold text-white mb-2">
                            {value}
                          </div>
                          <div className="text-small-1 text-blue-100 capitalize font-medium">
                            {key.replace(/([A-Z])/g, ' $1').trim()}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute top-20 right-20 w-20 h-20 bg-white/10 rounded-full animate-pulse hidden xl:block"></div>
              <div className="absolute bottom-32 left-20 w-12 h-12 bg-primary-300/20 rounded-full animate-pulse hidden xl:block"></div>
            </div>
          </div>
        ))}
      </Carousel>

      <style jsx>{`
        .custom-carousel-dots {
          bottom: 30px !important;
        }
        .custom-carousel-dots li button {
          width: 12px !important;
          height: 12px !important;
          border-radius: 50% !important;
          background: rgba(255, 255, 255, 0.5) !important;
          border: 2px solid rgba(255, 255, 255, 0.3) !important;
        }
        .custom-carousel-dots li.slick-active button {
          background: white !important;
          border-color: white !important;
        }
        .hero-carousel .slick-prev,
        .hero-carousel .slick-next {
          width: 50px !important;
          height: 50px !important;
          background: rgba(255, 255, 255, 0.1) !important;
          backdrop-filter: blur(10px) !important;
          border: 1px solid rgba(255, 255, 255, 0.2) !important;
          border-radius: 50% !important;
          z-index: 2 !important;
        }
        .hero-carousel .slick-prev:hover,
        .hero-carousel .slick-next:hover {
          background: rgba(255, 255, 255, 0.2) !important;
        }
        .hero-carousel .slick-prev {
          left: 30px !important;
        }
        .hero-carousel .slick-next {
          right: 30px !important;
        }
      `}</style>
    </div>
  );
}