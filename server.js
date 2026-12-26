const express = require("express");

const app = express();
const PORT = 3000;

// Middleware to read JSON data
app.use(express.json());

// Temporary student database
let students = [
  {
    id: 1,
    name: "Hana",
    email: "hana@gmail.com",
    course: "Software Engineering",
  },
  {
    id: 2,
    name: "Dawit",
    email: "dawit@gmail.com",
    course: "Computer Science",
  },
];

// HOME ROUTE
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Welcome to Student Management API",
  });
});

// 1. CREATE - Add a new student
app.post("/students", (req, res) => {
  const { name, email, course } = req.body;

  if (!name || !email || !course) {
    return res.status(400).json({
      message: "Name, email, and course are required",
    });
  }

  const newStudent = {
    id: students.length
      ? Math.max(...students.map((student) => student.id)) + 1
      : 1,
    name,
    email,
    course,
  };

  students.push(newStudent);

  res.status(201).json({
    message: "Student created successfully",
    student: newStudent,
  });
});

// 2. READ - Get all students
app.get("/students", (req, res) => {
  res.status(200).json({
    message: "Students retrieved successfully",
    students,
  });
});

// READ - Get one student by ID
app.get("/students/:id", (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      message: "Invalid student ID",
    });
  }

  const student = students.find((s) => s.id === id);

  if (!student) {
    return res.status(404).json({
      message: "Student not found",
    });
  }

  res.status(200).json(student);
});

// 3. UPDATE - Update a student
app.put("/students/:id", (req, res) => {
  const id = Number(req.params.id);
  const { name, email, course } = req.body;

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      message: "Invalid student ID",
    });
  }

  const student = students.find((s) => s.id === id);

  if (!student) {
    return res.status(404).json({
      message: "Student not found",
    });
  }

  if (!name || !email || !course) {
    return res.status(400).json({
      message: "Name, email, and course are required",
    });
  }

  student.name = name;
  student.email = email;
  student.course = course;

  res.status(200).json({
    message: "Student updated successfully",
    student,
  });
});

// 4. DELETE - Delete a student
app.delete("/students/:id", (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      message: "Invalid student ID",
    });
  }

  const studentIndex = students.findIndex((s) => s.id === id);

  if (studentIndex === -1) {
    return res.status(404).json({
      message: "Student not found",
    });
  }

  const deletedStudent = students.splice(studentIndex, 1)[0];

  res.status(200).json({
    message: "Student deleted successfully",
    student: deletedStudent,
  });
});

// Handle unknown routes
app.use((req, res) => {
  res.status(404).json({
    message: "Route not found",
  });
});

// Handle server errors
app.use((err, req, res, next) => {
  console.error(err.stack);

  res.status(500).json({
    message: "Internal server error",
  });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
