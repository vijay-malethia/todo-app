const User = require("../models/user.model");
const generateToken = require("../utils/generateToken");

// Register User
const registerUser = async (userData) => {
  const { name, email, password } = userData;

  // Check whether email already exist
  const normalizedEmail = email.trim().toLowerCase();

  const existingUser = await User.findOne({
    email: normalizedEmail,
  });

  if (existingUser) {
    const error = new Error("User already exist");
    error.statusCode = 409;
    throw error;
  }

  // Create new user
  const newUser = await User.create({
    name,
    email,
    password,
  });

  return newUser;
};

// Login User
const loginUser = async (email, password) => {
  const normalisedEmail = email.trim().toLowerCase();

  const user = await User.findOne({ email: normalisedEmail }).select(
    "+password",
  );

  if (!user) {
    const error = new Error("Invalid Email or Password");
    error.statusCode = 401;
    throw error;
  }

  const passwordCorrect = await user.comparePassword(password);

  if (!passwordCorrect) {
    const error = new Error("Invlaid Email or Password");
    error.statusCode = 401;
    throw error;
  }

  const token = generateToken(user._id);
  return {
    user,
    token,
  };
};

module.exports = {
  registerUser,
  loginUser,
};
