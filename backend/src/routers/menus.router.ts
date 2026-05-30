import { Router } from 'express';
import {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} from '../controllers/menus.controller';
import { authenticate, requireAdmin } from '../middleware/auth.middleware';

const menusRoute = Router();

menusRoute.get('/', authenticate, getAllProducts);
menusRoute.get('/:id', authenticate, getProductById);
menusRoute.post('/', authenticate, requireAdmin, createProduct);
menusRoute.patch('/:id', authenticate, requireAdmin, updateProduct);
menusRoute.delete('/:id', authenticate, requireAdmin, deleteProduct);

export default menusRoute;
