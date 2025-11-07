import Product from "../models/Product.js";

const mockProducts = [
  { name: "Vibe Tee", price: 19.99 },
  { name: "Vibe Hoodie", price: 39.99 },
  { name: "Vibe Cap", price: 12.5 },
  { name: "Vibe Sneakers", price: 59.0 },
  { name: "Vibe Mug", price: 9.99 },
];

export const getProducts = async (req, res) => {
  try {
    const count = await Product.countDocuments();
    if (count === 0) {
      await Product.insertMany(mockProducts);
    }
    const products = await Product.find();
    res.json(products.map((p) => ({
      id: p._id,
      name: p.name,
      price: p.price,
    })));
  } catch (err) {
    // fallback to mock products if DB fails
    res.json(mockProducts.map((p, i) => ({ id: `mock${i}`, ...p })));
  }
};
