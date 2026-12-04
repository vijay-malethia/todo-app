const mongoose = require("mongoose");

const todoSchema = new mongoose.Schema(
  {
    title: {
      required: true,
      type: String,
      trim: true,
    },

    description: {
      type: String,
      default: "",
      trim: true,
    },

    isCompleted: {
      type: Boolean,
      default: false,
    },

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform: (doc, ret) => {
        return {
          id: ret._id.toString(),
          title: ret.title,
          description: ret.description,
          isCompleted: ret.isCompleted,
          user: ret.user,
          createdAt: ret.createdAt,
          updatedAt: ret.updatedAt,
        };
      },
    },
  },
);

const Todo = mongoose.model("Todo", todoSchema);

module.exports = Todo;
