import { useEffect, useState } from "react";
import {
  getBooks,
  getStudents,
  getIssues,
  issueBook,
  returnBook,
} from "../api/libraryApi";
import AlertMessage from "../components/AlertMessage";
import IssueForm from "../components/IssueForm";
import IssueTable from "../components/IssueTable";

const initialForm = { bookId: "", studentId: "" };

function IssuedPage() {
  const [issues, setIssues] = useState([]);
  const [availableBooks, setAvailableBooks] = useState([]);
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [filterStatus, setFilterStatus] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Load issue history, currently available books, and students
  const loadData = async (status = filterStatus) => {
    setLoading(true);
    setError("");
    try {
      const [issueList, booksList, studentList] = await Promise.all([
        getIssues(status),
        getBooks({ status: "Available" }),
        getStudents(),
      ]);
      setIssues(issueList);
      setAvailableBooks(booksList);
      setStudents(studentList);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData(filterStatus);
  }, [filterStatus]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");
    try {
      await issueBook(form);
      setMessage("Book issued successfully");
      setForm(initialForm);
      loadData(filterStatus);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleReturn = async (id) => {
    setMessage("");
    setError("");
    try {
      await returnBook(id);
      setMessage("Book returned and marked Available");
      loadData(filterStatus);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <>
      <h3 className="mb-3">Issued Books</h3>
      <AlertMessage message={message} error={error} />

      <IssueForm
        form={form}
        availableBooks={availableBooks}
        students={students}
        onChange={handleChange}
        onSubmit={handleSubmit}
      />

      <IssueTable
        issues={issues}
        loading={loading}
        filterStatus={filterStatus}
        onFilterChange={setFilterStatus}
        onReturn={handleReturn}
      />
    </>
  );
}

export default IssuedPage;
