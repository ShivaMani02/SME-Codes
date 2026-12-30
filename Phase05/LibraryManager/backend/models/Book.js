const mongoose = require("mongoose");

const GENRES = ["Fiction", "Tech", "Science", "History", "Biography"];

// Stores library books and links each book to an Author
const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Author",
      required: true,
    },
    genre: {
      type: String,
      enum: GENRES,
      default: "Fiction",
    },
    isbn: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    status: {
      type: String,
      enum: ["Available", "Issued"],
      default: "Available",
    },
  },
  { timestamps: true }
);

// Helpful index for filtering books by genre and status
bookSchema.index({ genre: 1, status: 1 });

module.exports = mongoose.model("Book", bookSchema);
