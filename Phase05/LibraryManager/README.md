# Library Management System

A simple full-stack Library Management System built with **React (Vite + Bootstrap + Axios)**, **Express 5**, **Mongoose 9**, and **MongoDB**.

It includes four pages connected to a REST API:
- **Books** — Add, edit, delete, and filter books (linked to authors)
- **Authors** — Add, edit, and delete authors
- **Students** — Register, edit, and delete students
- **Issued Books** — Issue available books to students and mark them returned

## Project Structure

```text
LibraryManager/
├── backend/
│   ├── config/db.js                  # MongoDB connection using .env
│   ├── middleware/
│   │   ├── logger.js                 # Logs incoming API requests
│   │   └── errorHandler.js           # JSON 404 + global error handler
│   ├── models/
│   │   ├── Author.js
│   │   ├── Book.js                   # References Author
│   │   ├── Student.js
│   │   └── Issue.js                  # References Book & Student
│   ├── controllers/
│   │   ├── authorController.js
│   │   ├── bookController.js
│   │   ├── studentController.js
│   │   └── issueController.js
│   ├── routes/
│   │   ├── authorRoutes.js
│   │   ├── bookRoutes.js
│   │   ├── studentRoutes.js
│   │   └── issueRoutes.js
│   ├── app.js
│   ├── server.js
│   ├── .env / .env.example
│   ├── package.json
│   └── README.md
├── frontend/
│   ├── src/
│   │   ├── api/libraryApi.js         # Shared Axios API functions
│   │   ├── components/               # Reusable Navbar, Alerts, Forms & Tables
│   │   ├── pages/                    # BooksPage, AuthorsPage, StudentsPage, IssuedPage
│   │   ├── App.jsx                   # React Router setup
│   │   └── main.jsx                  # Bootstrap CSS entry
│   ├── index.html
│   ├── vite.config.js
│   ├── .env / .env.example
│   ├── package.json
│   └── README.md
├── package.json                      # Runs backend & frontend together
└── README.md
```

## Quick Start

```bash
# Install dependencies (first time only)
npm install
npm --prefix backend install
npm --prefix frontend install

# Optional: load sample data into MongoDB
npm --prefix backend run seed

# Run both backend (port 5000) and frontend (port 5173)
npm run dev
```

Open the URL printed by Vite (usually `http://localhost:5173`).

> Stop any other backend using port `5000` (such as `EmployeeManagerBE`) before running this project.

## Folder Guides

- [Backend README](./backend/README.md)
- [Frontend README](./frontend/README.md)
