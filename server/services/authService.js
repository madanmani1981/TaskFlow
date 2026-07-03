import {
  createUser,
  findUserByEmail,
  findUserById,
  findUserByLogin,
  findUserByResetToken,
  findUserByUsername,
  saveResetToken,
  updateUserPassword
} from '../models/userModel.js';
import { hashPassword, verifyPassword } from '../utils/password.js';
import { HttpError } from '../utils/httpError.js';
import { createResetToken, hashResetToken, signJwt } from '../utils/token.js';
import { isStrongPassword, isValidEmail, normalizeEmail, normalizeUsername } from '../utils/validation.js';

function publicUser(user) {
  return {
    id: user.id,
    firstName: user.firstName,
    lastName: user.lastName,
    username: user.username,
    email: user.email,
    phone: user.phone,
    createdAt: user.createdAt
  };
}

export async function register(payload) {
  const errors = [];
  const user = {
    firstName: String(payload.firstName || '').trim(),
    lastName: String(payload.lastName || '').trim(),
    email: normalizeEmail(payload.email),
    username: normalizeUsername(payload.username),
    phone: String(payload.phone || '').trim(),
    password: String(payload.password || ''),
    confirmPassword: String(payload.confirmPassword || ''),
    acceptedTerms: Boolean(payload.acceptedTerms)
  };

  if (!user.firstName) errors.push('First name is required');
  if (!user.lastName) errors.push('Last name is required');
  if (!user.email) errors.push('Email is required');
  if (user.email && !isValidEmail(user.email)) errors.push('Enter a valid email address');
  if (!user.username) errors.push('Username is required');
  if (!user.password) errors.push('Password is required');
  if (user.password && !isStrongPassword(user.password)) {
    errors.push('Password must be at least 8 characters and include uppercase, lowercase, and a number');
  }
  if (user.password !== user.confirmPassword) errors.push('Passwords do not match');
  if (!user.acceptedTerms) errors.push('Terms and conditions must be accepted');

  if (errors.length > 0) {
    throw new HttpError(400, 'Registration validation failed', errors);
  }

  if (await findUserByEmail(user.email)) {
    throw new HttpError(409, 'Email already exists');
  }

  if (await findUserByUsername(user.username)) {
    throw new HttpError(409, 'Username already exists');
  }

  const result = await createUser({
    ...user,
    passwordHash: hashPassword(user.password)
  });
  const createdUser = await findUserById(result.id);

  return publicUser(createdUser);
}

export async function login(loginId, password) {
  if (!loginId || !password) {
    throw new HttpError(400, 'Username/email and password are required');
  }

  const user = await findUserByLogin(String(loginId).trim());

  if (!user || !verifyPassword(password, user.passwordHash)) {
    throw new HttpError(401, 'Invalid credentials');
  }

  const token = signJwt({ sub: user.id, username: user.username, email: user.email });

  return {
    token,
    expiresIn: process.env.JWT_EXPIRES_IN || '2h',
    user: publicUser(user)
  };
}

export async function forgotPassword(email) {
  if (!email || !isValidEmail(email)) {
    throw new HttpError(400, 'Enter a valid email address');
  }

  const user = await findUserByEmail(normalizeEmail(email));

  if (!user) {
    throw new HttpError(404, 'Email address was not found');
  }

  const resetToken = createResetToken();
  const expiresAt = new Date(Date.now() + 30 * 60 * 1000).toISOString();

  await saveResetToken(user.id, hashResetToken(resetToken), expiresAt);

  return {
    message: 'Password reset email sent',
    resetToken,
    resetUrl: `/reset-password?token=${resetToken}`,
    expiresAt
  };
}

export async function resetPassword(token, password, confirmPassword) {
  const errors = [];

  if (!token) errors.push('Reset token is required');
  if (!password) errors.push('New password is required');
  if (password && !isStrongPassword(password)) {
    errors.push('Password must be at least 8 characters and include uppercase, lowercase, and a number');
  }
  if (password !== confirmPassword) errors.push('Passwords do not match');

  if (errors.length > 0) {
    throw new HttpError(400, 'Reset password validation failed', errors);
  }

  const user = await findUserByResetToken(hashResetToken(token));

  if (!user) {
    throw new HttpError(400, 'Invalid reset token');
  }

  if (!user.resetTokenExpiresAt || new Date(user.resetTokenExpiresAt).getTime() < Date.now()) {
    throw new HttpError(400, 'Reset token has expired');
  }

  await updateUserPassword(user.id, hashPassword(password));
}

export async function getProfile(userId) {
  const user = await findUserById(userId);

  if (!user) {
    throw new HttpError(404, 'User not found');
  }

  return publicUser(user);
}
