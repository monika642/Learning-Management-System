const Course = require("../models/Course");
const User = require("../models/User");

// ====================================
// Get All Courses
// ====================================

exports.getAllCourses = async (req, res) => {

    try {

        const courses = await Course.find();

        res.status(200).json(courses);

    }

    catch (err) {

        res.status(500).json({

            success: false,

            message: err.message

        });

    }

};


// ====================================
// Get Course By ID
// ====================================

exports.getCourseById = async (req, res) => {

    try {

        const course = await Course.findById(req.params.id);

        if (!course) {

            return res.status(404).json({

                success: false,

                message: "Course Not Found"

            });

        }

        res.status(200).json(course);

    }

    catch (err) {

        res.status(500).json({

            success: false,

            message: err.message

        });

    }

};


// ====================================
// Add Course
// ====================================

exports.addCourse = async (req, res) => {

    try {

        const course = new Course(req.body);

        await course.save();

        res.status(201).json({

            success: true,

            message: "Course Added Successfully",

            course

        });

    }

    catch (err) {

        res.status(500).json({

            success: false,

            message: err.message

        });

    }

};


// ====================================
// Update Course
// ====================================

exports.updateCourse = async (req, res) => {

    try {

        const course = await Course.findByIdAndUpdate(

            req.params.id,

            req.body,

            {

                new: true

            }

        );

        if (!course) {

            return res.status(404).json({

                success: false,

                message: "Course Not Found"

            });

        }

        res.status(200).json({

            success: true,

            message: "Course Updated Successfully",

            course

        });

    }

    catch (err) {

        res.status(500).json({

            success: false,

            message: err.message

        });

    }

};


// ====================================
// Delete Course
// ====================================

exports.deleteCourse = async (req, res) => {

    try {

        const course = await Course.findByIdAndDelete(req.params.id);

        if (!course) {

            return res.status(404).json({

                success: false,

                message: "Course Not Found"

            });

        }

        res.status(200).json({

            success: true,

            message: "Course Deleted Successfully"

        });

    }

    catch (err) {

        res.status(500).json({

            success: false,

            message: err.message

        });

    }

};
// ====================================
// Enroll Course
// ====================================

exports.enrollCourse = async (req, res) => {

    try {

        const user = await User.findById(req.user.id);

        const course = await Course.findById(req.params.courseId);

        if (!course) {

            return res.status(404).json({

                success: false,
                message: "Course Not Found"

            });

        }

        if (user.enrolledCourses.includes(course._id)) {

            return res.status(400).json({

                success: false,
                message: "Already Enrolled"

            });

        }

        user.enrolledCourses.push(course._id);

        course.enrolledStudents.push(user._id);

        await user.save();

        await course.save();

        res.status(200).json({

            success: true,
            message: "Enrollment Successful"

        });

    }

    catch (err) {

        res.status(500).json({

            success: false,
            message: err.message

        });

    }

};