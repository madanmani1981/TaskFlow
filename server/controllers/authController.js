import * as authService from '../services/authService.js';

export async function register(req, res, next) {
  try {
    const user = await authService.register(req.body);
    res.status(201).json({ message: 'Registration successful', user });
  } catch (error) {
    next(error);
  }
}

export async function login(req, res, next) {
  try {
    const result = await authService.login(req.body.loginId, req.body.password);
    res.status(200).json({ message: 'Login successful', ...result });
  } catch (error) {
    next(error);
  }
}

export async function logout(req, res, next) {
  try {
    res.status(200).json({ message: 'Logout successful' });
  } catch (error) {
    next(error);
  }
}

export async function forgotPassword(req, res, next) {
  try {
    const result = await authService.forgotPassword(req.body.email);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
}

export async function resetPassword(req, res, next) {
  try {
    await authService.resetPassword(req.body.token, req.body.password, req.body.confirmPassword);
    res.status(200).json({ message: 'Password reset successful' });
  } catch (error) {
    next(error);
  }
}

export async function profile(req, res, next) {
  try {
    const user = await authService.getProfile(req.user.id);
    res.status(200).json({ user });
  } catch (error) {
    next(error);
  }
}
