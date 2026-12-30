import { useEffect, useState } from "react";
import {
  getStudents,
  createStudent,
  updateStudent,
  deleteStudent,
} from "../api/libraryApi";
import AlertMessage from "../components/AlertMessage";
import StudentForm from "../components/StudentForm";
import StudentTable from "../components/StudentTable";

const DEPARTMENTS = ["CSE", "ECE", "ME", "Civil", "Other"];
const initialForm = { name: "", rollNo: "", email: "", department: "CSE" };

function StudentsPage() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const loadStudents = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getStudents();
      setStudents(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStudents();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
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
      rollNo: form.rollNo.trim(),
      email: form.email.trim(),
      department: form.department,
    };

    try {
      if (editingId) {
        await updateStudent(editingId, payload);
        setMessage("Student updated successfully");
      } else {
        await createStudent(payload);
        setMessage("Student added successfully");
      }
      resetForm();
      loadStudents();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleEdit = (student) => {
    setMessage("");
    setError("");
    setEditingId(student._id);
    setForm({
      name: student.name || "",
      rollNo: student.rollNo || "",
      email: student.email || "",
      department: student.department || "CSE",
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this student?")) return;
    setMessage("");
    setError("");
    try {
      await deleteStudent(id);
      setMessage("Student deleted successfully");
      if (editingId === id) resetForm();
      loadStudents();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <>
      <h3 className="mb-3">Students</h3>
      <AlertMessage message={message} error={error} />

      <StudentForm
        form={form}
        editingId={editingId}
        departments={DEPARTMENTS}
        onChange={handleChange}
        onSubmit={handleSubmit}
        onCancel={resetForm}
      />

      <StudentTable
        students={students}
        loading={loading}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </>
  );
}

export default StudentsPage;
