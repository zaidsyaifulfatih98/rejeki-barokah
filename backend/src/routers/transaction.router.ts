import { Router } from 'express';
import {
  getDashboardStats,
  getAllTransactions,
  getTransactionById,
  createTransaction,
  updateTransactionStatus,
} from '../controllers/transaction.controller';
import { authenticate, requireAdmin } from '../middleware/auth.middleware';

const transactionRouter = Router();

transactionRouter.get('/stats', authenticate, requireAdmin, getDashboardStats);
transactionRouter.get('/', authenticate, getAllTransactions);
transactionRouter.get('/:id', authenticate, getTransactionById);
transactionRouter.post('/', authenticate, createTransaction);
transactionRouter.patch('/:id/status', authenticate, requireAdmin, updateTransactionStatus);

export default transactionRouter;
