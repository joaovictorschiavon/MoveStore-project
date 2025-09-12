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
      config.headers = config.headers ?? {};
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
    image: 'https://images.pexels.com/photos/669585/pexels-photo-669585.jpeg',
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
  {
    id: 9,
    name: 'Bicicleta Mountain Bike',
    description:
      'Mountain bike profissional com suspensão dianteira, 21 marchas e quadro de alumínio resistente.',
    price: 1299.99,
    category: 'Equipamentos',
    rating: 4.7,
    image: 'https://images.pexels.com/photos/100582/pexels-photo-100582.jpeg',
    stock: 6,
    popularity: 92,
  },
  {
    id: 10,
    name: 'Luvas de Treino',
    description:
      'Luvas acolchoadas para musculação e crossfit, com punho ajustável e ventilação.',
    price: 34.99,
    category: 'Acessórios',
    rating: 4.1,
    image:
      'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=400&h=400&fit=crop',
    stock: 25,
    popularity: 71,
  },
  {
    id: 11,
    name: 'Tênis Cross Training',
    description:
      'Tênis versátil para treinos funcionais, com estabilidade lateral e amortecimento responsivo.',
    price: 249.99,
    category: 'Calçados',
    rating: 4.6,
    image:
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=400&h=400&fit=crop',
    stock: 14,
    popularity: 87,
  },
  {
    id: 12,
    name: 'Suplemento BCAA',
    description:
      'Aminoácidos de cadeia ramificada para recuperação muscular, sabor frutas vermelhas.',
    price: 52.99,
    category: 'Suplementos',
    rating: 4.4,
    image:
      'https://media.istockphoto.com/id/1270924392/pt/foto/sports-nutrition-supplements-and-chemistry-for-bodybuilding-in-gym-whey-protein-casein-bcaa.jpg?s=1024x1024&w=is&k=20&c=5PzBG1Rzm-0Bn-RrefzR54lBTNIpNHXAG2EnDGUqlFM=',
    stock: 32,
    popularity: 79,
  },
  {
    id: 13,
    name: 'Corda de Pular Profissional',
    description:
      'Corda de pulo com cabo de aço revestido, punhos ergonômicos e ajuste de comprimento.',
    price: 24.99,
    category: 'Equipamentos',
    rating: 4.2,
    image: 'https://images.pexels.com/photos/45056/pexels-photo-45056.jpeg',
    stock: 40,
    popularity: 68,
  },
  {
    id: 14,
    name: 'Shorts de Compressão',
    description:
      'Shorts de compressão masculino para corrida e treinos, com tecnologia moisture-wicking.',
    price: 67.99,
    category: 'Roupas',
    rating: 4.5,
    image:
      'https://images.pexels.com/photos/19431212/pexels-photo-19431212.jpeg',
    stock: 22,
    popularity: 74,
  },
  {
    id: 15,
    name: 'Relógio GPS Esportivo',
    description:
      'Relógio multiesportivo com GPS, monitor cardíaco e bateria de longa duração.',
    price: 899.99,
    category: 'Eletrônicos',
    rating: 4.8,
    image:
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
    stock: 8,
    popularity: 95,
  },
  {
    id: 16,
    name: 'Elásticos de Resistência',
    description:
      'Kit com 5 elásticos de diferentes resistências para treino funcional em casa.',
    price: 39.99,
    category: 'Equipamentos',
    rating: 4.3,
    image: 'https://images.pexels.com/photos/4920436/pexels-photo-4920436.jpeg',
    stock: 28,
    popularity: 72,
  },
  {
    id: 17,
    name: 'Top Esportivo Feminino',
    description:
      'Top esportivo com suporte médio, tecido respirável e design moderno para yoga e fitness.',
    price: 45.99,
    category: 'Roupas',
    rating: 4.4,
    image: 'https://images.pexels.com/photos/834893/pexels-photo-834893.jpeg',
    stock: 35,
    popularity: 81,
  },
  {
    id: 18,
    name: 'Creatina Monohidratada',
    description:
      'Creatina pura para ganho de força e massa muscular, embalagem com 300g.',
    price: 42.99,
    category: 'Suplementos',
    rating: 4.6,
    image:
      'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=400&fit=crop',
    stock: 19,
    popularity: 85,
  },
];
