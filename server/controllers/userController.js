const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("../models/User");
const Course = require("../models/Course");

// ================================
// Register User
// ================================

exports.registerUser = async (req, res) => {

    try {

        const { name, email, password } = req.body;

        if (!name || !email || !password) {

            return res.status(400).json({
                message: "Please fill all fields"
            });

        }

        const existingUser = await User.findOne({ email });

        if (existingUser) {

            return res.status(400).json({
                message: "Email already exists"
            });

        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = new User({
            name,
            email,
            password: hashedPassword
        });

        await user.save();

        res.status(201).json({
            success: true,
            message: "User Registered Successfully"
        });

    }

    catch (err) {

        res.status(500).json({
            success: false,
            message: err.message
        });

    }

};


// ================================
// Login User
// ================================

exports.loginUser = async (req, res) => {

    try {

        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {

            return res.status(404).json({
                message: "User Not Found"
            });

        }

        const match = await bcrypt.compare(password, user.password);

        if (!match) {

            return res.status(401).json({
                message: "Incorrect Password"
            });

        }

        const token = jwt.sign(

            {
                id: user._id,
                role: user.role
            },

            process.env.JWT_SECRET,

            {
                expiresIn: "7d"
            }

        );

        res.json({

            success: true,

            token,

            user: {

                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role

            }

        });

    }

    catch (err) {

        res.status(500).json({

            success: false,
            message: err.message

        });

    }

};


// ================================
// Dashboard
// ================================

exports.getDashboard = async (req, res) => {

    try {

        const user = await User.findById(req.user.id)
            .populate("enrolledCourses");

        const totalCourses = await Course.countDocuments();

        const enrolledCourses = user.enrolledCourses.length;

        const progress =
            totalCourses === 0
                ? 0
                : Math.round((enrolledCourses / totalCourses) * 100);

        res.json({

            name: user.name,
            totalCourses,
            enrolledCourses,
            progress

        });

    }

    catch (err) {

        res.status(500).json({

            message: err.message

        });

    }

};
exports.getProfile = async (req, res) => {

    try {

        const user = await User.findById(req.user.id)
            .populate("enrolledCourses");

        res.json(user);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};
// ================================
// Get All Users (Admin)
// ================================

exports.getAllUsers = async (req, res) => {

    try {

        const users = await User.find().select("-password");

        res.json(users);

    }

    catch (err) {

        res.status(500).json({

            success:false,

            message:err.message

        });

    }

};