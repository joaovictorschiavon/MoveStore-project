import axios from 'axios';
import { Product } from '../types';

const API_BASE_URL =
  process.env.REACT_APP_API_URL || 'https://api.mockmovestore.com';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('auth_token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const fetchProducts = async (): Promise<Product[]> => {
  try {
    const response = await api.get<Product[]>('/products');
    return response.data;
  } catch (error) {
    console.error('Error fetching products:', error);
    return getMockProducts();
  }
};

export const fetchProduct = async (id: number): Promise<Product> => {
  try {
    const response = await api.get<Product>(`/products/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching product:', error);
    const mockProducts = getMockProducts();
    const product = mockProducts.find((p) => p.id === id);
    if (!product) {
      throw new Error('Product not found');
    }
    return product;
  }
};

export const getMockProducts = (): Product[] => [
  {
    id: 6,
    name: 'Camiseta Esportiva',
    description:
      'Camiseta de basquete profissional com tecido que absorve o suor e tecnologia dry-fit.',
    price: 59.99,
    category: 'Roupas',
    rating: 4.3,
    image:
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop',
    stock: 18,
    popularity: 65,
  },
  {
    id: 7,
    name: 'Halteres Ajustáveis',
    description:
      'Par de halteres com peso ajustável de 2kg a 24kg cada. Ideais para treino em casa.',
    price: 299.99,
    category: 'Equipamentos',
    rating: 4.7,
    image:
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop',
    stock: 5,
    popularity: 88,
  },
  {
    id: 8,
    name: 'Garrafa Térmica 750ml',
    description:
      'Garrafa térmica de aço inoxidável que mantém a temperatura por até 12 horas.',
    price: 45.99,
    category: 'Acessórios',
    rating: 4.2,
    image:
      'https://images.unsplash.com/photo-1523362628745-0c100150b504?w=400&h=400&fit=crop',
    stock: 30,
    popularity: 55,
  },
];
