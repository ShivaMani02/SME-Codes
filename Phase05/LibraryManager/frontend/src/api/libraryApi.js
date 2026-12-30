import axios from "axios";

// Pick API base URL based on VITE_ENV in frontend/.env
const ENV = (import.meta.env.VITE_ENV || "development").toLowerCase();

let API_BASE_URL = "http://localhost:5000";
if (ENV === "development") {
  API_BASE_URL = import.meta.env.VITE_API_BASE_URL_DEVELOPMENT || "http://localhost:5000";
} else if (ENV === "production") {
  API_BASE_URL = import.meta.env.VITE_API_BASE_URL_PRODUCTION || "";
}

// Shared Axios client pointing to the backend API
const api = axios.create({
  baseURL: `${API_BASE_URL.replace(/\/+$/, "")}/api`,
  headers: { "Content-Type": "application/json" },
});

// Helper to run an Axios request and return clean error messages
const request = async (promise) => {
  try {
    const { data } = await promise;
    return data.data;
  } catch (err) {
    throw new Error(err.response?.data?.message || err.message || "Something went wrong");
  }
};

// --- Authors API ---
export const getAuthors = () => request(api.get("/authors"));
export const createAuthor = (author) => request(api.post("/authors", author));
export const updateAuthor = (id, author) => request(api.put(`/authors/${id}`, author));
export const deleteAuthor = (id) => request(api.delete(`/authors/${id}`));

// --- Books API ---
export const getBooks = ({ genre = "", status = "" } = {}) => {
  const params = {};
  if (genre) params.genre = genre;
  if (status) params.status = status;
  return request(api.get("/books", { params }));
};
export const createBook = (book) => request(api.post("/books", book));
export const updateBook = (id, book) => request(api.put(`/books/${id}`, book));
export const deleteBook = (id) => request(api.delete(`/books/${id}`));

// --- Students API ---
export const getStudents = () => request(api.get("/students"));
export const createStudent = (student) => request(api.post("/students", student));
export const updateStudent = (id, student) => request(api.put(`/students/${id}`, student));
export const deleteStudent = (id) => request(api.delete(`/students/${id}`));

// --- Issued Books API ---
export const getIssues = (status = "") => {
  const params = status ? { status } : {};
  return request(api.get("/issues", { params }));
};
export const issueBook = (payload) => request(api.post("/issues", payload));
export const returnBook = (id) => request(api.patch(`/issues/${id}/return`));
