const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema(
{
    title: {
        type: String,
        required: true,
        trim: true
    },

    description: {
        type: String,
        required: true
    },

    instructor: {
        type: String,
        required: true
    },

    duration: {
        type: String,
        required: true
    },

    image: {
        type: String,
        default: "https://picsum.photos/400/220"
    },

    category: {
        type: String,
        required: true
    },

    level: {
        type: String,
        enum: ["Beginner", "Intermediate", "Advanced"],
        default: "Beginner"
    },

    rating: {
        type: Number,
        default: 5
    },

    enrolledStudents: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User"
        }
    ]
},
{
    timestamps: true
});

module.exports = mongoose.model("Course", courseSchema);