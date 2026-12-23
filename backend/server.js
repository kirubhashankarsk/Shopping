// const dns = require("dns");
// dns.setServers(["8.8.8.8", "8.8.4.4"]);

// const express = require("express");
// const mongoose = require("mongoose");
// const cors = require("cors");

// const app = express();
// app.use(cors());
// app.use(express.json({ limit: "10mb" }));
// app.use(express.urlencoded({ limit: "10mb", extended: true }));

// // Use local MongoDB OR replace with your MongoDB Atlas URI
// const MONGO_URI = "mongodb://127.0.0.1:27017/shoppingzone";

// mongoose
//   .connect(MONGO_URI)
//   .then(() => console.log("MongoDB Connected"))
//   .catch((err) => console.error("MongoDB Error:", err.message));

// // --- Models ---
// const Product = mongoose.model(
//   "Product",
//   new mongoose.Schema({
//     name: { type: String, required: true },
//     price: { type: Number, required: true },
//     oldPrice: Number,
//     category: { type: String, required: true },
//     image: { type: String, required: true },
//     description: String,
//   })
// );

// const User = mongoose.model(
//   "User",
//   new mongoose.Schema({
//     name: { type: String, required: true },
//     email: { type: String, unique: true, required: true },
//     password: { type: String, required: true },
//   })
// );

// const Order = mongoose.model(
//   "Order",
//   new mongoose.Schema(
//     {
//       userEmail: String,
//       userName: String,
//       items: Array,
//       totalAmount: Number,
//       status: { type: String, default: "Confirmed" },
//     },
//     { timestamps: true }
//   )
// );

// // --- Products ---
// app.get("/api/products", async (req, res) => {
//   try {
//     const products = await Product.find();
//     res.json(products);
//   } catch {
//     res.status(500).json({ message: "Failed to fetch products" });
//   }
// });

// app.post("/api/products", async (req, res) => {
//   try {
//     const product = await Product.create(req.body);
//     res.status(201).json(product);
//   } catch {
//     res.status(400).json({ message: "Failed to add product" });
//   }
// });

// app.delete("/api/products/:id", async (req, res) => {
//   try {
//     const deleted = await Product.findByIdAndDelete(req.params.id);
//     if (!deleted) return res.status(404).json({ message: "Product not found" });
//     res.json({ message: "Product deleted successfully" });
//   } catch {
//     res.status(500).json({ message: "Failed to delete product" });
//   }
// });

// // --- Auth ---
// app.post("/api/register", async (req, res) => {
//   try {
//     const { name, email, password } = req.body;
//     if (await User.findOne({ email })) {
//       return res.status(400).json({ message: "Email already registered" });
//     }
//     const user = await User.create({ name, email, password });
//     res.status(201).json({ user: { name: user.name, email: user.email } });
//   } catch {
//     res.status(500).json({ message: "Registration failed" });
//   }
// });

// app.post("/api/login", async (req, res) => {
//   try {
//     const { email, password } = req.body;
//     const user = await User.findOne({ email, password });
//     if (!user) {
//       return res.status(401).json({ message: "Invalid email or password" });
//     }
//     res.json({ user: { name: user.name, email: user.email } });
//   } catch {
//     res.status(500).json({ message: "Login failed" });
//   }
// });

// // --- Orders & Tracking ---
// app.post("/api/orders", async (req, res) => {
//   try {
//     const order = await Order.create(req.body);
//     res.status(201).json(order);
//   } catch {
//     res.status(400).json({ message: "Order failed" });
//   }
// });

// app.get("/api/orders/track/:id", async (req, res) => {
//   try {
//     const order = await Order.findById(req.params.id);
//     if (!order) return res.status(404).json({ message: "Order not found" });
//     res.json(order);
//   } catch {
//     res.status(400).json({ message: "Invalid Order ID" });
//   }
// });

// app.get("/api/orders/:email", async (req, res) => {
//   try {
//     const orders = await Order.find({ userEmail: req.params.email }).sort({
//       createdAt: -1,
//     });
//     res.json(orders);
//   } catch {
//     res.status(500).json({ message: "Failed to fetch orders" });
//   }
// });

