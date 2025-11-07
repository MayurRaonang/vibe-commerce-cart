import React, { createContext, useContext, useState, useEffect } from "react";
import * as api from "../api";

const CartContext = createContext();

export function useCart() {
  return useContext(CartContext);
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState({ items: [], total: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // load cart on mount
  useEffect(() => {
    let mounted = true;
    (async () => {
      setLoading(true);
      try {
        const data = await api.getCart();
        console.log("Loaded cart:", data);
        if (mounted) setCart(data);
      } catch (err) {
        setError(err.message || "Failed to load cart");
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, []);

  async function add(productId, qty = 1) {
    try {
      console.log("Adding to cart:", productId, qty);
      setLoading(true);
      const updated = await api.addToCart(productId, qty);
      setCart(updated);
    } catch (err) {
      setError(err.message || "Add to cart failed");
    } finally {
      setLoading(false);
    }
  }

  async function remove(cartItemId) {
    try {
      console.log("Removing item:", cartItemId);
      setLoading(true);
      const updated = await api.removeFromCart(cartItemId);
      setCart(updated);
    } catch (err) {
      setError(err.message || "Remove failed");
    } finally {
      setLoading(false);
    }
  }

  async function refresh() {
    try {
      setLoading(true);
      const updated = await api.getCart();
      setCart(updated);
    } catch (err) {
      setError(err.message || "Refresh failed");
    } finally {
      setLoading(false);
    }
  }

  const value = { cart, loading, error, add, remove, refresh, setError, setCart };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
