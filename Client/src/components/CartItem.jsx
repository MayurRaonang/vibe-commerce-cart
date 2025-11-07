import React, { useState } from "react";

export default function CartItem({ item, onUpdateQty, onRemove }) {
  console.log("Rendering CartItem:", item);
  console.log("onUpdateQty:", item._id);
  const [qty, setQty] = useState(item.qty || 1);
  function applyQty(newQty) {
    setQty(newQty);
    onUpdateQty(item.product._id || item.productId, Number(newQty));
  }
  return (
    <div className="flex items-center gap-4 bg-white p-3 rounded-md shadow-sm">
      <div className="w-16 h-16 bg-gray-100 rounded flex items-center justify-center text-sm">
        {item.product?.name}
      </div>
      <div className="flex-1">
        <div className="font-medium">{item.product?.name}</div>
        <div className="text-sm text-gray-500">₹{(item.product?.price || 0).toFixed(2)}</div>
      </div>
      <div className="flex items-center gap-2">
        <input
          type="number"
          min="1"
          value={qty}
          onChange={(e) => applyQty(e.target.value)}
          className="w-20 border rounded px-2 py-1"
        />
        <button onClick={() => onRemove(item._id)} className="text-red-600 hover:underline">Remove</button>
      </div>
    </div>
  );
}
