const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const logger = require("./middleware/logger");
const { notFound, errorHandler } = require("./middleware/errorHandler");
const authorRoutes = require("./routes/authorRoutes");
const bookRoutes = require("./routes/bookRoutes");
const studentRoutes = require("./routes/studentRoutes");
const issueRoutes = require("./routes/issueRoutes");

const app = express();

// Allow frontend origins during development and production
const corsOptions = {
  origin: [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://localhost:3000",
    "http://test.librarymanager.com",
    "https://librarymanager.com",
  ],
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
};

// Security, CORS, JSON body parsing, and request logging middleware
app.use(helmet());
app.use(cors(corsOptions));
app.use(express.json());
app.use(logger);

// Simple health check route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Library Management API is running",
  });
});

// Register API routes
app.use("/api/authors", authorRoutes);
app.use("/api/books", bookRoutes);
app.use("/api/students", studentRoutes);
app.use("/api/issues", issueRoutes);

// 404 and global error handlers must stay after all routes
app.use(notFound);
app.use(errorHandler);

module.exports = app;
