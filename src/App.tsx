import React, { useState, useEffect } from 'react';
import { PageRoute, CartItem, Product, OrderRecord } from './types/store';
import { getProductById, PRODUCTS } from './data/catalog';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { CatalogView } from './components/CatalogView';
import { ProductDetailView } from './components/ProductDetailView';
import { LearnMoreView } from './components/LearnMoreView';
import { CartDrawer } from './components/CartDrawer';
import { SupportModal, EmiModal, AccountModal, PolicyModal } from './components/InfoModals';

const CART_STORAGE_KEY = 'hyperice_india_cart_v1';
const ORDERS_STORAGE_KEY = 'hyperice_india_orders_v1';

export default function App() {
  const [route, setRoute] = useState<PageRoute>('home');
  const [selectedProductId, setSelectedProductId] = useState<string>('hypervolt-2-pro');
  const [catalogPrefilter, setCatalogPrefilter] = useState<string | undefined>(undefined);
  const [searchQuery, setSearchQuery] = useState('');

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved) as { id: string; quantity: number }[];
      return parsed
        .map((entry) => {
          const product = getProductById(entry.id);
          return product ? { product, quantity: entry.quantity } : null;
        })
        .filter((x): x is CartItem => Boolean(x));
    } catch {
      return [];
    }
  });

  const [orders, setOrders] = useState<OrderRecord[]>(() => {
    try {
      const saved = localStorage.getItem(ORDERS_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as OrderRecord[]) : [];
    } catch {
      return [];
    }
  });

  const [cartOpen, setCartOpen] = useState(false);
  const [supportOpen, setSupportOpen] = useState(false);
  const [emiOpen, setEmiOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [activePolicy, setActivePolicy] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(
        CART_STORAGE_KEY,
        JSON.stringify(cart.map((c) => ({ id: c.product.id, quantity: c.quantity })))
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // Ignore storage quota errors
    }
  }, [orders]);

  const handleNavigate = (nextRoute: PageRoute, productId?: string, prefilter?: string) => {
    if (productId) {
      setSelectedProductId(productId);
    }
    setCatalogPrefilter(prefilter);
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setCartOpen(true);
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === id ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveFromCart = (id: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== id));
  };

  const handleCompleteOrder = (order: OrderRecord) => {
    setOrders((prev) => [order, ...prev]);
    setCart([]);
  };

  const activeProduct = getProductById(selectedProductId) || PRODUCTS[0];
  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#141414]">
      <Header
        currentRoute={route}
        onNavigate={handleNavigate}
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
        onOpenAccount={() => setAccountOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <main className="flex-1">
        {route === 'home' && (
          <HomeView
            onNavigate={handleNavigate}
            onAddToCart={handleAddToCart}
            onOpenEmi={() => setEmiOpen(true)}
          />
        )}

        {(route === 'shop' ||
          route === 'therapy' ||
          route === 'recovery' ||
          route === 'accessories' ||
          route === 'virat-kohli') && (
          <CatalogView
            route={route}
            initialFilter={catalogPrefilter}
            onNavigate={handleNavigate}
            onAddToCart={handleAddToCart}
          />
        )}

        {route === 'product' && (
          <ProductDetailView
            product={activeProduct}
            onNavigate={handleNavigate}
            onAddToCart={handleAddToCart}
            onOpenEmi={() => setEmiOpen(true)}
          />
        )}

        {route === 'learn-more' && <LearnMoreView onNavigate={handleNavigate} />}
      </main>

      <Footer
        onNavigate={handleNavigate}
        onOpenSupport={() => setSupportOpen(true)}
        onOpenPolicy={(title) => setActivePolicy(title)}
      />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveFromCart}
        onCompleteOrder={handleCompleteOrder}
      />

      <SupportModal isOpen={supportOpen} onClose={() => setSupportOpen(false)} />
      <EmiModal isOpen={emiOpen} onClose={() => setEmiOpen(false)} />
      <AccountModal isOpen={accountOpen} onClose={() => setAccountOpen(false)} orders={orders} />
      <PolicyModal title={activePolicy} onClose={() => setActivePolicy(null)} />
    </div>
  );
}
