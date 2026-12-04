const express = require("express");
const router = express.Router();

const protect = require("../middleware/auth.middleware");

const {
  create,
  getAll,
  getOne,
  update,
  complete,
  remove,
} = require("../controllers/todo.controller");

// All routes require authentication
router.use(protect);

// Create a todo
router.post("/", create);

// Get all todos
router.get("/", getAll);

// Get one todo
router.get("/:id", getOne);

// Update a todo
router.put("/:id", update);

// Update completion status
router.patch("/:id/complete", complete);

// Delete a todo
router.delete("/:id", remove);

module.exports = router;
