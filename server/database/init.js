import { run, get } from './connection.js';
import { hashPassword } from '../utils/password.js';

export async function initializeDatabase() {
  await run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      session_token TEXT,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await run(`
    CREATE TABLE IF NOT EXISTS tasks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      title TEXT NOT NULL,
      description TEXT NOT NULL DEFAULT '',
      priority TEXT NOT NULL CHECK(priority IN ('Low', 'Medium', 'High')),
      status TEXT NOT NULL CHECK(status IN ('Pending', 'In Progress', 'Completed')),
      due_date TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY(user_id) REFERENCES users(id)
    )
  `);

  await run(`
    CREATE TABLE IF NOT EXISTS auth_sessions (
      token TEXT PRIMARY KEY,
      user_id INTEGER NOT NULL,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY(user_id) REFERENCES users(id)
    )
  `);

  await run(`
    CREATE UNIQUE INDEX IF NOT EXISTS idx_tasks_user_title_unique
    ON tasks(user_id, LOWER(title))
  `);

  const defaultUser = {
    name: process.env.DEFAULT_USER_NAME || 'TaskFlow User',
    email: process.env.DEFAULT_USER_EMAIL || 'user@example.com',
    password: process.env.DEFAULT_USER_PASSWORD || 'Password123'
  };

  const existingUser = await get('SELECT id FROM users WHERE email = ?', [defaultUser.email]);
  if (!existingUser) {
    await run(
      'INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)',
      [defaultUser.name, defaultUser.email, hashPassword(defaultUser.password)]
    );
  }
}
