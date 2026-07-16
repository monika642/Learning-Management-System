const express = require("express");
const router = express.Router();

const User = require("../models/User");
const Course = require("../models/Course");

const {
    verifyToken
} = require("../middleware/authMiddleware");

/*
=========================================
Enroll in a Course
POST /api/enroll/:courseId
=========================================
*/

router.post("/:courseId", verifyToken, async (req, res) => {

    try {

        const user = await User.findById(req.user.id);

        const course = await Course.findById(req.params.courseId);

        if (!course) {

            return res.status(404).json({

                success: false,

                message: "Course not found"

            });

        }

        if (user.enrolledCourses.includes(course._id)) {

            return res.status(400).json({

                success: false,

                message: "Already enrolled"

            });

        }

        user.enrolledCourses.push(course._id);

        course.enrolledStudents.push(user._id);

        await user.save();

        await course.save();

        res.status(200).json({

            success: true,

            message: "Successfully enrolled in course"

        });

    }

    catch (err) {

        res.status(500).json({

            success: false,

            message: err.message

        });

    }

});


/*
=========================================
View My Courses
GET /api/enroll/mycourses
=========================================
*/

router.get("/mycourses", verifyToken, async (req, res) => {

    try {

        const user = await User.findById(req.user.id)
            .populate("enrolledCourses");

        res.status(200).json({

            success: true,

            courses: user.enrolledCourses

        });

    }

    catch (err) {

        res.status(500).json({

            success: false,

            message: err.message

        });

    }

});


/*
=========================================
Unenroll
DELETE /api/enroll/:courseId
=========================================
*/

router.delete("/:courseId", verifyToken, async (req, res) => {

    try {

        const user = await User.findById(req.user.id);

        const course = await Course.findById(req.params.courseId);

        user.enrolledCourses = user.enrolledCourses.filter(

            id => id.toString() !== course._id.toString()

        );

        course.enrolledStudents = course.enrolledStudents.filter(

            id => id.toString() !== user._id.toString()

        );

        await user.save();

        await course.save();

        res.status(200).json({

            success: true,

            message: "Course removed successfully"

        });

    }

    catch (err) {

        res.status(500).json({

            success: false,

            message: err.message

        });

    }

});

module.exports = router;