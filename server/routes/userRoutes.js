const express = require("express");

const router = express.Router();

const {
    registerUser,
    loginUser,
    getDashboard,
    getProfile,
    getAllUsers
} = require("../controllers/userController");

const {
    verifyToken,
    isAdmin
} = require("../middleware/authMiddleware");

// Public
router.post("/register", registerUser);
router.post("/login", loginUser);

// Student
router.get("/dashboard", verifyToken, getDashboard);
router.get("/profile", verifyToken, getProfile);

// Admin
router.get(
    "/",
    verifyToken,
    isAdmin,
    getAllUsers
);

module.exports = router;