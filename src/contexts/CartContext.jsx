import { createContext, useContext, useEffect, useMemo, useState } from "react";

const CartContext = createContext(null);
const CART_KEY = "zenixkart_cart";
const REF_KEY = "zenixkart_referral";

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(CART_KEY)) || [];
    } catch {
      return [];
    }
  });

  const [referenceMeta, setReferenceMeta] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(REF_KEY)) || null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    if (referenceMeta) {
      localStorage.setItem(REF_KEY, JSON.stringify(referenceMeta));
    } else {
      localStorage.removeItem(REF_KEY);
    }
  }, [referenceMeta]);

  function addToCart(product) {
    setCartItems((current) => {
      const existing = current.find((item) => item.id === product.id);
      if (existing) {
        return current.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...current, { ...product, quantity: 1 }];
    });
  }

  function updateQuantity(productId, quantity) {
    setCartItems((current) =>
      current
        .map((item) => (item.id === productId ? { ...item, quantity } : item))
        .filter((item) => item.quantity > 0)
    );
  }

  function removeFromCart(productId) {
    setCartItems((current) => current.filter((item) => item.id !== productId));
  }

  function clearCart() {
    setCartItems([]);
    setReferenceMeta(null);
  }

  const totalItems = cartItems.reduce((sum, item) => sum + Number(item.quantity), 0);
  const subtotal = cartItems.reduce(
    (sum, item) => sum + Number(item.price) * Number(item.quantity),
    0
  );

  const value = useMemo(
    () => ({
      cartItems,
      totalItems,
      subtotal,
      referenceMeta,
      setReferenceMeta,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
    }),
    [cartItems, totalItems, subtotal, referenceMeta]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  return useContext(CartContext);
}
