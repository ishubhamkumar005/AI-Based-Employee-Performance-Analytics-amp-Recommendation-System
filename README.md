# AI-Based Employee Performance Analytics & Recommendation System

## Overview
This is a full-stack MERN application that analyzes employee performance data and provides AI-powered recommendations using an external AI API (OpenRouter).

## Features
- HR/Admin authentication (JWT + bcrypt).
- Add and manage employee details (Name, Email, Department, Skills, Performance Score, Experience).
- Search employees by department.
- Generate AI-based recommendations for promotions and training using OpenRouter.
- Secure API endpoints.
- Premium, dynamic UI with Vanilla CSS.

## Setup Instructions

### Prerequisites
- Node.js installed
- MongoDB instance (Atlas or local)

### Backend Setup
1. Navigate to `backend` folder: `cd backend`
2. Install dependencies: `npm install`
3. Configure `.env` file in the `backend` folder with:
   - `PORT=5000`
   - `MONGO_URI=<your_mongodb_connection_string>`
   - `JWT_SECRET=<your_jwt_secret>`
   - `OPENROUTER_API_KEY=<your_openrouter_api_key>`
4. Start backend server: `npm start` (or `node server.js`)

### Frontend Setup
1. Navigate to `frontend` folder: `cd frontend`
2. Install dependencies: `npm install`
3. Start frontend dev server: `npm run dev`

## API Endpoints

### Authentication
- `POST /api/auth/register`
- `POST /api/auth/login`

### Employees
- `POST /api/employees` (Protected)
- `GET /api/employees` (Protected)
- `GET /api/employees/search?department=...` (Protected)

### AI
- `POST /api/ai/recommend` (Protected)

## Deployment
- Backend and Frontend can be deployed to platforms like Render. Ensure environment variables are configured in the Render dashboard.

## Code Quality & Documentation
- Follows MVC architecture on the backend.
- Reusable React components on the frontend.
- Clean commit history and organized repository structure.
