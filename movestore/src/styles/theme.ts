import { AppTheme, ThemeColors } from '../types';

const lightColors: ThemeColors = {
  primary: '#007bff',
  secondary: '#6c757d',
  background: '#ffffff',
  surface: '#f8f9fa',
  text: '#212529',
  textSecondary: '#6c757d',
  border: '#dee2e6',
  success: '#28a745',
  warning: '#ffc107',
  error: '#dc3545',
  shadow: 'rgba(0, 0, 0, 0.1)',
  danger: '',
  info: '',
  light: '',
  dark: '',
};

const darkColors: ThemeColors = {
  primary: '#0d6efd',
  secondary: '#6c757d',
  background: '#212529',
  surface: '#343a40',
  text: '#ffffff',
  textSecondary: '#adb5bd',
  border: '#495057',
  success: '#198754',
  warning: '#ffc107',
  error: '#dc3545',
  shadow: 'rgba(0, 0, 0, 0.3)',
  danger: '',
  info: '',
  light: '',
  dark: '',
};

const baseTheme = {
  breakpoints: {
    mobile: '480px',
    tablet: '768px',
    desktop: '1024px',
    sm: '',
    md: '',
    lg: '',
    xl: '',
  },
  spacing: {
    xs: '0.25rem',
    sm: '0.5rem',
    md: '1rem',
    lg: '1.5rem',
    xl: '2rem',
  },
  borderRadius: {
    sm: '4px',
    md: '8px',
    lg: '12px',
  },
  transitions: {
    default: 'all 0.2s ease-in-out',
    fast: 'all 0.1s ease-in-out',
    slow: 'all 0.3s ease-in-out',
  },
};

export const lightTheme: AppTheme = {
  colors: lightColors,
  ...baseTheme,
};

export const darkTheme: AppTheme = {
  colors: darkColors,
  ...baseTheme,
};
