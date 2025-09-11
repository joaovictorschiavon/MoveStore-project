import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import {
  LuMinus,
  LuPlus,
  LuTrash2,
  LuShoppingBag,
  LuArrowRight,
} from 'react-icons/lu';
import { useAppContext } from '../../contexts/AppContext';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { formatCurrency } from '../../utils/format';
import { flexBetween, mediaQueries } from '../../styles/mixins';

const CartContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.lg};
`;

const CartHeader = styled.div`
  text-align: center;
  margin-bottom: ${({ theme }) => theme.spacing.lg};

  h1 {
    font-size: 2rem;
    color: ${({ theme }) => theme.colors.text};
    margin: 0 0 ${({ theme }) => theme.spacing.sm} 0;
  }

  p {
    color: ${({ theme }) => theme.colors.textSecondary};
    margin: 0;
  }
`;

const CartContent = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: ${({ theme }) => theme.spacing.xl};

  ${mediaQueries.tablet} {
    grid-template-columns: 1fr;
    gap: ${({ theme }) => theme.spacing.lg};
  }
`;

const CartItems = styled(Card)`
  padding: ${({ theme }) => theme.spacing.lg};
`;

const CartItem = styled.div`
  display: grid;
  grid-template-columns: 80px 1fr auto auto auto;
  gap: ${({ theme }) => theme.spacing.md};
  align-items: center;
  padding: ${({ theme }) => theme.spacing.lg} 0;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};

  &:last-child {
    border-bottom: none;
  }

  ${mediaQueries.mobile} {
    grid-template-columns: 60px 1fr;
    grid-template-rows: auto auto auto;
    gap: ${({ theme }) => theme.spacing.sm};
  }
`;

const ItemImage = styled.img`
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: ${({ theme }) => theme.borderRadius.sm};

  ${mediaQueries.mobile} {
    width: 60px;
    height: 60px;
  }
`;

const ItemInfo = styled.div`
  ${mediaQueries.mobile} {
    grid-column: 1 / -1;
  }

  h4 {
    margin: 0 0 ${({ theme }) => theme.spacing.xs} 0;
    color: ${({ theme }) => theme.colors.text};
    font-size: 1rem;
  }

  p {
    margin: 0;
    color: ${({ theme }) => theme.colors.textSecondary};
    font-size: 0.875rem;
  }
`;

const QuantityControls = styled.div`
  display: flex;
  align-items: center;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  overflow: hidden;

  ${mediaQueries.mobile} {
    justify-self: start;
  }
`;

const QuantityButton = styled(Button)`
  border-radius: 0;
  padding: ${({ theme }) => theme.spacing.sm};
  min-width: 40px;

  &:disabled {
    opacity: 0.5;
  }
`;

const QuantityDisplay = styled.div`
  padding: ${({ theme }) => theme.spacing.sm} ${({ theme }) => theme.spacing.md};
  background-color: ${({ theme }) => theme.colors.surface};
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  font-weight: 500;
  min-width: 50px;
  text-align: center;
`;

const ItemPrice = styled.div`
  font-size: 1.125rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.primary};

  ${mediaQueries.mobile} {
    justify-self: end;
  }
`;

const RemoveButton = styled(Button)`
  color: ${({ theme }) => theme.colors.error};

  &:hover {
    background-color: ${({ theme }) => theme.colors.error}20;
  }

  ${mediaQueries.mobile} {
    justify-self: end;
  }
`;

const CartSummary = styled(Card)`
  padding: ${({ theme }) => theme.spacing.lg};
  height: fit-content;
  position: sticky;
  top: ${({ theme }) => theme.spacing.xl};
`;

const SummaryTitle = styled.h3`
  margin: 0 0 ${({ theme }) => theme.spacing.lg} 0;
  color: ${({ theme }) => theme.colors.text};
  font-size: 1.25rem;
`;

const SummaryRow = styled.div`
  ${flexBetween}
  margin-bottom: ${({ theme }) => theme.spacing.md};

  &:last-of-type {
    margin-bottom: ${({ theme }) => theme.spacing.lg};
    padding-top: ${({ theme }) => theme.spacing.md};
    border-top: 1px solid ${({ theme }) => theme.colors.border};
    font-weight: 600;
    font-size: 1.125rem;
  }
`;

const SummaryLabel = styled.span`
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const SummaryValue = styled.span`
  color: ${({ theme }) => theme.colors.text};
  font-weight: 500;
`;

const CheckoutButton = styled(Button)`
  margin-bottom: ${({ theme }) => theme.spacing.md};
`;

const EmptyCart = styled.div`
  text-align: center;
  padding: ${({ theme }) => theme.spacing.xl};

  h2 {
    color: ${({ theme }) => theme.colors.text};
    margin-bottom: ${({ theme }) => theme.spacing.lg};
  }

  p {
    color: ${({ theme }) => theme.colors.textSecondary};
    margin-bottom: ${({ theme }) => theme.spacing.xl};
  }
