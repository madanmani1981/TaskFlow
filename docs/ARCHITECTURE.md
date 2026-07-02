# TaskFlow Architecture

TaskFlow is split into a React frontend and an Express backend.

## Client

The client is a Vite React application organized by responsibility:

- `components`: reusable UI building blocks.
- `pages`: route-level screens.
- `services`: API access functions.
- `hooks`: shared React hooks and context.
- `utils`: small reusable helpers.
- `styles`: global CSS.

## Server

The server uses an MVC-style structure:

- `routes`: HTTP endpoint definitions.
- `controllers`: request and response handling.
- `services`: business logic and validation.
- `models`: SQLite query functions.
- `middleware`: authentication, not found, and error handling.
- `database`: connection and schema initialization.
- `utils`: shared helpers.

## Data Model

SQLite stores users, auth sessions, and tasks. Task titles are unique per user in a case-insensitive way.

## Authentication

Authentication is intentionally simple. A user logs in with email and password, the server creates a random session token, and protected requests send that token in the `Authorization` header.
