require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("./config/db");
const Author = require("./models/Author");
const Book = require("./models/Book");
const Student = require("./models/Student");
const Issue = require("./models/Issue");

const seedData = async () => {
  await connectDB();

  // Clear existing library collections so re-running this script stays clean
  await Promise.all([
    Issue.deleteMany({}),
    Book.deleteMany({}),
    Author.deleteMany({}),
    Student.deleteMany({}),
  ]);

  // 1. Authors
  const authors = await Author.insertMany([
    {
      name: "Robert C. Martin",
      email: "unclebob@example.com",
      bio: "Software engineer and author focused on clean code practices.",
    },
    {
      name: "Yuval Noah Harari",
      email: "yuval@example.com",
      bio: "Historian and author of books on human history.",
    },
    {
      name: "Carl Sagan",
      email: "carl@example.com",
      bio: "Astronomer and popular science writer.",
    },
    {
      name: "A. P. J. Abdul Kalam",
      email: "kalam@example.com",
      bio: "Aerospace scientist and former President of India.",
    },
  ]);

  // 2. Books (linked to the authors above)
  const books = await Book.insertMany([
    {
      title: "Clean Code",
      author: authors[0]._id,
      genre: "Tech",
      isbn: "ISBN-1001",
      status: "Issued",
    },
    {
      title: "The Clean Coder",
      author: authors[0]._id,
      genre: "Tech",
      isbn: "ISBN-1002",
      status: "Available",
    },
    {
      title: "Sapiens",
      author: authors[1]._id,
      genre: "History",
      isbn: "ISBN-1003",
      status: "Issued",
    },
    {
      title: "Cosmos",
      author: authors[2]._id,
      genre: "Science",
      isbn: "ISBN-1004",
      status: "Available",
    },
    {
      title: "Wings of Fire",
      author: authors[3]._id,
      genre: "Biography",
      isbn: "ISBN-1005",
      status: "Available",
    },
    {
      title: "Contact",
      author: authors[2]._id,
      genre: "Fiction",
      isbn: "ISBN-1006",
      status: "Available",
    },
  ]);

  // 3. Students
  const students = await Student.insertMany([
    {
      name: "Aarav Sharma",
      rollNo: "CSE101",
      email: "aarav@college.edu",
      department: "CSE",
    },
    {
      name: "Priya Verma",
      rollNo: "ECE202",
      email: "priya@college.edu",
      department: "ECE",
    },
    {
      name: "Rohan Patel",
      rollNo: "ME303",
      email: "rohan@college.edu",
      department: "ME",
    },
    {
      name: "Sneha Nair",
      rollNo: "CIV404",
      email: "sneha@college.edu",
      department: "Civil",
    },
  ]);

  // 4. Issue records (2 active, 1 already returned)
  await Issue.insertMany([
    {
      book: books[0]._id, // Clean Code (Issued)
      student: students[0]._id, // Aarav Sharma
      issueDate: new Date("2026-12-20"),
      status: "Issued",
    },
    {
      book: books[2]._id, // Sapiens (Issued)
      student: students[1]._id, // Priya Verma
      issueDate: new Date("2026-12-24"),
      status: "Issued",
    },
    {
      book: books[4]._id, // Wings of Fire (Returned -> book is Available)
      student: students[2]._id, // Rohan Patel
      issueDate: new Date("2026-12-10"),
      returnDate: new Date("2026-12-18"),
      status: "Returned",
    },
  ]);

  console.log(
    `Seeded: ${authors.length} authors, ${books.length} books, ${students.length} students, 3 issue records`
  );
  await mongoose.disconnect();
};

seedData().catch(async (err) => {
  console.error("Seed failed:", err.message);
  await mongoose.disconnect().catch(() => {});
  process.exit(1);
});
