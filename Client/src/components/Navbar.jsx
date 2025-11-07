import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { cart } = useCart();
  const location = useLocation();
  const active = (p) => (location.pathname === p ? "text-indigo-600" : "text-gray-700");

  const totalItems = cart?.items?.reduce((s, it) => s + (it.qty || 0), 0) || 0;

  return (
    <nav className="bg-white shadow">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="font-bold text-xl text-indigo-600">Vibe Commerce</Link>
        <div className="flex items-center gap-4">
          <Link className={`px-3 py-1 ${active("/")}`} to="/">Products</Link>
          <Link className={`px-3 py-1 ${active("/cart")}`} to="/cart">
            Cart
            <span className="ml-2 inline-block bg-indigo-600 text-white rounded-full px-2 text-xs">
              {totalItems}
            </span>
          </Link>
        </div>
      </div>
    </nav>
  );
}
