import { get, run } from '../database/connection.js';

export function findUserByEmail(email) {
  return get('SELECT * FROM users WHERE email = ?', [email]);
}

export function findUserBySessionToken(token) {
  return get(
    `SELECT users.id, users.name, users.email
     FROM auth_sessions
     JOIN users ON users.id = auth_sessions.user_id
     WHERE auth_sessions.token = ?`,
    [token]
  );
}

export function createUserSession(userId, sessionToken) {
  return run('INSERT INTO auth_sessions (token, user_id) VALUES (?, ?)', [sessionToken, userId]);
}

export function deleteUserSession(sessionToken) {
  return run('DELETE FROM auth_sessions WHERE token = ?', [sessionToken]);
}
