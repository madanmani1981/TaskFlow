export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || '').trim());
}

export function getPasswordScore(password) {
  const value = String(password || '');
  let score = 0;

  if (value.length >= 8) score += 1;
  if (/[A-Z]/.test(value)) score += 1;
  if (/[a-z]/.test(value)) score += 1;
  if (/\d/.test(value)) score += 1;
  if (/[^A-Za-z0-9]/.test(value)) score += 1;

  return score;
}

export function getPasswordStrength(password) {
  const score = getPasswordScore(password);

  if (score <= 2) return { label: 'Weak', score, tone: 'weak' };
  if (score <= 4) return { label: 'Good', score, tone: 'good' };
  return { label: 'Strong', score, tone: 'strong' };
}

export function isStrongPassword(password) {
  return getPasswordScore(password) >= 4 && String(password || '').length >= 8;
}

export function decodeJwt(token) {
  try {
    const payload = token.split('.')[1];
    return JSON.parse(atob(payload.replace(/-/g, '+').replace(/_/g, '/')));
  } catch {
    return null;
  }
}
