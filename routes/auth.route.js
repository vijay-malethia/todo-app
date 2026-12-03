const express = require("express");

const router = express.Router();

const { register, login } = require("../controllers/auth.controller");

// Registration
router.post("/register", register);

// Login User
router.post("/login", login);

module.exports = router;
