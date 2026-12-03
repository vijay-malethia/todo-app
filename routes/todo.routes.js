const express = require("express");
const router = express.Router();

const todoController = require("../controllers/todo.controller");
const protect = require("../middleware/auth.middleware");

// All routes are protected
router.use(protect);

// Create
router.post("/", todoController.createTodo);

// Get all
router.get("/", todoController.getTodos);

// Get single
router.get("/:id", todoController.getTodoById);

// Update
router.put("/:id", todoController.updateTodo);

// Delete
router.delete("/:id", todoController.deleteTodo);

module.exports = router;
