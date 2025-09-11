import React, { Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { AppProvider } from './contexts/AppContext';
import { Layout } from './components/layout/Layout';
import { Loading } from './components/ui/Loading';
import { GlobalStyles } from './styles/GlobalStyles';
import { Catalog } from './pages/Catalog/Catalog';
import { ProductDetail } from './pages/ProductDetail/ProductDetail';
import { Cart } from './pages/Cart/Cart';
import { Checkout } from './pages/Checkout/Checkout';

const OrderConfirmation = React.lazy(() =>
  import('./pages/OrderConfirmation/OrderConfirmation.tsx').then((module) => ({
    default: module.OrderConfirmation,
  }))
);

const ErrorBoundary: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [hasError, setHasError] = React.useState(false);

  React.useEffect(() => {
    const handleError = (error: ErrorEvent) => {
      console.error('Application error:', error);
      setHasError(true);
    };

    window.addEventListener('error', handleError);
    return () => window.removeEventListener('error', handleError);
  }, []);

  if (hasError) {
    return (
      <div
        style={{
          padding: '2rem',
          textAlign: 'center',
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <h2>Algo deu errado!</h2>
        <p>Recarregue a página ou tente novamente mais tarde.</p>
        <button
          onClick={() => window.location.reload()}
          style={{
            marginTop: '1rem',
            padding: '0.5rem 1rem',
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
          }}
        >
          Recarregar Página
        </button>
      </div>
    );
  }

  return <>{children}</>;
};

const App: React.FC = () => {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <GlobalStyles />
        <AppProvider>
          <Router>
            <Layout>
              <Suspense fallback={<Loading text="Carregando página..." />}>
                <Routes>
                  <Route path="/" element={<Catalog />} />
                  <Route path="/product/:id" element={<ProductDetail />} />
                  <Route path="/cart" element={<Cart />} />
                  <Route path="/checkout" element={<Checkout />} />
                  <Route
                    path="/order-confirmation"
                    element={<OrderConfirmation />}
                  />
                  <Route
                    path="*"
                    element={
                      <div style={{ textAlign: 'center', padding: '2rem' }}>
                        <h2>Página não encontrada</h2>
                        <p>A página que você está procurando não existe.</p>
                      </div>
                    }
                  />
                </Routes>
              </Suspense>
            </Layout>
          </Router>
        </AppProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
};

export default App;
