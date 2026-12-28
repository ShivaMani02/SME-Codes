import { useEffect, useState } from "react";
import {
  getEmployees,
  createEmployee,
  updateEmployee,
  deleteEmployee,
} from "./api/employeeApi";
import EmployeeForm from "./components/EmployeeForm";
import EmployeeTable from "./components/EmployeeTable";

const DEPARTMENTS = ["Engineering", "HR", "Sales", "Finance"];

const initialForm = {
  name: "",
  email: "",
  age: "",
  department: "Engineering",
  salary: "",
  isActive: true,
};

function App() {
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [filterDept, setFilterDept] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const loadEmployees = async (dept = filterDept) => {
    setLoading(true);
    setError("");
    try {
      const data = await getEmployees(dept);
      setEmployees(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEmployees(filterDept);
  }, [filterDept]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const resetForm = () => {
    setForm(initialForm);
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    const payload = {
      name: form.name.trim(),
      email: form.email.trim(),
      department: form.department,
      salary: Number(form.salary),
      isActive: form.isActive,
    };
    if (form.age !== "") payload.age = Number(form.age);

    try {
      if (editingId) {
        await updateEmployee(editingId, payload);
        setMessage("Employee updated successfully");
      } else {
        await createEmployee(payload);
        setMessage("Employee added successfully");
      }
      resetForm();
      loadEmployees(filterDept);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleEdit = (emp) => {
    setMessage("");
    setError("");
    setEditingId(emp._id);
    setForm({
      name: emp.name || "",
      email: emp.email || "",
      age: emp.age ?? "",
      department: emp.department || "Engineering",
      salary: emp.salary ?? "",
      isActive: emp.isActive ?? true,
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this employee?")) return;
    setMessage("");
    setError("");
    try {
      await deleteEmployee(id);
      setMessage("Employee deleted successfully");
      if (editingId === id) resetForm();
      loadEmployees(filterDept);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="container py-4">
      <h2 className="mb-4">Employee Management System</h2>

      {message && <div className="alert alert-success py-2">{message}</div>}
      {error && <div className="alert alert-danger py-2">{error}</div>}

      <EmployeeForm
        form={form}
        editingId={editingId}
        departments={DEPARTMENTS}
        onChange={handleChange}
        onSubmit={handleSubmit}
        onCancel={resetForm}
      />

      <EmployeeTable
        employees={employees}
        loading={loading}
        departments={DEPARTMENTS}
        filterDept={filterDept}
        onFilterChange={setFilterDept}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default App;
