import React from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { LuCreditCard, LuMapPin, LuUser, LuMail } from 'react-icons/lu';
import { useAppContext } from '../../contexts/AppContext';
import { CheckoutForm as CheckoutFormType } from '../../types';
import { useForm } from '../../hooks/useForm';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Card } from '../../components/ui/Card';
import { ErrorMessage } from '../../components/ui/ErrorMessage';
import { formatCurrency } from '../../utils/format';
import { validateCheckoutForm } from '../../utils/validation';
import { generateOrderId } from '../../utils/helpers';
import { flexBetween, mediaQueries } from '../../styles/mixins';

const CheckoutContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr 400px;
  gap: ${({ theme }) => theme.spacing.xl};
  max-width: 1000px;
  margin: 0 auto;

  ${mediaQueries.tablet} {
    grid-template-columns: 1fr;
    gap: ${({ theme }) => theme.spacing.lg};
  }
`;

const CheckoutForm = styled(Card)`
  padding: ${({ theme }) => theme.spacing.xl};
  height: fit-content;
`;

const FormTitle = styled.h2`
  margin: 0 0 ${({ theme }) => theme.spacing.lg} 0;
  color: ${({ theme }) => theme.colors.text};
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
`;

const FormSection = styled.div`
  margin-bottom: ${({ theme }) => theme.spacing.xl};

  &:last-child {
    margin-bottom: 0;
  }

  h3 {
    margin: 0 0 ${({ theme }) => theme.spacing.md} 0;
    color: ${({ theme }) => theme.colors.text};
    display: flex;
    align-items: center;
    gap: ${({ theme }) => theme.spacing.sm};
    font-size: 1.125rem;
  }
`;

const FormGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${({ theme }) => theme.spacing.md};

  ${mediaQueries.mobile} {
    grid-template-columns: 1fr;
  }

  .full-width {
    grid-column: 1 / -1;
  }
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xs};
`;

const Label = styled.label`
  font-weight: 500;
  color: ${({ theme }) => theme.colors.text};
  font-size: 0.875rem;
`;

const OrderSummary = styled(Card)`
  padding: ${({ theme }) => theme.spacing.xl};
  height: fit-content;
  position: sticky;
  top: ${({ theme }) => theme.spacing.xl};
`;

const SummaryTitle = styled.h3`
  margin: 0 0 ${({ theme }) => theme.spacing.lg} 0;
  color: ${({ theme }) => theme.colors.text};
`;

const OrderItems = styled.div`
  margin-bottom: ${({ theme }) => theme.spacing.lg};
`;

const OrderItem = styled.div`
  ${flexBetween}
  padding: ${({ theme }) => theme.spacing.md} 0;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};

  &:last-child {
    border-bottom: none;
  }
`;

const ItemInfo = styled.div`
  flex: 1;

  h4 {
    margin: 0 0 ${({ theme }) => theme.spacing.xs} 0;
    font-size: 0.875rem;
    color: ${({ theme }) => theme.colors.text};
  }

  p {
    margin: 0;
    font-size: 0.75rem;
    color: ${({ theme }) => theme.colors.textSecondary};
  }
`;

const ItemPrice = styled.div`
  font-weight: 500;
  color: ${({ theme }) => theme.colors.text};
`;

const SummaryRow = styled.div`
  ${flexBetween}
  margin-bottom: ${({ theme }) => theme.spacing.sm};

  &.total {
    margin-top: ${({ theme }) => theme.spacing.md};
    padding-top: ${({ theme }) => theme.spacing.md};
    border-top: 1px solid ${({ theme }) => theme.colors.border};
    font-weight: 600;
    font-size: 1.125rem;
  }
`;

const SummaryLabel = styled.span`
  color: ${({ theme }) => theme.colors.textSecondary};

  .total & {
    color: ${({ theme }) => theme.colors.text};
  }
`;

const SummaryValue = styled.span`
  color: ${({ theme }) => theme.colors.text};
  font-weight: 500;
`;

const SubmitButton = styled(Button)`
  margin-top: ${({ theme }) => theme.spacing.lg};
`;

const EmptyCartMessage = styled.div`
  text-align: center;
  padding: ${({ theme }) => theme.spacing.xl};
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const LoadingOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: ${({ theme }) => theme.colors.background}99;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  backdrop-filter: blur(2px);
`;

const LoadingContent = styled.div`
  text-align: center;
  padding: ${({ theme }) => theme.spacing.xl};
  background: ${({ theme }) => theme.colors.surface};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  box-shadow: 0 4px 12px ${({ theme }) => theme.colors.shadow};
`;

const LoadingSpinner = styled.div`
  width: 40px;
  height: 40px;
  border: 4px solid ${({ theme }) => theme.colors.border};
  border-top: 4px solid ${({ theme }) => theme.colors.primary};
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 0 auto ${({ theme }) => theme.spacing.md};

  @keyframes spin {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }
`;

