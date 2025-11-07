import CartItem from "../models/CartItem.js";
import Product from "../models/Product.js";

let inMemoryCart = []; // fallback if DB not available

export const getCart = async (req, res) => {
  try {
    const items = await CartItem.find().populate("product");
    const total = items.reduce((sum, it) => sum + it.qty * it.product.price, 0);
    res.json({ items, total });
  } catch {
    const total = inMemoryCart.reduce((sum, it) => sum + it.qty * it.product.price, 0);
    res.json({ items: inMemoryCart, total });
  }
};

export const addToCart = async (req, res) => {
  const { productId, qty } = req.body;
  try {
    let product = await Product.findById(productId);
    console.log(product);
    if (!product) throw new Error("Product not found");

    let cartItem = await CartItem.findOne({ product: productId });
    if (cartItem) {
      cartItem.qty = qty;
      await cartItem.save();
    } else {
      cartItem = await CartItem.create({ product: productId, qty });
    }

    const items = await CartItem.find().populate("product");
    const total = items.reduce((s, it) => s + it.qty * it.product.price, 0);
    res.json({ items, total });
  } catch (err) {
    // fallback mode (in-memory)
    const product = inMemoryCart.find((p) => p.productId === productId);
    if (product) product.qty = qty;
    else {
      const newItem = {
        id: productId,
        productId,
        product: { name: `Mock Product ${productId}`, price: 20 },
        qty,
      };
      inMemoryCart.push(newItem);
    }
    const total = inMemoryCart.reduce((s, it) => s + it.qty * it.product.price, 0);
    res.json({ items: inMemoryCart, total });
  }
};

export const removeFromCart = async (req, res) => {
  const { id } = req.params;
  try {
    await CartItem.findByIdAndDelete(id);
    const items = await CartItem.find().populate("product");
    const total = items.reduce((s, it) => s + it.qty * it.product.price, 0);
    res.json({ items, total });
  } catch {
    inMemoryCart = inMemoryCart.filter((it) => it.id !== id);
    const total = inMemoryCart.reduce((s, it) => s + it.qty * it.product.price, 0);
    res.json({ items: inMemoryCart, total });
  }
};
