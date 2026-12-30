const Author = require("../models/Author");
const Book = require("../models/Book");

// GET /api/authors — fetch all authors (newest first)
const getAuthors = async (req, res, next) => {
  try {
    const authors = await Author.find().sort({ createdAt: -1 });
    res.json({
      success: true,
      message: "Authors fetched successfully",
      data: authors,
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/authors — add a new author
const createAuthor = async (req, res, next) => {
  try {
    const { name, email, bio } = req.body;
    const author = await Author.create({ name, email, bio });
    res.status(201).json({
      success: true,
      message: "Author added successfully",
      data: author,
    });
  } catch (error) {
    next(error);
  }
};

// PUT /api/authors/:id — update author details
const updateAuthor = async (req, res, next) => {
  try {
    const { name, email, bio } = req.body;
    const author = await Author.findByIdAndUpdate(
      req.params.id,
      { name, email, bio },
      { returnDocument: "after", runValidators: true }
    );
    if (!author) {
      return res.status(404).json({ success: false, message: "Author not found" });
    }
    res.json({
      success: true,
      message: "Author updated successfully",
      data: author,
    });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/authors/:id — delete author if no books belong to them
const deleteAuthor = async (req, res, next) => {
  try {
    const linkedBook = await Book.findOne({ author: req.params.id });
    if (linkedBook) {
      return res.status(409).json({
        success: false,
        message: "Cannot delete author while books are linked to them",
      });
    }

    const author = await Author.findByIdAndDelete(req.params.id);
    if (!author) {
      return res.status(404).json({ success: false, message: "Author not found" });
    }
    res.json({
      success: true,
      message: "Author deleted successfully",
      data: author,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAuthors,
  createAuthor,
  updateAuthor,
  deleteAuthor,
};
