'use client';

import { useState } from 'react';
import { Card, Slider, Checkbox, Radio, Space, Button, Typography, Divider } from 'antd';
import { Filter, X, RotateCcw } from 'lucide-react';

const { Title, Text } = Typography;

export default function MedicineFilters({ 
  onFiltersChange, 
  initialFilters = {},
  onClose 
}) {
  const [filters, setFilters] = useState({
    priceRange: [0, 1000],
    categories: [],
    inStock: false,
    rating: 0,
    ...initialFilters
  });

  const categories = [
    'Pain Relief', 'Antibiotics', 'Vitamins', 'Diabetes', 
    'Heart Health', 'Digestive', 'Respiratory', 'Skin Care',
    'Mental Health', 'Women\'s Health', 'Men\'s Health', 'Child Care'
  ];

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFiltersChange?.(newFilters);
  };

  const handleCategoryChange = (checkedValues) => {
    handleFilterChange('categories', checkedValues);
  };

  const resetFilters = () => {
    const defaultFilters = {
      priceRange: [0, 1000],
      categories: [],
      inStock: false,
      rating: 0,
    };
    setFilters(defaultFilters);
    onFiltersChange?.(defaultFilters);
  };

  const hasActiveFilters = 
    filters.categories.length > 0 || 
    filters.inStock || 
    filters.rating > 0 || 
    filters.priceRange[0] > 0 || 
    filters.priceRange[1] < 1000;

  return (
    <Card className="supabase-card border-0 h-full">
      <div className="flex items-center justify-between mb-6">
        <Title level={4} className="mb-0 flex items-center">
          <Filter className="h-5 w-5 mr-2 text-green-600" />
          Filters
        </Title>
        <Space>
          {hasActiveFilters && (
            <Button 
              size="small" 
              icon={<RotateCcw className="h-4 w-4" />}
              onClick={resetFilters}
              className="supabase-interactive"
            >
              Reset
            </Button>
          )}
          {onClose && (
            <Button 
              type="text" 
              size="small" 
              icon={<X className="h-4 w-4" />}
              onClick={onClose}
              className="supabase-interactive"
            />
          )}
        </Space>
      </div>

      <div className="space-y-6">
        {/* Price Range */}
        <div>
          <Text className="font-semibold text-gray-700 mb-3 block">
            Price Range (₹)
          </Text>
          <Slider
            range
            min={0}
            max={1000}
            step={10}
            value={filters.priceRange}
            onChange={(value) => handleFilterChange('priceRange', value)}
            tooltip={{
              formatter: (value) => `₹${value}`
            }}
            className="mb-2"
          />
          <div className="flex justify-between text-sm text-gray-500">
            <span>₹{filters.priceRange[0]}</span>
            <span>₹{filters.priceRange[1]}</span>
          </div>
        </div>

        <Divider />

        {/* Categories */}
        <div>
          <Text className="font-semibold text-gray-700 mb-3 block">
            Categories
          </Text>
          <Checkbox.Group
            value={filters.categories}
            onChange={handleCategoryChange}
            className="w-full"
          >
            <div className="space-y-2">
              {categories.map(category => (
                <div key={category} className="flex items-center">
                  <Checkbox 
                    value={category}
                    className="supabase-interactive"
                  >
                    <Text className="text-gray-700">{category}</Text>
                  </Checkbox>
                </div>
              ))}
            </div>
          </Checkbox.Group>
        </div>

        <Divider />

        {/* Availability */}
        <div>
          <Text className="font-semibold text-gray-700 mb-3 block">
            Availability
          </Text>
          <Checkbox
            checked={filters.inStock}
            onChange={(e) => handleFilterChange('inStock', e.target.checked)}
            className="supabase-interactive"
          >
            <Text className="text-gray-700">In Stock Only</Text>
          </Checkbox>
        </div>

        <Divider />

        {/* Minimum Rating */}
        <div>
          <Text className="font-semibold text-gray-700 mb-3 block">
            Minimum Rating
          </Text>
          <Radio.Group
            value={filters.rating}
            onChange={(e) => handleFilterChange('rating', e.target.value)}
            className="w-full"
          >
            <div className="space-y-2">
              {[4, 3, 2, 1, 0].map(rating => (
                <div key={rating} className="flex items-center">
                  <Radio 
                    value={rating}
                    className="supabase-interactive"
                  >
                    <div className="flex items-center">
                      <Text className="text-gray-700 mr-2">
                        {rating === 0 ? 'All Ratings' : `${rating}+ Stars`}
                      </Text>
                      {rating > 0 && (
                        <div className="flex">
                          {Array.from({ length: rating }, (_, i) => (
                            <Star key={i} className="h-3 w-3 text-yellow-400 fill-current" />
                          ))}
                        </div>
                      )}
                    </div>
                  </Radio>
                </div>
              ))}
            </div>
          </Radio.Group>
        </div>
      </div>
    </Card>
  );
}