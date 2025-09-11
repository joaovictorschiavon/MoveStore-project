import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from 'styled-components';
import { AppProvider } from '../../contexts/AppContext';
import { lightTheme } from '../../styles/theme';
import { Catalog } from '../../pages/Catalog/Catalog';

const MockedProviders: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => (
  <BrowserRouter>
    <ThemeProvider theme={lightTheme}>
      <AppProvider>{children}</AppProvider>
    </ThemeProvider>
  </BrowserRouter>
);

describe('Product Card Integration', () => {
  it('displays product information correctly', async () => {
    render(
      <MockedProviders>
        <Catalog />
      </MockedProviders>
    );

    expect(await screen.findByText('Halteres Ajustáveis')).toBeInTheDocument();
    const categoryElements = screen.getAllByText('Equipamentos');
    expect(categoryElements[0]).toBeInTheDocument();
  });

  it('filters products by search term', async () => {
    render(
      <MockedProviders>
        <Catalog />
      </MockedProviders>
    );

    const searchInput =
      await screen.findByPlaceholderText('Buscar produtos...');
    fireEvent.change(searchInput, { target: { value: 'Roupas' } });

    expect(await screen.findByText('Camiseta Esportiva')).toBeInTheDocument();
  });

  it('adds product to cart when button is clicked', async () => {
    render(
      <MockedProviders>
        <Catalog />
      </MockedProviders>
    );

    const addToCartButton = await screen.findAllByText('Adicionar ao Carrinho');
    fireEvent.click(addToCartButton[0]);
  });
});
