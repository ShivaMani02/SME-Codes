# Library Management System — Backend

Express 5 + Mongoose 9 REST API for managing **authors**, **books**, **students**, and **issued books**.

## Setup

```bash
npm install
npm run seed    # load sample authors, books, students & issue records
npm run dev     # auto-reloads with node --watch server.js
npm start       # runs node server.js
```

## Environment Variables (`.env`)

```env
PORT=5000
ENV=development
MONGO_URI=mongodb://127.0.0.1:27017/librarymanager
MONGO_URI_DEVELOPMENT=mongodb://127.0.0.1:27017/librarymanager_development
MONGO_URI_PRODUCTION=mongodb://127.0.0.1:27017/librarymanager_production
```

## API Endpoints

### Authors (`/api/authors`)
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/authors` | List all authors |
| `POST` | `/api/authors` | Add a new author (`email` is unique) |
| `PUT` | `/api/authors/:id` | Update an author |
| `DELETE` | `/api/authors/:id` | Delete an author (blocked if books reference them) |

### Books (`/api/books`)
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/books` | List books with author info (`?genre=&status=`) |
| `GET` | `/api/books/:id` | Get a single book with author info |
| `POST` | `/api/books` | Add a book linked to an author (`isbn` is unique) |
| `PUT` | `/api/books/:id` | Update book details |
| `DELETE` | `/api/books/:id` | Delete a book (blocked if currently issued) |

### Students (`/api/students`)
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/students` | List all students |
| `POST` | `/api/students` | Register a student (`rollNo` and `email` are unique) |
| `PUT` | `/api/students/:id` | Update student details |
| `DELETE` | `/api/students/:id` | Delete a student (blocked if they have issued books) |

### Issued Books (`/api/issues`)
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/issues` | List issued/returned records (`?status=Issued\|Returned`) |
| `POST` | `/api/issues` | Issue an available book to a student |
| `PATCH` | `/api/issues/:id/return` | Return a book and mark it `Available` again |

All endpoints return `{ success, message, data }` JSON responses.
