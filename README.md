# Project-Management-Repo# Project & Team Task Management System

A full-stack project and team task management system developed as part of the CyphLab internship assignment.

The application provides secure authentication, role-based access control, user management, project management, team member assignment, and task management.

---

## Features

### Authentication

* User login
* Secure authentication
* Role-based access control
* Protected routes
* Logout
* Password change

### Dashboard

* Total users
* Total projects
* Completed tasks
* Pending tasks
* Recent projects
* Recent tasks

### User Management

* Create users
* View users
* Edit users
* Delete users
* Role management

### Project Management

* Create projects
* View projects
* Edit projects
* Delete projects
* Assign project members

### Task Management

* Create tasks
* View tasks
* Edit tasks
* Delete tasks
* Assign tasks
* Update task status
* Task priority management

### Profile and Settings

* View profile
* Update profile
* Change password
* Manage application preferences

---

## Technology Stack

### Frontend

* Next.js
* React
* TypeScript
* Tailwind CSS
* shadcn/ui
* Axios
* React Hook Form
* Zod

### Backend

* Node.js
* Express.js
* TypeScript
* Prisma ORM
* JWT Authentication

### Database

* PostgreSQL

### Tools

* Git
* GitHub
* GitHub Actions
* Postman

---

## Project Structure

```text
Project Management/
│
├── frontend/
├── backend/
├── docs/
├── .github/
│   └── workflows/
│
├── .env.example
└── README.md
```

---

# Prerequisites

Install the following before running the project:

* Node.js 20+
* PostgreSQL
* Git
* npm

---

# Installation

## 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd "Project Management"
```

---

# Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file from `.env.example`.

### Backend Environment Variables

```env
DATABASE_URL="postgresql://username:password@localhost:5432/project_management"
JWT_SECRET="your_secure_jwt_secret"
PORT=5000
FRONTEND_URL="http://localhost:3000"
```

Generate Prisma Client:

```bash
npx prisma generate
```

Run database migrations:

```bash
npx prisma migrate dev
```

Seed the database:

```bash
npx prisma db seed
```

Start the backend:

```bash
npm run dev
```

Backend API:

```text
http://localhost:5000
```

API base URL:

```text
http://localhost:5000/api
```

---

# Frontend Setup

Open a new terminal:

```bash
cd frontend
npm install
```

Create `.env.local`:

```env
NEXT_PUBLIC_API_URL="http://localhost:5000/api"
```

Start the frontend:

```bash
npm run dev
```

Frontend:

```text
http://localhost:3000
```

---

# Default Login Credentials

```text
Email: admin@company.com
Password: Admin@123
```

---

# API Overview

### Authentication

```text
POST /api/auth/login
POST /api/auth/logout
GET  /api/auth/me
```

### Users

```text
GET    /api/users
POST   /api/users
PUT    /api/users/:id
DELETE /api/users/:id
```

### Projects

```text
GET    /api/projects
POST   /api/projects
PUT    /api/projects/:id
DELETE /api/projects/:id
POST   /api/projects/:id/members
```

### Tasks

```text
GET    /api/tasks
POST   /api/tasks
PUT    /api/tasks/:id
PATCH  /api/tasks/:id/status
DELETE /api/tasks/:id
```

Detailed API documentation is available in the Postman collection inside the `docs/` directory.

---

# Database

The application uses PostgreSQL with Prisma ORM.

The system includes relationships between:

* Users
* Roles
* Projects
* Project Members
* Tasks

The database design is documented in the Entity Relationship Diagram.

---

# Authentication and Authorization

The application uses secure authentication and role-based access control.

Different user roles have different permissions within the system. Administrative features are restricted to authorized users.

---

# CI/CD

GitHub Actions is used for basic continuous integration.

The CI workflow performs validation such as:

* Installing dependencies
* Running lint checks
* Building the application
* Running tests where configured

The workflow is located at:

```text
.github/workflows/ci.yml
```

---

# Documentation

Additional project documentation is available in the `docs/` directory:

* Entity Relationship Diagram
* Use Case Diagram
* System Architecture Diagram
* Postman API Collection
* Feature Completion Report
* CI/CD Workflow Explanation

---

# AI Tools Used

AI tools were used as development assistants during the project for:

* Initial code structure suggestions
* Debugging development errors
* Frontend component development
* API integration assistance
* Validation and error-handling suggestions
* Documentation assistance

All AI-assisted code was reviewed, modified, integrated, and tested manually.

---

# Links

GitHub Repository:
text - https://github.com/shangavemaharajah/Project-Management-Repo
```

Live Application: - 

Backend API: - 

