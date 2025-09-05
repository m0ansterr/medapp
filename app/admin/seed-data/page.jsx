'use client';

import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { Card, Button, Typography, Space, message, Progress } from 'antd';
import { Database, Pill, Users, ShoppingBag } from 'lucide-react';

const { Title, Text } = Typography;

export default function SeedDataPage() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);

  const sampleMedicines = [
    {
      name: 'Paracetamol 500mg',
      description: 'Effective pain reliever and fever reducer. Safe for adults and children over 12 years.',
      composition: 'Paracetamol 500mg',
      price: 25.50,
      quantity: 100,
      category: 'Pain Relief',
      tags: ['fever', 'headache', 'pain relief'],
      images: ['https://images.pexels.com/photos/3683074/pexels-photo-3683074.jpeg?auto=compress&cs=tinysrgb&w=400']
    },
    {
      name: 'Ibuprofen 400mg',
      description: 'Anti-inflammatory pain reliever for muscle pain, arthritis, and inflammation.',
      composition: 'Ibuprofen 400mg',
      price: 35.00,
      quantity: 75,
      category: 'Pain Relief',
      tags: ['inflammation', 'muscle pain', 'arthritis'],
      images: ['https://images.pexels.com/photos/3786126/pexels-photo-3786126.jpeg?auto=compress&cs=tinysrgb&w=400']
    },
    {
      name: 'Amoxicillin 250mg',
      description: 'Broad-spectrum antibiotic for bacterial infections. Prescription required.',
      composition: 'Amoxicillin 250mg',
      price: 120.00,
      quantity: 50,
      category: 'Antibiotics',
      tags: ['antibiotic', 'bacterial infection', 'prescription'],
      images: ['https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg?auto=compress&cs=tinysrgb&w=400']
    },
    {
      name: 'Vitamin D3 1000 IU',
      description: 'Essential vitamin for bone health and immune system support.',
      composition: 'Cholecalciferol 1000 IU',
      price: 45.00,
      quantity: 200,
      category: 'Vitamins',
      tags: ['vitamin', 'bone health', 'immunity'],
      images: ['https://images.pexels.com/photos/3683074/pexels-photo-3683074.jpeg?auto=compress&cs=tinysrgb&w=400']
    },
    {
      name: 'Metformin 500mg',
      description: 'Diabetes medication to control blood sugar levels. Prescription required.',
      composition: 'Metformin Hydrochloride 500mg',
      price: 85.00,
      quantity: 60,
      category: 'Diabetes',
      tags: ['diabetes', 'blood sugar', 'prescription'],
      images: ['https://images.pexels.com/photos/3786126/pexels-photo-3786126.jpeg?auto=compress&cs=tinysrgb&w=400']
    },
    {
      name: 'Lisinopril 10mg',
      description: 'ACE inhibitor for high blood pressure and heart conditions.',
      composition: 'Lisinopril 10mg',
      price: 95.00,
      quantity: 40,
      category: 'Heart Health',
      tags: ['blood pressure', 'heart', 'prescription'],
      images: ['https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg?auto=compress&cs=tinysrgb&w=400']
    },
    {
      name: 'Omeprazole 20mg',
      description: 'Proton pump inhibitor for acid reflux and stomach ulcers.',
      composition: 'Omeprazole 20mg',
      price: 65.00,
      quantity: 80,
      category: 'Digestive',
      tags: ['acid reflux', 'stomach', 'ulcer'],
      images: ['https://images.pexels.com/photos/3683074/pexels-photo-3683074.jpeg?auto=compress&cs=tinysrgb&w=400']
    },
    {
      name: 'Salbutamol Inhaler',
      description: 'Bronchodilator for asthma and breathing difficulties.',
      composition: 'Salbutamol 100mcg per dose',
      price: 150.00,
      quantity: 30,
      category: 'Respiratory',
      tags: ['asthma', 'breathing', 'inhaler'],
      images: ['https://images.pexels.com/photos/3786126/pexels-photo-3786126.jpeg?auto=compress&cs=tinysrgb&w=400']
    },
    {
      name: 'Hydrocortisone Cream 1%',
      description: 'Topical steroid for skin inflammation and eczema.',
      composition: 'Hydrocortisone 1%',
      price: 40.00,
      quantity: 90,
      category: 'Skin Care',
      tags: ['skin', 'inflammation', 'eczema'],
      images: ['https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg?auto=compress&cs=tinysrgb&w=400']
    },
    {
      name: 'Sertraline 50mg',
      description: 'SSRI antidepressant for depression and anxiety. Prescription required.',
      composition: 'Sertraline Hydrochloride 50mg',
      price: 180.00,
      quantity: 25,
      category: 'Mental Health',
      tags: ['depression', 'anxiety', 'prescription'],
      images: ['https://images.pexels.com/photos/3683074/pexels-photo-3683074.jpeg?auto=compress&cs=tinysrgb&w=400']
    }
  ];

  const seedMedicines = async () => {
    if (!user || user.role !== 'admin') {
      message.error('Admin access required');
      return;
    }

    setLoading(true);
    setProgress(0);

    try {
      const token = localStorage.getItem('accessToken');
      
      for (let i = 0; i < sampleMedicines.length; i++) {
        const medicine = sampleMedicines[i];
        
        const response = await fetch('/api/admin/medicines', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify(medicine)
        });

        if (!response.ok) {
          const error = await response.json();
          console.error(`Failed to create ${medicine.name}:`, error);
        }

        setProgress(((i + 1) / sampleMedicines.length) * 100);
        
        // Small delay to show progress
        await new Promise(resolve => setTimeout(resolve, 200));
      }

      message.success('Sample medicines added successfully!');
    } catch (error) {
      console.error('Seed data error:', error);
      message.error('Failed to add sample medicines');
    } finally {
      setLoading(false);
      setProgress(0);
    }
  };

  if (!user || user.role !== 'admin') {
    return (
      <div className="min-h-screen supabase-gradient-light-bg flex items-center justify-center">
        <Card className="supabase-card text-center border-0 max-w-md">
          <Title level={4} className="text-red-600 mb-4">Access Denied</Title>
          <Text>Admin access required to seed data.</Text>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen supabase-gradient-light-bg">
      <div className="supabase-container py-8">
        <div className="max-w-2xl mx-auto">
          <Card className="supabase-card border-0 text-center">
            <div className="supabase-feature-icon w-16 h-16 mx-auto mb-6">
              <Database className="h-8 w-8" />
            </div>
            
            <Title level={2} className="supabase-heading-2 mb-4">
              Seed Sample Data
            </Title>
            
            <Text className="supabase-text-large mb-8 block">
              Add sample medicines to your database for testing and demonstration purposes.
            </Text>

            {loading && (
              <div className="mb-6">
                <Progress 
                  percent={Math.round(progress)} 
                  status="active"
                  strokeColor={{
                    '0%': '#3ecf8e',
                    '100%': '#2dd4bf',
                  }}
                />
                <Text className="text-sm text-gray-600 mt-2 block">
                  Adding sample medicines...
                </Text>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="text-center p-4 supabase-gradient-light-bg rounded-lg">
                <Pill className="h-8 w-8 text-green-600 mx-auto mb-2" />
                <Title level={4} className="mb-1">10 Medicines</Title>
                <Text className="text-gray-600">Sample medicine catalog</Text>
              </div>
              
              <div className="text-center p-4 supabase-gradient-light-bg rounded-lg">
                <ShoppingBag className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                <Title level={4} className="mb-1">5 Categories</Title>
                <Text className="text-gray-600">Different medicine types</Text>
              </div>
              
              <div className="text-center p-4 supabase-gradient-light-bg rounded-lg">
                <Users className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                <Title level={4} className="mb-1">Ready to Use</Title>
                <Text className="text-gray-600">Instant demo data</Text>
              </div>
            </div>

            <Space direction="vertical" size="large" className="w-full">
              <Button
                type="primary"
                size="large"
                onClick={seedMedicines}
                loading={loading}
                disabled={loading}
                className="btn-supabase supabase-hover-lift"
              >
                {loading ? 'Adding Sample Data...' : 'Add Sample Medicines'}
              </Button>
              
              <Text className="text-sm text-gray-500">
                This will add 10 sample medicines with different categories and realistic data.
              </Text>
            </Space>
          </Card>
        </div>
      </div>
    </div>
  );
}