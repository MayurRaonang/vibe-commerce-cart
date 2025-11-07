import React from "react";

export default function ReceiptModal({ open, onClose, receipt }) {
  console.log("ReceiptModal receipt:", receipt);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="bg-white rounded-lg p-6 z-10 w-full max-w-md shadow-lg">
        <h3 className="text-xl font-semibold mb-4">Receipt</h3>
        {receipt ? (
          <div>
            <div className="mb-2">Total: <strong>₹{receipt.total.toFixed(2)}</strong></div>
            <div className="mb-2">Timestamp: {new Date(receipt.timestamp).toLocaleString()}</div>
            <div className="mb-4">
              Items:
              <ul className="list-disc ml-5">
                {receipt.items.map((it) => (
                  <li key={it.id || it.productId}>{it.product?.name || it.name} × {it.qty}</li>
                ))}
              </ul>
            </div>
            <button onClick={onClose} className="mt-2 bg-indigo-600 text-white px-4 py-2 rounded">Close</button>
          </div>
        ) : (
          <div>
            <p className="text-sm text-gray-600">No receipt data.</p>
            <button onClick={onClose} className="mt-4 bg-indigo-600 text-white px-4 py-2 rounded">Close</button>
          </div>
        )}
      </div>
    </div>
  );
}
