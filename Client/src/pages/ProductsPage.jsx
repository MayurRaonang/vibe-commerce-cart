import React, { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import * as api from "../api";
import { useCart } from "../context/CartContext";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { add } = useCart();
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    (async () => {
      setLoading(true);
      try {
        const prods = await api.getProducts();
        if (mounted) setProducts(prods);
      } catch (err) {
        setError(err.message || "Failed to load products");
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => (mounted = false);
  }, []);

  async function handleAdd(productId) {
    try {
      await add(productId, 1);
      // optional toast can be added
    } catch (err) {
      setError(err.message || "Add failed");
    }
  }

  return (
    <div>
      <header className="mb-6">
        <h1 className="text-2xl font-bold">Products</h1>
        <p className="text-gray-600">Browse and add items to your cart.</p>
      </header>

      {loading && <div>Loading products...</div>}
      {error && <div className="text-red-600">Error: {error}</div>}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} onAdd={handleAdd} />
        ))}
      </div>
    </div>
  );
}
