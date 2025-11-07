import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import * as api from "../api";
import ReceiptModal from "../components/ReceiptModal";

export default function CheckoutPage() {
  const { cart, setCart } = useCart();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [receipt, setReceipt] = useState(null);
  const [open, setOpen] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    if (!name || !email) {
      setError("Please enter name and email.");
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      const payloadItems = cart.items.map((it) => ({ productId: it.product._id || it.productId, qty: it.qty }));
      const res = await api.checkout(payloadItems, name, email);
      const got = res || {
        total: cart.total || payloadItems.reduce((s, it) => s + (it.qty * (it.price || 0)), 0),
        timestamp: new Date().toISOString(),
        items: cart.items
      };
      setReceipt(got);
      setOpen(true);
      setCart({ items: [], total: 0 });
    } catch (err) {
      setError(err.message || "Checkout failed");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div>
      <header className="mb-6">
        <h1 className="text-2xl font-bold">Checkout</h1>
        <p className="text-gray-600">Enter your details and confirm the order.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow">
          {error && <div className="text-red-600 mb-3">{error}</div>}
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">Name</label>
            <input required value={name} onChange={(e) => setName(e.target.value)} className="w-full border rounded px-3 py-2" />
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">Email</label>
            <input required value={email} onChange={(e) => setEmail(e.target.value)} type="email" className="w-full border rounded px-3 py-2" />
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">Order total</label>
            <div className="text-xl font-bold">₹{(cart.total || 0).toFixed(2)}</div>
          </div>

          <button disabled={submitting} type="submit" className="w-full bg-indigo-600 text-white py-2 rounded">
            {submitting ? "Processing..." : "Complete Order (Mock)"}
          </button>
        </form>

        <aside className="bg-white p-6 rounded shadow">
          <div className="font-semibold mb-2">Order summary</div>
          {cart.items.length === 0 ? (
            <div className="text-gray-500">No items in cart.</div>
          ) : (
            <ul className="space-y-2">
              {cart.items.map((it) => (
                <li key={it.id || it.productId} className="flex justify-between">
                  <span>{it.product?.name}</span>
                  <span>₹{((it.product?.price || 0) * it.qty).toFixed(2)}</span>
                </li>
              ))}
            </ul>
          )}
        </aside>
      </div>

      <ReceiptModal open={open} onClose={() => { setOpen(false); navigate("/"); }} receipt={receipt} />
    </div>
  );
}
