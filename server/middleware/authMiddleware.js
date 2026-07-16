const jwt = require("jsonwebtoken");

/*
=====================================
VERIFY JWT TOKEN
=====================================
*/

const verifyToken = (req, res, next) => {

    const authHeader = req.headers.authorization;

    if (!authHeader) {

        return res.status(401).json({
            message: "Access Denied. No Token Provided."
        });

    }

    const token = authHeader.split(" ")[1];

    if (!token) {

        return res.status(401).json({
            message: "Invalid Token"
        });

    }

    try {

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        req.user = decoded;

        next();

    }

    catch (err) {

        return res.status(401).json({
            message: "Token Expired or Invalid"
        });

    }

};

/*
=====================================
ADMIN AUTHORIZATION
=====================================
*/

const isAdmin = (req, res, next) => {

    if (req.user.role !== "admin") {

        return res.status(403).json({
            message: "Access Forbidden. Admin Only."
        });

    }

    next();

};

module.exports = {
    verifyToken,
    isAdmin
};