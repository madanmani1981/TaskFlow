import { findUserBySessionToken } from '../models/userModel.js';
import { HttpError } from '../utils/httpError.js';

export async function requireAuth(req, res, next) {
  try {
    const header = req.headers.authorization || '';
    const token = header.startsWith('Bearer ') ? header.slice(7) : null;

    if (!token) {
      throw new HttpError(401, 'Authentication token is required');
    }

    const user = await findUserBySessionToken(token);
    if (!user) {
      throw new HttpError(401, 'Invalid or expired authentication token');
    }

    req.user = user;
    req.token = token;
    next();
  } catch (error) {
    next(error);
  }
}