// app.put("/api/orders/:id/status", async (req, res) => {
//   try {
//     const updated = await Order.findByIdAndUpdate(
//       req.params.id,
//       { status: req.body.status },
//       { new: true }
//     );
//     if (!updated) return res.status(404).json({ message: "Order not found" });
//     res.json(updated);
//   } catch {
//     res.status(500).json({ message: "Failed to update status" });
//   }
// });

// app.delete("/api/orders/:id", async (req, res) => {
//   try {
//     await Order.findByIdAndDelete(req.params.id);
//     res.json({ message: "Order cancelled" });
//   } catch {
//     res.status(500).json({ message: "Failed to cancel order" });
//   }
// });

// app.listen(5000, () => console.log("Server running on http://localhost:5000"));
require("dotenv").config();
const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ limit: "10mb", extended: true }));

// Connect to MongoDB Atlas
const MONGO_URI =
  process.env.MONGO_URI ||
  "mongodb+srv://kirubhashankar40_db_user:kirubhask1308@aqua.bcclmwv.mongodb.net/shoppingzone?retryWrites=true&w=majority";

mongoose
  .connect(MONGO_URI)
  .then(() => console.log("MongoDB Atlas Connected"))
  .catch((err) => console.error("MongoDB Error:", err.message));

// --- Schemas & Models ---
const Product = mongoose.model(
  "Product",
  new mongoose.Schema({
    name: { type: String, required: true },
    price: { type: Number, required: true },
    oldPrice: Number,
    category: { type: String, required: true },
    image: { type: String, required: true },
    description: String,
  })
);

const User = mongoose.model(
  "User",
  new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, unique: true, required: true },
    password: { type: String, required: true },
  })
);

const Order = mongoose.model(
  "Order",
  new mongoose.Schema(
    {
      userEmail: String,
      userName: String,
      items: Array,
      totalAmount: Number,
      status: { type: String, default: "Confirmed" },
    },
    { timestamps: true }
  )
);

// --- Health Check Route ---
app.get("/", (req, res) => {
  res.send("Shopping Zone API is running...");
});

// --- Product Routes ---
app.get("/api/products", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch products" });
  }
});

app.post("/api/products", async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json(product);
  } catch (err) {
    res.status(400).json({ message: "Failed to add product" });
  }
});

app.delete("/api/products/:id", async (req, res) => {
  try {
    const deleted = await Product.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Product not found" });
    res.json({ message: "Product deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete product" });
  }
});

// --- Auth Routes ---
app.post("/api/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (await User.findOne({ email })) {
      return res.status(400).json({ message: "Email already registered" });
    }
    const user = await User.create({ name, email, password });
    res.status(201).json({ user: { name: user.name, email: user.email } });
  } catch (err) {
    res.status(500).json({ message: "Registration failed" });
  }
});

app.post("/api/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email, password });
    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }
    res.json({ user: { name: user.name, email: user.email } });
  } catch (err) {
    res.status(500).json({ message: "Login failed" });
  }
});

// --- Order & Tracking Routes ---
app.post("/api/orders", async (req, res) => {
  try {
    const order = await Order.create(req.body);
    res.status(201).json(order);
  } catch (err) {
    res.status(400).json({ message: "Order failed" });
  }
});

app.get("/api/orders/track/:id", async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found" });
    res.json(order);
  } catch (err) {
    res.status(400).json({ message: "Invalid Order ID" });
  }
});

app.get("/api/orders/:email", async (req, res) => {
  try {
    const orders = await Order.find({ userEmail: req.params.email }).sort({
      createdAt: -1,
    });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch orders" });
  }
});

app.put("/api/orders/:id/status", async (req, res) => {
  try {
    const updated = await Order.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    if (!updated) return res.status(404).json({ message: "Order not found" });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: "Failed to update status" });
  }
});

app.delete("/api/orders/:id", async (req, res) => {
  try {
    await Order.findByIdAndDelete(req.params.id);
    res.json({ message: "Order cancelled" });
  } catch (err) {
    res.status(500).json({ message: "Failed to cancel order" });
  }
});

// --- Start Server ---
const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`)
);
