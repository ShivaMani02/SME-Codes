# Library Management System — Frontend

Multi-page **React + Vite + Bootstrap 5 + Axios** frontend for the Library Management System.

## Setup

```bash
npm install
npm run dev       # starts Vite dev server (http://localhost:5173)
npm run build     # production build into dist/
npm run preview   # preview the production build
```

## Environment Variables (`.env`)

```env
VITE_ENV=development
VITE_API_BASE_URL_DEVELOPMENT=http://localhost:5000
VITE_API_BASE_URL_PRODUCTION=https://librarymanager.com
```

## Pages

| Route | Page | What It Does |
| :--- | :--- | :--- |
| `/` | `BooksPage.jsx` | Add, edit, delete, and filter books (by genre & status) |
| `/authors` | `AuthorsPage.jsx` | Add, edit, and delete authors |
| `/students` | `StudentsPage.jsx` | Register, edit, and delete students |
| `/issued` | `IssuedPage.jsx` | Issue available books to students and return them |

## Components

- `Navbar.jsx` — Top navigation bar across all 4 pages
- `AlertMessage.jsx` — Reusable success and error alerts
- `AuthorForm.jsx` / `AuthorTable.jsx` — Author CRUD UI
- `BookForm.jsx` / `BookTable.jsx` — Book CRUD & filtering UI
- `StudentForm.jsx` / `StudentTable.jsx` — Student CRUD UI
- `IssueForm.jsx` / `IssueTable.jsx` — Book issuing & return UI
- `src/api/libraryApi.js` — Shared Axios requests to the backend
