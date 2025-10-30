const express = require("express");
const cors = require("cors");
const axios = require("axios");
require("dotenv").config();
const mongodbmMain = require("./connections/mongodb");
const CartItem = require("./Schema/CartItem");
const User = require("./Schema/User");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Mock user management (in real app, use proper auth)
const getOrCreateUser = async (sessionId) => {
  try {
    let user = await User.findOne({ sessionId });
    if (!user) {
      user = new User({ sessionId });
      await user.save();
    }
    return user;
  } catch (error) {
    // Create new user if sessionId conflicts (should be rare with proper IDs)
    const newUser = new User({ sessionId: `${sessionId}-${Date.now()}` });
    await newUser.save();
    return newUser;
  }
};

// Fake Store API integration
const FAKE_STORE_API = "https://fakestoreapi.com";

// API Routes

// Get all products from Fake Store API
app.get("/api/products", async (req, res) => {
  try {
    const response = await axios.get(`${FAKE_STORE_API}/products`);
    const products = response.data.map((product) => ({
      id: product.id,
      title: product.title,
      price: product.price,
      description: product.description,
      category: product.category,
      image: product.image,
      rating: product.rating,
    }));
    res.json(products);
  } catch (error) {
    console.error("Error fetching from Fake Store API:", error.message);
    res.status(500).json({
      message: "Error fetching products",
      error: error.message,
    });
  }
});

// Get products by category
app.get("/api/products/category/:category", async (req, res) => {
  try {
    const { category } = req.params;
    const response = await axios.get(
      `${FAKE_STORE_API}/products/category/${category}`
    );
    res.json(response.data);
  } catch (error) {
    res
      .status(500)
      .json({
        message: "Error fetching products by category",
        error: error.message,
      });
  }
});

// Add item to cart with user persistence
app.post("/api/cart", async (req, res) => {
  try {
    const { productId, quantity, sessionId = "default-session" } = req.body;

    if (!productId) {
      return res.status(400).json({ message: "Product ID is required" });
    }

    // Get or create user based on session
    const user = await getOrCreateUser(sessionId);

    // Fetch product details from Fake Store API
    const productResponse = await axios.get(
      `${FAKE_STORE_API}/products/${productId}`
    );
    const productData = productResponse.data;

    // Check if item already in user's cart
    let cartItem = await CartItem.findOne({ userId: user._id, productId });

    if (cartItem) {
      // Update quantity if item exists
      cartItem.quantity += quantity;
      await cartItem.save();
    } else {
      // Create new cart item with product data
      cartItem = new CartItem({
        userId: user._id,
        productId,
        quantity,
        productData: {
          title: productData.title,
          price: productData.price,
          image: productData.image,
          category: productData.category,
        },
      });
      await cartItem.save();
    }

    res.json({
      _id: cartItem._id,
      productId: cartItem.productId,
      quantity: cartItem.quantity,
      productData: cartItem.productData,
    });
  } catch (error) {
    console.error("Error adding to cart:", error.message);
    if (error.response?.status === 404) {
      return res.status(404).json({ message: "Product not found" });
    }
    res
      .status(500)
      .json({ message: "Error adding to cart", error: error.message });
  }
});

// Remove item from cart
app.delete("/api/cart/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { sessionId = "default-session" } = req.body;

    const user = await getOrCreateUser(sessionId);
    const deletedItem = await CartItem.findOneAndDelete({
      _id: id,
      userId: user._id,
    });

    if (!deletedItem) {
      return res.status(404).json({ message: "Cart item not found" });
    }

    res.json({ message: "Item removed from cart" });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error removing from cart", error: error.message });
  }
});

// Get cart with total for user
app.get("/api/cart", async (req, res) => {
  try {
    const { sessionId = "default-session" } = req.query;

    const user = await getOrCreateUser(sessionId);
    const cartItems = await CartItem.find({ userId: user._id });

    // Calculate total using stored product data
    const total = cartItems.reduce((sum, item) => {
      return sum + item.productData.price * item.quantity;
    }, 0);

    res.json({
      items: cartItems,
      total: parseFloat(total.toFixed(2)),
      userId: user._id,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching cart", error: error.message });
  }
});

// Update cart item quantity
app.put("/api/cart/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { quantity, sessionId = "default-session" } = req.body;

    if (quantity < 1) {
      return res.status(400).json({ message: "Quantity must be at least 1" });
    }

    const user = await getOrCreateUser(sessionId);
    const cartItem = await CartItem.findOneAndUpdate(
      { _id: id, userId: user._id },
      { quantity },
      { new: true }
    );

    if (!cartItem) {
      return res.status(404).json({ message: "Cart item not found" });
    }

    res.json(cartItem);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error updating cart", error: error.message });
  }
});

// Mock checkout with order persistence
app.post("/api/checkout", async (req, res) => {
  try {
    const { customerInfo, sessionId = "default-session" } = req.body;

    if (!customerInfo?.name || !customerInfo?.email) {
      return res.status(400).json({ message: "Name and email are required" });
    }

    const user = await getOrCreateUser(sessionId);

    // Update user info with checkout details
    await User.findByIdAndUpdate(user._id, {
      name: customerInfo.name,
      email: customerInfo.email,
    });

    // Get current cart
    const cartItems = await CartItem.find({ userId: user._id });

    if (cartItems.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    const total = cartItems.reduce((sum, item) => {
      return sum + item.productData.price * item.quantity;
    }, 0);

    // Create order record (in real app, you'd save this to orders collection)
    const order = {
      orderId: "ORD-" + Date.now(),
      userId: user._id,
      items: cartItems,
      total: parseFloat(total.toFixed(2)),
      customerInfo,
      timestamp: new Date().toISOString(),
      status: "completed",
    };

    // Clear user's cart after successful checkout
    await CartItem.deleteMany({ userId: user._id });

    res.json(order);
  } catch (error) {
    res.status(500).json({ message: "Checkout failed", error: error.message });
  }
});

// Get user profile
app.get("/api/user", async (req, res) => {
  try {
    const { sessionId = "default-session" } = req.query;
    const user = await getOrCreateUser(sessionId);
    res.json(user);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching user", error: error.message });
  }
});

// Error handling middleware
app.use((error, req, res, next) => {
  console.error("Unhandled error:", error);
  res.status(500).json({
    message: "Something went wrong!",
    error:
      process.env.NODE_ENV === "development"
        ? error.message
        : "Internal server error",
  });
});

// // 404 handler
// app.use("*", (req, res) => {
//   res.status(404).json({ message: "API endpoint not found" });
// });

// Start server
const startServer = async () => {
  try {
    await mongodbmMain();
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
      console.log(`Fake Store API integration: ${FAKE_STORE_API}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
};

startServer();
