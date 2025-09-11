export const ROUTES = {
  HOME: '/',
  CATALOG: '/',
  PRODUCT_DETAIL: '/product/:id',
  CART: '/cart',
  CHECKOUT: '/checkout',
  ORDER_CONFIRMATION: '/order-confirmation',
} as const;

export const CATEGORIES = [
  'Todos',
  'Calçados',
  'Roupas',
  'Acessórios',
  'Equipamentos',
  'Eletrônicos',
  'Suplementos',
] as const;

export const SORT_OPTIONS = [
  { value: 'name-asc', label: 'Nome (A-Z)' },
  { value: 'name-desc', label: 'Nome (Z-A)' },
  { value: 'price-asc', label: 'Menor Preço' },
  { value: 'price-desc', label: 'Maior Preço' },
  { value: 'popularity-desc', label: 'Mais Popular' },
  { value: 'popularity-asc', label: 'Menos Popular' },
] as const;

export const STORAGE_KEYS = {
  THEME: 'movestore_theme',
  CART: 'movestore_cart',
  USER_PREFERENCES: 'movestore_user_preferences',
} as const;
