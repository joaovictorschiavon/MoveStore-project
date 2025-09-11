import React from 'react';
import styled, { css } from 'styled-components';
import { focusVisible } from '../../styles/mixins';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
  fullWidth?: boolean;
}

const InputStyled = styled.input<InputProps>`
  padding: ${({ theme }) => theme.spacing.md};
  border: 1px solid
    ${({ theme, error }) => (error ? theme.colors.error : theme.colors.border)};
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  font-size: 1rem;
  background-color: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.text};
  transition: ${({ theme }) => theme.transitions.default};

  ${({ fullWidth }) =>
    fullWidth &&
    css`
      width: 100%;
    `}

  &::placeholder {
    color: ${({ theme }) => theme.colors.textSecondary};
  }

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.primary};
    box-shadow: 0 0 0 3px ${({ theme }) => theme.colors.primary}33;
  }

  &:disabled {
    background-color: ${({ theme }) => theme.colors.surface};
    cursor: not-allowed;
    opacity: 0.6;
  }

  ${({ theme }) => focusVisible(theme)}
`;

export const Input: React.FC<InputProps> = (props) => {
  return <InputStyled {...props} />;
};
