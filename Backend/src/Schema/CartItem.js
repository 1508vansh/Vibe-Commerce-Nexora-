const mongoose = require("mongoose");

// Cart item schema
const cartItemSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  productId: { type: Number, required: true }, // Using Fake Store API ID
  quantity: { type: Number, required: true, min: 1 },
  productData: { type: Object }, // Store product data for persistence
});

const CartItem = mongoose.model("CartItem", cartItemSchema);

module.exports = CartItem;
