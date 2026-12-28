# Employee Manager — Frontend

A simple, beginner-friendly **Vite + React + Bootstrap** UI connected to the Employee Manager Express backend.

## Folder Structure

```text
frontend/
├── index.html                  # HTML entry point
├── vite.config.js              # Vite configuration
├── package.json
└── src/
    ├── api/
    │   └── employeeApi.js      # Fetch wrappers for backend endpoints
    ├── components/
    │   ├── EmployeeForm.jsx    # Add / Edit Employee Bootstrap form
    │   └── EmployeeTable.jsx   # Department filter & employee list table
    ├── App.jsx                 # Main state management & layout
    └── main.jsx                # React root + Bootstrap CSS import
```

## Setup & Run

1. Make sure the backend server is running on `http://localhost:5000` (see [Backend README](../backend/README.md)).

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the Vite dev server:

   ```bash
   npm run dev
   ```

4. Open the URL shown in the terminal (usually `http://localhost:5173`).

## Other Scripts

```bash
npm run build     # Production build into dist/
npm run preview   # Preview the production build locally
```

## Features

- **Add / Edit Form (`EmployeeForm.jsx`)**: Create or update employees with Name, Email, Age (optional), Salary, Department, and Active status.
- **Employees Table (`EmployeeTable.jsx`)**: View employees, filter by department (`All`, `Engineering`, `HR`, `Sales`, `Finance`), and trigger Edit or Delete actions.
- **API Layer (`src/api/employeeApi.js`)**: Clean `fetch` functions targeting `http://localhost:5000/employees`:
  - `getEmployees(department)` → `GET /employees?limit=100`
  - `createEmployee(employee)` → `POST /employees`
  - `updateEmployee(id, employee)` → `PUT /employees/:id`
  - `deleteEmployee(id)` → `DELETE /employees/:id`
- **Feedback Alerts**: Displays success messages and backend validation/duplicate-email errors.