export const Checkout: React.FC = () => {
  const navigate = useNavigate();
  const { state, clearCart } = useAppContext();

  const { values, errors, isSubmitting, handleChange, handleSubmit } =
    useForm<CheckoutFormType>({
      initialValues: {
        name: '',
        email: '',
        address: '',
        cep: '',
      },
      validate: validateCheckoutForm,
      onSubmit: async (formData) => {
        await new Promise((resolve) => setTimeout(resolve, 2000));

        const orderId = generateOrderId();

        clearCart();
        navigate('/order-confirmation', {
          state: { orderId, orderData: formData, total: state.cart.totalPrice },
        });
      },
    });

  // Redirect if cart is empty
  if (state.cart.items.length === 0) {
    return (
      <EmptyCartMessage>
        <h2>Carrinho Vazio</h2>
        <p>Adicione produtos ao carrinho antes de finalizar a compra.</p>
        <Button onClick={() => navigate('/')}>Continuar Comprando</Button>
      </EmptyCartMessage>
    );
  }

  return (
    <>
      <CheckoutContainer>
        <CheckoutForm>
          <FormTitle>
            <LuCreditCard size={24} />
            Finalizar Compra
          </FormTitle>

          <form onSubmit={handleSubmit}>
            <FormSection>
              <h3>
                <LuUser size={20} />
                Dados Pessoais
              </h3>

              <FormGrid>
                <FormGroup>
                  <Label htmlFor="name">Nome Completo *</Label>
                  <Input
                    id="name"
                    type="text"
                    value={values.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    error={!!errors.name}
                    placeholder="Seu nome completo"
                    autoComplete="name"
                  />
                  {errors.name && <ErrorMessage>{errors.name}</ErrorMessage>}
                </FormGroup>

                <FormGroup>
                  <Label htmlFor="email">E-mail *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={values.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    error={!!errors.email}
                    placeholder="seu@email.com"
                    autoComplete="email"
                  />
                  {errors.email && <ErrorMessage>{errors.email}</ErrorMessage>}
                </FormGroup>
              </FormGrid>
            </FormSection>

            <FormSection>
              <h3>
                <LuMapPin size={20} />
                Endereço de Entrega
              </h3>

              <FormGrid>
                <FormGroup className="full-width">
                  <Label htmlFor="address">Endereço Completo *</Label>
                  <Input
                    id="address"
                    type="text"
                    value={values.address}
                    onChange={(e) => handleChange('address', e.target.value)}
                    error={!!errors.address}
                    placeholder="Rua, número, complemento"
                    autoComplete="street-address"
                  />
                  {errors.address && (
                    <ErrorMessage>{errors.address}</ErrorMessage>
                  )}
                </FormGroup>

                <FormGroup>
                  <Label htmlFor="cep">CEP *</Label>
                  <Input
                    id="cep"
                    type="text"
                    value={values.cep}
                    onChange={(e) => handleChange('cep', e.target.value)}
                    error={!!errors.cep}
                    placeholder="00000-000"
                    autoComplete="postal-code"
                    maxLength={9}
                  />
                  {errors.cep && <ErrorMessage>{errors.cep}</ErrorMessage>}
                </FormGroup>
              </FormGrid>
            </FormSection>

            <SubmitButton
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              disabled={isSubmitting}
            >
              {isSubmitting
                ? 'Processando...'
                : `Finalizar Compra - ${formatCurrency(state.cart.totalPrice)}`}
            </SubmitButton>
          </form>
        </CheckoutForm>

        <OrderSummary>
          <SummaryTitle>Resumo do Pedido</SummaryTitle>

          <OrderItems>
            {state.cart.items.map((item) => (
              <OrderItem key={item.id}>
                <ItemInfo>
                  <h4>{item.name}</h4>
                  <p>
                    Quantidade: {item.quantity} × {formatCurrency(item.price)}
                  </p>
                </ItemInfo>
                <ItemPrice>
                  {formatCurrency(item.price * item.quantity)}
                </ItemPrice>
              </OrderItem>
            ))}
          </OrderItems>

          <SummaryRow>
            <SummaryLabel>Subtotal:</SummaryLabel>
            <SummaryValue>{formatCurrency(state.cart.totalPrice)}</SummaryValue>
          </SummaryRow>

          <SummaryRow>
            <SummaryLabel>Frete:</SummaryLabel>
            <SummaryValue>Grátis</SummaryValue>
          </SummaryRow>

          <SummaryRow className="total">
            <SummaryLabel>Total:</SummaryLabel>
            <SummaryValue>{formatCurrency(state.cart.totalPrice)}</SummaryValue>
          </SummaryRow>
        </OrderSummary>
      </CheckoutContainer>

      {isSubmitting && (
        <LoadingOverlay>
          <LoadingContent>
            <LoadingSpinner />
            <p>Processando seu pedido...</p>
          </LoadingContent>
        </LoadingOverlay>
      )}
    </>
  );
};
