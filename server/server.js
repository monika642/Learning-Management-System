const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");

// Load environment variables
dotenv.config();

// Create Express App
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Import Routes
const userRoutes = require("./routes/userRoutes");
const courseRoutes = require("./routes/courseRoutes");

// Use Routes
app.use("/api/users", userRoutes);
app.use("/api/courses", courseRoutes);

// Default Route
app.get("/", (req, res) => {
    res.send("Learning Management System API is Running...");
});

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("✅ MongoDB Connected");

    app.listen(process.env.PORT || 5000, () => {
        console.log("🚀 Server running on Port 5000");
    });

})
.catch((err) => {
    console.log("❌ Database Connection Error");
    console.log(err.message);
});