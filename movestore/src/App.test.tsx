import React from 'react';
import { render, screen } from '@testing-library/react';
import { ThemeProvider } from 'styled-components';
import { AppProvider } from './contexts/AppContext';
import { lightTheme } from './styles/theme';
import App from './App';

const MockedProviders: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => (
  <ThemeProvider theme={lightTheme}>
    <AppProvider>{children}</AppProvider>
  </ThemeProvider>
);

describe('App page', () => {
  it('home is detected', async () => {
    render(
      <MockedProviders>
        <App />
      </MockedProviders>
    );
    const page = await screen.findByText('MoveStore');
    expect(page).toBeInTheDocument();
  });
});
