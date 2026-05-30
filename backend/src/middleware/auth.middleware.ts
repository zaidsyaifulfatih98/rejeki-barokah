import { Request, Response, NextFunction } from 'express';
import { verifyToken } from '../utils/jwt.utils';
import { JWT_TOKEN_SECRET_KEY } from '../configs/dotenv.config';
import { AppError } from '../utils/app-error.utils';

export interface AuthRequest extends Request {
  user?: {
    id: string;
    role: string;
  };
}

export function authenticate(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const token = req.cookies?.token;
    if (!token) throw AppError('Unauthorized: no token provided', 401);

    const payload = verifyToken(token, JWT_TOKEN_SECRET_KEY as string) as {
      id: string;
      role: string;
    };

    req.user = payload;
    next();
  } catch {
    next(AppError('Unauthorized: invalid or expired token', 401));
  }
}

export function requireAdmin(req: AuthRequest, res: Response, next: NextFunction) {
  if (req.user?.role !== 'SUPER_ADMIN') {
    return next(AppError('Forbidden: admin access required', 403));
  }
  next();
}
