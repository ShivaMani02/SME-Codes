const mongoose = require("mongoose");

// Stores students who can borrow books from the library
const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
    },
    rollNo: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    department: {
      type: String,
      enum: ["CSE", "ECE", "ME", "Civil", "Other"],
      default: "CSE",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Student", studentSchema);
