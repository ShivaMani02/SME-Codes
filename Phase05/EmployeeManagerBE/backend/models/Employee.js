const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 3,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    },
    age: {
      type: Number,
      min: 18,
      max: 60,
    },
    department: {
      type: String,
      enum: ["Engineering", "HR", "Sales", "Finance"],
      default: "Engineering",
    },
    salary: {
      type: Number,
      required: true,
      validate: {
        validator: function (value) {
          return value >= 0;
        },
        message: "Salary cannot be negative",
      },
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
  }
);

// Virtual property (not stored in MongoDB)
employeeSchema.virtual("fullInfo").get(function () {
  return `${this.name} - ${this.department}`;
});

// Instance method
employeeSchema.methods.getDetails = function () {
  return `${this.name}: ${this.email} (${this.department})`;
};



const Employee = mongoose.model("Employee", employeeSchema);

module.exports = Employee;
