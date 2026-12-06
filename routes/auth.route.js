// flow : Request → Validation → Controller → Service → Model → Database

const express = require("express");

const router = express.Router();

const { register, login } = require("../controllers/auth.controller");
const validate = require("../middleware/validate.middleware");

// Registration
router.post("/register", validate(register), register);

// Login User
router.post("/login", validate(login), login);

module.exports = router;
