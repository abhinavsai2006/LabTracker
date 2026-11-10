# 🐞 LabTracker - Agile Bug & Issue Tracker (MERN)

A modern, full-stack **Jira / Linear style Bug Tracker & Issue Management Web Application** built with the **MERN Stack** (MongoDB, Express.js, React.js, Node.js) and styled with **Tailwind CSS**.

---

## 🚀 Features

- **🔐 JWT Authentication & Roles**: Secure registration & login with bcrypt hashing and role-based permissions (`admin`, `manager`, `developer`, `viewer`).
- **📁 Multi-Project Workspaces**: Create and switch between projects with custom keys (`CDR`, `MOB`, etc.).
- **📋 Interactive Kanban Board**: Real-time drag-and-drop workflow (`To Do` ➔ `In Progress` ➔ `Done`) with optimistic UI updates and instant status toggles.
- **🔍 Advanced Filtering & Search**: Instant filtering by Status, Priority (`Urgent`, `High`, `Medium`, `Low`), Type (`Bug`, `Feature`, `Task`, `Improvement`), and Assignee.
- **💬 Issue Comments & Audit Trail**: Threaded comments under every ticket for collaborative team discussions.
- **📊 Real-time Dashboard**: Live sprint progress bar, issue count metrics, open bug counters, and urgent alert banners.

---

## 🛠️ Tech Stack

- **Frontend**: React 19, Vite, Tailwind CSS, Lucide Icons, React Router DOM
- **Backend**: Node.js, Express.js, Mongoose ODM, JWT, bcryptjs, Morgan, CORS
- **Database**: MongoDB (Local `mongodb://127.0.0.1:27017/bugtracker` or MongoDB Atlas Cloud)
- **Tooling**: Docker Compose (optional 1-click MongoDB), Concurrently

---

## ⚡ Quick Start

### 1. Start MongoDB
You have three easy options:
- **Option A (Local Service)**: Ensure MongoDB service is running (`net start MongoDB` or `mongod`).
- **Option B (Docker)**: Run `docker compose up -d` in the root folder.
- **Option C (MongoDB Atlas Cloud)**: Paste your connection string into `server/.env`:
  ```env
  MONGO_URI=mongodb+srv://<user>:<password>@cluster0.mongodb.net/bugtracker?retryWrites=true&w=majority
  ```

### 2. Populate Sample Data (Seed)
Run the seed script to populate realistic projects, tickets across all columns, and test accounts:
```bash
npm run seed
```

### 3. Launch Development Server
Start both Backend API (`http://localhost:5000`) and Frontend Client (`http://localhost:5173`) simultaneously:
```bash
npm run dev
```

---

## 👥 Pre-seeded Test Accounts

All pre-seeded demo accounts share the password: `password123`

| Name | Email | Role |
| :--- | :--- | :--- |
| **John Doe** | `admin@example.com` | `admin` |
| **Sarah Connor** | `sarah@example.com` | `manager` |
| **Alex Rivera** | `alex@example.com` | `developer` |

*(Tip: On the login page, you can also use the 1-click demo buttons to sign in instantly!)*

---

## 📡 REST API Reference

All protected endpoints require the header `Authorization: Bearer <token>`.

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login and receive JWT token
- `GET /api/auth/me` - Get profile of the current authenticated user

### Users
- `GET /api/users` - Search and list team members for ticket assignment

### Projects
- `GET /api/projects` - Get all projects for current user with ticket statistics
- `POST /api/projects` - Create a new project workspace
- `GET /api/projects/:id` - Get project details by ID
- `PUT /api/projects/:id` - Update project details
- `DELETE /api/projects/:id` - Delete project and its tickets
- `POST /api/projects/:id/members` - Add a team member to a project

### Tickets / Issues
- `GET /api/tickets` - List tickets with query filters (`?projectId=...&status=...&priority=...&search=...`)
- `POST /api/tickets` - Create a new ticket (auto-assigns project key like `CDR-101`)
- `GET /api/tickets/:id` - Get single ticket details and comments
- `PUT /api/tickets/:id` - Update ticket fields
- `PATCH /api/tickets/:id/status` - Move ticket status / reorder (Kanban drag-and-drop)
- `DELETE /api/tickets/:id` - Delete a ticket

### Comments
- `GET /api/tickets/:ticketId/comments` - List comments for a ticket
- `POST /api/tickets/:ticketId/comments` - Post a new comment
- `DELETE /api/tickets/:ticketId/comments/:commentId` - Delete a comment

