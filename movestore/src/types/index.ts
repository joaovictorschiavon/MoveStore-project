export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  rating: number;
  image: string;
  stock: number;
  popularity: number;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface CartState {
  items: CartItem[];
  totalItems: number;
  totalPrice: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
}

export interface CheckoutForm {
  name: string;
  email: string;
  address: string;
  cep: string;
}

export interface FormErrors {
  [key: string]: string | undefined;
}

export interface FilterState {
  searchTerm: string;
  category: string;
  minPrice: string;
  maxPrice: string;
  sortBy: SortOption;
}

export type SortOption = 
  | 'name-asc' 
  | 'name-desc' 
  | 'price-asc' 
  | 'price-desc' 
  | 'popularity-asc' 
  | 'popularity-desc';

export type Theme = 'light' | 'dark';

export interface ThemeColors {
  primary: string;
  secondary: string;
  background: string;
  surface: string;
  text: string;
  textSecondary: string;
  border: string;
  success: string;
  warning: string;
  error: string;
  shadow: string;
  danger: string;
  info: string; 
  light: string; 
  dark: string;
}

export interface AppTheme {
  colors: ThemeColors;
  breakpoints: {
    mobile: string;
    tablet: string;
    desktop: string;
    sm: string;
    md: string;
    lg: string;
    xl: string;
  };
  spacing: {
    xs: string;
    sm: string;
    md: string;
    lg: string;
    xl: string;
  };
  borderRadius: {
    sm: string;
    md: string;
    lg: string;
  };
  transitions: {
    default: string;
    fast: string;
    slow: string;
  };
}