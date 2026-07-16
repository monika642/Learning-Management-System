\# 🎓 Learning Management System (LMS)

A full-stack Learning Management System built using **Node.js, Express.js, MongoDB, HTML, CSS, JavaScript, and Bootstrap**.

The LMS allows students to register, log in, browse courses, enroll in courses, and track their learning progress. Administrators can manage courses by adding, updating, and deleting them.

---

## 🚀 Features

### 👨‍🎓 Student

- Register
- Login
- View Profile
- Browse Courses
- Search Courses
- Enroll in Courses
- View Enrolled Courses
- Unenroll from Courses

### 👨‍💼 Admin

- Login
- Add New Course
- Update Course
- Delete Course
- View All Courses

### 🔒 Security

- JWT Authentication
- Password Encryption using bcrypt
- Protected Routes
- Admin Authorization

---

## 🛠️ Technologies Used

### Frontend

- HTML5
- CSS3
- Bootstrap 5
- JavaScript

### Backend

- Node.js
- Express.js

### Database

- MongoDB
- Mongoose

### Authentication

- JWT
- bcryptjs

---

## 📁 Folder Structure

Learning-Management-System/

├── client/

│ ├── index.html

│ ├── login.html

│ ├── register.html

│ ├── dashboard.html

│ ├── admin.html

│ ├── courses.html

│ ├── css/

│ └── js/

│

└── server/

├── controllers/

├── middleware/

├── models/

├── routes/

├── server.js

├── package.json

├── .env

└── .gitignore

---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/yourusername/learning-management-system.git
```

### Install Backend

```bash
cd server
npm install
```

### Start MongoDB

Make sure MongoDB is running locally or update `.env` with your MongoDB Atlas connection string.

### Run Server

```bash
npm run dev
```

Server runs on:

```
http://localhost:5000
```

---

## 📌 API Endpoints

### User

POST /api/users/register

POST /api/users/login

GET /api/users/profile

---

### Courses

GET /api/courses

GET /api/courses/:id

POST /api/courses

PUT /api/courses/:id

DELETE /api/courses/:id

---

### Enrollment

POST /api/enroll/:courseId

GET /api/enroll/mycourses

DELETE /api/enroll/:courseId

---

## 📷 Screenshots

- Home Page
- Login Page
- Register Page
- Student Dashboard
- Admin Dashboard
- Courses Page

(Add screenshots after running the project.)

---

## 👨‍💻 Author

**Monika Kasi**

---

## 📄 License

This project is developed for educational and internship purposes.

## Intern ID

CITS6606
