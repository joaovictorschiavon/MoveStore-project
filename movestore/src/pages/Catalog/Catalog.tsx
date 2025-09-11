import React, { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { LuSearch, LuFilter, LuStar } from 'react-icons/lu';
import { useDebounce } from '@/hooks/useDebounce';
import { useAppContext } from '@/contexts/AppContext';
import { Product, SortOption } from '@/types';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Card } from '@/components/ui/Card';
import { Loading } from '@/components/ui/Loading';
import { ErrorMessage } from '@/components/ui/ErrorMessage';
import { Badge } from '@/components/ui/Badge';
import { getMockProducts } from '@/utils/api';
import { filterProducts, sortProducts } from '@/utils/helpers';
import { CATEGORIES, SORT_OPTIONS } from '@/utils/constants';
import { formatCurrency } from '@/utils/format';
import { gridAutoFit, mediaQueries } from '@/styles/mixins';

const CatalogContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.lg};
`;

const FiltersSection = styled(Card)`
  padding: ${({ theme }) => theme.spacing.lg};
`;

const SearchContainer = styled.div`
  position: relative;
  margin-bottom: ${({ theme }) => theme.spacing.lg};
`;

const SearchIcon = styled(LuSearch)`
  position: absolute;
  left: ${({ theme }) => theme.spacing.md};
  top: 50%;
  transform: translateY(-50%);
  color: ${({ theme }) => theme.colors.textSecondary};
  pointer-events: none;
`;

const SearchInput = styled(Input)`
  padding-left: ${({ theme }) => theme.spacing.xl};
`;

const FiltersGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: ${({ theme }) => theme.spacing.md};
  align-items: end;

  ${mediaQueries.mobile} {
    grid-template-columns: 1fr;
  }
`;

const PriceRange = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
`;

const PriceInput = styled(Input)`
  width: 100px;
`;

const ResultsHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${({ theme }) => theme.spacing.md};

  ${mediaQueries.mobile} {
    flex-direction: column;
    gap: ${({ theme }) => theme.spacing.md};
    align-items: stretch;
  }
`;

const ResultsCount = styled.p`
  color: ${({ theme }) => theme.colors.textSecondary};
  margin: 0;
`;

const ProductsGrid = styled.div`
  ${gridAutoFit('280px')}
  gap: ${({ theme }) => theme.spacing.lg};
`;

const ProductCard = styled(Card)`
  display: flex;
  flex-direction: column;
  height: 100%;
  cursor: pointer;
  transition: ${({ theme }) => theme.transitions.default};

  &:hover {
    transform: translateY(-4px);
  }

  &:focus-visible {
    transform: translateY(-4px);
  }
`;

const ProductImage = styled.img`
  width: 100%;
  height: 200px;
  object-fit: cover;
  border-radius: ${({ theme }) => theme.borderRadius.md};
  margin-bottom: ${({ theme }) => theme.spacing.md};
`;

const ProductInfo = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
`;

const ProductName = styled.h3`
  font-size: 1.125rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text};
  margin: 0 0 ${({ theme }) => theme.spacing.sm} 0;
  line-height: 1.4;
`;

const ProductPrice = styled.div`
  font-size: 1.25rem;
  font-weight: bold;
  color: ${({ theme }) => theme.colors.primary};
  margin: ${({ theme }) => theme.spacing.sm} 0;
`;

const ProductMeta = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: ${({ theme }) => theme.spacing.sm} 0;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 0.875rem;
`;

const Rating = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.xs};
  color: ${({ theme }) => theme.colors.warning};
`;

const ProductActions = styled.div`
  margin-top: auto;
  padding-top: ${({ theme }) => theme.spacing.md};
`;

const EmptyState = styled.div`
  text-align: center;
  padding: ${({ theme }) => theme.spacing.xl};
  color: ${({ theme }) => theme.colors.textSecondary};

  h3 {
    margin-bottom: ${({ theme }) => theme.spacing.md};
    color: ${({ theme }) => theme.colors.text};
  }
