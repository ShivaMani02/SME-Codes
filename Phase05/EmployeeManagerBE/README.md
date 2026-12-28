# Employee Management System (MERN)

A simple full-stack Employee Management System built with **React (Vite + Bootstrap)**, **Express 5**, **Mongoose**, and **MongoDB**.

## Project Structure

```text
EmployeeManagerBE/
├── backend/              # Express 5 + Mongoose REST API
│   ├── config/db.js
│   ├── controllers/employeeController.js
│   ├── models/Employee.js
│   ├── models/class43Demo.js
│   ├── routes/employeeRoutes.js
│   ├── app.js
│   ├── server.js
│   ├── .env.example
│   ├── package.json
│   └── README.md
├── frontend/             # Simple Vite + React + Bootstrap UI
│   ├── index.html
│   ├── vite.config.js
│   ├── src/
│   │   ├── api/employeeApi.js
│   │   ├── components/
│   │   │   ├── EmployeeForm.jsx
│   │   │   └── EmployeeTable.jsx
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── README.md
└── README.md
```

## Tech Stack

- **Frontend:** React 19, Vite 6, Bootstrap 5, Fetch API
- **Backend:** Node.js, Express 5, Mongoose 9, CORS, dotenv
- **Database:** MongoDB (local or Atlas)

## Prerequisites

- Node.js installed
- MongoDB running locally or a MongoDB Atlas connection string

## Quick Start

### 1. Start the Backend

```bash
cd backend
npm install
```

Create a `.env` file in `backend/` (copy from `.env.example`):

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/employee_db
```

Run the backend server:

```bash
npm run dev
```

Backend runs on `http://localhost:5000`.

### 2. Start the Frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the URL printed by Vite (typically `http://localhost:5173`).

## Features

- Add new employees with validation
- View all employees (sorted newest first)
- Filter employees by department (`Engineering`, `HR`, `Sales`, `Finance`)
- Edit existing employee details and active status
- Delete employees with confirmation
- Clear success and error messages from backend responses

## API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/` | API health message |
| `POST` | `/employees` | Create a new employee |
| `GET` | `/employees` | Get employees (`?department=&minAge=&page=1&limit=10`) |
| `GET` | `/employees/:id` | Get a single employee by ID |
| `PUT` | `/employees/:id` | Update an employee by ID |
| `DELETE` | `/employees/:id` | Delete an employee by ID |

## Folder Documentation

- [Backend README](./backend/README.md)
- [Frontend README](./frontend/README.md)
