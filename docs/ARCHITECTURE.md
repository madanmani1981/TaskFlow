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

Authentication includes registration, login, forgot password, reset password, profile lookup, protected routes, and logout. Passwords are hashed with Node's `crypto.scryptSync`. Login returns a signed JWT-style bearer token, and protected requests send that token in the `Authorization` header.
