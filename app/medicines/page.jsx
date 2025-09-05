'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import MedicineCard from '@/components/MedicineCard';
import LoadingSpinner from '@/components/LoadingSpinner';
import MedicineFilters from '@/components/MedicineFilters';
import { 
  Card, 
  Input, 
  Button, 
  Row, 
  Col, 
  Pagination, 
  Select, 
  Space, 
  Typography,
  Empty,
  Affix
} from 'antd';
import { 
  Search, 
  Filter, 
  Pill, 
  SlidersHorizontal, 
  Grid3X3, 
  List,
  ArrowUpDown
} from 'lucide-react';
import { SearchOutlined, FilterOutlined, AppstoreOutlined, BarsOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;
const { Option } = Select;

export default function MedicinesPage() {
  const searchParams = useSearchParams();
  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '');
  const [sortBy, setSortBy] = useState('newest');
  const [viewMode, setViewMode] = useState('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 12,
    total: 0
  });

  const categories = [
    'Pain Relief', 'Antibiotics', 'Vitamins', 'Diabetes', 
    'Heart Health', 'Digestive', 'Respiratory', 'Skin Care',
    'Mental Health', 'Women\'s Health', 'Men\'s Health', 'Child Care'
  ];

  const sortOptions = [
    { value: 'newest', label: 'Newest First' },
    { value: 'oldest', label: 'Oldest First' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
    { value: 'rating', label: 'Highest Rated' },
    { value: 'popular', label: 'Most Popular' },
  ];

  useEffect(() => {
    fetchMedicines();
  }, [searchQuery, selectedCategory, sortBy, pagination.current]);

  const fetchMedicines = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: pagination.current.toString(),
        limit: pagination.pageSize.toString(),
        sort: sortBy
      });

      if (searchQuery) params.append('search', searchQuery);
      if (selectedCategory) params.append('category', selectedCategory);

      const response = await fetch(`/api/medicines?${params}`);
      if (response.ok) {
        const data = await response.json();
        setMedicines(data.medicines || []);
        setPagination(prev => ({
          ...prev,
          total: data.pagination?.total || 0
        }));
      }
    } catch (error) {
      console.error('Failed to fetch medicines:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (value) => {
    setSearchQuery(value);
    setPagination(prev => ({ ...prev, current: 1 }));
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category === selectedCategory ? '' : category);
    setPagination(prev => ({ ...prev, current: 1 }));
  };

  const handleSortChange = (value) => {
    setSortBy(value);
    setPagination(prev => ({ ...prev, current: 1 }));
  };

  const handlePageChange = (page, pageSize) => {
    setPagination(prev => ({ ...prev, current: page, pageSize }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('');
    setSortBy('newest');
    setPagination(prev => ({ ...prev, current: 1 }));
  };

  return (
    <div className="min-h-screen supabase-gradient-light-bg">
      <div className="supabase-container py-8">
        {/* Header */}
        <div className="mb-8">
          <Title level={1} className="supabase-heading-2 mb-4">
            Browse Medicines
          </Title>
          <Text className="supabase-text-large">
            Discover high-quality medicines with advanced filtering and search capabilities
          </Text>
        </div>

        {/* Search and Filters */}
        <Card className="supabase-card mb-8 border-0">
          <div className="space-y-6">
            {/* Search Bar */}
            <div className="relative">
              <Input.Search
                placeholder="Search medicines by name, composition, or description..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onSearch={handleSearch}
                size="large"
                prefix={<SearchOutlined className="text-green-600" />}
                className="w-full supabase-search"
                enterButton={
                  <Button type="primary" className="btn-supabase">
                    Search
                  </Button>
                }
              />
            </div>

            {/* Filter Controls */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <Space wrap size="middle">
                <Button
                  icon={<FilterOutlined />}
                  onClick={() => setShowFilters(!showFilters)}
                  className={`supabase-interactive ${showFilters ? 'bg-green-50 text-green-600 border-green-200' : ''}`}
                >
                  Filters
                </Button>

                <Select
                  value={sortBy}
                  onChange={handleSortChange}
                  className="w-48"
                  size="large"
                  suffixIcon={<ArrowUpDown className="h-4 w-4" />}
                >
                  {sortOptions.map(option => (
                    <Option key={option.value} value={option.value}>
                      {option.label}
                    </Option>
                  ))}
                </Select>

                {(searchQuery || selectedCategory) && (
                  <Button onClick={clearFilters} className="supabase-interactive">
                    Clear Filters
                  </Button>
                )}
              </Space>

              <Space>
                <Button.Group>
                  <Button
                    icon={<AppstoreOutlined />}
                    onClick={() => setViewMode('grid')}
                    type={viewMode === 'grid' ? 'primary' : 'default'}
                    className={viewMode === 'grid' ? 'btn-supabase' : 'supabase-interactive'}
                  />
                  <Button
                    icon={<BarsOutlined />}
                    onClick={() => setViewMode('list')}
                    type={viewMode === 'list' ? 'primary' : 'default'}
                    className={viewMode === 'list' ? 'btn-supabase' : 'supabase-interactive'}
                  />
                </Button.Group>
              </Space>
            </div>

            {/* Category Filters */}
            {showFilters && (
              <div className="supabase-animate-fade-in">
                <div className="flex items-center mb-3">
                  <Filter className="h-5 w-5 text-gray-600 mr-2" />
                  <Text className="font-medium text-gray-700">Categories:</Text>
                </div>
                <div className="flex flex-wrap gap-2">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => handleCategoryChange(category)}
                      className={`supabase-filter-chip ${
                        selectedCategory === category ? 'active' : ''
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </Card>

        {/* Results Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <Text className="text-gray-600">
              Showing {medicines.length} of {pagination.total} medicines
              {searchQuery && ` for "${searchQuery}"`}
              {selectedCategory && ` in ${selectedCategory}`}
            </Text>
          </div>
          
          <Affix offsetTop={80}>
            <Button
              type="primary"
              shape="circle"
              icon={<SlidersHorizontal className="h-4 w-4" />}
              onClick={() => setShowFilters(!showFilters)}
              className="btn-supabase supabase-fab md:hidden"
            />
          </Affix>
        </div>

        {/* Results */}
        {loading ? (
          <div className="flex justify-center py-12">
            <LoadingSpinner size="lg" tip="Loading medicines..." />
          </div>
        ) : medicines.length > 0 ? (
          <>
            {viewMode === 'grid' ? (
              <div className="supabase-grid supabase-grid-4 mb-8">
                {medicines.map((medicine, index) => (
                  <div 
                    key={medicine._id} 
                    className="supabase-animate-fade-in-up"
                    style={{ animationDelay: `${index * 0.05}s` }}
                  >
                    <MedicineCard medicine={medicine} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-4 mb-8">
                {medicines.map((medicine, index) => (
                  <Card 
                    key={medicine._id}
                    className="supabase-card supabase-hover-lift border-0 supabase-animate-fade-in"
                    style={{ animationDelay: `${index * 0.05}s` }}
                  >
                    <Row gutter={[24, 16]} align="middle">
                      <Col xs={24} sm={6} md={4}>
                        <div className="supabase-image-container h-24 w-full">
                          {medicine.images && medicine.images.length > 0 ? (
                            <img
                              src={medicine.images[0]}
                              alt={medicine.name}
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
                        <div className="flex flex-col md:flex-row md:items-center justify-between h-full">
                          <div className="flex-1 mb-4 md:mb-0">
                            <div className="flex items-center gap-2 mb-2">
                              <Title level={5} className="mb-0">
                                {medicine.name}
                              </Title>
                              <div className="supabase-badge supabase-badge-secondary">
                                {medicine.category}
                              </div>
                            </div>
                            
                            <Text className="text-gray-600 mb-2 block">
                              {medicine.description}
                            </Text>
                            
                            <div className="flex items-center gap-4">
                              <Rate 
                                disabled 
                                value={medicine.averageRating || 0} 
                                className="supabase-rating-stars text-sm"
                              />
                              <Text className="text-sm text-gray-500">
                                ({medicine.totalRatings || 0} reviews)
                              </Text>
                              <div className={`supabase-badge ${
                                medicine.quantity > 10 ? 'supabase-badge-success' : 
                                medicine.quantity > 0 ? 'supabase-badge-warning' : 'supabase-badge-error'
                              }`}>
                                {medicine.quantity > 10 ? 'In Stock' : 
                                 medicine.quantity > 0 ? 'Low Stock' : 'Out of Stock'}
                              </div>
                            </div>
                          </div>
                          
                          <div className="text-right">
                            <div className="mb-3">
                              <span className="supabase-price">₹{medicine.price}</span>
                              <Text className="text-sm text-gray-500 block">per unit</Text>
                            </div>
                            
                            <Space>
                              <Link href={`/medicines/${medicine._id}`}>
                                <Button 
                                  icon={<Eye className="h-4 w-4" />}
                                  className="supabase-interactive"
                                >
                                  View Details
                                </Button>
                              </Link>
                              <Button
                                type="primary"
                                icon={<ShoppingCart className="h-4 w-4" />}
                                disabled={medicine.quantity === 0}
                                className="btn-supabase supabase-hover-lift"
                                onClick={(e) => {
                                  e.preventDefault();
                                  if (!user) {
                                    window.location.href = '/auth/login';
                                    return;
                                  }
                                  addToCart(medicine);
                                }}
                              >
                                Add to Cart
                              </Button>
                            </Space>
                          </div>
                        </div>
                      </Col>
                    </Row>
                  </Card>
                ))}
              </div>
            )}

            {/* Pagination */}
            {pagination.total > pagination.pageSize && (
              <div className="flex justify-center">
                <Card className="supabase-card border-0">
                  <Pagination
                    current={pagination.current}
                    total={pagination.total}
                    pageSize={pagination.pageSize}
                    onChange={handlePageChange}
                    showSizeChanger
                    showQuickJumper
                    showTotal={(total, range) => 
                      `${range[0]}-${range[1]} of ${total} medicines`
                    }
                    className="text-center"
                  />
                </Card>
              </div>
            )}
          </>
        ) : (
          <Card className="supabase-card text-center py-16 border-0">
            <Empty
              image={<Pill className="h-16 w-16 text-gray-400 mx-auto" />}
              description={
                <div>
                  <Title level={4} className="text-gray-600 mb-2">
                    No medicines found
                  </Title>
                  <Text className="text-gray-500">
                    {searchQuery || selectedCategory
                      ? 'Try adjusting your search or filters'
                      : 'No medicines are currently available'
                    }
                  </Text>
                </div>
              }
            >
              {(searchQuery || selectedCategory) && (
                <Button 
                  type="primary" 
                  onClick={clearFilters}
                  className="btn-supabase"
                >
                  Clear Filters
                </Button>
              )}
            </Empty>
          </Card>
        )}
      </div>
    </div>
  );
}