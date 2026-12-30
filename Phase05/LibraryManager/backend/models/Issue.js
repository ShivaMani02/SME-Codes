const mongoose = require("mongoose");

// Tracks which book is issued to which student and when it is returned
const issueSchema = new mongoose.Schema(
  {
    book: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Book",
      required: true,
    },
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
      required: true,
    },
    issueDate: {
      type: Date,
      default: Date.now,
    },
    returnDate: {
      type: Date,
      default: Date.now + 14 * 24 * 60 * 60 * 1000, // Default return date is 14 days from issue
    },
    status: {
      type: String,
      enum: ["Issued", "Returned"],
      default: "Issued",
    },
  },
  { timestamps: true }
);

// Helpful index for filtering active vs returned records
issueSchema.index({ status: 1, issueDate: -1 });

module.exports = mongoose.model("Issue", issueSchema);
