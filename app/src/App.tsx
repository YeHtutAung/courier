import { Route, Routes } from 'react-router-dom';
import { AppShell } from './components/AppShell';
import { Cart } from './pages/Cart';
import { Checkout } from './pages/Checkout';
import { ComingSoon } from './pages/ComingSoon';
import { Home } from './pages/Home';
import { OrderTracking } from './pages/OrderTracking';
import { ProductDetail } from './pages/ProductDetail';
import { StoreDetail } from './pages/StoreDetail';
import { CartProvider } from './state/CartContext';

function App() {
  return (
    <CartProvider>
      <AppShell>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/store/:storeId" element={<StoreDetail />} />
          <Route path="/store/:storeId/product/:productId" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/tracking" element={<OrderTracking />} />
          <Route path="/search" element={<ComingSoon label="Search" />} />
          <Route path="/orders" element={<ComingSoon label="Orders" />} />
          <Route path="/profile" element={<ComingSoon label="Profile" />} />
        </Routes>
      </AppShell>
    </CartProvider>
  );
}

export default App;
