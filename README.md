# 🔧 Portfolio Backend (Express.js + Prisma/Mongoose)

This is the **backend API** for the [Personal Portfolio Website](https://portfolio-fronend-one.vercel.app), built with **Node.js**, **Express**, and a choice of **PostgreSQL + Prisma** or **MongoDB + Mongoose**.

It provides secure, RESTful endpoints for managing blog posts, projects, and admin authentication, powering the dynamic content in the frontend.

---

## 📖 Project Overview

The backend serves as the content management engine for the personal portfolio website. It includes:

- A secure **JWT-based login** system for the owner/admin
- Protected **CRUD APIs** for managing blogs and projects
- **Public endpoints** to serve blog posts and project data to the frontend
- Seeded **admin account** to bootstrap the system
- Middleware for authentication and error handling

---

## 🌐 API Base URL

**Local:** `http://localhost:3000/api/v1`  
**Production:** [`https://portfolio-backend-three-sooty.vercel.app/api/v1`](https://portfolio-backend-three-sooty.vercel.app/api/v1)

---

## 📌 Features

### 🔐 Authentication

- JWT-based login system
- Passwords hashed using **bcrypt**
- Admin-only access to create/update/delete routes
- Admin user seeded on first setup

### 📚 Blog Management

- Public: View all blogs and individual blog details
- Admin: Create, edit, and delete blog posts

### 🧪 Project Showcase

- Public: View personal projects
- Admin: Add/edit/remove projects dynamically

---

## 🛠️ Tech Stack

| Category   | Tech                           |
| ---------- | ------------------------------ |
| Server     | Node.js + Express.js           |
| Language   | JavaScript or TypeScript       |
| Database   | PostgreSQL + Prisma + Mongoose |
| Auth       | JWT + bcrypt                   |
| Middleware | CORS, dotenv                   |

---

## 🧪 Development & Running Locally

### Clone the Repository

```bash
https://github.com/farhana988/portfolio-backend.git
cd portfolio-backend
```

### Install Dependencies

```bash
npm install
```

### Create a .env file and add:

```bash
PORT=3000
NODE_ENV=Development / Production
JWT_SECRET=your_jwt_secret_here
DATABASE_URL=your_database_connection_string_here
```

### Run the Frontend

```bash
npm run dev
```
