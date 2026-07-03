# TaskFlow

TaskFlow is a learning-focused task management application built with a real-world client/server structure. It includes complete authentication, task management, validation, and deployment configuration.

## Tech Stack

- Frontend: React, Vite, JavaScript, CSS
- Backend: Node.js, Express
- Database: SQLite

## Folder Structure

```text
/
  client/
    src/
      assets/
      components/
      pages/
      services/
      hooks/
      utils/
      styles/
      App.jsx
      main.jsx
  server/
    controllers/
    routes/
    middleware/
    services/
    models/
    database/
    utils/
    app.js
    server.js
  docs/
  README.md
```

## Installation

Install the backend, frontend, and root development dependencies:

```bash
npm install
npm run install:all
```

Create environment files:

```bash
copy server\.env.example server\.env
copy client\.env.example client\.env
```

On macOS/Linux, use `cp` instead of `copy`.

## Run Locally

Start both apps:

```bash
npm run dev
```

Or start them separately:

```bash
npm run dev:server
npm run dev:client
```

Default URLs:

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5000`
- Health check: `http://localhost:5000/health`

## Default Credentials

The database creates one user from environment variables when it starts for the first time:

- Email: `DEFAULT_USER_EMAIL`
- Password: `DEFAULT_USER_PASSWORD`

Authentication uses a signed JWT-style bearer token and hashed passwords. Forgot-password flow generates a local development reset token instead of sending email.

## API Documentation

All task APIs require an `Authorization: Bearer <token>` header. Get a token from `POST /auth/login`.

### Auth

#### POST `/auth/register`

Request:

```json
{
  "firstName": "TaskFlow",
  "lastName": "User",
  "email": "user@example.com",
  "username": "taskflowuser",
  "phone": "9999999999",
  "password": "Password123",
  "confirmPassword": "Password123",
  "acceptedTerms": true
}
```

#### POST `/auth/login`

Request:

```json
{
  "loginId": "user@example.com",
  "password": "Password123",
  "rememberMe": true
}
```

Response `200`:

```json
{
  "message": "Login successful",
  "token": "generated-token",
  "user": {
    "id": 1,
    "name": "TaskFlow User",
    "email": "user@example.com"
  }
}
```

#### POST `/auth/logout`

Response `200`:

```json
{
  "message": "Logout successful"
}
```

#### POST `/auth/forgot-password`

Request:

```json
{
  "email": "user@example.com"
}
```

For local development, the response includes a reset token.

#### POST `/auth/reset-password`

Request:

```json
{
  "token": "reset-token",
  "password": "NewPassword123",
  "confirmPassword": "NewPassword123"
}
```

#### GET `/auth/me`

Returns the authenticated user's profile.

### Tasks

#### GET `/tasks`

Query parameters:

- `search`: searches title and description
- `status`: `Pending`, `In Progress`, `Completed`
- `priority`: `Low`, `Medium`, `High`

Response `200`:

```json
{
  "tasks": [],
  "summary": {
    "total": 0,
    "pending": 0,
    "completed": 0,
    "highPriority": 0
  }
}
```

#### GET `/tasks/:id`

Returns one task owned by the logged-in user.

#### POST `/tasks`

Request:

```json
{
  "title": "Prepare regression checklist",
  "description": "Cover login, dashboard, filters, and delete flows.",
  "priority": "High",
  "status": "Pending",
  "dueDate": "2026-08-20"
}
```

Validation rules:

- Title is required.
- Description can be at most 500 characters.
- Due date cannot be in the past.
- Task titles must be unique per user, case-insensitively.
- Priority must be `Low`, `Medium`, or `High`.
- Status must be `Pending`, `In Progress`, or `Completed`.

#### PUT `/tasks/:id`

Updates a task. Duplicate title checks ignore the current task.

#### DELETE `/tasks/:id`

Deletes a task.

## Deployment

### Frontend: Vercel

1. Import the repository into Vercel.
2. Set the project root to `client`.
3. Build command: `npm run build`.
4. Output directory: `dist`.
5. Add environment variable:
   - `VITE_API_BASE_URL=https://your-render-service.onrender.com`

### Backend: Render

1. Create a Render Web Service.
2. Set the project root to `server`.
3. Build command: `npm install`.
4. Start command: `npm start`.
5. Add environment variables:
   - `PORT=10000`
   - `NODE_ENV=production`
   - `CLIENT_ORIGIN=https://your-vercel-app.vercel.app`
   - `DB_FILE=./database/taskflow.sqlite`
   - `JWT_SECRET=replace-with-a-long-random-secret`
   - `JWT_EXPIRES_IN=2h`

Render disks are recommended if you want SQLite data to persist after redeploys.

## Application Notes

- The backend follows an MVC-style structure with routes, controllers, services, models, middleware, and database utilities.
- Task validation is enforced on the backend and supported by frontend form constraints.
- SQLite is used for local persistence.
- The frontend can be deployed to Vercel and the backend can be deployed to Render.
