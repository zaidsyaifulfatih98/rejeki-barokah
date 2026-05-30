import prisma from '../configs/pool-connection.config';
import { AppError } from '../utils/app-error.utils';

export async function getAllProductsService(categoryId?: string, search?: string) {
  return prisma.product.findMany({
    where: {
      deletedAt: null,
      ...(categoryId ? { categoryId } : {}),
      ...(search ? { name: { contains: search, mode: 'insensitive' } } : {}),
    },
    include: {
      categories: { select: { id: true, name: true } },
      productImages: { select: { id: true, url: true } },
    },
    orderBy: { createdAt: 'desc' },
  });
}

export async function getProductByIdService(id: string) {
  const product = await prisma.product.findFirst({
    where: { id, deletedAt: null },
    include: {
      categories: { select: { id: true, name: true } },
      productImages: { select: { id: true, url: true } },
    },
  });
  if (!product) throw AppError('Produk tidak ditemukan', 404);
  return product;
}

export async function createProductService(data: {
  name: string;
  price: number;
  categoryId: string;
  imageUrl?: string;
}) {
  const category = await prisma.category.findFirst({ where: { id: data.categoryId, deletedAt: null } });
  if (!category) throw AppError('Kategori tidak ditemukan', 404);

  return prisma.product.create({
    data: {
      name: data.name,
      price: data.price,
      categoryId: data.categoryId,
      isAvailable: true,
      ...(data.imageUrl
        ? { productImages: { create: { url: data.imageUrl } } }
        : {}),
    },
    include: {
      categories: { select: { id: true, name: true } },
      productImages: { select: { id: true, url: true } },
    },
  });
}

export async function updateProductService(
  id: string,
  data: Partial<{ name: string; price: number; categoryId: string; isAvailable: boolean }>,
) {
  const product = await prisma.product.findFirst({ where: { id, deletedAt: null } });
  if (!product) throw AppError('Produk tidak ditemukan', 404);

  return prisma.product.update({
    where: { id },
    data,
    include: {
      categories: { select: { id: true, name: true } },
      productImages: { select: { id: true, url: true } },
    },
  });
}

export async function deleteProductService(id: string) {
  const product = await prisma.product.findFirst({ where: { id, deletedAt: null } });
  if (!product) throw AppError('Produk tidak ditemukan', 404);

  await prisma.product.update({
    where: { id },
    data: { deletedAt: new Date() },
  });
}
