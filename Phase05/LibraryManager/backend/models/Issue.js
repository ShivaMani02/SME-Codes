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
      default: null,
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
