import { Request, Response, NextFunction } from 'express';
import { AppError } from '../utils/app-error.utils';
import {
  getAllCategoriesService,
  createCategoryService,
  updateCategoryService,
  deleteCategoryService,
} from '../services/categories.service';

export async function getAllCategories(req: Request, res: Response, next: NextFunction) {
  try {
    const categories = await getAllCategoriesService();
    res.status(200).json({ success: true, message: 'OK', data: categories });
  } catch (error) {
    next(error);
  }
}

export async function createCategory(req: Request, res: Response, next: NextFunction) {
  try {
    const { name } = req.body;
    if (!name) throw AppError('Nama kategori wajib diisi', 400);
    const category = await createCategoryService(name);
    res.status(201).json({ success: true, message: 'Kategori berhasil dibuat', data: category });
  } catch (error) {
    next(error);
  }
}

export async function updateCategory(req: Request, res: Response, next: NextFunction) {
  try {
    const { name } = req.body;
    if (!name) throw AppError('Nama kategori wajib diisi', 400);
    const category = await updateCategoryService(req.params['id'] as string, name);
    res.status(200).json({ success: true, message: 'Kategori berhasil diperbarui', data: category });
  } catch (error) {
    next(error);
  }
}

export async function deleteCategory(req: Request, res: Response, next: NextFunction) {
  try {
    await deleteCategoryService(req.params['id'] as string);
    res.status(200).json({ success: true, message: 'Kategori berhasil dihapus', data: {} });
  } catch (error) {
    next(error);
  }
}
