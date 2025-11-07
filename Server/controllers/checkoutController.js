import CartItem from "../models/CartItem.js";
import Product from "../models/Product.js";

export const checkout = async (req, res) => {
  try {
    const { cartItems, name, email } = req.body;
    if (!cartItems?.length || !name || !email)
      return res.status(400).json({ message: "Missing details" });

    console.log("Checkout request body:", cartItems, name, email);

    const ids = cartItems.map((item) => item.productId);
    console.log("Checkout requested for items:", ids);

    // ✅ Step 1: Delete those cart items
    const result = await CartItem.deleteMany({ product: { $in: ids } });
    console.log(`Deleted ${result.deletedCount} items from cart.`);

    // ✅ Step 2: Fetch product details (name, price)
    const products = await Product.find({ _id: { $in: ids } });

    // Create a map for quick lookup
    const productMap = new Map(
      products.map((p) => [p._id.toString(), { name: p.name, price: p.price }])
    );

    // ✅ Step 3: Build receipt items using product data
    const receiptItems = cartItems.map((item) => {
      const product = productMap.get(item.productId);
      const price = product?.price || 0;
      return {
        productId: item.productId,
        name: product?.name || "Unknown Product",
        qty: item.qty,
        price,
        subtotal: (item.qty * price).toFixed(2),
      };
    });

    // ✅ Step 4: Calculate total
    const total = receiptItems.reduce((sum, item) => sum + parseFloat(item.subtotal), 0);

    // ✅ Step 5: Build and send receipt
    const receipt = {
      customer: { name, email },
      items: receiptItems,
      total,
      timestamp: new Date(),
    };

    console.log("Checkout receipt:", receipt);
    res.json(receipt);
  } catch (error) {
    console.error("Checkout simulation error:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};
