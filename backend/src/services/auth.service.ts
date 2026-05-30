import prisma from '../configs/pool-connection.config';
import bcrypt from 'bcrypt';
import { AppError } from '../utils/app-error.utils';
import { createToken } from '../utils/jwt.utils';
import { JWT_TOKEN_SECRET_KEY } from '../configs/dotenv.config';

export async function loginService(email: string, password: string) {
  const user = await prisma.user.findFirst({ where: { email, deletedAt: null } });
  if (!user) throw AppError('Email atau password salah', 401);

  const isValid = await bcrypt.compare(password, user.password);
  if (!isValid) throw AppError('Email atau password salah', 401);

  const token = createToken(
    { id: user.id, role: user.role },
    JWT_TOKEN_SECRET_KEY as string,
    { expiresIn: '1d' },
  );

  return {
    token,
    firstName: user.firstName,
    lastName: user.lastName,
    role: user.role,
  };
}

export async function registerService(
  firstName: string,
  lastName: string,
  email: string,
  password: string,
  role: 'SUPER_ADMIN' | 'CASHIER',
) {
  const existing = await prisma.user.findFirst({ where: { email } });
  if (existing) throw AppError('Email sudah terdaftar', 409);

  const hashed = await bcrypt.hash(password, 10);

  const user = await prisma.user.create({
    data: { firstName, lastName, email, password: hashed, role },
    select: { id: true, firstName: true, lastName: true, email: true, role: true },
  });

  return user;
}

export async function getProfileService(id: string) {
  const user = await prisma.user.findFirst({
    where: { id, deletedAt: null },
    select: { id: true, firstName: true, lastName: true, email: true, role: true, createdAt: true },
  });
  if (!user) throw AppError('User tidak ditemukan', 404);
  return user;
}

export async function getAllUsersService() {
  return prisma.user.findMany({
    where: { deletedAt: null },
    select: { id: true, firstName: true, lastName: true, email: true, role: true, createdAt: true },
    orderBy: { createdAt: 'desc' },
  });
}
