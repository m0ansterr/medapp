'use client';

import { useState, useEffect } from 'react';
import { Modal, Input, Card, Typography, Space, Button, Row, Col } from 'antd';
import { Search, TrendingUp, Grid3X3, FileText, Sparkles, X } from 'lucide-react';
import Link from 'next/link';

const { Title, Text } = Typography;

export default function SearchModal({ isOpen, onClose }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('trending');

  const trendingApps = [
    { name: 'Paracetamol', logo: 'https://images.pexels.com/photos/3683074/pexels-photo-3683074.jpeg?auto=compress&cs=tinysrgb&w=64' },
    { name: 'Ibuprofen', logo: 'https://images.pexels.com/photos/3786126/pexels-photo-3786126.jpeg?auto=compress&cs=tinysrgb&w=64' },
    { name: 'Aspirin', logo: 'https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg?auto=compress&cs=tinysrgb&w=64' },
    { name: 'Amoxicillin', logo: 'https://images.pexels.com/photos/3683074/pexels-photo-3683074.jpeg?auto=compress&cs=tinysrgb&w=64' },
    { name: 'Metformin', logo: 'https://images.pexels.com/photos/3786126/pexels-photo-3786126.jpeg?auto=compress&cs=tinysrgb&w=64' },
    { name: 'Lisinopril', logo: 'https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg?auto=compress&cs=tinysrgb&w=64' },
    { name: 'Atorvastatin', logo: 'https://images.pexels.com/photos/3683074/pexels-photo-3683074.jpeg?auto=compress&cs=tinysrgb&w=64' },
  ];

  const categories = [
    { name: 'Pain Relief', image: 'https://images.pexels.com/photos/3683074/pexels-photo-3683074.jpeg?auto=compress&cs=tinysrgb&w=400' },
    { name: 'Antibiotics', image: 'https://images.pexels.com/photos/3786126/pexels-photo-3786126.jpeg?auto=compress&cs=tinysrgb&w=400' },
    { name: 'Vitamins', image: 'https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg?auto=compress&cs=tinysrgb&w=400' },
    { name: 'Heart Health', image: 'https://images.pexels.com/photos/3683074/pexels-photo-3683074.jpeg?auto=compress&cs=tinysrgb&w=400' },
    { name: 'Diabetes', image: 'https://images.pexels.com/photos/3786126/pexels-photo-3786126.jpeg?auto=compress&cs=tinysrgb&w=400' },
    { name: 'Digestive', image: 'https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg?auto=compress&cs=tinysrgb&w=400' },
  ];

  const sections = [
    'Hero', 'Pricing', 'Features', '404', 'Social Proof', 'Footer', 'About', 'Showcase', 'Navigation'
  ];

  const styles = [
    'Colorful', 'Dark', 'Minimal', 'Illustration', 'Motion', 'Photography', 'Scroll Effects'
  ];

  const tabs = [
    { key: 'trending', label: 'Trending', icon: TrendingUp },
    { key: 'categories', label: 'Categories', icon: Grid3X3 },
    { key: 'sections', label: 'Sections', icon: FileText },
    { key: 'styles', label: 'Styles', icon: Sparkles },
  ];

  const handleSearch = () => {
    if (searchQuery.trim()) {
      window.location.href = `/medicines?search=${encodeURIComponent(searchQuery)}`;
      onClose();
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <Modal
      open={isOpen}
      onCancel={onClose}
      footer={null}
      width="90%"
      style={{ maxWidth: '816px', top: '10%' }}
      className="search-modal"
      closeIcon={null}
      maskStyle={{ backgroundColor: 'rgba(0, 0, 0, 0.5)', backdropFilter: 'blur(4px)' }}
    >
      <div className="search-modal-content">
        {/* Search Input Section */}
        <section className="flex gap-3 px-4 py-2 lg:px-6 lg:py-5">
          <div className="flex grow cursor-text items-center gap-2 rounded-full py-2 pl-4 pr-3 bg-gray-100 lg:bg-transparent lg:p-0">
            <Search className="w-5 h-5 text-gray-500 lg:text-[#173300]" />
            <input
              className="grow bg-transparent text-base placeholder:text-gray-500 lg:placeholder:text-[#173300] outline-none"
              placeholder="Sites, Categories, Sections or Styles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={handleKeyPress}
              autoFocus
            />
          </div>
          <button 
            onClick={onClose}
            className="block text-base font-semibold lg:hidden text-[#173300]"
          >
            Cancel
          </button>
        </section>

        {/* Recent/Trending Apps Section */}
        <section className="flex w-full flex-nowrap gap-2 px-4 pb-4 pt-2 lg:px-5 overflow-x-auto scrollbar-hide">
          {trendingApps.map((app, index) => (
            <button
              key={index}
              className="group relative flex gap-2 rounded-full px-3 py-2 bg-gray-100 lg:bg-white/60 hover:bg-gray-200 lg:hover:bg-white/80 transition-colors ease-out isolate z-10 flex-shrink-0"
            >
              <div className="w-5 h-5 shrink-0">
                <img
                  className="rounded-md w-full h-full object-cover"
                  src={app.logo}
                  alt={`${app.name} logo`}
                />
              </div>
              <span className="whitespace-nowrap text-sm font-semibold text-[#173300]">
                {app.name}
              </span>
            </button>
          ))}
        </section>

        {/* Main Content */}
        <section className="flex overflow-hidden lg:pl-5">
          {/* Sidebar */}
          <aside className="hidden w-60 shrink-0 flex-col justify-between pb-5 pt-2 lg:flex">
            <div className="flex flex-col items-stretch gap-px">
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`flex items-center gap-2 rounded-xl px-3 py-2 transition-colors ${
                    activeTab === tab.key
                      ? 'bg-white/80 text-[#173300]'
                      : 'text-[#173300] hover:bg-white/60'
                  }`}
                >
                  <tab.icon className="w-5 h-5 text-gray-600" />
                  <span className="text-sm font-semibold">{tab.label}</span>
                </button>
              ))}
            </div>
          </aside>

          {/* Content Area */}
          <div className="overflow-hidden h-full grow">
            <div className="h-full w-full rounded-inherit">
              <div className="relative isolate px-4 pb-10 pt-2 lg:pr-5">
                {/* Trending Products */}
                {activeTab === 'trending' && (
                  <div className="flex w-full flex-col gap-5">
                    <div className="flex flex-wrap gap-2 lg:gap-2">
                      {trendingApps.map((app, index) => (
                        <div
                          key={index}
                          className="group relative z-10 w-16 shrink-0 cursor-pointer overflow-hidden rounded-t-4 lg:h-16"
                        >
                          <div className="flex flex-col items-center gap-1 lg:absolute lg:inset-0 lg:group-hover:-translate-y-1 transition-transform duration-300 ease-out">
                            <div className="w-16 h-16 relative flex-shrink-0 rounded-2xl overflow-hidden">
                              <img
                                className="rounded-2xl w-full h-full object-cover"
                                src={app.logo}
                                alt={`${app.name} logo`}
                              />
                            </div>
                            <span className="w-full shrink-0 truncate text-center text-xs font-semibold text-[#173300]">
                              {app.name}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Categories */}
                {activeTab === 'categories' && (
                  <div className="flex flex-col gap-3">
                    <h3 className="text-sm font-semibold text-gray-600">Categories</h3>
                    <div className="grid grid-cols-3 lg:grid-cols-4 gap-2">
                      {categories.map((category, index) => (
                        <Link
                          key={index}
                          href={`/medicines?category=${encodeURIComponent(category.name)}`}
                          onClick={onClose}
                          className="group relative cursor-pointer overflow-clip rounded-2xl p-3 text-sm font-semibold text-[#173300] bg-gray-100 lg:bg-white/60 aspect-square hover:bg-gray-200 lg:hover:bg-white/80 transition-colors ease-out z-10"
                        >
                          {category.name}
                          <img
                            src={category.image}
                            alt={category.name}
                            className="absolute max-w-none rounded-1 -right-1/4 top-[40%] w-[115%] group-hover:-translate-y-1 transition-transform ease-out opacity-20"
                          />
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                {/* Sections */}
                {activeTab === 'sections' && (
                  <div className="flex flex-col gap-3">
                    <h3 className="text-sm font-semibold text-gray-600">Sections</h3>
                    <div className="flex flex-wrap gap-2">
                      {sections.map((section, index) => (
                        <button
                          key={index}
                          className="cursor-pointer rounded-full px-4 py-2 text-sm font-semibold text-[#173300] bg-gray-100 lg:bg-white/60 hover:bg-gray-200 lg:hover:bg-white/80 transition-colors ease-out z-10"
                        >
                          {section}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Styles */}
                {activeTab === 'styles' && (
                  <div className="flex flex-col gap-3">
                    <h3 className="text-sm font-semibold text-gray-600">Styles</h3>
                    <div className="flex flex-wrap gap-2">
                      {styles.map((style, index) => (
                        <button
                          key={index}
                          className="cursor-pointer rounded-full px-4 py-2 text-sm font-semibold text-[#173300] bg-gray-100 lg:bg-white/60 hover:bg-gray-200 lg:hover:bg-white/80 transition-colors ease-out z-10"
                        >
                          {style}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </div>

      <style jsx>{`
        .search-modal .ant-modal-content {
          background: rgba(255, 255, 255, 0.9);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-radius: 24px;
          border: 1px solid rgba(255, 255, 255, 0.5);
          box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.1);
          padding: 0;
          overflow: hidden;
        }
        
        .search-modal .ant-modal-body {
          padding: 0;
        }
        
        .scrollbar-hide {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
        
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </Modal>
  );
}