import crypto from 'crypto';
import { createUserSession, deleteUserSession, findUserByEmail } from '../models/userModel.js';
import { verifyPassword } from '../utils/password.js';
import { HttpError } from '../utils/httpError.js';

export async function login(email, password) {
  if (!email || !password) {
    throw new HttpError(400, 'Email and password are required');
  }

  const user = await findUserByEmail(email.trim().toLowerCase());
  if (!user || !verifyPassword(password, user.password_hash)) {
    throw new HttpError(401, 'Invalid email or password');
  }

  const token = crypto.randomBytes(32).toString('hex');
  await createUserSession(user.id, token);

  return {
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email
    }
  };
}

export async function logout(token) {
  await deleteUserSession(token);
}
