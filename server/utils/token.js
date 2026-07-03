import crypto from 'crypto';

function base64Url(value) {
  return Buffer.from(value).toString('base64url');
}

function signingSecret() {
  return process.env.JWT_SECRET || 'taskflow-development-secret-change-me';
}

function secondsFromDuration(duration) {
  const match = String(duration || '2h').match(/^(\d+)(m|h|d)$/);

  if (!match) {
    return 7200;
  }

  const amount = Number(match[1]);
  const multipliers = { m: 60, h: 3600, d: 86400 };
  return amount * multipliers[match[2]];
}

export function signJwt(payload, expiresIn = process.env.JWT_EXPIRES_IN || '2h') {
  const header = { alg: 'HS256', typ: 'JWT' };
  const now = Math.floor(Date.now() / 1000);
  const body = {
    ...payload,
    iat: now,
    exp: now + secondsFromDuration(expiresIn)
  };

  const unsignedToken = `${base64Url(JSON.stringify(header))}.${base64Url(JSON.stringify(body))}`;
  const signature = crypto.createHmac('sha256', signingSecret()).update(unsignedToken).digest('base64url');

  return `${unsignedToken}.${signature}`;
}

export function verifyJwt(token) {
  const [header, payload, signature] = String(token || '').split('.');

  if (!header || !payload || !signature) {
    return null;
  }

  const unsignedToken = `${header}.${payload}`;
  const expectedSignature = crypto.createHmac('sha256', signingSecret()).update(unsignedToken).digest('base64url');

  if (
    signature.length !== expectedSignature.length ||
    !crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expectedSignature))
  ) {
    return null;
  }

  let decoded;

  try {
    decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
  } catch {
    return null;
  }

  if (!decoded.exp || decoded.exp < Math.floor(Date.now() / 1000)) {
    return null;
  }

  return decoded;
}

export function createResetToken() {
  return crypto.randomBytes(32).toString('hex');
}

export function hashResetToken(token) {
  return crypto.createHash('sha256').update(token).digest('hex');
}
