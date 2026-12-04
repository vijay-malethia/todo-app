const mongoose = require("mongoose");

const {
  createTodo,
  getUserTodos,
  getTodoById,
  updateTodo,
  toggleTodoCompletion,
  deleteTodo,
} = require("../services/todo.service");

// Check whether a MongoDB ID is valid
const isValidId = (id) => {
  return mongoose.Types.ObjectId.isValid(id);
};

// Create a todo
const create = async (req, res) => {
  try {
    const { title, description } = req.body;

    if (!title || typeof title !== "string" || !title.trim()) {
      return res.status(400).json({
        success: false,
        message: "Todo title is required",
      });
    }

    if (description !== undefined && typeof description !== "string") {
      return res.status(400).json({
        success: false,
        message: "Description must be a string",
      });
    }

    const todo = await createTodo({ title, description }, req.user._id);

    return res.status(201).json({
      success: true,
      message: "Todo created successfully",
      todo,
    });
  } catch (error) {
    console.error("Create todo error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// Get all todos
const getAll = async (req, res) => {
  try {
    const page = Math.max(1, parseInt(req.query.page) || 1);

    const limit = Math.min(100, Math.max(1, parseInt(req.query.limit) || 10));

    const search = req.query.search?.trim() || "";
    console.log(req.query);
    const todos = await getUserTodos(req.user._id, page, limit, search);
    return res.status(200).json({
      success: true,
      ...todos,
    });
  } catch (error) {
    console.error("Get todos error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// Get one todo
const getOne = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid todo ID",
      });
    }

    const todo = await getTodoById(id, req.user._id);

    if (!todo) {
      return res.status(404).json({
        success: false,
        message: "Todo not found",
      });
    }

    return res.status(200).json({
      success: true,
      todo,
    });
  } catch (error) {
    console.error("Get todo error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// Update a todo's title or description
const update = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description } = req.body;

    if (!isValidId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid todo ID",
      });
    }

    const updateData = {};

    if (title !== undefined) {
      if (typeof title !== "string" || !title.trim()) {
        return res.status(400).json({
          success: false,
          message: "Title must be a non-empty string",
        });
      }

      updateData.title = title.trim();
    }

    if (description !== undefined) {
      if (typeof description !== "string") {
        return res.status(400).json({
          success: false,
          message: "Description must be a string",
        });
      }

      updateData.description = description.trim();
    }

    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({
        success: false,
        message: "Provide a title or description to update",
      });
    }

    const todo = await updateTodo(id, req.user._id, updateData);

    if (!todo) {
      return res.status(404).json({
        success: false,
        message: "Todo not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Todo updated successfully",
      todo,
    });
  } catch (error) {
    console.error("Update todo error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// Mark a todo complete or incomplete
const complete = async (req, res) => {
  try {
    const { id } = req.params;
    const { isCompleted } = req.body;

    if (!isValidId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid todo ID",
      });
    }

    if (typeof isCompleted !== "boolean") {
      return res.status(400).json({
        success: false,
        message: "isCompleted must be true or false",
      });
    }

    const todo = await toggleTodoCompletion(id, req.user._id, isCompleted);

    if (!todo) {
      return res.status(404).json({
        success: false,
        message: "Todo not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Todo completion status updated",
      todo,
    });
  } catch (error) {
    console.error("Complete todo error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// Delete a todo
const remove = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid todo ID",
      });
    }

    const todo = await deleteTodo(id, req.user._id);

    if (!todo) {
      return res.status(404).json({
        success: false,
        message: "Todo not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Todo deleted successfully",
    });
  } catch (error) {
    console.error("Delete todo error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

module.exports = {
  create,
  getAll,
  getOne,
  update,
  complete,
  remove,
};
