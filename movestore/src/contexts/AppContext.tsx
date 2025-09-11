import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { Product, CartItem, CartState } from '../types';

export interface AppState {
  cart: CartState;
  selectedProduct: Product | null;
}

type AppAction =
  | { type: 'ADD_TO_CART'; payload: Product }
  | { type: 'UPDATE_QUANTITY'; payload: { id: number; quantity: number } }
  | { type: 'REMOVE_FROM_CART'; payload: number }
  | { type: 'CLEAR_CART' }
  | { type: 'SET_SELECTED_PRODUCT'; payload: Product | null };

interface AppContextType {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
  addToCart: (product: Product) => void;
  updateQuantity: (id: number, quantity: number) => void;
  removeFromCart: (id: number) => void;
  clearCart: () => void;
  setSelectedProduct: (product: Product | null) => void;
}

export const AppContext = createContext<AppContextType | undefined>(undefined);

export const useAppContext = (): AppContextType => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
};

const calculateCartTotals = (
  items: CartItem[]
): { totalItems: number; totalPrice: number } => {
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  return { totalItems, totalPrice };
};

const appReducer = (state: AppState, action: AppAction): AppState => {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const existingItem = state.cart.items.find(
        (item) => item.id === action.payload.id
      );

      let newItems: CartItem[];
      if (existingItem) {
        newItems = state.cart.items.map((item) =>
          item.id === action.payload.id
            ? { ...item, quantity: Math.min(item.quantity + 1, item.stock) }
            : item
        );
      } else {
        newItems = [...state.cart.items, { ...action.payload, quantity: 1 }];
      }

      const { totalItems, totalPrice } = calculateCartTotals(newItems);

      return {
        ...state,
        cart: {
          items: newItems,
          totalItems,
          totalPrice,
        },
      };
    }

    case 'UPDATE_QUANTITY': {
      const newItems = state.cart.items
        .map((item) =>
          item.id === action.payload.id
            ? {
                ...item,
                quantity: Math.max(
                  0,
                  Math.min(action.payload.quantity, item.stock)
                ),
              }
            : item
        )
        .filter((item) => item.quantity > 0);

      const { totalItems, totalPrice } = calculateCartTotals(newItems);

      return {
        ...state,
        cart: {
          items: newItems,
          totalItems,
          totalPrice,
        },
      };
    }

    case 'REMOVE_FROM_CART': {
      const newItems = state.cart.items.filter(
        (item) => item.id !== action.payload
      );
      const { totalItems, totalPrice } = calculateCartTotals(newItems);

      return {
        ...state,
        cart: {
          items: newItems,
          totalItems,
          totalPrice,
        },
      };
    }

    case 'CLEAR_CART':
      return {
        ...state,
        cart: {
          items: [],
          totalItems: 0,
          totalPrice: 0,
        },
      };

    case 'SET_SELECTED_PRODUCT':
      return {
        ...state,
        selectedProduct: action.payload,
      };

    default:
      return state;
  }
};

interface AppProviderProps {
  children: ReactNode;
}

const initialState: AppState = {
  cart: {
    items: [],
    totalItems: 0,
    totalPrice: 0,
  },
  selectedProduct: null,
};

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  const addToCart = (product: Product): void => {
    dispatch({ type: 'ADD_TO_CART', payload: product });
  };

  const updateQuantity = (id: number, quantity: number): void => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { id, quantity } });
  };

  const removeFromCart = (id: number): void => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: id });
  };

  const clearCart = (): void => {
    dispatch({ type: 'CLEAR_CART' });
  };

  const setSelectedProduct = (product: Product | null): void => {
    dispatch({ type: 'SET_SELECTED_PRODUCT', payload: product });
  };

  const contextValue: AppContextType = {
    state,
    dispatch,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    setSelectedProduct,
  };

  return (
    <AppContext.Provider value={contextValue}>{children}</AppContext.Provider>
  );
};
