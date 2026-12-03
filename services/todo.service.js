const Todo = require("../models/todo.model");

const createTodo = async (userId, todoData) => {
  const { title, description } = todoData;

  if (!title && !title.trim()) {
    throw new Error("Todo title is required");
  }

  const todo = Todo.create({
    title: title,
    description: description,
    user: userId,
  });

  return todo;
};

const getTodos = async (userId) => {
  const todos = await Todo.find({
    user: userId,
  }).sort({ createdAt: -1 });

  return todos;
};

const getTodoById = async (todoId, userId) => {
  const todo = await Todo.findOne({
    _id: todoId,
    user: userId,
  });

  if (!todo) {
    throw new Error("Todo not found");
  }

  return todo;
};

const updateTodo = async (todoId, userId, updateData) => {
  const allowedUpdates = {};

  if (typeof updateData.title === "string") {
    if (!updateData.title.trim()) {
      throw new Error("Todo title cannot be empty");
    }

    allowedUpdates.title = updateData.title.trim();
  }

  if (typeof updateData.description === "string") {
    allowedUpdates.description = updateData.description;
  }

  if (typeof updateData.isCompleted === "boolean") {
    allowedUpdates.isCompleted = updateData.isCompleted;
  }

  const todo = await Todo.findOneAndUpdate(
    {
      _id: todoId,
      user: userId,
    },
    allowedUpdates,
    {
      new: true,
      runValidators: true,
    },
  );

  if (!todo) {
    throw new Error("Todo not found");
  }

  return todo;
};

const deleteTodo = async (todoId, userId) => {
  const todo = await Todo.findOneAndDelete({
    _id: todoId,
    user: userId,
  });

  if (!todo) {
    throw new Error("Todo not found");
  }

  return todo;
};

module.exports = {
  createTodo,
  getTodos,
  getTodoById,
  updateTodo,
  deleteTodo,
};
