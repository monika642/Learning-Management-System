const express = require("express");

const router = express.Router();

const {
    registerUser,
    loginUser
} = require("../controllers/userController");

const {
    verifyToken
} = require("../middleware/authMiddleware");

const User = require("../models/User");

/*
=========================================
PUBLIC ROUTES
=========================================
*/

// Register
router.post("/register", registerUser);

// Login
router.post("/login", loginUser);

/*
=========================================
PROTECTED ROUTES
=========================================
*/

// Get Logged In User Profile
router.get("/profile", verifyToken, async (req, res) => {

    try {

        const user = await User.findById(req.user.id)
            .select("-password")
            .populate("enrolledCourses");

        if (!user) {

            return res.status(404).json({

                success: false,
                message: "User not found"

            });

        }

        res.status(200).json({

            success: true,
            user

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