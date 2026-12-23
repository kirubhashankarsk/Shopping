const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();
const dns = require("dns");

dns.setServers(["8.8.8.8", "8.8.4.4"]);

const app = express();
const ADMIN_EMAIL = "admin@shoppingzone.com"; // Change to your admin email

app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ limit: "10mb", extended: true }));

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log("MongoDB Error:", err));

// Models
const User = mongoose.model(
  "User",
  new mongoose.Schema({
    name: String,
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
  })
);

const Product = mongoose.model(
  "Product",
  new mongoose.Schema(
    {
      name: String,
      price: Number,
      oldPrice: { type: Number, default: 0 },
      category: String,
      image: String,
      description: String,
    },
    { timestamps: true }
  )
);

const Order = mongoose.model(
  "Order",
  new mongoose.Schema(
    {
      userEmail: String,
      customerName: String,
      phone: String,
      address: String,
      items: Array,
      total: Number,
    },
    { timestamps: true }
  )
);

// Auth Routes
app.post("/api/register", async (req, res) => {
  try {
    const exists = await User.findOne({ email: req.body.email });
    if (exists) return res.status(400).json({ message: "Email already exists" });

    const user = await User.create(req.body);
    res.json({ message: "Registered successfully!", user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.post("/api/login", async (req, res) => {
  try {
    const user = await User.findOne({
      email: req.body.email,
      password: req.body.password,
    });
    if (!user) return res.status(400).json({ message: "Invalid email or password" });

    res.json({ message: "Login successful!", user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Product Routes
app.get("/api/products", async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.post("/api/products", async (req, res) => {
  try {
    if (req.body.userEmail?.toLowerCase() !== ADMIN_EMAIL.toLowerCase()) {
      return res.status(403).json({ message: "Access denied: Admin only" });
    }
    const product = await Product.create(req.body);
    res.status(201).json(product);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

app.delete("/api/products/:id", async (req, res) => {
  try {
    if (req.body.userEmail?.toLowerCase() !== ADMIN_EMAIL.toLowerCase()) {
      return res.status(403).json({ message: "Access denied: Admin only" });
    }
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: "Product Deleted Successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Order Routes
app.post("/api/orders", async (req, res) => {
  try {
    const order = await Order.create(req.body);
    res.status(201).json({ message: "Order Confirmed!", order });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.get("/api/orders/:email", async (req, res) => {
  try {
    const orders = await Order.find({ userEmail: req.params.email }).sort({
      createdAt: -1,
    });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.delete("/api/orders/:id", async (req, res) => {
  try {
    await Order.findByIdAndDelete(req.params.id);
    res.json({ message: "Order Cancelled Successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
