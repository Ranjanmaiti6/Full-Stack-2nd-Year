const express = require("express");
const app = express();
const PORT = 4000;

app.use(express.json()); // lets the server read JSON sent in POST body

// In-memory data (resets when the server restarts)
let students = [
  { id: "1", name: "Aman Verma", branch: "CSE", semester: 3, cgpa: 8.4 },
  { id: "2", name: "Riya Sharma", branch: "CSE-DS", semester: 3, cgpa: 9.1 },
  { id: "4", name: "Ranjan Maiti", branch: "CSE-DS", semester: 3, cgpa: 8.5 },
];

// GET all students (with optional filters: /students?branch=CSE-DS&semester=3)
app.get("/students", (req, res) => {
  let result = students;
  const { branch, semester } = req.query;
  if (branch) result = result.filter(s => s.branch === branch);
  if (semester) result = result.filter(s => s.semester === Number(semester));
  res.json(result);
});

// GET one student by id
app.get("/students/:id", (req, res) => {
  const student = students.find(s => s.id === req.params.id);
  if (!student) return res.status(404).json({ error: "Student not found" });
  res.json(student);
});

// POST - add a new student
app.post("/students", (req, res) => {
  const { name, branch, semester, cgpa } = req.body;
  if (!name || !branch || semester == null || cgpa == null) {
    return res.status(400).json({ error: "name, branch, semester, cgpa are required" });
  }
  const newStudent = {
    id: String(Date.now()),
    name,
    branch,
    semester: Number(semester),
    cgpa: Number(cgpa),
  };
  students.push(newStudent);
  res.status(201).json(newStudent);
});

// DELETE a student
app.delete("/students/:id", (req, res) => {
  const before = students.length;
  students = students.filter(s => s.id !== req.params.id);
  if (students.length === before) return res.status(404).json({ error: "Student not found" });
  res.json({ message: "Deleted" });
});

app.listen(PORT, () => {
  console.log(`REST API running at http://localhost:${PORT}/students`);
});