const express = require("express");
const dotenv = require("dotenv");
const helmet = require("helmet");
const cors = require("cors");
const rateLimit = require("express-rate-limit");

dotenv.config();

const connectDB = require("./config/database");
const authRoutes = require("./routes/auth.route");
const userRoutes = require("./routes/user.routes");
const todoRoutes = require("./routes/todo.routes");

const app = express();

// Security and parsing middleware
app.use(helmet());

app.use(
  cors({
    origin: process.env.CLIENT_URL,
  }),
);
// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Database connection
connectDB();

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  message: {
    success: false,
    message: "Too many requests. Try again later.",
  },
});

// Auth Routes
app.use("/api/auth", authLimiter, authRoutes);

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
