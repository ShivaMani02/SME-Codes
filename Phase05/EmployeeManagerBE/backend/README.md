# Employee Manager — Backend

Express 5 + Mongoose 9 REST API for the Employee Management System.

## Folder Structure

```text
backend/
├── config/
│   └── db.js                   # MongoDB connection (with Windows SRV DNS fix)
├── controllers/
│   └── employeeController.js   # CRUD handlers & error handling
├── models/
│   ├── Employee.js             # Mongoose schema, validation, virtual & method
│   └── class43Demo.js          # Class 43 Indexes & Aggregation demo script
├── routes/
│   └── employeeRoutes.js       # /employees Express router
├── app.js                      # Express app setup (CORS, JSON, routes, 404, errors)
├── server.js                   # Loads .env, connects DB, starts HTTP server
├── .env.example                # Environment variable template
└── package.json
```

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create `.env` from `.env.example`:

   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/employee_db
   ```

3. Run the server:

   ```bash
   npm run dev     # watch mode (node --watch server.js)
   npm start       # standard start (node server.js)
   ```

Server runs at `http://localhost:5000`.

## Employee Schema (`models/Employee.js`)

| Field | Type | Rules |
| :--- | :--- | :--- |
| `name` | `String` | Required, trimmed, minimum 3 characters |
| `email` | `String` | Required, unique, lowercase, valid email format |
| `age` | `Number` | Optional, min `18`, max `60` |
| `department` | `String` | `Engineering`, `HR`, `Sales`, `Finance` (default: `Engineering`) |
| `salary` | `Number` | Required, must be `>= 0` |
| `isActive` | `Boolean` | Default: `true` |

Also includes:
- `timestamps: true` (`createdAt`, `updatedAt`)
- Virtual property: `fullInfo` (`"Name - Department"`)
- Instance method: `getDetails()`

## API Endpoints

| Method | Endpoint | Query / Body | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | — | Health check message |
| `POST` | `/employees` | JSON body | Create employee (`201`, `400` validation, `409` duplicate email) |
| `GET` | `/employees` | `department`, `minAge`, `page=1`, `limit=10` | List employees (sorted by `createdAt: -1`) |
| `GET` | `/employees/:id` | — | Get employee by ID (`400` invalid ID, `404` not found) |
| `PUT` | `/employees/:id` | JSON body | Update employee with validators (`400`, `404`, `409`) |
| `DELETE` | `/employees/:id` | — | Delete employee by ID (`400`, `404`) |

## CORS

`cors()` is enabled in `app.js` so the Vite React frontend (`http://localhost:5173`) can connect to the backend during development.

## Note on `models/class43Demo.js`

`class43Demo.js` demonstrates Class 43 MongoDB indexes and aggregation pipelines using separate `c43_*` collections. Because it is currently located inside `models/`, move it back to `backend/` (or update its relative `./config/db` and `./models/Employee` imports to `../`) before running it with `node`.
