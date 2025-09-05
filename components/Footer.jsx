import Link from 'next/link';
import { Typography, Row, Col, Space } from 'antd';
import { 
  Pill, 
  Mail, 
  Phone, 
  MapPin, 
  Twitter, 
  Facebook, 
  Instagram, 
  Linkedin,
  Github,
  ExternalLink,
  Send,
  Award,
  Shield,
  Truck,
  Clock
} from 'lucide-react';

const { Title, Paragraph, Text } = Typography;

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    teams: [
      { label: 'Support', href: '/support' },
      { label: 'Operations', href: '/operations' },
      { label: 'Sales', href: '/sales' },
      { label: 'Product', href: '/product' },
      { label: 'Engineering', href: '/engineering' },
    ],
    tools: [
      { label: 'Medicine Search', href: '/medicines' },
      { label: 'Health Tracker', href: '/health-tracker', disabled: true },
      { label: 'Prescription Manager', href: '/prescriptions' },
      { label: 'Mobile App', href: '/mobile' },
      { label: 'API Access', href: '/api-docs' },
      { label: 'Integrations', href: '/integrations' },
    ],
    resources: [
      { label: 'Help Center', href: '/help' },
      { label: 'Medicine Database', href: '/database' },
      { label: 'Health Library', href: '/library' },
      { label: 'API Documentation', href: '/api-docs', external: true },
      { label: 'Changelog', href: '/changelog' },
      { label: 'Customers', href: '/customers' },
      { label: 'Community Program', href: '/community' },
    ],
    about: [
      { label: 'Behind MediStore', href: '/about', external: true },
      { label: 'Work with us', href: '/careers', external: true },
      { label: 'Our Blog', href: '/blog' },
      { label: 'Press Kit', href: '/press-kit', external: true },
    ],
    compare: [
      { label: 'vs Traditional Pharmacy', href: '/compare/pharmacy' },
      { label: 'vs Online Competitors', href: '/compare/competitors' },
      { label: 'vs Brand Medicines', href: '/compare/brands' },
    ]
  };

  const socialLinks = [
    { icon: Twitter, href: 'https://twitter.com/medistore', label: 'Twitter' },
    { icon: Linkedin, href: 'https://linkedin.com/company/medistore', label: 'LinkedIn' },
  ];

  const legalLinks = [
    { label: 'Privacy', href: '/privacy' },
    { label: 'Security', href: '/security' },
    { label: 'User Terms', href: '/terms' },
    { label: 'Customer Terms', href: '/customer-terms' },
  ];

  return (
    <footer className="relative font-family-title line-height-larger">
      <div className="container mx-auto px-4 py-16">
        <div className="relative bg-gray-100 shadow-lg rounded-[20px] p-8 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Brand Section */}
            <div className="lg:col-span-12 font-family-title flex flex-col">
              <div className="flex flex-col gap-3 pr-0 lg:pr-10">
                <div className="flex items-end">
                  <div className="flex items-center">
                    <div className="w-7 h-7 bg-gradient-to-br from-primary-300 to-primary-400 rounded-lg flex items-center justify-center mr-2">
                      <Pill className="h-4 w-4 text-white" />
                    </div>
                    <Title level={3} className="text-[#173300] mb-0 font-bold">
                      MediStore
                    </Title>
                  </div>
                </div>
                <div className="text-base pt-1 leading-relaxed text-gray-700">
                  MediStore is part of the healthcare innovation family.<br />
                  We've been building solutions for better health and medicine access since 2024.
                </div>
              </div>
            </div>

            {/* Links Grid */}
            <div className="lg:col-span-12 w-full flex flex-col lg:flex-row">
              <div className="flex-1 grid grid-cols-2 lg:grid-cols-5 gap-8">
                {/* For all teams */}
                <div className="flex-grow font-family-title flex flex-col">
                  <div className="font-family-title text-sm text-gray-600 font-medium mb-4">
                    For all teams
                  </div>
                  <ul className="font-family-system font-weight-regular flex flex-col space-y-2">
                    {footerLinks.teams.map((link, index) => (
                      <li key={index}>
                        <Link 
                          href={link.href}
                          className="transition text-sm font-family-title text-gray-700 hover:text-pink-600 hover:font-medium"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tools */}
                <div className="flex-grow font-family-title flex flex-col">
                  <div className="font-family-title text-sm text-gray-600 font-medium mb-4">
                    Tools
                  </div>
                  <ul className="font-family-system font-weight-regular flex flex-col space-y-2">
                    {footerLinks.tools.map((link, index) => (
                      <li key={index}>
                        {link.disabled ? (
                          <span className="transition text-sm font-family-title text-gray-400 cursor-default">
                            {link.label}
                          </span>
                        ) : (
                          <Link 
                            href={link.href}
                            className="transition text-sm font-family-title text-gray-700 hover:text-pink-600 hover:font-medium"
                          >
                            {link.label}
                          </Link>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Resources */}
                <div className="flex-grow font-family-title flex flex-col">
                  <div className="font-family-title text-sm text-gray-600 font-medium mb-4">
                    Resources
                  </div>
                  <ul className="font-family-system font-weight-regular flex flex-col space-y-2">
                    {footerLinks.resources.map((link, index) => (
                      <li key={index}>
                        <Link 
                          href={link.href}
                          className="transition text-sm font-family-title text-gray-700 hover:text-pink-600 hover:font-medium"
                          {...(link.external && { target: '_blank', rel: 'noreferrer' })}
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* About us */}
                <div className="flex-grow font-family-title flex flex-col">
                  <div className="font-family-title text-sm text-gray-600 font-medium mb-4">
                    About us
                  </div>
                  <ul className="font-family-system font-weight-regular flex flex-col space-y-2">
                    {footerLinks.about.map((link, index) => (
                      <li key={index}>
                        <Link 
                          href={link.href}
                          className="transition text-sm font-family-title text-gray-700 hover:text-pink-600 hover:font-medium"
                          {...(link.external && { target: '_blank', rel: 'noreferrer' })}
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Compare */}
                <div className="flex-grow font-family-title flex flex-col">
                  <div className="font-family-title text-sm text-gray-600 font-medium mb-4">
                    Compare
                  </div>
                  <ul className="font-family-system font-weight-regular flex flex-col space-y-2">
                    {footerLinks.compare.map((link, index) => (
                      <li key={index}>
                        <Link 
                          href={link.href}
                          className="transition text-sm font-family-title text-gray-700 hover:text-pink-600 hover:font-medium"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div className="border-b border-gray-300 pb-4 flex items-center justify-end gap-3 mt-8">
            {socialLinks.map((social, index) => (
              <Link
                key={index}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="text-gray-700 hover:text-pink-600 transition-colors"
                aria-label={`Go to ${social.label.toLowerCase()}`}
              >
                <social.icon className="w-4 h-4" />
              </Link>
            ))}
          </div>

          {/* Bottom Section */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-8">
            <ul className="lg:col-span-9 col-span-12 flex flex-wrap gap-6">
              {legalLinks.map((link, index) => (
                <li key={index} className="text-sm font-medium">
                  <Link 
                    href={link.href}
                    className="text-gray-700 hover:text-pink-600 transition-colors text-sm font-family-title"
                    target="_blank"
                    rel="noreferrer"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="lg:col-span-3 col-span-12 text-sm text-right text-gray-600">
              ©{currentYear} MediStore. All rights reserved.
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .font-family-title {
          font-family: 'Roboto Mono', monospace;
        }
        
        .font-family-system {
          font-family: 'Inter', sans-serif;
        }
        
        .line-height-larger {
          line-height: 1.6;
        }
      `}</style>
    </footer>
  );
}