import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from 'styled-components';
import { AppContext, AppState } from '../../contexts/AppContext';
import { Cart } from '../../pages/Cart/Cart';
import { lightTheme } from '../../styles/theme';

const mockContextValue = {
  state: {
    cart: {
      items: [
        {
          id: 1,
          name: 'Test Product',
          price: 99.99,
          quantity: 2,
          stock: 10,
          image: 'test.jpg',
          description: 'Test description',
          category: 'Test',
          rating: 4.5,
          popularity: 85,
        },
      ],
      totalItems: 2,
      totalPrice: 199.98,
    },
    selectedProduct: null,
  } as AppState,
  dispatch: jest.fn(),
  addToCart: jest.fn(),
  updateQuantity: jest.fn(),
  removeFromCart: jest.fn(),
  clearCart: jest.fn(),
  setSelectedProduct: jest.fn(),
};

const renderWithProviders = (component: React.ReactElement) => {
  return render(
    <BrowserRouter>
      <ThemeProvider theme={lightTheme}>
        <AppContext.Provider value={mockContextValue}>
          {component}
        </AppContext.Provider>
      </ThemeProvider>
    </BrowserRouter>
  );
};

describe('Cart Page', () => {
  it('displays cart items correctly', () => {
    renderWithProviders(<Cart />);

    expect(screen.getByText('Test Product')).toBeInTheDocument();
    const firstElement = screen.getAllByText('R$ 199,98');
    expect(firstElement[0]).toBeInTheDocument();
    expect(screen.getByText('2 itens no seu carrinho')).toBeInTheDocument();
  });

  it('calls updateQuantity when quantity buttons are clicked', () => {
    renderWithProviders(<Cart />);

    const increaseButton = screen.getByLabelText(
      'Aumentar quantidade de Test Product'
    );
    fireEvent.click(increaseButton);

    expect(mockContextValue.updateQuantity).toHaveBeenCalledWith(1, 3);
  });

  it('calls removeFromCart when remove button is clicked', () => {
    renderWithProviders(<Cart />);

    const removeButton = screen.getByLabelText(
      'Remover Test Product do carrinho'
    );
    fireEvent.click(removeButton);

    expect(mockContextValue.removeFromCart).toHaveBeenCalledWith(1);
  });

  it('shows empty cart message when cart is empty', () => {
    const emptyContextValue = {
      ...mockContextValue,
      state: {
        ...mockContextValue.state,
        cart: {
          items: [],
          totalItems: 0,
          totalPrice: 0,
        },
      },
    };

    render(
      <BrowserRouter>
        <ThemeProvider theme={lightTheme}>
          <AppContext.Provider value={emptyContextValue}>
            <Cart />
          </AppContext.Provider>
        </ThemeProvider>
      </BrowserRouter>
    );

    expect(screen.getByText('Seu carrinho está vazio')).toBeInTheDocument();
  });
});
