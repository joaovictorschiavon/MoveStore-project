import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { LuArrowLeft, LuStar, LuMinus, LuPlus, LuShoppingCart } from 'react-icons/lu';
import { useAppContext } from '@/contexts/AppContext';
import { Product } from '@/types';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Loading } from '@/components/ui/Loading';
import { ErrorMessage } from '@/components/ui/ErrorMessage';
import { getMockProducts } from '@/utils/api';
import { formatCurrency } from '@/utils/format';
import { getStockStatus, getStockMessage } from '@/utils/helpers';
import { flexBetween, mediaQueries } from '@/styles/mixins';

const ProductDetailContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.lg};
`;

const BackButton = styled(Button)`
  align-self: flex-start;
  margin-bottom: ${({ theme }) => theme.spacing.md};
`;

const ProductContent = styled(Card)`
  padding: ${({ theme }) => theme.spacing.xl};
`;

const ProductGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${({ theme }) => theme.spacing.xl};
  margin-bottom: ${({ theme }) => theme.spacing.xl};

  ${mediaQueries.tablet} {
    grid-template-columns: 1fr;
    gap: ${({ theme }) => theme.spacing.lg};
  }
`;

const ImageSection = styled.div`
  display: flex;
  flex-direction: column;
`;

const MainImage = styled.img`
  width: 100%;
  height: 400px;
  object-fit: cover;
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  margin-bottom: ${({ theme }) => theme.spacing.md};

  ${mediaQueries.mobile} {
    height: 300px;
  }
`;

const ProductInfo = styled.div`
  display: flex;
  flex-direction: column;
`;

const ProductHeader = styled.div`
  margin-bottom: ${({ theme }) => theme.spacing.lg};
`;

const ProductName = styled.h1`
  font-size: 2rem;
  font-weight: bold;
  color: ${({ theme }) => theme.colors.text};
  margin: 0 0 ${({ theme }) => theme.spacing.md} 0;
  line-height: 1.2;

  ${mediaQueries.mobile} {
    font-size: 1.5rem;
  }
`;

const ProductMeta = styled.div`
  ${flexBetween}
  margin-bottom: ${({ theme }) => theme.spacing.lg};
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing.md};
`;

const Rating = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.xs};
  color: ${({ theme }) => theme.colors.warning};
  font-weight: 500;
`;

const Price = styled.div`
  font-size: 2rem;
  font-weight: bold;
  color: ${({ theme }) => theme.colors.primary};

  ${mediaQueries.mobile} {
    font-size: 1.5rem;
  }
`;

const Description = styled.div`
  margin-bottom: ${({ theme }) => theme.spacing.lg};

  h3 {
    margin-bottom: ${({ theme }) => theme.spacing.md};
    color: ${({ theme }) => theme.colors.text};
  }

  p {
    line-height: 1.6;
    color: ${({ theme }) => theme.colors.textSecondary};
  }
`;

const StockInfo = styled.div<{ status: 'in-stock' | 'low-stock' | 'out-of-stock' }>`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
  margin-bottom: ${({ theme }) => theme.spacing.lg};
  padding: ${({ theme }) => theme.spacing.md};
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  background-color: ${({ theme, status }) => {
    switch (status) {
      case 'out-of-stock':
        return `${theme.colors.error}20`;
      case 'low-stock':
        return `${theme.colors.warning}20`;
      default:
        return `${theme.colors.success}20`;
    }
  }};
  color: ${({ theme, status }) => {
    switch (status) {
      case 'out-of-stock':
        return theme.colors.error;
      case 'low-stock':
        return theme.colors.warning;
      default:
        return theme.colors.success;
    }
  }};
  font-weight: 500;
`;

const ActionsSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.md};
  margin-top: auto;
`;

const QuantitySelector = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.md};
`;

const QuantityControls = styled.div`
  display: flex;
  align-items: center;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  overflow: hidden;
`;

const QuantityButton = styled(Button)`
  border-radius: 0;
  padding: ${({ theme }) => theme.spacing.md};
  
  &:disabled {
    opacity: 0.5;
  }
`;

const QuantityDisplay = styled.div`
  padding: ${({ theme }) => theme.spacing.md} ${({ theme }) => theme.spacing.lg};
  background-color: ${({ theme }) => theme.colors.surface};
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  font-weight: 500;
  min-width: 60px;
  text-align: center;
`;

const AddToCartButton = styled(Button)`
  ${mediaQueries.mobile} {
    padding: ${({ theme }) => theme.spacing.lg};
    font-size: 1.125rem;
  }
`;

const Specifications = styled.div`
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  padding-top: ${({ theme }) => theme.spacing.lg};

  h3 {
    margin-bottom: ${({ theme }) => theme.spacing.md};
    color: ${({ theme }) => theme.colors.text};
  }
`;

const SpecList = styled.dl`
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: ${({ theme }) => theme.spacing.sm} ${({ theme }) => theme.spacing.md};
  
  ${mediaQueries.mobile} {
    grid-template-columns: 1fr;
    gap: ${({ theme }) => theme.spacing.xs};
  }

  dt {
    font-weight: 500;
    color: ${({ theme }) => theme.colors.text};
  }

  dd {
    color: ${({ theme }) => theme.colors.textSecondary};
    margin: 0;
  }
