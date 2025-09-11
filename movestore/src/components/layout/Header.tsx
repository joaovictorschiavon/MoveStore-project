import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import styled from 'styled-components';
import { LuShoppingCart, LuSun, LuMoon, LuMenu } from 'react-icons/lu';
import { useAppContext } from '../../contexts/AppContext';
import { useTheme } from '../../contexts/ThemeContext';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { flexBetween, mediaQueries } from '../../styles/mixins';

const HeaderContainer = styled.header`
  background-color: ${({ theme }) => theme.colors.surface};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  position: sticky;
  top: 0;
  z-index: 100;
  box-shadow: 0 2px 4px ${({ theme }) => theme.colors.shadow};
`;

const HeaderContent = styled.div`
  ${flexBetween}
  max-width: 1200px;
  margin: 0 auto;
  padding: ${({ theme }) => theme.spacing.md} ${({ theme }) => theme.spacing.lg};

  ${mediaQueries.tablet} {
    padding: ${({ theme }) => theme.spacing.md};
  }
`;

const Logo = styled(Link)`
  font-size: 1.5rem;
  font-weight: bold;
  color: ${({ theme }) => theme.colors.primary};
  text-decoration: none;

  &:hover {
    text-decoration: none;
  }
`;

const Navigation = styled.nav<{ isOpen: boolean }>`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.md};

  ${mediaQueries.tablet} {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background-color: ${({ theme }) => theme.colors.surface};
    border-bottom: 1px solid ${({ theme }) => theme.colors.border};
    flex-direction: column;
    padding: ${({ theme }) => theme.spacing.lg};
    transform: translateY(${({ isOpen }) => (isOpen ? '0' : '-100%')});
    opacity: ${({ isOpen }) => (isOpen ? '1' : '0')};
    visibility: ${({ isOpen }) => (isOpen ? 'visible' : 'hidden')};
    transition: all 0.3s ease-in-out;
  }
`;

const NavLink = styled(Link)<{ $isActive: boolean }>`
  color: ${({ theme, $isActive }) =>
    $isActive ? theme.colors.primary : theme.colors.text};
  text-decoration: none;
  font-weight: ${({ $isActive }) => ($isActive ? '600' : '400')};
  padding: ${({ theme }) => theme.spacing.sm} 0;
  border-bottom: 2px solid
    ${({ theme, $isActive }) =>
      $isActive ? theme.colors.primary : 'transparent'};
  transition: ${({ theme }) => theme.transitions.default};

  &:hover {
    color: ${({ theme }) => theme.colors.primary};
    text-decoration: none;
  }

  ${mediaQueries.tablet} {
    border-bottom: none;
    padding: ${({ theme }) => theme.spacing.md} 0;
  }
`;

const HeaderActions = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
`;

const CartButton = styled(Button)`
  position: relative;
`;

const CartBadge = styled(Badge)`
  position: absolute;
  top: -8px;
  right: -8px;
  min-width: 20px;
  height: 20px;
  padding: 0 ${({ theme }) => theme.spacing.xs};
`;

const MobileMenuButton = styled(Button)`
  display: none;

  ${mediaQueries.tablet} {
    display: flex;
  }
`;

const ThemeToggle = styled(Button)`
  padding: ${({ theme }) => theme.spacing.sm};
`;

export const Header: React.FC = () => {
  const { state } = useAppContext();
  const { toggleTheme, isDark } = useTheme();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const toggleMobileMenu = (): void => {
    setIsMobileMenuOpen((prev) => !prev);
  };

  return (
    <HeaderContainer>
      <HeaderContent>
        <Logo to="/" aria-label="MoveStore Home">
          MoveStore
        </Logo>

        <Navigation isOpen={isMobileMenuOpen}>
          <NavLink
            to="/"
            $isActive={location.pathname === '/'}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Catálogo
          </NavLink>
          <NavLink
            to="/cart"
            $isActive={location.pathname === '/cart'}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Carrinho
          </NavLink>
        </Navigation>

        <HeaderActions>
          <ThemeToggle
            variant="ghost"
            onClick={toggleTheme}
            aria-label={isDark ? 'Ativar tema claro' : 'Ativar tema escuro'}
          >
            {isDark ? <LuSun size={20} /> : <LuMoon size={20} />}
          </ThemeToggle>

          <CartButton
            variant="ghost"
            as={Link}
            to="/cart"
            aria-label={`Carrinho com ${state.cart.totalItems} itens`}
          >
            <LuShoppingCart size={20} />
            {state.cart.totalItems > 0 && (
              <CartBadge variant="primary" size="sm">
                {state.cart.totalItems}
              </CartBadge>
            )}
          </CartButton>

          <MobileMenuButton
            variant="ghost"
            onClick={toggleMobileMenu}
            aria-label="Menu mobile"
            aria-expanded={isMobileMenuOpen}
          >
            <LuMenu size={20} />
          </MobileMenuButton>
        </HeaderActions>
      </HeaderContent>
    </HeaderContainer>
  );
};
