import crypto from 'crypto';

const salt = 'taskflow-learning-salt';

export function hashPassword(password) {
  return crypto.createHash('sha256').update(`${salt}:${password}`).digest('hex');
}

export function verifyPassword(password, passwordHash) {
  return hashPassword(password) === passwordHash;
}
