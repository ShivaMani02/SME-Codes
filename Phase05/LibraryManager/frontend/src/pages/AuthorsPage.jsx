import { useEffect, useState } from "react";
import {
  getAuthors,
  createAuthor,
  updateAuthor,
  deleteAuthor,
} from "../api/libraryApi";
import AlertMessage from "../components/AlertMessage";
import AuthorForm from "../components/AuthorForm";
import AuthorTable from "../components/AuthorTable";

const initialForm = { name: "", email: "", bio: "" };

function AuthorsPage() {
  const [authors, setAuthors] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const loadAuthors = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getAuthors();
      setAuthors(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAuthors();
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
      email: form.email.trim(),
      bio: form.bio.trim(),
    };

    try {
      if (editingId) {
        await updateAuthor(editingId, payload);
        setMessage("Author updated successfully");
      } else {
        await createAuthor(payload);
        setMessage("Author added successfully");
      }
      resetForm();
      loadAuthors();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleEdit = (author) => {
    setMessage("");
    setError("");
    setEditingId(author._id);
    setForm({
      name: author.name || "",
      email: author.email || "",
      bio: author.bio || "",
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this author?")) return;
    setMessage("");
    setError("");
    try {
      await deleteAuthor(id);
      setMessage("Author deleted successfully");
      if (editingId === id) resetForm();
      loadAuthors();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <>
      <h3 className="mb-3">Authors</h3>
      <AlertMessage message={message} error={error} />

      <AuthorForm
        form={form}
        editingId={editingId}
        onChange={handleChange}
        onSubmit={handleSubmit}
        onCancel={resetForm}
      />

      <AuthorTable
        authors={authors}
        loading={loading}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </>
  );
}

export default AuthorsPage;
