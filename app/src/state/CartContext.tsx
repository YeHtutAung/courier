import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import { getProduct, getStore } from '../data/mockData';

export interface CartLine {
  productId: string;
  quantity: number;
}

export interface PlacedOrder {
  lines: CartLine[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  placedAt: number;
}

interface CartContextValue {
  lines: CartLine[];
  quantityOf: (productId: string) => number;
  addToCart: (productId: string, qty?: number) => void;
  setQuantity: (productId: string, qty: number) => void;
  removeFromCart: (productId: string) => void;
  itemCount: number;
  subtotal: number;
  deliveryFee: number;
  total: number;
  lastOrder: PlacedOrder | null;
  placeOrder: () => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([
    { productId: 'gb-bananas', quantity: 1 },
    { productId: 'gb-apples', quantity: 2 },
  ]);
  const [lastOrder, setLastOrder] = useState<PlacedOrder | null>(null);

  const quantityOf = (productId: string) =>
    lines.find((l) => l.productId === productId)?.quantity ?? 0;

  const addToCart = (productId: string, qty = 1) => {
    setLines((prev) => {
      const existing = prev.find((l) => l.productId === productId);
      if (existing) {
        return prev.map((l) =>
          l.productId === productId ? { ...l, quantity: l.quantity + qty } : l,
        );
      }
      return [...prev, { productId, quantity: qty }];
    });
  };

  const setQuantity = (productId: string, qty: number) => {
    setLines((prev) => {
      if (qty <= 0) return prev.filter((l) => l.productId !== productId);
      const existing = prev.find((l) => l.productId === productId);
      if (existing) {
        return prev.map((l) => (l.productId === productId ? { ...l, quantity: qty } : l));
      }
      return [...prev, { productId, quantity: qty }];
    });
  };

  const removeFromCart = (productId: string) => {
    setLines((prev) => prev.filter((l) => l.productId !== productId));
  };

  const { itemCount, subtotal, deliveryFee } = useMemo(() => {
    let count = 0;
    let sub = 0;
    const storeIds = new Set<string>();
    for (const line of lines) {
      const product = getProduct(line.productId);
      if (!product) continue;
      count += line.quantity;
      sub += product.price * line.quantity;
      storeIds.add(product.storeId);
    }
    let fee = 0;
    for (const id of storeIds) {
      fee += getStore(id)?.deliveryFee ?? 0;
    }
    return { itemCount: count, subtotal: sub, deliveryFee: fee };
  }, [lines]);

  const total = subtotal + deliveryFee;

  const placeOrder = () => {
    // Snapshot the order but defer clearing `lines` until the tracking
    // screen has mounted — clearing it here would flip Checkout's
    // empty-cart guard mid-navigation and redirect back to /cart.
    setLastOrder({ lines, subtotal, deliveryFee, total, placedAt: Date.now() });
  };

  const clearCart = () => setLines([]);

  return (
    <CartContext.Provider
      value={{
        lines,
        quantityOf,
        addToCart,
        setQuantity,
        removeFromCart,
        itemCount,
        subtotal,
        deliveryFee,
        total,
        lastOrder,
        placeOrder,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
