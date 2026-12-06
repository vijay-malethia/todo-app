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
const validateObjectId = require("../middleware/validateObjectId.middleware");
const {
  createTodoSchema,
  updateTodoSchema,
  completeTodoSchema,
} = require("../validator/todo.validator");

const validate = require("../middleware/validate.middleware");

// All routes require authentication
router.use(protect);

// Create a todo
router.post("/", validate(createTodoSchema), create);

// Get all todos
router.get("/", getAll);

// Get one todo
router.get("/:id", validateObjectId, getOne);

// Update a todo
router.put("/:id", validateObjectId, validate(updateTodoSchema), update);

// Update completion status
router.patch(
  "/:id/complete",
  validateObjectId,
  validate(completeTodoSchema),
  complete,
);

// Delete a todo
router.delete("/:id", validateObjectId, remove);

module.exports = router;
