'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import LoadingSpinner from '@/components/LoadingSpinner';
import { uploadMultipleFiles } from '@/utils/fileUpload';
import { 
  Card,
  Button,
  Table,
  Modal,
  Form,
  Input,
  InputNumber,
  Select,
  Upload,
  message,
  Space,
  Tag,
  Popconfirm,
  Typography,
  Row,
  Col,
  Statistic
} from 'antd';
import { 
  Plus,
  Edit,
  Trash2,
  Eye,
  Upload as UploadIcon,
  Pill,
  Package,
  TrendingUp,
  AlertCircle
} from 'lucide-react';
import { 
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  EyeOutlined,
  UploadOutlined
} from '@ant-design/icons';

const { Title, Text } = Typography;
const { TextArea } = Input;
const { Option } = Select;

export default function AdminMedicinesPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingMedicine, setEditingMedicine] = useState(null);
  const [form] = Form.useForm();
  const [submitting, setSubmitting] = useState(false);
  const [fileList, setFileList] = useState([]);
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 10,
    total: 0
  });

  const categories = [
    'Pain Relief', 'Antibiotics', 'Vitamins', 'Diabetes', 
    'Heart Health', 'Digestive', 'Respiratory', 'Skin Care',
    'Mental Health', 'Women\'s Health', 'Men\'s Health', 'Child Care'
  ];

  useEffect(() => {
    if (!authLoading) {
      if (!user) {
        router.push('/auth/login');
        return;
      }
      
      if (user.role !== 'admin') {
        router.push('/');
        return;
      }

      fetchMedicines();
    }
  }, [user, authLoading, router, pagination.current]);

  const fetchMedicines = async () => {
    try {
      const token = localStorage.getItem('accessToken');
      const response = await fetch(`/api/admin/medicines?page=${pagination.current}&limit=${pagination.pageSize}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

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
      message.error('Failed to fetch medicines');
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = () => {
    setEditingMedicine(null);
    form.resetFields();
    setFileList([]);
    setModalVisible(true);
  };

  const handleEdit = (medicine) => {
    setEditingMedicine(medicine);
    form.setFieldsValue({
      name: medicine.name,
      description: medicine.description,
      composition: medicine.composition,
      price: medicine.price,
      quantity: medicine.quantity,
      category: medicine.category,
      tags: medicine.tags?.join(', ') || ''
    });
    
    // Set existing images
    const existingFiles = (medicine.images || []).map((url, index) => ({
      uid: `existing-${index}`,
      name: `image-${index + 1}`,
      status: 'done',
      url: url
    }));
    setFileList(existingFiles);
    setModalVisible(true);
  };

  const handleDelete = async (medicineId) => {
    try {
      const token = localStorage.getItem('accessToken');
      const response = await fetch(`/api/admin/medicines/${medicineId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        message.success('Medicine deleted successfully');
        fetchMedicines();
      } else {
        message.error('Failed to delete medicine');
      }
    } catch (error) {
      console.error('Delete error:', error);
      message.error('Failed to delete medicine');
    }
  };

  const handleSubmit = async (values) => {
    setSubmitting(true);

    try {
      // Handle file uploads
      let imageUrls = [];
      
      // Keep existing images
      const existingImages = fileList
        .filter(file => file.status === 'done' && file.url)
        .map(file => file.url);
      
      // Upload new images
      const newFiles = fileList.filter(file => file.originFileObj);
      if (newFiles.length > 0) {
        const uploadResult = await uploadMultipleFiles(newFiles.map(file => file.originFileObj));
        if (uploadResult.success) {
          imageUrls = [...existingImages, ...uploadResult.urls];
        } else {
          message.error('Failed to upload images');
          return;
        }
      } else {
        imageUrls = existingImages;
      }

      const medicineData = {
        ...values,
        tags: values.tags ? values.tags.split(',').map(tag => tag.trim()).filter(tag => tag) : [],
        images: imageUrls
      };

      const token = localStorage.getItem('accessToken');
      const url = editingMedicine 
        ? `/api/admin/medicines/${editingMedicine._id}`
        : '/api/admin/medicines';
      
      const method = editingMedicine ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(medicineData)
      });

      if (response.ok) {
        message.success(`Medicine ${editingMedicine ? 'updated' : 'created'} successfully`);
        setModalVisible(false);
        fetchMedicines();
      } else {
        const error = await response.json();
        message.error(error.error || 'Failed to save medicine');
      }
    } catch (error) {
      console.error('Submit error:', error);
      message.error('Failed to save medicine');
    } finally {
      setSubmitting(false);
    }
  };

  const columns = [
    {
      title: 'Image',
      dataIndex: 'images',
      key: 'image',
      width: 80,
      render: (images) => (
        <div className="supabase-image-container h-12 w-12">
          {images && images.length > 0 ? (
            <img
              src={images[0]}
              alt="Medicine"
              className="supabase-image w-full h-full object-cover rounded-lg"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center supabase-gradient-light-bg rounded-lg">
              <Pill className="h-4 w-4 text-green-400" />
            </div>
          )}
        </div>
      )
    },
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
      render: (text) => <Text className="font-medium">{text}</Text>
    },
    {
      title: 'Category',
      dataIndex: 'category',
      key: 'category',
      render: (category) => (
        <Tag color="blue" className="supabase-badge">
          {category}
        </Tag>
      )
    },
    {
      title: 'Price',
      dataIndex: 'price',
      key: 'price',
      render: (price) => (
        <Text className="font-semibold supabase-text-gradient">₹{price}</Text>
      )
    },
    {
      title: 'Stock',
      dataIndex: 'quantity',
      key: 'quantity',
      render: (quantity) => (
        <Tag 
          color={quantity > 10 ? 'green' : quantity > 0 ? 'orange' : 'red'}
          className="supabase-badge"
        >
          {quantity} units
        </Tag>
      )
    },
    {
      title: 'Rating',
      key: 'rating',
      render: (_, record) => (
        <div className="text-center">
          <Text className="font-medium">
            {record.averageRating?.toFixed(1) || '0.0'} ★
          </Text>
          <Text className="text-sm text-gray-500 block">
            ({record.totalRatings || 0} reviews)
          </Text>
        </div>
      )
    },
    {
      title: 'Status',
      dataIndex: 'isActive',
      key: 'status',
      render: (isActive) => (
        <Tag 
          color={isActive ? 'green' : 'red'}
          className="supabase-badge"
        >
          {isActive ? 'Active' : 'Inactive'}
        </Tag>
      )
    },
    {
      title: 'Actions',
      key: 'actions',
      width: 150,
      render: (_, record) => (
        <Space>
          <Button
            type="text"
            icon={<EyeOutlined />}
            onClick={() => window.open(`/medicines/${record._id}`, '_blank')}
            className="supabase-interactive"
          />
          <Button
            type="text"
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
            className="supabase-interactive"
          />
          <Popconfirm
            title="Delete Medicine"
            description="Are you sure you want to delete this medicine?"
            onConfirm={() => handleDelete(record._id)}
            okText="Yes"
            cancelText="No"
          >
            <Button
              type="text"
              danger
              icon={<DeleteOutlined />}
              className="supabase-interactive"
            />
          </Popconfirm>
        </Space>
      )
    }
  ];

  const uploadProps = {
    fileList,
    onChange: ({ fileList: newFileList }) => setFileList(newFileList),
    beforeUpload: () => false, // Prevent auto upload
    listType: 'picture-card',
    multiple: true,
    accept: 'image/*'
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen supabase-gradient-light-bg flex items-center justify-center">
        <LoadingSpinner size="lg" tip="Loading medicines..." />
      </div>
    );
  }

  if (!user || user.role !== 'admin') {
    return null;
  }

  const stats = {
    total: medicines.length,
    active: medicines.filter(m => m.isActive).length,
    lowStock: medicines.filter(m => m.quantity <= 10).length,
    outOfStock: medicines.filter(m => m.quantity === 0).length
  };

  return (
    <div className="min-h-screen supabase-gradient-light-bg">
      <div className="supabase-container py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <Title level={1} className="supabase-heading-2 mb-2">
              Manage Medicines
            </Title>
            <Text className="supabase-text-large">
              Add, edit, and manage your medicine inventory
            </Text>
          </div>
          
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={handleAdd}
            className="btn-supabase supabase-hover-lift"
            size="large"
          >
            Add Medicine
          </Button>
        </div>

        {/* Stats */}
        <Row gutter={[24, 24]} className="mb-8">
          <Col xs={12} sm={6}>
            <Card className="supabase-card text-center border-0">
              <Statistic
                title="Total Medicines"
                value={stats.total}
                valueStyle={{ color: 'var(--primary-300)' }}
                prefix={<Package className="h-4 w-4" />}
              />
            </Card>
          </Col>
          <Col xs={12} sm={6}>
            <Card className="supabase-card text-center border-0">
              <Statistic
                title="Active"
                value={stats.active}
                valueStyle={{ color: '#10b981' }}
                prefix={<TrendingUp className="h-4 w-4" />}
              />
            </Card>
          </Col>
          <Col xs={12} sm={6}>
            <Card className="supabase-card text-center border-0">
              <Statistic
                title="Low Stock"
                value={stats.lowStock}
                valueStyle={{ color: '#f59e0b' }}
                prefix={<AlertCircle className="h-4 w-4" />}
              />
            </Card>
          </Col>
          <Col xs={12} sm={6}>
            <Card className="supabase-card text-center border-0">
              <Statistic
                title="Out of Stock"
                value={stats.outOfStock}
                valueStyle={{ color: '#ef4444' }}
                prefix={<AlertCircle className="h-4 w-4" />}
              />
            </Card>
          </Col>
        </Row>

        {/* Medicines Table */}
        <Card className="supabase-card border-0">
          <Table
            columns={columns}
            dataSource={medicines}
            rowKey="_id"
            pagination={{
              current: pagination.current,
              pageSize: pagination.pageSize,
              total: pagination.total,
              onChange: (page, pageSize) => {
                setPagination(prev => ({ ...prev, current: page, pageSize }));
              },
              showSizeChanger: true,
              showQuickJumper: true,
              showTotal: (total, range) => 
                `${range[0]}-${range[1]} of ${total} medicines`
            }}
            className="supabase-table"
            scroll={{ x: 800 }}
          />
        </Card>

        {/* Add/Edit Modal */}
        <Modal
          title={editingMedicine ? 'Edit Medicine' : 'Add New Medicine'}
          open={modalVisible}
          onCancel={() => setModalVisible(false)}
          footer={null}
          width={800}
          className="supabase-modal"
        >
          <Form
            form={form}
            onFinish={handleSubmit}
            layout="vertical"
            className="space-y-4"
          >
            <Row gutter={[16, 16]}>
              <Col xs={24} sm={12}>
                <Form.Item
                  name="name"
                  label="Medicine Name"
                  rules={[{ required: true, message: 'Please enter medicine name' }]}
                >
                  <Input 
                    placeholder="Enter medicine name"
                    className="supabase-input"
                  />
                </Form.Item>
              </Col>
              
              <Col xs={24} sm={12}>
                <Form.Item
                  name="category"
                  label="Category"
                  rules={[{ required: true, message: 'Please select category' }]}
                >
                  <Select 
                    placeholder="Select category"
                    className="w-full"
                  >
                    {categories.map(category => (
                      <Option key={category} value={category}>
                        {category}
                      </Option>
                    ))}
                  </Select>
                </Form.Item>
              </Col>
            </Row>

            <Form.Item
              name="description"
              label="Description"
              rules={[{ required: true, message: 'Please enter description' }]}
            >
              <TextArea
                placeholder="Enter medicine description"
                rows={3}
                className="supabase-input"
              />
            </Form.Item>

            <Form.Item
              name="composition"
              label="Composition"
              rules={[{ required: true, message: 'Please enter composition' }]}
            >
              <TextArea
                placeholder="Enter medicine composition"
                rows={2}
                className="supabase-input"
              />
            </Form.Item>

            <Row gutter={[16, 16]}>
              <Col xs={24} sm={12}>
                <Form.Item
                  name="price"
                  label="Price (₹)"
                  rules={[
                    { required: true, message: 'Please enter price' },
                    { type: 'number', min: 0.01, message: 'Price must be greater than 0' }
                  ]}
                >
                  <InputNumber
                    placeholder="0.00"
                    min={0.01}
                    step={0.01}
                    className="w-full supabase-input"
                    formatter={value => `₹ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                    parser={value => value.replace(/₹\s?|(,*)/g, '')}
                  />
                </Form.Item>
              </Col>
              
              <Col xs={24} sm={12}>
                <Form.Item
                  name="quantity"
                  label="Stock Quantity"
                  rules={[
                    { required: true, message: 'Please enter quantity' },
                    { type: 'number', min: 0, message: 'Quantity cannot be negative' }
                  ]}
                >
                  <InputNumber
                    placeholder="0"
                    min={0}
                    className="w-full supabase-input"
                  />
                </Form.Item>
              </Col>
            </Row>

            <Form.Item
              name="tags"
              label="Tags (comma separated)"
            >
              <Input
                placeholder="e.g., fever, headache, pain relief"
                className="supabase-input"
              />
            </Form.Item>

            <Form.Item
              label="Medicine Images"
            >
              <Upload {...uploadProps}>
                {fileList.length >= 5 ? null : (
                  <div className="flex flex-col items-center justify-center p-4">
                    <UploadIcon className="h-8 w-8 text-gray-400 mb-2" />
                    <Text className="text-gray-600">Upload Images</Text>
                  </div>
                )}
              </Upload>
              <Text className="text-sm text-gray-500 mt-2 block">
                Upload up to 5 images. Supported formats: JPG, PNG, GIF
              </Text>
            </Form.Item>

            <div className="flex justify-end space-x-4 pt-4 border-t border-gray-200">
              <Button
                onClick={() => setModalVisible(false)}
                disabled={submitting}
                className="supabase-interactive"
              >
                Cancel
              </Button>
              <Button
                type="primary"
                htmlType="submit"
                loading={submitting}
                className="btn-supabase supabase-hover-lift"
              >
                {editingMedicine ? 'Update Medicine' : 'Add Medicine'}
              </Button>
            </div>
          </Form>
        </Modal>
      </div>
    </div>
  );
}