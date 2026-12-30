const Book = require("../models/Book");
const Author = require("../models/Author");
const Issue = require("../models/Issue");

// GET /api/books — list books with author details (supports ?genre=&status=)
const getBooks = async (req, res, next) => {
  try {
    const { genre, status } = req.query;
    const filter = {};
    if (genre) filter.genre = genre;
    if (status) filter.status = status;

    const books = await Book.find(filter)
      .populate("author", "name email")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      message: "Books fetched successfully",
      data: books,
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/books/:id — fetch one book with author details
const getBookById = async (req, res, next) => {
  try {
    const book = await Book.findById(req.params.id).populate("author", "name email");
    if (!book) {
      return res.status(404).json({ success: false, message: "Book not found" });
    }
    res.json({
      success: true,
      message: "Book fetched successfully",
      data: book,
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/books — add a new book
const createBook = async (req, res, next) => {
  try {
    const { title, author, genre, isbn } = req.body;

    // Make sure the selected author exists
    const authorExists = await Author.findById(author);
    if (!authorExists) {
      return res.status(404).json({ success: false, message: "Selected author not found" });
    }

    const book = await Book.create({ title, author, genre, isbn });
    const populated = await book.populate("author", "name email");

    res.status(201).json({
      success: true,
      message: "Book added successfully",
      data: populated,
    });
  } catch (error) {
    next(error);
  }
};

// PUT /api/books/:id — update book details (status is managed by Issue/Return)
const updateBook = async (req, res, next) => {
  try {
    const { title, author, genre, isbn } = req.body;

    if (author) {
      const authorExists = await Author.findById(author);
      if (!authorExists) {
        return res.status(404).json({ success: false, message: "Selected author not found" });
      }
    }

    const book = await Book.findByIdAndUpdate(
      req.params.id,
      { title, author, genre, isbn },
      { returnDocument: "after", runValidators: true }
    ).populate("author", "name email");

    if (!book) {
      return res.status(404).json({ success: false, message: "Book not found" });
    }

    res.json({
      success: true,
      message: "Book updated successfully",
      data: book,
    });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/books/:id — remove a book (only if not currently issued)
const deleteBook = async (req, res, next) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) {
      return res.status(404).json({ success: false, message: "Book not found" });
    }
    if (book.status === "Issued") {
      return res.status(409).json({
        success: false,
        message: "Return the book before deleting it",
      });
    }

    // Remove old returned records for this book so no orphan references remain
    await Issue.deleteMany({ book: book._id });
    await book.deleteOne();

    res.json({
      success: true,
      message: "Book deleted successfully",
      data: book,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
};
