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
// PUBLIC ROUTES
// ====================================

// Get all courses
router.get("/", getAllCourses);

// Enroll in a course
router.post(
    "/enroll/:courseId",
    verifyToken,
    enrollCourse
);

router.get(
    "/mycourses",
    verifyToken,
    async (req, res) => {

        const User = require("../models/User");

        const user = await User.findById(req.user.id)
            .populate("enrolledCourses");

        res.json(user.enrolledCourses);

    }
);

// Get course by ID
router.get("/:id", getCourseById);


// ====================================
// ADMIN ROUTES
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