import {
  filterProducts,
  sortProducts,
  calculateCartTotal,
  getStockStatus,
  generateOrderId,
} from '../../utils/helpers';
import { Product } from '../../types';

const mockProducts: Product[] = [
  {
    id: 1,
    name: 'Tênis Running',
    description: 'Tênis para corrida profissional',
    price: 299.99,
    category: 'Calçados',
    rating: 4.8,
    image: 'image1.jpg',
    stock: 15,
    popularity: 95,
  },
  {
    id: 2,
    name: 'Camiseta Sport',
    description: 'Camiseta esportiva dry-fit',
    price: 59.99,
    category: 'Roupas',
    rating: 4.3,
    image: 'image2.jpg',
    stock: 0,
    popularity: 65,
  },
  {
    id: 3,
    name: 'Whey Protein',
    description: 'Suplemento proteico para atletas',
    price: 79.99,
    category: 'Suplementos',
    rating: 4.5,
    image: 'image3.jpg',
    stock: 3,
    popularity: 82,
  },
];

describe('helpers utility functions', () => {
  describe('filterProducts', () => {
    it('should filter products by search term in name', () => {
      const result = filterProducts(mockProducts, 'tênis', '', '', '');
      expect(result).toHaveLength(1);
      expect(result[0].name).toBe('Tênis Running');
    });

    it('should filter products by search term in description', () => {
      const result = filterProducts(mockProducts, 'atletas', '', '', '');
      expect(result).toHaveLength(1);
      expect(result[0].name).toBe('Whey Protein');
    });

    it('should filter products by category', () => {
      const result = filterProducts(mockProducts, '', 'Roupas', '', '');
      expect(result).toHaveLength(1);
      expect(result[0].category).toBe('Roupas');
    });

    it('should filter products by price range', () => {
      const result = filterProducts(mockProducts, '', '', '50', '100');
      expect(result).toHaveLength(2);
      expect(result.every((p) => p.price >= 50 && p.price <= 100)).toBe(true);
    });

    it('should return all products when no filters applied', () => {
      const result = filterProducts(mockProducts, '', '', '', '');
      expect(result).toHaveLength(3);
    });
  });

  describe('sortProducts', () => {
    it('should sort products by name ascending', () => {
      const result = sortProducts(mockProducts, 'name-asc');
      expect(result[0].name).toBe('Camiseta Sport');
      expect(result[2].name).toBe('Whey Protein');
    });

    it('should sort products by price descending', () => {
      const result = sortProducts(mockProducts, 'price-desc');
      expect(result[0].price).toBe(299.99);
      expect(result[2].price).toBe(59.99);
    });

    it('should sort products by popularity ascending', () => {
      const result = sortProducts(mockProducts, 'popularity-asc');
      expect(result[0].popularity).toBe(65);
      expect(result[2].popularity).toBe(95);
    });
  });

  describe('calculateCartTotal', () => {
    const cartItems = [
      { ...mockProducts[0], quantity: 2 },
      { ...mockProducts[1], quantity: 1 },
    ];

    it('should calculate correct cart total', () => {
      const total = calculateCartTotal(cartItems);
      expect(total).toBe(659.97); // (299.99 * 2) + 59.99
    });

    it('should return 0 for empty cart', () => {
      const total = calculateCartTotal([]);
      expect(total).toBe(0);
    });
  });

  describe('getStockStatus', () => {
    it('should return out-of-stock for 0 stock', () => {
      expect(getStockStatus(0)).toBe('out-of-stock');
    });

    it('should return low-stock for stock <= 5', () => {
      expect(getStockStatus(3)).toBe('low-stock');
      expect(getStockStatus(5)).toBe('low-stock');
    });

    it('should return in-stock for stock > 5', () => {
      expect(getStockStatus(10)).toBe('in-stock');
    });
  });

  describe('generateOrderId', () => {
    it('should generate order ID with correct format', () => {
      const orderId = generateOrderId();
      expect(orderId).toMatch(/^ORD-\d+-[A-Z0-9]{6}$/);
    });

    it('should generate unique order IDs', () => {
      const id1 = generateOrderId();
      const id2 = generateOrderId();
      expect(id1).not.toBe(id2);
    });
  });
});
