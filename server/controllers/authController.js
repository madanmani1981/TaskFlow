import * as authService from '../services/authService.js';

export async function login(req, res, next) {
  try {
    const result = await authService.login(req.body.email, req.body.password);
    res.status(200).json({ message: 'Login successful', ...result });
  } catch (error) {
    next(error);
  }
}

export async function logout(req, res, next) {
  try {
    await authService.logout(req.token);
    res.status(200).json({ message: 'Logout successful' });
  } catch (error) {
    next(error);
  }
}
