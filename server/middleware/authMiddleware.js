import { findUserById } from '../models/userModel.js';
import { HttpError } from '../utils/httpError.js';
import { verifyJwt } from '../utils/token.js';

export async function requireAuth(req, res, next) {
  try {
    const header = req.headers.authorization || '';
    const token = header.startsWith('Bearer ') ? header.slice(7) : null;

    if (!token) {
      throw new HttpError(401, 'Authentication token is required');
    }

    const payload = verifyJwt(token);

    if (!payload?.sub) {
      throw new HttpError(401, 'Invalid or expired authentication token');
    }

    const user = await findUserById(payload.sub);
    if (!user) {
      throw new HttpError(401, 'Invalid or expired authentication token');
    }

    req.user = {
      id: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
      username: user.username,
      email: user.email
    };
    req.token = token;
    next();
  } catch (error) {
    next(error);
  }
}
