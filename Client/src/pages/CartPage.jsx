import React, { useState } from "react";
import { Link } from "react-router-dom";
import CartItem from "../components/CartItem";
import { useCart } from "../context/CartContext";
import * as api from "../api";

export default function CartPage() {
  const { cart, loading, error, remove, refresh, setError, setCart } = useCart();
  const [localError, setLocalError] = useState(null);

  async function handleRemove(cartItemId) {
    try {
      await remove(cartItemId);
    } catch (err) {
      setLocalError(err.message || "Remove failed");
    }
  }

  // update quantity by sending POST /api/cart with productId + qty
  async function handleUpdateQty(productId, newQty) {
    try {
      // call API wrapper directly
      const updated = await api.addToCart(productId, Number(newQty));
      // if backend returns cart
      if (updated) setCart(updated);
    } catch (err) {
      setLocalError(err.message || "Update failed");
    }
  }

  if (loading) return <div>Loading cart...</div>;

  return (
    <div>
      <header className="mb-6">
        <h1 className="text-2xl font-bold">Your Cart</h1>
      </header>

      {error && <div className="text-red-600 mb-3">Error: {error}</div>}
      {localError && <div className="text-red-600 mb-3">Error: {localError}</div>}

      {cart.items.length === 0 ? (
        <div className="bg-white p-6 rounded shadow text-center">
          <p className="mb-4">Your cart is empty.</p>
          <Link to="/" className="bg-indigo-600 text-white px-4 py-2 rounded">Browse products</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 flex flex-col gap-4">
            {cart.items.map((it) => (
              <CartItem key={it.id || it.productId} item={it} onUpdateQty={handleUpdateQty} onRemove={handleRemove} />
            ))}
            <div className="flex gap-2">
              <button onClick={refresh} className="px-3 py-2 bg-gray-200 rounded">Refresh</button>
              <Link to="/checkout" className="ml-auto px-4 py-2 bg-indigo-600 text-white rounded">Proceed to Checkout</Link>
            </div>
          </div>

          <aside className="bg-white p-4 rounded shadow">
            <div className="text-gray-600">Summary</div>
            <div className="text-2xl font-bold mt-2">₹{(cart.total || 0).toFixed(2)}</div>
            <div className="mt-4 text-sm text-gray-500">
              <p>{cart.items.length} distinct items</p>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
