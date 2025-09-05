import { Spin, Typography } from 'antd';
import { LoadingOutlined } from '@ant-design/icons';
import { Pill } from 'lucide-react';

const { Text } = Typography;

export default function LoadingSpinner({ size = 'default', tip = 'Loading...', showIcon = true }) {
  const getSpinnerSize = () => {
    switch (size) {
      case 'small': return 16;
      case 'large': return 48;
      case 'lg': return 48;
      default: return 24;
    }
  };

  const antIcon = (
    <LoadingOutlined 
      style={{ 
        fontSize: getSpinnerSize(), 
        color: 'var(--supabase-brand)' 
      }} 
      spin 
    />
  );

  const customIcon = (
    <div className="relative">
      <div className="supabase-spinner w-8 h-8"></div>
      {showIcon && (
        <div className="absolute inset-0 flex items-center justify-center">
          <Pill className="h-4 w-4 text-green-600" />
        </div>
      )}
    </div>
  );

  return (
    <div className="flex flex-col justify-center items-center p-8">
      <div className="supabase-card p-8 text-center border-0">
        <Spin 
          indicator={size === 'lg' ? customIcon : antIcon}
          tip={
            <Text className="text-gray-600 mt-4 block font-medium">
              {tip}
            </Text>
          }
          size={size}
          className="supabase-loading"
        />
      </div>
    </div>
  );
}