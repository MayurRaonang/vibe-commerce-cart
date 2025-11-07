import React from "react";

export default function ProductCard({ product, onAdd }) {
  return (
    <div className="bg-white p-4 rounded-lg shadow-sm flex flex-col">
      <div className="h-40 flex items-center justify-center bg-gray-100 rounded-md mb-4">
        {/* placeholder image */}
        <span className="text-gray-400">{product.name}</span>
      </div>
      <div className="flex-1">
        <h3 className="font-semibold">{product.name}</h3>
        <p className="mt-2 text-lg font-bold">₹{(product.price).toFixed(2)}</p>
      </div>
      <button
        onClick={() => onAdd(product.id)}
        className="mt-4 w-full bg-indigo-600 text-white py-2 rounded-md hover:bg-indigo-700"
      >
        Add to cart
      </button>
    </div>
  );
}
