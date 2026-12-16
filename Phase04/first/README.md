# Phase 4 — Express Backend (Routes, Controllers, Middleware, Bcrypt & Token Auth)

An organized Express 5 REST API repo using JSON files inside `data/` (`users.json` and `tasks.json`), `bcrypt` password hashing, and HMAC-signed Bearer token authentication.

## Folder Structure

```text
first/
├── controllers/              # Request handler logic
│   ├── authController.js     # Register, login (bcrypt), and /me
│   ├── taskController.js     # Task CRUD handlers
│   └── userController.js     # User CRUD handlers (strips password)
├── data/                     # JSON data files
│   ├── tasks.json
│   └── users.json            # Dummy users with bcrypt-hashed passwords
├── middleware/               # Express middleware
│   ├── authMiddleware.js     # Token creation, verification & route protection
│   ├── errorHandler.js       # Global 500 error handler
│   └── logger.js             # Request logger
├── routes/                   # Express Routers
│   ├── authRoutes.js
│   ├── taskRoutes.js
│   └── userRoutes.js
├── utils/
│   └── fileHelper.js         # Shared JSON read/write helpers
├── .env                      # Local environment variables
├── .env.example              # Template env file
├── postman_collection.json   # Ready-to-import Postman v2.1 collection
└── index.js                  # Express app entry point
```

## How Auth & Bcrypt Work

1. Passwords are hashed with `bcrypt.hash(password, 10)` when registering (`POST /auth/register`) or creating/updating a user (`POST /users`, `PUT /users/:name`).
2. Dummy users in `data/users.json` use password `abc123` (stored as a bcrypt hash).
3. On `POST /auth/login`, `bcrypt.compare(password, user.password)` verifies the password, and `createToken()` generates a signed Bearer token.
4. Protected routes run `authMiddleware` to verify `Authorization: Bearer <token>` and attach `req.user` before calling `next()`.

## Run the Server

```bash
npm install
npm run dev    # development with nodemon
npm start      # production start
```

Server runs on `http://localhost:3000`.

## Import into Postman

1. Open Postman → **Import** → select `postman_collection.json`.
2. Run **Auth → Login** (or **Register**). A test script automatically saves the returned token into `{{token}}`.
3. Test protected endpoints (`GET /auth/me`, `POST /users`, `POST /tasks`, etc.).

## API Endpoints

| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | Public | Welcome message |
| `POST` | `/auth/register` | Public | Register user (hashes password with bcrypt) + return token |
| `POST` | `/auth/login` | Public | Verify password with bcrypt + return token |
| `GET` | `/auth/me` | Bearer | Get decoded `req.user` |
| `GET` | `/users` | Public | List all users (passwords stripped) |
| `GET` | `/users/names` | Public | List all user names |
| `GET` | `/users/:name` | Public | Get a single user by name |
| `POST` | `/users` | Bearer | Create a user |
| `PUT` | `/users/:name` | Bearer | Update a user |
| `DELETE` | `/users/:name` | Bearer | Delete a user |
| `GET` | `/tasks` | Public | List all tasks |
| `POST` | `/tasks` | Bearer | Create a task |
| `PUT` | `/tasks/:id` | Bearer | Update a task |
| `DELETE` | `/tasks/:id` | Bearer | Delete a task |
