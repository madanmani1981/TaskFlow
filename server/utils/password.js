import crypto from 'crypto';

const keyLength = 64;

export function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, keyLength).toString('hex');
  return `${salt}:${hash}`;
}

export function verifyPassword(password, passwordHash) {
  const [salt, storedHash] = String(passwordHash || '').split(':');

  if (!salt || !storedHash) {
    const legacyHash = crypto.createHash('sha256').update(`taskflow-learning-salt:${password}`).digest('hex');
    return legacyHash === passwordHash;
  }

  const calculatedHash = crypto.scryptSync(password, salt, keyLength);
  const originalHash = Buffer.from(storedHash, 'hex');

  return originalHash.length === calculatedHash.length && crypto.timingSafeEqual(originalHash, calculatedHash);
}
