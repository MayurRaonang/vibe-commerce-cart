// src/api.js
// Small wrapper for backend calls. If backend is unreachable, code returns mock data/fallbacks.

const API_BASE = "http://localhost:4000/api";

async function fetchJSON(url, options) {
  try {
    const res = await fetch(url, options);
    if (!res.ok) {
      const text = await res.text();
      throw new Error(`HTTP ${res.status}: ${text}`);
    }
    return await res.json();
  } catch (err) {
    throw err;
  }
}

export async function getProducts() {
  try {
    return await fetchJSON(`${API_BASE}/products`);
  } catch (err) {
    // fallback mock products (useful during frontend-only dev)
    return [
      { id: "p1", name: "Vibe Tee", price: 19.99 },
      { id: "p2", name: "Vibe Hoodie", price: 39.99 },
      { id: "p3", name: "Vibe Cap", price: 12.5 },
      { id: "p4", name: "Vibe Sneakers", price: 59.0 },
      { id: "p5", name: "Vibe Mug", price: 9.99 }
    ];
  }
}

export async function getCart() {
  try {
    return await fetchJSON(`${API_BASE}/cart`);
  } catch (err) {
    // fallback empty cart
    return { items: [], total: 0 };
  }
}

export async function addToCart(productId, qty) {
  return await fetchJSON(`${API_BASE}/cart`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ productId, qty })
  });
}

export async function removeFromCart(cartItemId) {
  return await fetchJSON(`${API_BASE}/cart/${cartItemId}`, {
    method: "DELETE"
  });
}

export async function checkout(cartItems, name, email) {
  return await fetchJSON(`${API_BASE}/checkout`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ cartItems, name, email })
  });
}
