const mongoose = require("mongoose");
require("dotenv").config();

const Course = require("./models/Course");

mongoose.connect(process.env.MONGO_URI)
.then(async () => {

    console.log("MongoDB Connected");

    await Course.deleteMany();

    await Course.insertMany([

        {
            title: "Java Programming",
            description: "Learn Java from beginner to advanced.",
            instructor: "John Smith",
            duration: "8 Weeks",
            category: "Programming",
            level: "Beginner"
        },

        {
            title: "Python Programming",
            description: "Complete Python Bootcamp.",
            instructor: "Sarah Johnson",
            duration: "6 Weeks",
            category: "Programming",
            level: "Beginner"
        },

        {
            title: "Web Development",
            description: "HTML CSS JavaScript Bootstrap Node.js",
            instructor: "David Miller",
            duration: "10 Weeks",
            category: "Web",
            level: "Intermediate"
        },

        {
            title: "Data Structures",
            description: "Master DSA for placements.",
            instructor: "Michael Brown",
            duration: "12 Weeks",
            category: "Programming",
            level: "Intermediate"
        },

        {
            title: "Machine Learning",
            description: "ML using Python",
            instructor: "Emma Wilson",
            duration: "14 Weeks",
            category: "AI",
            level: "Advanced"
        }

    ]);

    console.log("Courses Added Successfully");

    process.exit();

})
.catch(err => console.log(err));