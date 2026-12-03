require("dotenv").config();

const connectDB = require("../config/database");
const User = require("../models/user.model");

const testUserModel = async () => {
  try {
    await connectDB();

    // Create test user
    const user = await User.create({
      name: "John Doe",
      email: `john${Date.now()}@example.com`,
      password: "password123",
    });

    console.log("User created successfully");

    // Check password is hashed
    console.log("Password is hashed:", user.password !== "password123");

    console.log(user.password);

    // Compare correct password
    const isCorrect = await user.comparePassword("password123");

    console.log("Correct password:", isCorrect);

    // Compare incorrect password
    const isWrong = !(await user.comparePassword("asdfsdkfjl"));

    console.log("Wrong password:", isWrong);

    // Check timestamps
    console.log("Created At:", user.createdAt);
    console.log("Updated At:", user.updatedAt);

    // Delete test user
    await User.deleteOne({ _id: user._id });

    console.log("Test user deleted successfully");
  } catch (error) {
    console.error("Test failed:", error.message);
  } finally {
    const mongoose = require("mongoose");
    await mongoose.disconnect();
  }
};

testUserModel();
