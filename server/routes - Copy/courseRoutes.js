const express = require("express");

const router = express.Router();

const {
    getAllCourses,
    getCourseById,
    addCourse,
    updateCourse,
    deleteCourse,
    enrollCourse
} = require("../controllers/courseController");

const {
    verifyToken,
    isAdmin
} = require("../middleware/authMiddleware");

// ====================================
// Public Routes
// ====================================

// Get all courses
router.get("/", getAllCourses);

// Get course by ID
router.get("/:id", getCourseById);

// Enroll in a course
router.post(
    "/enroll/:courseId",
    verifyToken,
    enrollCourse
);

// ====================================
// Admin Routes
// ====================================

// Add course
router.post(
    "/",
    verifyToken,
    isAdmin,
    addCourse
);

// Update course
router.put(
    "/:id",
    verifyToken,
    isAdmin,
    updateCourse
);

// Delete course
router.delete(
    "/:id",
    verifyToken,
    isAdmin,
    deleteCourse
);

module.exports = router;