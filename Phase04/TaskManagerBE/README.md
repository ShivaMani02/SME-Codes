# Phase 4 — Express Backend (Routes, Controllers, Middleware, Bcrypt, JWT & Resume Upload)

An organized Express 5 REST API repo using JSON files inside `data/` (`users.json` and `tasks.json`), `bcrypt` password hashing, `jsonwebtoken` (JWT) authentication, and **Multer + Cloudinary** PDF resume uploads.

## Folder Structure

```text
first/
├── controllers/              # Request handler logic
│   ├── authController.js     # Register, login (bcrypt), and /me
│   ├── taskController.js     # Task CRUD handlers
│   └── userController.js     # User CRUD + Cloudinary resume upload
├── data/                     # JSON data files
│   ├── tasks.json
│   └── users.json            # Dummy users with bcrypt-hashed passwords
├── middleware/               # Express middleware
│   ├── authMiddleware.js     # JWT creation, verification & route protection
│   ├── errorHandler.js       # Multer 400 + global 500 error handler
│   ├── logger.js             # Request logger
│   └── uploadMiddleware.js   # Multer PDF upload + Cloudinary helper
├── routes/                   # Express Routers
│   ├── authRoutes.js
│   ├── taskRoutes.js
│   └── userRoutes.js
├── utils/
│   └── fileHelper.js         # Shared JSON read/write helpers
├── uploads/                  # Temporary upload folder (auto-cleaned)
├── .env                      # Local environment variables
├── .env.example              # Template env file
├── postman_collection.json   # Ready-to-import Postman v2.1 collection
└── index.js                  # Express app entry point
```

## How Auth & Bcrypt Work

1. Passwords are hashed with `bcrypt.hash(password, 10)` when registering (`POST /auth/register`) or creating/updating a user (`POST /users`, `PUT /users/:name`).
2. Dummy users in `data/users.json` use password `abc123` (stored as a bcrypt hash).
3. On `POST /auth/login`, `bcrypt.compare(password, user.password)` verifies the password, and `createToken()` signs a JWT (`1h` expiry).
4. Protected routes run `authMiddleware` to verify `Authorization: Bearer <token>` and attach `req.user` before calling `next()`.

## Resume Upload (Multer + Cloudinary)

Add your Cloudinary credentials in `.env` (see `.env.example`):

```env
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Send `POST /users/:name/resume` as `multipart/form-data` with field `resume` (PDF up to 5 MB). Multer saves the file temporarily in `uploads/`, uploads it to Cloudinary (`resumes` folder), stores the returned metadata (`fileName`, `url`, `publicId`, `mimeType`, `size`, `uploadedAt`) under `user.resume` in `data/users.json`, and deletes the temp file.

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
3. Test protected endpoints (`GET /auth/me`, `POST /users`, `POST /users/Shivansh/resume`, `POST /tasks`, etc.).

## API Endpoints

| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | Public | Welcome message |
| `POST` | `/auth/register` | Public | Register user (hashes password with bcrypt) + return JWT |
| `POST` | `/auth/login` | Public | Verify password with bcrypt + return JWT |
| `GET` | `/auth/me` | Bearer | Get decoded `req.user` |
| `GET` | `/users` | Public | List all users (passwords stripped) |
| `GET` | `/users/names` | Public | List all user names |
| `GET` | `/users/:name` | Public | Get a single user by name |
| `POST` | `/users` | Bearer | Create a user |
| `POST` | `/users/:name/resume` | Bearer | Upload user PDF resume to Cloudinary (`form-data`: `resume`) |
| `PUT` | `/users/:name` | Bearer | Update a user |
| `DELETE` | `/users/:name` | Bearer | Delete a user |
| `GET` | `/tasks` | Public | List all tasks |
| `POST` | `/tasks` | Bearer | Create a task |
| `PUT` | `/tasks/:id` | Bearer | Update a task |
| `DELETE` | `/tasks/:id` | Bearer | Delete a task |


Live URL - https://kaleidoscopic-bavarois-521121.netlify.app/