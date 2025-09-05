'use client';

import { AntdRegistry } from '@ant-design/nextjs-registry';
import { ConfigProvider } from 'antd';

const supabaseTheme = {
  token: {
    // Supabase Brand Colors
    colorPrimary: '#3ecf8e', // Supabase green
    colorSuccess: '#10b981', // Success green
    colorWarning: '#f59e0b', // Warning amber
    colorError: '#ef4444', // Error red
    colorInfo: '#3b82f6', // Info blue
    
    // Background colors
    colorBgContainer: '#ffffff',
    colorBgElevated: '#ffffff',
    colorBgLayout: '#f8fafc',
    colorBgBase: '#ffffff',
    
    // Text colors
    colorText: '#1e293b',
    colorTextSecondary: '#64748b',
    colorTextTertiary: '#94a3b8',
    colorTextQuaternary: '#cbd5e1',
    
    // Border colors
    colorBorder: '#e2e8f0',
    colorBorderSecondary: '#f1f5f9',
    
    // Border and radius - Supabase style
    borderRadius: 12,
    borderRadiusLG: 16,
    borderRadiusSM: 8,
    borderRadiusXS: 6,
    
    // Typography - Inter font family
    fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    fontSize: 14,
    fontSizeLG: 16,
    fontSizeSM: 12,
    fontSizeXL: 20,
    fontSizeHeading1: 38,
    fontSizeHeading2: 30,
    fontSizeHeading3: 24,
    fontSizeHeading4: 20,
    fontSizeHeading5: 16,
    
    // Line heights
    lineHeight: 1.6,
    lineHeightLG: 1.5,
    lineHeightSM: 1.4,
    lineHeightHeading1: 1.2,
    lineHeightHeading2: 1.3,
    lineHeightHeading3: 1.4,
    
    // Spacing - 8px grid system
    padding: 16,
    paddingLG: 24,
    paddingSM: 12,
    paddingXS: 8,
    paddingXXS: 4,
    margin: 16,
    marginLG: 24,
    marginSM: 12,
    marginXS: 8,
    marginXXS: 4,
    
    // Control heights
    controlHeight: 44,
    controlHeightLG: 52,
    controlHeightSM: 36,
    controlHeightXS: 28,
    
    // Shadows - Supabase style
    boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
    boxShadowSecondary: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
    boxShadowTertiary: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
    
    // Motion
    motionDurationFast: '0.1s',
    motionDurationMid: '0.2s',
    motionDurationSlow: '0.3s',
    motionEaseInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
    motionEaseOut: 'cubic-bezier(0, 0, 0.2, 1)',
    motionEaseIn: 'cubic-bezier(0.4, 0, 1, 1)',
    
    // Z-index
    zIndexBase: 0,
    zIndexPopupBase: 1000,
    
    // Wireframe mode
    wireframe: false,
  },
  components: {
    Button: {
      borderRadius: 12,
      controlHeight: 44,
      controlHeightLG: 52,
      controlHeightSM: 36,
      fontWeight: 600,
      primaryShadow: '0 4px 14px 0 rgba(62, 207, 142, 0.39)',
      defaultShadow: '0 2px 4px 0 rgba(0, 0, 0, 0.1)',
      paddingInline: 24,
      paddingInlineLG: 32,
      paddingInlineSM: 16,
    },
    Input: {
      borderRadius: 12,
      controlHeight: 44,
      controlHeightLG: 52,
      controlHeightSM: 36,
      paddingInline: 16,
      paddingInlineLG: 20,
      paddingInlineSM: 12,
      fontSize: 15,
      fontSizeLG: 16,
      fontSizeSM: 14,
      activeBorderColor: '#3ecf8e',
      hoverBorderColor: '#6ee7b7',
    },
    Card: {
      borderRadius: 16,
      borderRadiusLG: 20,
      borderRadiusSM: 12,
      paddingLG: 24,
      paddingSM: 16,
      boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
      boxShadowTertiary: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
    },
    Select: {
      borderRadius: 12,
      controlHeight: 44,
      controlHeightLG: 52,
      controlHeightSM: 36,
      optionSelectedBg: 'rgba(62, 207, 142, 0.1)',
      optionActiveBg: 'rgba(62, 207, 142, 0.05)',
    },
    Form: {
      itemMarginBottom: 20,
      verticalLabelPadding: '0 0 8px',
      labelFontSize: 14,
      labelColor: '#374151',
      labelRequiredMarkColor: '#ef4444',
    },
    Typography: {
      titleMarginBottom: 16,
      titleMarginTop: 0,
      fontWeightStrong: 600,
    },
    Badge: {
      borderRadius: 8,
      fontWeight: 600,
      fontSize: 12,
    },
    Tag: {
      borderRadius: 8,
      paddingInline: 12,
      fontWeight: 500,
      fontSize: 12,
    },
    Dropdown: {
      borderRadius: 12,
      paddingBlock: 8,
      boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
    },
    Menu: {
      borderRadius: 12,
      itemBorderRadius: 8,
      itemSelectedBg: 'rgba(62, 207, 142, 0.1)',
      itemHoverBg: 'rgba(62, 207, 142, 0.05)',
      itemSelectedColor: '#3ecf8e',
    },
    Modal: {
      borderRadius: 16,
      paddingLG: 24,
      boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
    },
    Drawer: {
      borderRadius: 16,
      paddingLG: 24,
    },
    Table: {
      borderRadius: 12,
      headerBg: '#f8fafc',
      headerColor: '#374151',
      headerSplitColor: '#e2e8f0',
      rowHoverBg: '#f8fafc',
      borderColor: '#e2e8f0',
    },
    Tabs: {
      borderRadius: 12,
      itemActiveColor: '#3ecf8e',
      itemSelectedColor: '#3ecf8e',
      itemHoverColor: '#6ee7b7',
      inkBarColor: '#3ecf8e',
      cardBg: '#f8fafc',
    },
    Carousel: {
      dotWidth: 12,
      dotHeight: 12,
      dotActiveWidth: 12,
    },
    Progress: {
      defaultColor: '#e2e8f0',
      remainingColor: '#f1f5f9',
    },
    Rate: {
      starColor: '#fbbf24',
      starBg: '#e5e7eb',
      starHoverColor: '#f59e0b',
      starSize: 20,
    },
    Statistic: {
      titleFontSize: 14,
      contentFontSize: 24,
      contentFontWeight: 700,
    },
    Steps: {
      colorPrimary: '#3ecf8e',
      controlItemBgActive: '#3ecf8e',
      controlItemBgActiveHover: '#2dd4bf',
    },
    Timeline: {
      tailColor: '#e2e8f0',
      dotBorderWidth: 2,
      dotBg: '#ffffff',
    },
    Notification: {
      borderRadius: 12,
      paddingLG: 20,
    },
    Message: {
      borderRadius: 12,
      paddingLG: 16,
    },
    Tooltip: {
      borderRadius: 8,
      colorBgSpotlight: 'rgba(0, 0, 0, 0.85)',
    },
    Popover: {
      borderRadius: 12,
      boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
    },
    Switch: {
      colorPrimary: '#3ecf8e',
      colorPrimaryHover: '#2dd4bf',
    },
    Slider: {
      colorPrimary: '#3ecf8e',
      colorPrimaryBorder: '#3ecf8e',
      colorPrimaryBorderHover: '#2dd4bf',
      handleColor: '#3ecf8e',
      handleActiveColor: '#2dd4bf',
      trackBg: '#3ecf8e',
      trackHoverBg: '#2dd4bf',
      railBg: '#e2e8f0',
      railHoverBg: '#cbd5e1',
    },
    DatePicker: {
      borderRadius: 12,
      controlHeight: 44,
      controlHeightLG: 52,
      controlHeightSM: 36,
    },
    TimePicker: {
      borderRadius: 12,
      controlHeight: 44,
      controlHeightLG: 52,
      controlHeightSM: 36,
    },
    Upload: {
      borderRadius: 12,
      colorBorder: '#e2e8f0',
      colorBorderHover: '#3ecf8e',
    },
    Checkbox: {
      borderRadius: 6,
      colorPrimary: '#3ecf8e',
      colorPrimaryHover: '#2dd4bf',
    },
    Radio: {
      borderRadius: 6,
      colorPrimary: '#3ecf8e',
      colorPrimaryHover: '#2dd4bf',
    },
  }
};

export default function Providers({ children }) {
  return (
    <AntdRegistry>
      <ConfigProvider theme={supabaseTheme}>
        {children}
      </ConfigProvider>
    </AntdRegistry>
  );
}