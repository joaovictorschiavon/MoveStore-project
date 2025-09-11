import React from 'react';
import styled from 'styled-components';
import { focusVisible } from '@/styles/mixins';
import { LuChevronDown } from "react-icons/lu";

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  error?: boolean;
  fullWidth?: boolean;
}

interface SelectContainerProps {
  fullWidth?: boolean;
}

const SelectContainer = styled.div<SelectContainerProps>`
  position: relative;
  display: inline-block;
  width:${({ fullWidth }) => (fullWidth ? '100%' : 'auto')};
`;

const SelectStyled = styled.select<SelectProps>`
  padding: ${({ theme }) => theme.spacing.md};
  padding-right: ${({ theme }) => theme.spacing.xl};
  border: 1px solid ${({ theme, error }) => error ? theme.colors.error : theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  font-size: 1rem;
  background-color: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.text};
  transition: ${({ theme }) => theme.transitions.default};
  width: 100%;
  appearance: none;
  cursor: pointer;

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

const SelectIcon = styled(LuChevronDown)`
  position: absolute;
  right: ${({ theme }) => theme.spacing.md};
  top: 50%;
  transform: translateY(-50%);
  pointer-events: none;
  color: ${({ theme }) => theme.colors.textSecondary};
  size: 16;
`;

export const Select: React.FC<SelectProps & { children: React.ReactNode }> = ({ 
  children, 
  fullWidth,
  ...props 
}) => {
  return (
    <SelectContainer fullWidth={fullWidth}>
      <SelectStyled {...props}>
        {children}
      </SelectStyled>
      <SelectIcon />
    </SelectContainer>
  );
};