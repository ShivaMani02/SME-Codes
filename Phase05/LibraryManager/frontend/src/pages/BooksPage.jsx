import { useEffect, useState } from "react";
import {
  getAuthors,
  getBooks,
  createBook,
  updateBook,
  deleteBook,
} from "../api/libraryApi";
import AlertMessage from "../components/AlertMessage";
import BookForm from "../components/BookForm";
import BookTable from "../components/BookTable";

const GENRES = ["Fiction", "Tech", "Science", "History", "Biography"];
const initialForm = { title: "", author: "", genre: "Tech", isbn: "" };

function BooksPage() {
  const [books, setBooks] = useState([]);
  const [authors, setAuthors] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [filterGenre, setFilterGenre] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Load books (with filters) and authors (for the author dropdown)
  const loadData = async (genre = filterGenre, status = filterStatus) => {
    setLoading(true);
    setError("");
    try {
      const [bookList, authorList] = await Promise.all([
        getBooks({ genre, status }),
        getAuthors(),
      ]);
      setBooks(bookList);
      setAuthors(authorList);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData(filterGenre, filterStatus);
  }, [filterGenre, filterStatus]);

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
      title: form.title.trim(),
      author: form.author,
      genre: form.genre,
      isbn: form.isbn.trim(),
    };

    try {
      if (editingId) {
        await updateBook(editingId, payload);
        setMessage("Book updated successfully");
      } else {
        await createBook(payload);
        setMessage("Book added successfully");
      }
      resetForm();
      loadData(filterGenre, filterStatus);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleEdit = (book) => {
    setMessage("");
    setError("");
    setEditingId(book._id);
    setForm({
      title: book.title || "",
      author: book.author?._id || "",
      genre: book.genre || "Tech",
      isbn: book.isbn || "",
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this book?")) return;
    setMessage("");
    setError("");
    try {
      await deleteBook(id);
      setMessage("Book deleted successfully");
      if (editingId === id) resetForm();
      loadData(filterGenre, filterStatus);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <>
      <h3 className="mb-3">Books</h3>
      <AlertMessage message={message} error={error} />

      <BookForm
        form={form}
        editingId={editingId}
        genres={GENRES}
        authors={authors}
        onChange={handleChange}
        onSubmit={handleSubmit}
        onCancel={resetForm}
      />

      <BookTable
        books={books}
        loading={loading}
        genres={GENRES}
        filterGenre={filterGenre}
        filterStatus={filterStatus}
        onGenreChange={setFilterGenre}
        onStatusChange={setFilterStatus}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </>
  );
}

export default BooksPage;
