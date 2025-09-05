import Link from 'next/link';
import { Star, ShoppingCart, Pill, Heart, Eye, TrendingUp } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';
import { Card, Button, Rate, Typography, Space, Tooltip, message } from 'antd';

const { Text, Title } = Typography;

export default function MedicineCard({ medicine, showComparison = false }) {
  const { user } = useAuth();
  const { addToCart } = useCart();

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!user) {
      window.location.href = '/auth/login';
      return;
    }
    
    addToCart(medicine);
    message.success(`${medicine.name} added to cart!`);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    message.info('Wishlist feature coming soon!');
  };

  return (
    <Link href={`/medicines/${medicine._id}`}>
      <div className="product-card group">
        {/* Image Container */}
        <div className="product-image">
          {medicine.images && medicine.images.length > 0 ? (
            <img
              src={medicine.images[0]}
              alt={medicine.name}
              className="responsive-image"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary-50 to-primary-100">
              <Pill className="h-16 w-16 text-primary-300" />
            </div>
          )}
          
          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            <div className="badge badge-primary text-small-3">
              {medicine.category}
            </div>
            {medicine.averageRating >= 4.5 && (
              <div className="badge badge-warning flex items-center gap-1 text-small-3">
                <Star className="h-3 w-3" />
                Top Rated
              </div>
            )}
          </div>

          {/* Stock Status */}
          <div className="absolute top-3 right-3">
            <div className={`badge text-small-3 ${
              medicine.quantity > 10 ? 'badge-success' : 
              medicine.quantity > 0 ? 'badge-warning' : 'badge-error'
            }`}>
              {medicine.quantity > 10 ? 'In Stock' : 
               medicine.quantity > 0 ? `${medicine.quantity} Left` : 'Out of Stock'}
            </div>
          </div>

          {/* Hover Actions Overlay */}
          <div className="absolute inset-0 bg-black bg-opacity-60 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
            <Space size="middle">
              <Tooltip title="Quick View">
                <Button 
                  type="primary" 
                  shape="circle" 
                  icon={<Eye className="h-4 w-4" />}
                  className="btn-primary hover-scale"
                  onClick={(e) => e.preventDefault()}
                />
              </Tooltip>
              <Tooltip title="Add to Wishlist">
                <Button 
                  type="default" 
                  shape="circle" 
                  icon={<Heart className="h-4 w-4" />}
                  className="bg-white text-gray-600 hover:text-red-500 hover-scale"
                  onClick={handleWishlist}
                />
              </Tooltip>
              {showComparison && (
                <Tooltip title="Compare">
                  <Button 
                    type="default" 
                    shape="circle" 
                    icon={<TrendingUp className="h-4 w-4" />}
                    className="bg-white text-gray-600 hover:text-primary-300 hover-scale"
                    onClick={(e) => e.preventDefault()}
                  />
                </Tooltip>
              )}
            </Space>
          </div>

          {/* Trending Badge */}
          {medicine.totalRatings > 50 && (
            <div className="absolute bottom-3 left-3">
              <div className="badge bg-gradient-to-r from-orange-400 to-pink-400 text-white flex items-center gap-1 text-small-3">
                <TrendingUp className="h-3 w-3" />
                Trending
              </div>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="product-content">
          <div className="mb-3">
            <Title level={5} className="product-title group-hover:text-primary-300 transition-colors line-clamp-2">
              {medicine.name}
            </Title>
            
            <Text className="product-description line-clamp-2">
              {medicine.description}
            </Text>
          </div>

          {/* Rating */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Rate 
                disabled 
                value={medicine.averageRating || 0} 
                className="text-sm"
                style={{ fontSize: '14px' }}
              />
              <Text className="text-small-2 text-gray-500">
                ({medicine.totalRatings || 0})
              </Text>
            </div>
            {medicine.averageRating >= 4.0 && (
              <div className="text-small-3 text-green-600 font-medium">
                Highly Rated
              </div>
            )}
          </div>

          {/* Price and Actions */}
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="product-price">
                ₹{medicine.price}
              </div>
              <Text className="text-small-2 text-gray-500">per unit</Text>
            </div>

            <Button
              type="primary"
              onClick={handleAddToCart}
              disabled={medicine.quantity === 0}
              icon={<ShoppingCart className="h-4 w-4" />}
              className={`btn-primary font-semibold ${
                medicine.quantity === 0 ? 'opacity-50 cursor-not-allowed' : 'hover-lift'
              }`}
              size="small"
            >
              {medicine.quantity === 0 ? 'Out of Stock' : 'Add to Cart'}
            </Button>
          </div>

          {/* Composition Preview */}
          <div className="pt-3 border-t border-gray-100">
            <Text className="text-small-3 text-gray-500 line-clamp-1">
              <strong>Composition:</strong> {medicine.composition}
            </Text>
          </div>

          {/* Tags */}
          {medicine.tags && medicine.tags.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1">
              {medicine.tags.slice(0, 2).map((tag, index) => (
                <div key={index} className="badge badge-secondary text-small-3">
                  {tag}
                </div>
              ))}
              {medicine.tags.length > 2 && (
                <div className="badge badge-secondary text-small-3">
                  +{medicine.tags.length - 2}
                </div>
              )}
            </div>
          )}

          {/* Comparison Info */}
          {showComparison && (
            <div className="mt-3 pt-3 border-t border-gray-100">
              <div className="flex items-center justify-between text-small-3">
                <span className="text-gray-600">vs Generic:</span>
                <span className="text-green-600 font-medium">Save 40%</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}