import { Router } from 'express';
import {
  getAllCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} from '../controllers/categories.controller';
import { authenticate, requireAdmin } from '../middleware/auth.middleware';

const categoriesRouter = Router();

categoriesRouter.get('/', authenticate, getAllCategories);
categoriesRouter.post('/', authenticate, requireAdmin, createCategory);
categoriesRouter.patch('/:id', authenticate, requireAdmin, updateCategory);
categoriesRouter.delete('/:id', authenticate, requireAdmin, deleteCategory);

export default categoriesRouter;
