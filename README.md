# Placement Management System (MERN Stack Demo)

A full-stack placement portal built with React, Node.js, Express, and a local JSON database (simulating MongoDB).

## Features

- **Role-Based Access Control (RBAC)**: Admin, TPO, and Student roles.
- **Admin**: Manage TPO accounts and view system-wide reports.
- **TPO**: Create and manage job postings with detailed eligibility criteria.
- **Student**: Register, maintain an academic profile, and apply for eligible jobs.
- **Eligibility Module**: Backend-enforced filtering based on CGPA, Backlogs, Department, and Passing Year.
- **Application Tracking**: Real-time status updates from "Applied" to "Selected/Rejected".
- **Responsive UI**: Built with Tailwind CSS and shadcn/ui.

## Tech Stack

- **Frontend**: React, Vite, Tailwind CSS, Lucide Icons, Sonner (Toasts).
- **Backend**: Node.js, Express, JWT, Bcrypt, Cookie-parser.
- **Database**: `lowdb` (Local JSON file database for easy portability and demo).

## Demo Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | `admin@college.edu` | `password` |
| TPO | `tpo@college.edu` | `password` |
| Student | `student@college.edu` | `password` |

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Run the development server:
   ```bash
   npm run dev
   ```
3. Open `http://localhost:3000` in your browser.

## Project Structure

- `server.ts`: Main entry point (Express + Vite Middleware).
- `server/src/`: Backend logic (Controllers, Routes, Models, Middleware).
- `src/`: Frontend React application.
- `db.json`: Local database file (auto-generated).
