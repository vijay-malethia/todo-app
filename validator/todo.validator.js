const Joi = require("joi");

const createTodoSchema = Joi.object({
  title: Joi.string().trim().min(1).max(100).required(),

  description: Joi.string().allow("").max(500).default(""),
});

const updateTodoSchema = Joi.object({
  title: Joi.string().trim().min(1).max(100),

  description: Joi.string().allow("").max(500),

  isCompleted: Joi.boolean(),
}).min(1);

const completeTodoSchema = Joi.object({
  isCompleted: Joi.boolean().required(),
});

module.exports = {
  createTodoSchema,
  updateTodoSchema,
  completeTodoSchema,
};
