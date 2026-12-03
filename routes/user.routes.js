const express = require("express");

const router = express.Router();
const protect = require("../middleware/auth.middleware");
const { getProfile, users } = require("../controllers/user.controller");

// Get profile
router.get("/profile", protect, getProfile);

// Get Users
router.get("/users", protect, users);

module.exports = router;
