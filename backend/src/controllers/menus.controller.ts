import { Request, Response, NextFunction } from 'express';
import { AppError } from '../utils/app-error.utils';
import {
  getAllProductsService,
  getProductByIdService,
  createProductService,
  updateProductService,
  deleteProductService,
} from '../services/menus.service';
import { MulterRequest } from '../middleware/upload.middleware';

export async function getAllProducts(req: Request, res: Response, next: NextFunction) {
  try {
    const { categoryId, search } = req.query as { categoryId?: string; search?: string };
    const products = await getAllProductsService(categoryId, search);
    res.status(200).json({ success: true, message: 'OK', data: products });
  } catch (error) {
    next(error);
  }
}

export async function getProductById(req: Request, res: Response, next: NextFunction) {
  try {
    const product = await getProductByIdService(req.params['id'] as string);
    res.status(200).json({ success: true, message: 'OK', data: product });
  } catch (error) {
    next(error);
  }
}

export async function createProduct(req: MulterRequest, res: Response, next: NextFunction) {
  try {
    const { name, price, categoryId } = req.body;
    if (!name || !price || !categoryId) throw AppError('name, price, dan categoryId wajib diisi', 400);

    const imageUrl = req.file?.path ?? undefined;
    const product = await createProductService({ name, price: Number(price), categoryId, imageUrl });
    res.status(201).json({ success: true, message: 'Produk berhasil dibuat', data: product });
  } catch (error) {
    next(error);
  }
}

export async function updateProduct(req: Request, res: Response, next: NextFunction) {
  try {
    const { name, price, categoryId, isAvailable } = req.body;
    const product = await updateProductService(req.params['id'] as string, {
      ...(name !== undefined ? { name } : {}),
      ...(price !== undefined ? { price: Number(price) } : {}),
      ...(categoryId !== undefined ? { categoryId } : {}),
      ...(isAvailable !== undefined ? { isAvailable: isAvailable === 'true' || isAvailable === true } : {}),
    });
    res.status(200).json({ success: true, message: 'Produk berhasil diperbarui', data: product });
  } catch (error) {
    next(error);
  }
}

export async function deleteProduct(req: Request, res: Response, next: NextFunction) {
  try {
    await deleteProductService(req.params['id'] as string);
    res.status(200).json({ success: true, message: 'Produk berhasil dihapus', data: {} });
  } catch (error) {
    next(error);
  }
}
