# Student Management System

Full-stack Student Management System built with React, Tailwind CSS, Node.js, Express, and MySQL.

## Features

- Admin authentication with JWT, bcrypt password hashing, logout, and role-based middleware
- Student CRUD, profile view, search, filters, and automatic student ID generation
- Course CRUD and student-course assignment
- Attendance marking, reporting, and monthly statistics
- Results entry, automatic grade calculation, report cards
- Dashboard metrics and charts
- PDF and Excel exports
- Email notifications through SMTP
- Responsive UI with dark/light mode

## Project Structure

```text
backend/       Express REST API
database/      MySQL schema and sample data
frontend/      React + Tailwind application
```

## Setup

1. Create the database:

```bash
mysql -u root -p < database/schema.sql
mysql -u root -p < database/sample-data.sql
```

2. Install dependencies:

```bash
npm run install:all
```

3. Configure environment:

```bash
cp backend/.env.example backend/.env
```

Update MySQL and SMTP values in `backend/.env`.

4. Create the admin user:

```bash
npm run seed:admin --prefix backend
```

You can override the default admin with `ADMIN_EMAIL`, `ADMIN_PASSWORD`, and `ADMIN_NAME` in `backend/.env`.

5. Start the app:

```bash
npm run dev
```

- Frontend: http://localhost:5173
- Backend: http://localhost:5000/api

## Default Login

- Email: `admin@example.com`
- Password: `Admin@12345`

The sample SQL inserts this admin password hash.

## Deployment Notes

- Build frontend with `npm run build --prefix frontend`.
- Host `frontend/dist` on a static host or behind Nginx.
- Run backend with `npm start --prefix backend` using production environment variables.
- Use managed MySQL in production and rotate `JWT_SECRET`.

See `docs/API.md` for the REST endpoint reference.
