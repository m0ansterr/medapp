'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';
import { Badge, Button, Dropdown, Input, Space, Avatar } from 'antd';
import {
  ShoppingCartOutlined,
  UserOutlined,
  SearchOutlined,
  LogoutOutlined,
  ProfileOutlined,
  ShoppingOutlined,
  DashboardOutlined,
  ApiOutlined,
} from '@ant-design/icons';
import { Pill, ChevronDown, X } from 'lucide-react';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { getTotalItems } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProductDropdownOpen, setIsProductDropdownOpen] = useState(false);
  const [isIndustryDropdownOpen, setIsIndustryDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (value) => {
    if (value.trim()) {
      window.location.href = `/medicines?search=${encodeURIComponent(value)}`;
    }
  };

  const handleLogout = async () => {
    await logout();
    setIsMobileMenuOpen(false);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const toggleProductDropdown = (e) => {
    e.stopPropagation();
    setIsProductDropdownOpen(!isProductDropdownOpen);
    setIsIndustryDropdownOpen(false);
  };

  const toggleIndustryDropdown = (e) => {
    e.stopPropagation();
    setIsIndustryDropdownOpen(!isIndustryDropdownOpen);
    setIsProductDropdownOpen(false);
  };

  const hideAllDropdowns = () => {
    setIsProductDropdownOpen(false);
    setIsIndustryDropdownOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest('.dropdown-container')) {
        hideAllDropdowns();
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  const productDropdownItems = [
    { label: 'All Medicines', href: '/medicines' },
    { label: 'Categories', href: '/medicines?category=all' },
    { label: 'Featured Products', href: '/medicines?featured=true' },
    { label: 'New Arrivals', href: '/medicines?sort=newest' },
  ];

  const industryDropdownItems = [
    { label: 'Healthcare', href: '/healthcare' },
    { label: 'Pharmacy', href: '/pharmacy' },
    { label: 'Medical Devices', href: '/medical-devices' },
    { label: 'Wellness', href: '/wellness' },
  ];

  return (
    <>
      {/* Header */}
      <div className="fixed top-0 left-0 w-full z-[9999] p-2.5">
        <div className="container relative z-50 mx-auto px-4 lg:p-0">
          <nav className="w-full my-2 light-glass-effect rounded-2xl overflow-hidden p-3 lg:h-[80px]">
            {/* Desktop Menu */}
            <div className="hidden lg:flex justify-between items-center h-full">
              {/* Logo */}
              <Link href="/" className="text-3xl font-bold header-font text-[#173300] hover:opacity-80 transition-opacity">
                MediStore
              </Link>

              {/* Navigation Links */}
              <div className="flex items-center gap-[30px] flex-1 justify-center">
                <div className="relative dropdown-container">
                  <button 
                    onClick={toggleProductDropdown}
                    className="flex items-center gap-2 text-[#173300] text-base hover:font-bold font-normal header-font leading-snug group transition-all duration-300"
                  >
                    <span>Product</span>
                    <ChevronDown className="w-3 h-3 opacity-80 group-hover:opacity-100 transition-all duration-300" />
                  </button>
                  {isProductDropdownOpen && (
                    <div className="dropdown-menu absolute top-full left-1/2 transform -translate-x-1/2 mt-2 p-4 rounded-lg light-glass-effect w-48 z-50">
                      {productDropdownItems.map((item, index) => (
                        <Link 
                          key={index}
                          href={item.href} 
                          className="block p-2 text-sm text-[#173300] hover:bg-gray-100 rounded transition-colors"
                          onClick={hideAllDropdowns}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                <div className="relative dropdown-container">
                  <button 
                    onClick={toggleIndustryDropdown}
                    className="flex items-center gap-2 text-[#173300] text-base hover:font-bold font-normal header-font leading-snug group transition-all duration-300"
                  >
                    <span>Industry</span>
                    <ChevronDown className="w-3 h-3 opacity-80 group-hover:opacity-100 transition-all duration-300" />
                  </button>
                  {isIndustryDropdownOpen && (
                    <div className="dropdown-menu absolute top-full left-1/2 transform -translate-x-1/2 mt-2 p-4 rounded-lg light-glass-effect w-48 z-50">
                      {industryDropdownItems.map((item, index) => (
                        <Link 
                          key={index}
                          href={item.href} 
                          className="block p-2 text-sm text-[#173300] hover:bg-gray-100 rounded transition-colors"
                          onClick={hideAllDropdowns}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                <Link 
                  href="/api-docs" 
                  className="flex items-center gap-2 text-[#173300] text-base hover:font-bold font-normal header-font leading-snug group transition-all duration-300"
                >
                  <span>API Docs</span>
                </Link>
              </div>

              {/* Desktop Buttons */}
              <div className="lg:flex hidden items-center gap-2">
                {user ? (
                  <div className="flex items-center gap-4">
                    <Link href="/cart">
                      <Badge count={getTotalItems()} size="small">
                        <Button
                          type="text"
                          icon={<ShoppingCartOutlined />}
                          className="flex items-center justify-center w-12 h-12 rounded-xl hover:bg-[#173300] hover:text-[#fcfaf5] transition-all border-2 border-[#173300] text-[#173300]"
                        />
                      </Badge>
                    </Link>
                    
                    <Dropdown
                      menu={{
                        items: [
                          {
                            key: 'profile',
                            icon: <ProfileOutlined />,
                            label: <Link href="/profile">My Profile</Link>,
                          },
                          {
                            key: 'orders',
                            icon: <ShoppingOutlined />,
                            label: <Link href="/orders">My Orders</Link>,
                          },
                          ...(user?.role === 'admin'
                            ? [
                                {
                                  key: 'admin',
                                  icon: <DashboardOutlined />,
                                  label: <Link href="/admin">Admin Dashboard</Link>,
                                },
                              ]
                            : []),
                          {
                            type: 'divider',
                          },
                          {
                            key: 'logout',
                            icon: <LogoutOutlined />,
                            label: 'Sign Out',
                            onClick: handleLogout,
                            danger: true,
                          },
                        ]
                      }}
                      placement="bottomRight"
                      trigger={['click']}
                    >
                      <Button 
                        type="text" 
                        className="flex items-center gap-3 px-4 py-2 rounded-xl hover:bg-[#173300] hover:text-[#fcfaf5] transition-all border-2 border-[#173300] text-[#173300] h-10"
                      >
                        <Avatar 
                          icon={<UserOutlined />} 
                          size="small"
                        />
                        <span className="font-medium max-w-32 truncate hidden xl:block">
                          {user.profile?.full_name || user.email}
                        </span>
                      </Button>
                    </Dropdown>
                  </div>
                ) : (
                  <>
                    <Link href="/auth/login">
                      <button className="inline-flex items-center justify-center rounded-full transition-all duration-300 bg-transparent text-[#173300] border-[#173300] shadow-sm hover:bg-[#173300] hover:text-[#fcfaf5] text-base font-semibold h-10 px-4 py-2 border-2">
                        Log In
                      </button>
                    </Link>
                    <Link href="/auth/register">
                      <button className="inline-flex items-center justify-center rounded-full transition-all duration-300 bg-[#173300] hover:bg-transparent text-[#fcfaf5] hover:text-[#173300] border-2 border-[#173300] shadow text-base font-semibold h-10 px-6 py-2">
                        It's Free → Try now!
                      </button>
                    </Link>
                  </>
                )}
              </div>
            </div>

            {/* Mobile Menu Trigger */}
            <div className="lg:hidden flex justify-between items-center">
              <Link href="/" className="text-2xl font-bold header-font text-[#173300]">
                MediStore
              </Link>
              <button 
                onClick={toggleMobileMenu}
                className="focus:outline-none relative w-10 h-10 flex items-center justify-center"
              >
                <div className={`hamburger-icon ${isMobileMenuOpen ? 'open' : ''}`}>
                  <span className="block w-6 h-0.5 bg-[#173300] transition-all duration-300"></span>
                  <span className="block w-6 h-0.5 bg-[#173300] my-1.5 transition-all duration-300"></span>
                  <span className="block w-6 h-0.5 bg-[#173300] transition-all duration-300"></span>
                </div>
              </button>
            </div>
          </nav>

          {/* Desktop Search Bar */}
          <div className="hidden lg:flex mt-4">
            <div className="w-full">
              <Input.Search
                placeholder="Search medicines, categories, or compositions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onSearch={handleSearch}
                size="large"
                prefix={<SearchOutlined className="text-[#173300]" />}
                className="w-full max-w-2xl mx-auto"
                style={{
                  borderRadius: '12px',
                  border: '2px dashed #b6b6b6',
                  backgroundColor: 'rgba(255, 255, 255, 0.6)',
                  backdropFilter: 'blur(4px)',
                }}
                enterButton={
                  <Button 
                    type="primary" 
                    className="bg-[#173300] border-[#173300] hover:bg-transparent hover:text-[#173300] transition-all duration-300"
                  >
                    Search
                  </Button>
                }
              />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm z-[9997] transition-opacity duration-300 lg:hidden"
          onClick={closeMobileMenu}
        />
      )}

      {/* Mobile Menu Container */}
      <div 
        className={`fixed top-24 right-4 bottom-4 w-80 mobile-menu-container z-[9998] p-6 transition-transform duration-300 flex flex-col justify-between rounded-l-2xl border-2 border-dashed border-[#b6b6b6] lg:hidden ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Menu Items */}
        <div className="flex flex-col items-start w-full">
          {/* Mobile Search */}
          <div className="w-full mb-6">
            <Input.Search
              placeholder="Search medicines..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onSearch={(value) => {
                handleSearch(value);
                closeMobileMenu();
              }}
              size="large"
              prefix={<SearchOutlined className="text-[#173300]" />}
              className="w-full"
              style={{
                borderRadius: '12px',
                border: '2px dashed #b6b6b6',
              }}
            />
          </div>

          <Link 
            href="/medicines" 
            className="w-full text-left py-4 border-b-2 border-dashed border-[#173300] text-[#173300] text-lg font-bold hover:text-gray-600 transition-colors duration-200"
            onClick={closeMobileMenu}
          >
            Product
          </Link>
          
          <Link 
            href="/api-docs" 
            className="w-full text-left py-4 border-b-2 border-dashed border-[#173300] text-[#173300] text-lg font-bold hover:text-gray-600 transition-colors duration-200"
            onClick={closeMobileMenu}
          >
            API Docs
          </Link>

          {user && (
            <>
              <Link 
                href="/cart" 
                className="w-full text-left py-4 border-b-2 border-dashed border-[#173300] text-[#173300] text-lg font-bold hover:text-gray-600 transition-colors duration-200 flex items-center justify-between"
                onClick={closeMobileMenu}
              >
                <span>Shopping Cart</span>
                <Badge count={getTotalItems()} size="small" />
              </Link>
              
              <Link 
                href="/profile" 
                className="w-full text-left py-4 border-b-2 border-dashed border-[#173300] text-[#173300] text-lg font-bold hover:text-gray-600 transition-colors duration-200"
                onClick={closeMobileMenu}
              >
                My Profile
              </Link>
              
              <Link 
                href="/orders" 
                className="w-full text-left py-4 border-b-2 border-dashed border-[#173300] text-[#173300] text-lg font-bold hover:text-gray-600 transition-colors duration-200"
                onClick={closeMobileMenu}
              >
                My Orders
              </Link>

              {user.role === 'admin' && (
                <Link 
                  href="/admin" 
                  className="w-full text-left py-4 border-b-2 border-dashed border-[#173300] text-[#173300] text-lg font-bold hover:text-gray-600 transition-colors duration-200"
                  onClick={closeMobileMenu}
                >
                  Admin Dashboard
                </Link>
              )}

              <button 
                onClick={handleLogout}
                className="w-full text-left py-4 border-b-2 border-dashed border-[#173300] text-red-600 text-lg font-bold hover:text-red-800 transition-colors duration-200"
              >
                Sign Out
              </button>
            </>
          )}
        </div>

        {/* Bottom Button */}
        <div className="w-full px-4 flex flex-col items-center mt-auto">
          {!user ? (
            <Link href="/auth/register" className="w-full">
              <button 
                className="w-full py-4 bg-[#173300] text-[#fcfaf5] rounded-full font-bold text-lg hover:bg-transparent hover:text-[#173300] border-2 border-[#173300] transition-all duration-300"
                onClick={closeMobileMenu}
              >
                Sign Up / Log In
              </button>
            </Link>
          ) : (
            <div className="w-full text-center py-4">
              <div className="flex items-center justify-center gap-3 mb-2">
                <Avatar 
                  icon={<UserOutlined />} 
                  size="default"
                  className="bg-[#173300]"
                />
                <span className="text-[#173300] font-semibold">
                  {user.profile?.full_name || user.email}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}