import { Request, Response, NextFunction } from 'express';
import { validationResult } from 'express-validator';
import { AppError } from '../utils/app-error.utils';
import {
  loginService,
  registerService,
  getProfileService,
  getAllUsersService,
} from '../services/auth.service';
import { AuthRequest } from '../middleware/auth.middleware';

export async function login(req: Request, res: Response, next: NextFunction) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) throw AppError(errors.array()[0].msg as string, 400);

    const { email, password } = req.body;
    const result = await loginService(email, password);

    res.cookie('token', result.token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 24 * 60 * 60 * 1000,
    });

    res.status(200).json({
      success: true,
      message: 'Login berhasil',
      data: {
        firstName: result.firstName,
        lastName: result.lastName,
        role: result.role,
      },
    });
  } catch (error) {
    next(error);
  }
}

export async function register(req: Request, res: Response, next: NextFunction) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) throw AppError(errors.array()[0].msg as string, 400);

    const { firstName, lastName, email, password, role } = req.body;
    const user = await registerService(firstName, lastName, email, password, role);

    res.status(201).json({
      success: true,
      message: 'Registrasi berhasil',
      data: user,
    });
  } catch (error) {
    next(error);
  }
}

export async function logout(req: Request, res: Response, next: NextFunction) {
  try {
    res.clearCookie('token', { httpOnly: true, sameSite: 'lax' });
    res.status(200).json({ success: true, message: 'Logout berhasil', data: {} });
  } catch (error) {
    next(error);
  }
}

export async function getProfile(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const user = await getProfileService(req.user!.id);
    res.status(200).json({ success: true, message: 'OK', data: user });
  } catch (error) {
    next(error);
  }
}

export async function getAllUsers(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const users = await getAllUsersService();
    res.status(200).json({ success: true, message: 'OK', data: users });
  } catch (error) {
    next(error);
  }
}
