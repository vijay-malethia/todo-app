const express = require("express");
const dotenv = require("dotenv");

dotenv.config();

const connectDB = require("./config/database");
const authRoutes = require("./routes/auth.route");
const userRoutes = require("./routes/user.routes");
const todoRoutes = require("./routes/todo.routes");

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Database connection
connectDB();

// Auth Routes
app.use("/api/auth", authRoutes);

// User Routes
app.use("/api", userRoutes);

// Todo Routes
app.use("/api/todos", todoRoutes);

// Default route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Todo API is running",
  });
});

// Server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
