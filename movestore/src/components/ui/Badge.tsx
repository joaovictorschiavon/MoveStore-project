import styled, { css } from 'styled-components';

interface BadgeProps {
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'error';
  size?: 'sm' | 'md';
}

export const Badge = styled.span<BadgeProps>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  font-weight: 500;
  font-size: ${({ size }) => size === 'sm' ? '0.75rem' : '0.875rem'};
  padding: ${({ size, theme }) => 
    size === 'sm' 
      ? `${theme.spacing.xs} ${theme.spacing.sm}` 
      : `${theme.spacing.sm} ${theme.spacing.md}`
  };

  ${({ variant, theme }) => {
    switch (variant) {
      case 'secondary':
        return css`
          background-color: ${theme.colors.secondary}20;
          color: ${theme.colors.secondary};
        `;
      case 'success':
        return css`
          background-color: ${theme.colors.success}20;
          color: ${theme.colors.success};
        `;
      case 'warning':
        return css`
          background-color: ${theme.colors.warning}20;
          color: ${theme.colors.warning};
        `;
      case 'error':
        return css`
          background-color: ${theme.colors.error}20;
          color: ${theme.colors.error};
        `;
      default:
        return css`
          background-color: ${theme.colors.primary}20;
          color: ${theme.colors.primary};
        `;
    }
  }}
`;