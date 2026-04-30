# TaskFlow — MERN Todo App

A production-ready full-stack Todo application built with the MERN stack, featuring JWT authentication, a modern SaaS-style UI, and a complete REST API.

![Node.js](https://img.shields.io/badge/Node.js-18+-339933?style=flat-square&logo=node.js&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=black)
![MongoDB](https://img.shields.io/badge/MongoDB-8-47A248?style=flat-square&logo=mongodb&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind-3-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-blue?style=flat-square)

---

## Features

- **JWT Authentication** — access tokens (15 min) + refresh tokens (7 days via httpOnly cookie)
- **Auto token refresh** — Axios interceptor silently refreshes expired tokens and retries requests
- **Session persistence** — session is restored on page reload via the refresh cookie
- **Per-user todos** — all todos are scoped to the authenticated user
- **Full CRUD** — create, read, update, toggle complete, and delete todos
- **Inline editing** — edit todo title and description directly in the list
- **Filter tabs** — view All / Active / Completed todos
- **Progress bar** — visual completion tracker
- **Form validation** — client-side and server-side validation with clear error messages
- **Responsive UI** — works on mobile and desktop

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, React Router v6, Axios, Context API |
| Styling | Tailwind CSS v3, Inter font |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Auth | JWT (jsonwebtoken), bcryptjs, httpOnly cookies |
| Validation | express-validator |
| Dev tooling | Vite, Nodemon |

---

## Project Structure

```
todo-signin/
├── backend/
│   ├── config/
│   │   └── db.js                 # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js     # register, login, logout, refresh, getMe
│   │   └── todoController.js     # CRUD + toggle
│   ├── middleware/
│   │   ├── auth.js               # JWT Bearer verification
│   │   └── errorHandler.js       # Global error handler
│   ├── models/
│   │   ├── User.js               # User schema
│   │   └── Todo.js               # Todo schema (user-scoped)
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── todoRoutes.js
│   ├── validators/
│   │   ├── authValidator.js      # express-validator rules
│   │   └── todoValidator.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
└── frontend/
    ├── public/
    │   └── favicon.svg
    ├── src/
    │   ├── api/
    │   │   ├── axiosInstance.js  # Axios + 401 interceptor with refresh queue
    │   │   ├── authApi.js        # Auth API calls
    │   │   └── todoApi.js        # Todo API calls
    │   ├── context/
    │   │   └── AuthContext.jsx   # Global auth state + session restore
    │   ├── hooks/
    │   │   ├── useAuth.js        # Auth hook
    │   │   └── useTodos.js       # Todos state + optimistic updates
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   ├── ProtectedRoute.jsx
    │   │   ├── TodoForm.jsx
    │   │   └── TodoItem.jsx      # Inline edit + keyboard shortcuts
    │   ├── pages/
    │   │   ├── Login.jsx
    │   │   ├── Register.jsx
    │   │   └── Dashboard.jsx     # Stats, progress bar, filter tabs
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── .env.example
    ├── index.html
    ├── package.json
    ├── tailwind.config.js
    └── vite.config.js
```

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- [MongoDB](https://www.mongodb.com/try/download/community) running locally (or a MongoDB Atlas URI)

### 1. Clone the repository

```bash
git clone https://github.com/kalpeshmakwana1901/todo-signin.git
cd todo-signin
```

### 2. Set up the backend

```bash
cd backend
cp .env.example .env
npm install
```

Edit `backend/.env`:

```env
PORT=5001
MONGO_URI=mongodb://localhost:27017/taskflow
JWT_ACCESS_SECRET=your_strong_access_secret_min_32_chars
JWT_REFRESH_SECRET=your_strong_refresh_secret_min_32_chars
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

### 3. Set up the frontend

```bash
cd ../frontend
cp .env.example .env
npm install
```

Edit `frontend/.env`:

```env
VITE_API_URL=http://localhost:5001/api
```

### 4. Run the app

Open two terminals:

```bash
# Terminal 1 — Backend (http://localhost:5001)
cd backend && npm run dev

# Terminal 2 — Frontend (http://localhost:5173)
cd frontend && npm run dev
```

Open `http://localhost:5173` in your browser.

---

## API Reference

All Todo routes require `Authorization: Bearer <accessToken>`.

### Auth

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `POST` | `/api/auth/register` | — | Register new user |
| `POST` | `/api/auth/login` | — | Login, returns access token |
| `POST` | `/api/auth/logout` | — | Clear refresh cookie |
| `POST` | `/api/auth/refresh` | cookie | Get new access token |
| `GET` | `/api/auth/me` | Bearer | Get current user |

### Todos

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/todos` | List todos (filter, search, pagination) |
| `POST` | `/api/todos` | Create todo |
| `PUT` | `/api/todos/:id` | Update todo |
| `PATCH` | `/api/todos/:id/toggle` | Toggle completed status |
| `DELETE` | `/api/todos/:id` | Delete todo |

#### Query params for `GET /api/todos`

| Param | Type | Description |
|-------|------|-------------|
| `completed` | `true` \| `false` | Filter by status |
| `search` | string | Case-insensitive title search |
| `page` | number | Page number (default: 1) |
| `limit` | number | Items per page (default: 50) |

---

## Auth Flow

```
Register / Login
      │
      ▼
Server returns accessToken (15 min) + sets httpOnly refreshToken cookie (7 days)
      │
      ▼
Frontend stores accessToken in memory (never localStorage)
Axios attaches it as: Authorization: Bearer <token>
      │
      ▼
On 401 → interceptor calls POST /auth/refresh (uses cookie automatically)
       → gets new accessToken
       → retries the failed request
       → queues any concurrent requests until refresh completes
      │
      ▼
On page reload → AuthContext calls /auth/refresh on mount
              → restores session silently if cookie is still valid
```

---

## Screenshots

### Login
> Clean centered card with gradient background and form validation.

### Register
> Multi-field form with real-time inline error messages.

### Dashboard
> Stats cards, progress bar, filter tabs (All / Active / Completed), and inline-editable todo items with hover actions.

---

## Environment Variables

### Backend (`backend/.env`)

| Variable | Description |
|----------|-------------|
| `PORT` | Server port (default: 5001) |
| `MONGO_URI` | MongoDB connection string |
| `JWT_ACCESS_SECRET` | Secret for signing access tokens |
| `JWT_REFRESH_SECRET` | Secret for signing refresh tokens |
| `NODE_ENV` | `development` or `production` |
| `CLIENT_URL` | Frontend URL for CORS (e.g. `http://localhost:5173`) |

### Frontend (`frontend/.env`)

| Variable | Description |
|----------|-------------|
| `VITE_API_URL` | Backend API base URL (e.g. `http://localhost:5001/api`) |

---

## License

MIT — feel free to use this project as a starter for your own apps.
