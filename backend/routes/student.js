const express = require("express");
const router = express.Router();
const Student = require("../models/Student");

// Post
// Create Student
router.post("/", async (req, res) => {
  try {
    const { name, age, email, studentClass, address, phone } = req.body;
    const newStudent = new Student({
      name,
      age,
      email,
      studentClass,
      address,
      phone,
    });
    // Required req val
    if (!name || !age || !email || !studentClass || !address || !phone) {
      return res.status(400).json({ message: "All fields are required." });
    }

    const existingStiudent = await Student.findOne({ email });
    if (existingStiudent) {
      return res
        .status(400)
        .json({ message: "Student already exist with this email" });
    }
    const savedStudent = await newStudent.save();
    res.status(201).json({
      message: "Student created successfully",
      student: savedStudent,
      status: "success",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get All Students

router.get("/", async (req, res) => {
  try {
    const students = await Student.find();
    res.status(200).json({
      message: "Students Fetched successfully",
      student: students,
      status: "success",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get a Student by ID

router.get("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const student = await Student.findById(id);
    if (!student) {
      return res.status(400).json({ message: "Student not Found" });
    }
    res.status(200).json({
      message: "Student Fetched successfully",
      student: student,
      status: "success",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update a Student
router.put("/:id", async (req, res) => {
  try {
    const { name, age, email, studentClass, address, phone } = req.body;
    // Required req val
    if (!name || !age || !email || !studentClass || !address || !phone) {
      return res.status(400).json({ message: "All fields are required." });
    }
    const updatedStudent = await Student.findByIdAndUpdate(req.params.id, {
      name,
      age,
      email,
      studentClass,
      address,
      phone,
    });
    if (!updatedStudent) {
      return res.status(400).json({ message: "Student not Found" });
    }
    res.status(201).json({
      message: "Student Updated successfully",
      student: updatedStudent,
      status: "success",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete a Student
router.delete("/:id", async (req, res) => {
  try {
    const deletedStudent = await Student.findByIdAndDelete(req.params.id);
    if (!deletedStudent) {
      return res.status(400).json({ message: "Student not Found" });
    }
    res.status(200).json({
      message: "Student Deleted successfully",
      status: "success",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
