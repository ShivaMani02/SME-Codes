const Employee = require("../models/Employee");

// Create employee
const createEmployee = async (req, res, next) => {
  try {
    const employee = await Employee.create(req.body);
    res.status(201).json({
      message: "Employee created",
      details: employee.getDetails(),
      employee,
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({ message: error.message });
    }
    if (error.code === 11000) {
      return res.status(409).json({ message: "Email already registered" });
    }
    next(error);
  }
};

// Get all employees (supports filter & pagination)
const getEmployees = async (req, res, next) => {
  try {
    const { department, minAge, page = 1, limit = 10 } = req.query;

    const filter = {};
    if (department) filter.department = department;
    if (minAge) filter.age = { $gte: Number(minAge) };

    const skip = (Number(page) - 1) * Number(limit);

    const employees = await Employee.find(filter)
      .select("name email age department salary isActive createdAt")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit));

    res.json(employees);
  } catch (error) {
    next(error);
  }
};

// Get single employee by ID
const getEmployeeById = async (req, res, next) => {
  try {
    const employee = await Employee.findById(req.params.id);
    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }
    res.json(employee);
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({ message: "Invalid employee ID" });
    }
    next(error);
  }
};

// Update employee by ID
const updateEmployee = async (req, res, next) => {
  try {
    const employee = await Employee.findByIdAndUpdate(req.params.id, req.body, {
      returnDocument: "after",
      runValidators: true,
    });
    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }
    res.json(employee);
  } catch (error) {
    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({ message: error.message });
    }
    if (error.code === 11000) {
      return res.status(409).json({ message: "Email already registered" });
    }
    next(error);
  }
};

// Delete employee by ID
const deleteEmployee = async (req, res, next) => {
  try {
    const employee = await Employee.findByIdAndDelete(req.params.id);
    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }
    res.json({ message: "Employee deleted", employee });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({ message: "Invalid employee ID" });
    }
    next(error);
  }
};

module.exports = {
  createEmployee,
  getEmployees,
  getEmployeeById,
  updateEmployee,
  deleteEmployee,
};
