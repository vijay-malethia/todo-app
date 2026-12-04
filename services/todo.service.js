const Todo = require("../models/todo.model");

// Create a new todo
const createTodo = async (todoData, userId) => {
  const todo = await Todo.create({
    title: todoData.title,
    description: todoData.description || "",
    user: userId,
  });

  return todo;
};

// Get all todos belonging to one user
const getUserTodos = async (userId) => {
  return await Todo.find({ user: userId }).sort({ createdAt: -1 });
};

// Get one todo belonging to one user
const getTodoById = async (todoId, userId) => {
  return await Todo.findOne({
    _id: todoId,
    user: userId,
  });
};

// Update a todo
const updateTodo = async (todoId, userId, updateData) => {
  return await Todo.findOneAndUpdate(
    {
      _id: todoId,
      user: userId,
    },
    updateData,
    {
      new: true,
      runValidators: true,
    },
  );
};

// Mark a todo complete or incomplete
const toggleTodoCompletion = async (todoId, userId, isCompleted) => {
  return await Todo.findOneAndUpdate(
    {
      _id: todoId,
      user: userId,
    },
    {
      isCompleted,
    },
    {
      returnDocument: "after",
      runValidators: true,
    },
  );
};

// Delete a todo
const deleteTodo = async (todoId, userId) => {
  return await Todo.findOneAndDelete({
    _id: todoId,
    user: userId,
  });
};

module.exports = {
  createTodo,
  getUserTodos,
  getTodoById,
  updateTodo,
  toggleTodoCompletion,
  deleteTodo,
};
