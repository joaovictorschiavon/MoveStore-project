import React from 'react';
import { useLocation, useNavigate, Navigate } from 'react-router-dom';
import styled from 'styled-components';
import { LuCircleCheck, LuPackage, LuHouse } from 'react-icons/lu';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { formatCurrency } from '@/utils/format';
import { flexCenter, mediaQueries } from '@/styles/mixins';

const ConfirmationContainer = styled.div`
  max-width: 600px;
  margin: 0 auto;
  text-align: center;
`;

const ConfirmationCard = styled(Card)`
  padding: ${({ theme }) => theme.spacing.xl};
  text-align: center;
`;

const SuccessIcon = styled.div`
  ${flexCenter}
  width: 100px;
  height: 100px;
  background: ${({ theme }) => theme.colors.success};
  border-radius: 50%;
  margin: 0 auto ${({ theme }) => theme.spacing.xl} auto;
  color: white;
`;

const Title = styled.h1`
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: ${({ theme }) => theme.spacing.md};
  font-size: 2rem;

  ${mediaQueries.mobile} {
    font-size: 1.5rem;
  }
`;

const Subtitle = styled.p`
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-bottom: ${({ theme }) => theme.spacing.xl};
  font-size: 1.125rem;
`;

const OrderDetails = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  padding: ${({ theme }) => theme.spacing.lg};
  margin: ${({ theme }) => theme.spacing.xl} 0;
  text-align: left;
`;

const DetailRow = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: ${({ theme }) => theme.spacing.sm};

  &:last-child {
    margin-bottom: 0;
    font-weight: 600;
    padding-top: ${({ theme }) => theme.spacing.sm};
    border-top: 1px solid ${({ theme }) => theme.colors.border};
  }
`;

const ActionButtons = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.md};
  justify-content: center;
  margin-top: ${({ theme }) => theme.spacing.xl};

  ${mediaQueries.mobile} {
    flex-direction: column;
  }
`;

interface LocationState {
  orderId: string;
  orderData: any;
  total: number;
}

export const OrderConfirmation: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state as LocationState;

  // Redirect if no order data
  if (!state?.orderId) {
    return <Navigate to="/" replace />;
  }

  const { orderId, orderData, total } = state;

  return (
    <ConfirmationContainer>
      <ConfirmationCard>
        <SuccessIcon>
          <LuCircleCheck size={50} />
        </SuccessIcon>

        <Title>Pedido Confirmado!</Title>
        <Subtitle>
          Obrigado pela sua compra! Seu pedido foi processado com sucesso.
        </Subtitle>

        <OrderDetails>
          <DetailRow>
            <span>Número do Pedido:</span>
            <strong>{orderId}</strong>
          </DetailRow>
          <DetailRow>
            <span>E-mail:</span>
            <span>{orderData.email}</span>
          </DetailRow>
          <DetailRow>
            <span>Endereço de Entrega:</span>
            <span>{orderData.address}</span>
          </DetailRow>
          <DetailRow>
            <span>CEP:</span>
            <span>{orderData.cep}</span>
          </DetailRow>
          <DetailRow>
            <span>Total:</span>
            <strong>{formatCurrency(total)}</strong>
          </DetailRow>
        </OrderDetails>

        <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
          Um e-mail de confirmação foi enviado para {orderData.email} com os detalhes do seu pedido.
        </p>

        <ActionButtons>
          <Button
            variant="primary"
            onClick={() => navigate('/')}
          >
            <LuHouse size={20} />
            Continuar Comprando
          </Button>
          
          <Button
            variant="outline"
            onClick={() => alert('Funcionalidade de rastreamento em desenvolvimento')}
          >
            <LuPackage size={20} />
            Rastrear Pedido
          </Button>
        </ActionButtons>
      </ConfirmationCard>
    </ConfirmationContainer>
  );
};