`;

export const Catalog: React.FC = () => {
  const navigate = useNavigate();
  const { addToCart, setSelectedProduct } = useAppContext();
  
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');
  
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [category, setCategory] = useState<string>('');
  const [minPrice, setMinPrice] = useState<string>('');
  const [maxPrice, setMaxPrice] = useState<string>('');
  const [sortBy, setSortBy] = useState<SortOption>('name-asc');

  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  // Load products on component mount
  useEffect(() => {
    const loadProducts = async (): Promise<void> => {
      try {
        setLoading(true);
        // In a real app, you would fetch from API
        const productsData = getMockProducts();
        setProducts(productsData);
      } catch (err) {
        setError('Erro ao carregar produtos');
        console.error('Error loading products:', err);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  // Filter and sort products
  const filteredAndSortedProducts = useMemo(() => {
    const filtered = filterProducts(
      products,
      debouncedSearchTerm,
      category,
      minPrice,
      maxPrice
    );
    return sortProducts(filtered, sortBy);
  }, [products, debouncedSearchTerm, category, minPrice, maxPrice, sortBy]);

  const handleProductClick = (product: Product): void => {
    setSelectedProduct(product);
    navigate(`/product/${product.id}`);
  };

  const handleAddToCart = (product: Product, event: React.MouseEvent): void => {
    event.stopPropagation();
    addToCart(product);
  };

  const handleKeyDown = (product: Product) => (event: React.KeyboardEvent): void => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleProductClick(product);
    }
  };

  const clearFilters = (): void => {
    setSearchTerm('');
    setCategory('');
    setMinPrice('');
    setMaxPrice('');
    setSortBy('name-asc');
  };

  if (loading) {
    return <Loading text="Carregando produtos..." />;
  }

  if (error) {
    return <ErrorMessage>{error}</ErrorMessage>;
  }

  return (
    <CatalogContainer>
      {/* Search and Filters */}
      <FiltersSection>
        <SearchContainer>
          <SearchIcon size={20} />
          <SearchInput
            type="text"
            placeholder="Buscar produtos..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            aria-label="Buscar produtos"
            fullWidth
          />
        </SearchContainer>

        <FiltersGrid>
          <div>
            <label htmlFor="category-select" style={{ display: 'block', marginBottom: '0.5rem' }}>
              Categoria
            </label>
            <Select
              id="category-select"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              fullWidth
            >
              {CATEGORIES.map(cat => (
                <option key={cat} value={cat === 'Todos' ? '' : cat}>
                  {cat}
                </option>
              ))}
            </Select>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem' }}>
              Faixa de Preço
            </label>
            <PriceRange>
              <PriceInput
                type="number"
                placeholder="Mín"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                aria-label="Preço mínimo"
                min="0"
              />
              <span>-</span>
              <PriceInput
                type="number"
                placeholder="Máx"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                aria-label="Preço máximo"
                min="0"
              />
            </PriceRange>
          </div>

          <div>
            <label htmlFor="sort-select" style={{ display: 'block', marginBottom: '0.5rem' }}>
              Ordenar por
            </label>
            <Select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              fullWidth
            >
              {SORT_OPTIONS.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </Select>
          </div>

          <Button variant="outline" onClick={clearFilters}>
            <LuFilter size={16} />
            Limpar Filtros
          </Button>
        </FiltersGrid>
      </FiltersSection>

      {/* Results */}
      <div>
        <ResultsHeader>
          <ResultsCount>
            {filteredAndSortedProducts.length} produto{filteredAndSortedProducts.length !== 1 ? 's' : ''} encontrado{filteredAndSortedProducts.length !== 1 ? 's' : ''}
          </ResultsCount>
        </ResultsHeader>

        {filteredAndSortedProducts.length > 0 ? (
          <ProductsGrid>
            {filteredAndSortedProducts.map(product => (
              <ProductCard
                key={product.id}
                onClick={() => handleProductClick(product)}
                onKeyDown={handleKeyDown(product)}
                tabIndex={0}
                role="button"
                aria-label={`Ver detalhes do produto ${product.name}`}
              >
                <ProductImage 
                  src={product.image} 
                  alt={product.name}
                  loading="lazy"
                />
                
                <ProductInfo>
                  <ProductName>{product.name}</ProductName>
                  
                  <ProductPrice>
                    {formatCurrency(product.price)}
                  </ProductPrice>
                  
                  <ProductMeta>
                    <Badge variant="secondary" size="sm">
                      {product.category}
                    </Badge>
                    <Rating>
                      <LuStar size={14} fill="currentColor" />
                      {product.rating}
                    </Rating>
                  </ProductMeta>
                  
                  <ProductActions>
                    <Button
                      variant="primary"
                      fullWidth
                      onClick={(e) => handleAddToCart(product, e)}
                      disabled={product.stock === 0}
                    >
                      {product.stock === 0 ? 'Esgotado' : 'Adicionar ao Carrinho'}
                    </Button>
                  </ProductActions>
                </ProductInfo>
              </ProductCard>
            ))}
          </ProductsGrid>
        ) : (
          <EmptyState>
            <h3>Nenhum produto encontrado</h3>
            <p>Tente ajustar os filtros para encontrar o que você procura.</p>
            <Button variant="primary" onClick={clearFilters}>
              Limpar Filtros
            </Button>
          </EmptyState>
        )}
      </div>
    </CatalogContainer>
  );
};