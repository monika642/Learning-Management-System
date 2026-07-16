// =============================
// LMS JavaScript
// =============================

// Logout
function logout() {
    localStorage.removeItem("token");
    window.location.href = "login.html";
}

// Enroll Course
function enroll(courseName) {
    alert("Successfully enrolled in " + courseName + "!");
}

// Search Courses
function searchCourses() {

    let input = document.getElementById("searchCourse").value.toUpperCase();

    let cards = document.getElementsByClassName("course-card");

    for (let i = 0; i < cards.length; i++) {

        let title = cards[i].getElementsByTagName("h4")[0];

        if (title.innerHTML.toUpperCase().indexOf(input) > -1) {
            cards[i].style.display = "";
        } else {
            cards[i].style.display = "none";
        }
    }
}

// Admin Add Course
function addCourse() {

    let course = prompt("Enter Course Name");

    if (course != null && course !== "") {
        alert(course + " added successfully!");
    }

}

// Check Login
function checkLogin() {

    let token = localStorage.getItem("token");

    if (!token) {

        alert("Please login first!");

        window.location.href = "login.html";

    }

}