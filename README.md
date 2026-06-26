# Project Management Portal

A simple full-stack task management portal built as an o2h assessment project.

## Features
- View tasks on a dashboard
- Create new tasks
- Mark tasks as completed
- Delete tasks
- Filter tasks by status
- Responsive layout for mobile and desktop

## Tech Stack
- Frontend: React, Axios, CSS
- Backend: Node.js, Express, SQLite

## Setup

### Backend
```bash
cd backend
npm install
npm start
```

### Frontend
```bash
cd frontend
npm install
npm start
```

The frontend expects the backend to be running at http://localhost:5000.

## API Endpoints
- GET /tasks
- POST /tasks
- PUT /tasks/:id
- DELETE /tasks/:id

## Assumptions
- SQLite is used for local persistence.
- Task statuses supported are Pending, In Progress, and Completed.
- The assessment scope focuses on core CRUD operations and UI interactions.
