# Task Manager

A full-stack task management application with React frontend and Express backend.

## Features

- User authentication with JWT
- Task management (create, read, update, delete)
- Role-based access control
- Admin user management
- Real-time notifications with toast messages

## Setup

### Backend
```bash
npm run dev        # Start development server
npm start          # Start production server
npm run seed       # Seed database with sample data
```

### Frontend
```bash
npm run client     # Start Vite development server
npm run client:build  # Build for production
npm run client:preview # Preview production build
```

## API Endpoints

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/tasks` - Get all tasks
- `POST /api/tasks` - Create task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task
- `GET /api/users` - Get all users (admin only)

## Tech Stack

**Frontend:**
- React 18
- React Router v6
- Tailwind CSS
- Axios
- React Hot Toast

**Backend:**
- Express.js
- MongoDB
- Mongoose
- JWT for authentication
- bcryptjs for password hashing
