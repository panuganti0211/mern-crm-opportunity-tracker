# Mini CRM Opportunity Tracker

A production-ready MERN application for tracking sales opportunities.

## Architecture

- Frontend: React + Vite + React Router + Axios + Tailwind CSS
- Backend: Node.js + Express + MongoDB + Mongoose
- Auth: JWT + bcrypt
- Validation: express-validator

## Folder structure

- `backend/` - Express API
- `frontend/` - React app

## Setup

### Backend

1. Copy `.env.example` to `.env`
2. Set `MONGODB_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN`, and `CLIENT_URL`
3. Install dependencies and start:

```bash
cd backend
npm install
npm run dev
```

### Frontend

1. Copy `.env.example` to `.env`
2. Update `VITE_API_URL` if needed
3. Install dependencies and start:

```bash
cd frontend
npm install
npm run dev
```

## API Endpoints

- `POST /api/auth/register` - register a new user
- `POST /api/auth/login` - login and receive JWT
- `GET /api/auth/me` - current authenticated user
- `GET /api/opportunities` - list opportunities
- `GET /api/opportunities/:id` - get opportunity
- `POST /api/opportunities` - create opportunity
- `PUT /api/opportunities/:id` - update opportunity
- `DELETE /api/opportunities/:id` - delete opportunity

## Deployment

- Frontend: Vercel
- Backend: Render
- Database: MongoDB Atlas

### Backend deployment notes

- Use `NODE_ENV=production`
- Set `PORT` and `MONGODB_URI`
- Set `JWT_SECRET` and `JWT_EXPIRES_IN`
- Set `CLIENT_URL` to your Vercel frontend URL

### Frontend deployment notes

- Set `VITE_API_URL` to your Render backend URL

## Postman

A collection is included in `postman_collection.json`.
