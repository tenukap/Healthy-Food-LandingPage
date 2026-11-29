import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [count, setCount] = useState(0);
  const [bump, setBump] = useState(false);
  const timer = useRef();

  const add = useCallback((n = 1) => {
    setCount((c) => c + n);
    // Restart the little "pop" on the cart badge every time something is added.
    setBump(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setBump(false), 300);
  }, []);

  const value = useMemo(() => ({ count, bump, add }), [count, bump, add]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>');
  return ctx;
}