`;

export const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { state, addToCart } = useAppContext();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);

  // Load product data
  useEffect(() => {
    const loadProduct = async (): Promise<void> => {
      if (!id) {
        setError('ID do produto não encontrado');
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const products = getMockProducts();
        const foundProduct = products.find(p => p.id === parseInt(id));
        
        if (!foundProduct) {
          setError('Produto não encontrado');
        } else {
          setProduct(foundProduct);
        }
      } catch (err) {
        setError('Erro ao carregar produto');
        console.error('Error loading product:', err);
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [id]);

  const handleBackClick = (): void => {
    navigate(-1);
  };

  const handleQuantityChange = (newQuantity: number): void => {
    if (!product) return;
    
    const cartItem = state.cart.items.find(item => item.id === product.id);
    const currentCartQuantity = cartItem?.quantity || 0;
    const maxQuantity = product.stock - currentCartQuantity;
    
    setQuantity(Math.min(Math.max(1, newQuantity), maxQuantity));
  };

  const handleAddToCart = (): void => {
    if (!product) return;

    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }

    setQuantity(1);
  };

  // Calculate available stock
  const getAvailableStock = (): number => {
    if (!product) return 0;
    const cartItem = state.cart.items.find(item => item.id === product.id);
    return product.stock - (cartItem?.quantity || 0);
  };

  const availableStock = getAvailableStock();
  const stockStatus = getStockStatus(availableStock);
  const stockMessage = getStockMessage(availableStock);

  if (loading) {
    return <Loading text="Carregando produto..." />;
  }

  if (error || !product) {
    return (
      <ProductDetailContainer>
        <BackButton variant="ghost" onClick={handleBackClick}>
          <LuArrowLeft size={20} />
          Voltar
        </BackButton>
        <ErrorMessage>{error || 'Produto não encontrado'}</ErrorMessage>
      </ProductDetailContainer>
    );
  }

  return (
    <ProductDetailContainer>
      <BackButton 
        variant="ghost" 
        onClick={handleBackClick}
        aria-label="Voltar à página anterior"
      >
        <LuArrowLeft size={20} />
        Voltar
      </BackButton>

      <ProductContent>
        <ProductGrid>
          {/* Image Section */}
          <ImageSection>
            <MainImage 
              src={product.image} 
              alt={product.name}
              loading="eager"
            />
          </ImageSection>

          {/* Product Info */}
          <ProductInfo>
            <ProductHeader>
              <ProductName>{product.name}</ProductName>
              
              <ProductMeta>
                <Badge variant="secondary">{product.category}</Badge>
                <Rating>
                  <LuStar size={20} fill="currentColor" />
                  <span>{product.rating} / 5.0</span>
                </Rating>
              </ProductMeta>
              
              <Price>{formatCurrency(product.price)}</Price>
            </ProductHeader>

            <Description>
              <h3>Descrição</h3>
              <p>{product.description}</p>
            </Description>

            <StockInfo status={stockStatus}>
              {stockMessage}
            </StockInfo>

            <ActionsSection>
              {availableStock > 0 && (
                <QuantitySelector>
                  <span>Quantidade:</span>
                  <QuantityControls>
                    <QuantityButton
                      variant="ghost"
                      onClick={() => handleQuantityChange(quantity - 1)}
                      disabled={quantity <= 1}
                      aria-label="Diminuir quantidade"
                    >
                      <LuMinus size={16} />
                    </QuantityButton>
                    
                    <QuantityDisplay>
                      {quantity}
                    </QuantityDisplay>
                    
                    <QuantityButton
                      variant="ghost"
                      onClick={() => handleQuantityChange(quantity + 1)}
                      disabled={quantity >= availableStock}
                      aria-label="Aumentar quantidade"
                    >
                      <LuPlus size={16} />
                    </QuantityButton>
                  </QuantityControls>
                </QuantitySelector>
              )}

              <AddToCartButton
                variant="primary"
                size="lg"
                fullWidth
                onClick={handleAddToCart}
                disabled={availableStock === 0}
              >
                <LuShoppingCart size={20} />
                {availableStock === 0 
                  ? 'Produto Esgotado' 
                  : `Adicionar ao Carrinho${quantity > 1 ? ` (${quantity})` : ''}`
                }
              </AddToCartButton>

              {quantity > 1 && (
                <p style={{ 
                  textAlign: 'center', 
                  color: 'var(--text-secondary)',
                  margin: 0,
                  fontSize: '0.875rem'
                }}>
                  Total: {formatCurrency(product.price * quantity)}
                </p>
              )}
            </ActionsSection>
          </ProductInfo>
        </ProductGrid>

        {/* Specifications */}
        <Specifications>
          <h3>Especificações</h3>
          <SpecList>
            <dt>Categoria:</dt>
            <dd>{product.category}</dd>
            
            <dt>Avaliação:</dt>
            <dd>{product.rating} / 5.0</dd>
            
            <dt>Popularidade:</dt>
            <dd>{product.popularity}%</dd>
            
            <dt>Estoque Total:</dt>
            <dd>{product.stock} unidades</dd>
          </SpecList>
        </Specifications>
      </ProductContent>
    </ProductDetailContainer>
  );
};