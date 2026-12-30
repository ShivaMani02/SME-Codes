const Issue = require("../models/Issue");
const Book = require("../models/Book");
const Student = require("../models/Student");

// GET /api/issues — list issued/returned records (supports ?status=Issued|Returned)
const getIssues = async (req, res, next) => {
  try {
    const { status } = req.query;
    const filter = {};
    if (status) filter.status = status;

    const issues = await Issue.find(filter)
      .populate("book", "title isbn genre status")
      .populate("student", "name rollNo email department")
      .sort({ issueDate: -1 });

    res.json({
      success: true,
      message: "Issue records fetched successfully",
      data: issues,
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/issues — issue an available book to a student
const issueBook = async (req, res, next) => {
  try {
    const { bookId, studentId } = req.body;

    const book = await Book.findById(bookId);
    if (!book) {
      return res.status(404).json({ success: false, message: "Book not found" });
    }
    if (book.status === "Issued") {
      return res.status(409).json({
        success: false,
        message: "This book is already issued",
      });
    }

    const student = await Student.findById(studentId);
    if (!student) {
      return res.status(404).json({ success: false, message: "Student not found" });
    }

    // Create the issue record and mark the book as Issued
    const issue = await Issue.create({
      book: book._id,
      student: student._id,
    });

    book.status = "Issued";
    await book.save();

    const populated = await issue.populate([
      { path: "book", select: "title isbn genre status" },
      { path: "student", select: "name rollNo email department" },
    ]);

    res.status(201).json({
      success: true,
      message: "Book issued successfully",
      data: populated,
    });
  } catch (error) {
    next(error);
  }
};

// PATCH /api/issues/:id/return — return an issued book
const returnBook = async (req, res, next) => {
  try {
    const issue = await Issue.findById(req.params.id);
    if (!issue) {
      return res.status(404).json({ success: false, message: "Issue record not found" });
    }
    if (issue.status === "Returned") {
      return res.status(409).json({
        success: false,
        message: "This book has already been returned",
      });
    }

    issue.status = "Returned";
    issue.returnDate = new Date();
    await issue.save();

    // Mark the book as Available again
    await Book.findByIdAndUpdate(issue.book, { status: "Available" });

    const populated = await issue.populate([
      { path: "book", select: "title isbn genre status" },
      { path: "student", select: "name rollNo email department" },
    ]);

    res.json({
      success: true,
      message: "Book returned successfully",
      data: populated,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getIssues,
  issueBook,
  returnBook,
};
