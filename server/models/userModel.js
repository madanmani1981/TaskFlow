import { get, run } from '../database/connection.js';

const userColumns = `
  id,
  first_name AS firstName,
  last_name AS lastName,
  username,
  email,
  phone,
  password_hash AS passwordHash,
  reset_token_hash AS resetTokenHash,
  reset_token_expires_at AS resetTokenExpiresAt,
  created_at AS createdAt,
  updated_at AS updatedAt
`;

export function findUserByEmail(email) {
  return get(`SELECT ${userColumns} FROM users WHERE LOWER(email) = LOWER(?)`, [email]);
}

export function findUserByUsername(username) {
  return get(`SELECT ${userColumns} FROM users WHERE LOWER(username) = LOWER(?)`, [username]);
}

export function findUserByLogin(login) {
  return get(`SELECT ${userColumns} FROM users WHERE LOWER(email) = LOWER(?) OR LOWER(username) = LOWER(?)`, [
    login,
    login
  ]);
}

export function findUserById(userId) {
  return get(`SELECT ${userColumns} FROM users WHERE id = ?`, [userId]);
}

export function createUser(user) {
  return run(
    `INSERT INTO users (name, first_name, last_name, username, email, phone, password_hash, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)`,
    [
      `${user.firstName} ${user.lastName}`.trim(),
      user.firstName,
      user.lastName,
      user.username,
      user.email,
      user.phone,
      user.passwordHash
    ]
  );
}

export function saveResetToken(userId, resetTokenHash, expiresAt) {
  return run(
    `UPDATE users
     SET reset_token_hash = ?, reset_token_expires_at = ?, updated_at = CURRENT_TIMESTAMP
     WHERE id = ?`,
    [resetTokenHash, expiresAt, userId]
  );
}

export function findUserByResetToken(resetTokenHash) {
  return get(`SELECT ${userColumns} FROM users WHERE reset_token_hash = ?`, [resetTokenHash]);
}

export function updateUserPassword(userId, passwordHash) {
  return run(
    `UPDATE users
     SET password_hash = ?, reset_token_hash = NULL, reset_token_expires_at = NULL, updated_at = CURRENT_TIMESTAMP
     WHERE id = ?`,
    [passwordHash, userId]
  );
}
