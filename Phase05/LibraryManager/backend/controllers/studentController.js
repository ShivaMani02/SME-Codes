const Student = require("../models/Student");
const Issue = require("../models/Issue");

// GET /api/students — list all students (newest first)
const getStudents = async (req, res, next) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.json({
      success: true,
      message: "Students fetched successfully",
      data: students,
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/students — register a new student
const createStudent = async (req, res, next) => {
  try {
    const { name, rollNo, email, department } = req.body;
    const student = await Student.create({ name, rollNo, email, department });
    res.status(201).json({
      success: true,
      message: "Student added successfully",
      data: student,
    });
  } catch (error) {
    next(error);
  }
};

// PUT /api/students/:id — update student details
const updateStudent = async (req, res, next) => {
  try {
    const { name, rollNo, email, department } = req.body;
    const student = await Student.findByIdAndUpdate(
      req.params.id,
      { name, rollNo, email, department },
      { returnDocument: "after", runValidators: true }
    );
    if (!student) {
      return res.status(404).json({ success: false, message: "Student not found" });
    }
    res.json({
      success: true,
      message: "Student updated successfully",
      data: student,
    });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/students/:id — remove student if they have no active issued books
const deleteStudent = async (req, res, next) => {
  try {
    const activeIssue = await Issue.findOne({
      student: req.params.id,
      status: "Issued",
    });
    if (activeIssue) {
      return res.status(409).json({
        success: false,
        message: "Student has issued books. Return them before deleting.",
      });
    }

    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) {
      return res.status(404).json({ success: false, message: "Student not found" });
    }

    // Clean up old returned records for this student
    await Issue.deleteMany({ student: student._id });

    res.json({
      success: true,
      message: "Student deleted successfully",
      data: student,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getStudents,
  createStudent,
  updateStudent,
  deleteStudent,
};
