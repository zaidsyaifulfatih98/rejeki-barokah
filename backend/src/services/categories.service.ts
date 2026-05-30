import prisma from '../configs/pool-connection.config';
import { AppError } from '../utils/app-error.utils';

export async function getAllCategoriesService() {
  return prisma.category.findMany({
    where: { deletedAt: null },
    include: { _count: { select: { products: true } } },
    orderBy: { name: 'asc' },
  });
}

export async function createCategoryService(name: string) {
  const existing = await prisma.category.findFirst({ where: { name, deletedAt: null } });
  if (existing) throw AppError('Kategori sudah ada', 409);
  return prisma.category.create({ data: { name } });
}

export async function updateCategoryService(id: string, name: string) {
  const category = await prisma.category.findFirst({ where: { id, deletedAt: null } });
  if (!category) throw AppError('Kategori tidak ditemukan', 404);
  return prisma.category.update({ where: { id }, data: { name } });
}

export async function deleteCategoryService(id: string) {
  const category = await prisma.category.findFirst({ where: { id, deletedAt: null } });
  if (!category) throw AppError('Kategori tidak ditemukan', 404);
  await prisma.category.update({ where: { id }, data: { deletedAt: new Date() } });
}
