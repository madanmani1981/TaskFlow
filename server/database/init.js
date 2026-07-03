import { run, get, all } from './connection.js';
import { hashPassword } from '../utils/password.js';

export async function initializeDatabase() {
  await run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      first_name TEXT NOT NULL DEFAULT '',
      last_name TEXT NOT NULL DEFAULT '',
      username TEXT,
      email TEXT NOT NULL UNIQUE,
      phone TEXT,
      password_hash TEXT NOT NULL,
      session_token TEXT,
      reset_token_hash TEXT,
      reset_token_expires_at TEXT,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
      ,
      updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await addColumnIfMissing('users', 'name', 'TEXT');
  await addColumnIfMissing('users', 'first_name', "TEXT NOT NULL DEFAULT ''");
  await addColumnIfMissing('users', 'last_name', "TEXT NOT NULL DEFAULT ''");
  await addColumnIfMissing('users', 'username', 'TEXT');
  await addColumnIfMissing('users', 'phone', 'TEXT');
  await addColumnIfMissing('users', 'reset_token_hash', 'TEXT');
  await addColumnIfMissing('users', 'reset_token_expires_at', 'TEXT');
  await addColumnIfMissing('users', 'updated_at', 'TEXT');

  await run(`
    CREATE UNIQUE INDEX IF NOT EXISTS idx_users_email_unique
    ON users(LOWER(email))
  `);

  await run(`
    CREATE UNIQUE INDEX IF NOT EXISTS idx_users_username_unique
    ON users(LOWER(username))
    WHERE username IS NOT NULL AND username != ''
  `);

  await run(`
    UPDATE users
    SET
      first_name = CASE WHEN first_name = '' AND name IS NOT NULL THEN TRIM(SUBSTR(name, 1, INSTR(name || ' ', ' ') - 1)) ELSE first_name END,
      last_name = CASE WHEN last_name = '' AND name IS NOT NULL THEN TRIM(SUBSTR(name, INSTR(name || ' ', ' ') + 1)) ELSE last_name END,
      username = CASE WHEN username IS NULL OR username = '' THEN LOWER(REPLACE(SUBSTR(email, 1, INSTR(email, '@') - 1), '.', '')) ELSE username END,
      updated_at = CASE WHEN updated_at IS NULL THEN CURRENT_TIMESTAMP ELSE updated_at END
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
    firstName: process.env.DEFAULT_USER_FIRST_NAME || 'TaskFlow',
    lastName: process.env.DEFAULT_USER_LAST_NAME || 'User',
    username: process.env.DEFAULT_USERNAME || 'taskflowuser',
    email: process.env.DEFAULT_USER_EMAIL || 'user@example.com',
    phone: process.env.DEFAULT_USER_PHONE || '',
    password: process.env.DEFAULT_USER_PASSWORD || 'Password123'
  };

  const existingUser = await get('SELECT id FROM users WHERE email = ?', [defaultUser.email]);
  if (!existingUser) {
    await run(
      `INSERT INTO users (name, first_name, last_name, username, email, phone, password_hash, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)`,
      [
        `${defaultUser.firstName} ${defaultUser.lastName}`.trim(),
        defaultUser.firstName,
        defaultUser.lastName,
        defaultUser.username,
        defaultUser.email,
        defaultUser.phone,
        hashPassword(defaultUser.password)
      ]
    );
  } else {
    await run(
      `UPDATE users
       SET
         first_name = CASE WHEN first_name = '' THEN ? ELSE first_name END,
         last_name = CASE WHEN last_name = '' THEN ? ELSE last_name END,
         username = CASE WHEN username IS NULL OR username = '' THEN ? ELSE username END,
         phone = CASE WHEN phone IS NULL THEN ? ELSE phone END,
         updated_at = CURRENT_TIMESTAMP
       WHERE id = ?`,
      [defaultUser.firstName, defaultUser.lastName, defaultUser.username, defaultUser.phone, existingUser.id]
    );
  }
}

async function addColumnIfMissing(tableName, columnName, definition) {
  const columns = await all(`PRAGMA table_info(${tableName})`);
  const exists = columns.some((column) => column.name === columnName);

  if (!exists) {
    await run(`ALTER TABLE ${tableName} ADD COLUMN ${columnName} ${definition}`);
  }
}