`;

const EmptyCartIcon = styled(LuShoppingBag)`
  width: 64px;
  height: 64px;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-bottom: ${({ theme }) => theme.spacing.lg};
`;

const ContinueShoppingButton = styled(Button)`
  ${mediaQueries.mobile} {
    width: 100%;
  }
`;

export const Cart: React.FC = () => {
  const navigate = useNavigate();
  const { state, updateQuantity, removeFromCart } = useAppContext();
  const { cart } = state;

  const handleQuantityChange = (id: number, newQuantity: number): void => {
    if (newQuantity <= 0) {
      removeFromCart(id);
    } else {
      updateQuantity(id, newQuantity);
    }
  };

  const handleRemoveItem = (id: number): void => {
    removeFromCart(id);
  };

  const handleCheckout = (): void => {
    navigate('/checkout');
  };

  const handleKeyDown =
    (action: () => void) =>
    (event: React.KeyboardEvent): void => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        action();
      }
    };

  if (cart.items.length === 0) {
    return (
      <CartContainer>
        <EmptyCart>
          <EmptyCartIcon />
          <h2>Seu carrinho está vazio</h2>
          <p>
            Adicione alguns produtos incríveis ao seu carrinho para continuar.
          </p>
          <ContinueShoppingButton as={Link} to="/" variant="primary" size="lg">
            Continuar Comprando
          </ContinueShoppingButton>
        </EmptyCart>
      </CartContainer>
    );
  }

  return (
    <CartContainer>
      <CartHeader>
        <h1>Carrinho de Compras</h1>
        <p>
          {cart.totalItems} {cart.totalItems === 1 ? 'item' : 'itens'} no seu
          carrinho
        </p>
      </CartHeader>

      <CartContent>
        <CartItems>
          {cart.items.map((item) => (
            <CartItem key={item.id}>
              <ItemImage src={item.image} alt={item.name} loading="lazy" />

              <ItemInfo>
                <h4>{item.name}</h4>
                <p>Preço unitário: {formatCurrency(item.price)}</p>
              </ItemInfo>

              <QuantityControls>
                <QuantityButton
                  variant="ghost"
                  onClick={() =>
                    handleQuantityChange(item.id, item.quantity - 1)
                  }
                  onKeyDown={handleKeyDown(() =>
                    handleQuantityChange(item.id, item.quantity - 1)
                  )}
                  disabled={item.quantity <= 1}
                  aria-label={`Diminuir quantidade de ${item.name}`}
                >
                  <LuMinus size={16} />
                </QuantityButton>

                <QuantityDisplay>{item.quantity}</QuantityDisplay>

                <QuantityButton
                  variant="ghost"
                  onClick={() =>
                    handleQuantityChange(item.id, item.quantity + 1)
                  }
                  onKeyDown={handleKeyDown(() =>
                    handleQuantityChange(item.id, item.quantity + 1)
                  )}
                  disabled={item.quantity >= item.stock}
                  aria-label={`Aumentar quantidade de ${item.name}`}
                >
                  <LuPlus size={16} />
                </QuantityButton>
              </QuantityControls>

              <ItemPrice>
                {formatCurrency(item.price * item.quantity)}
              </ItemPrice>

              <RemoveButton
                variant="ghost"
                onClick={() => handleRemoveItem(item.id)}
                onKeyDown={handleKeyDown(() => handleRemoveItem(item.id))}
                aria-label={`Remover ${item.name} do carrinho`}
              >
                <LuTrash2 size={20} />
              </RemoveButton>
            </CartItem>
          ))}
        </CartItems>

        <CartSummary>
          <SummaryTitle>Resumo do Pedido</SummaryTitle>

          <SummaryRow>
            <SummaryLabel>
              Subtotal ({cart.totalItems}{' '}
              {cart.totalItems === 1 ? 'item' : 'itens'}):
            </SummaryLabel>
            <SummaryValue>{formatCurrency(cart.totalPrice)}</SummaryValue>
          </SummaryRow>

          <SummaryRow>
            <SummaryLabel>Frete:</SummaryLabel>
            <SummaryValue>Grátis</SummaryValue>
          </SummaryRow>

          <SummaryRow>
            <SummaryLabel>Total:</SummaryLabel>
            <SummaryValue>{formatCurrency(cart.totalPrice)}</SummaryValue>
          </SummaryRow>

          <CheckoutButton
            variant="primary"
            size="lg"
            fullWidth
            onClick={handleCheckout}
          >
            Finalizar Compra
            <LuArrowRight size={20} />
          </CheckoutButton>

          <ContinueShoppingButton
            as={Link}
            to="/"
            variant="outline"
            size="md"
            fullWidth
          >
            Continuar Comprando
          </ContinueShoppingButton>
        </CartSummary>
      </CartContent>
    </CartContainer>
  );
};
