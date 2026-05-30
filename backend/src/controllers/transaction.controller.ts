import { Request, Response, NextFunction } from 'express';
import { AppError } from '../utils/app-error.utils';
import { AuthRequest } from '../middleware/auth.middleware';
import {
  getDashboardStatsService,
  getAllTransactionsService,
  getTransactionByIdService,
  createTransactionService,
  updateTransactionStatusService,
} from '../services/transaction.service';

export async function getDashboardStats(req: Request, res: Response, next: NextFunction) {
  try {
    const stats = await getDashboardStatsService();
    res.status(200).json({ success: true, message: 'OK', data: stats });
  } catch (error) {
    next(error);
  }
}

export async function getAllTransactions(req: Request, res: Response, next: NextFunction) {
  try {
    const { status } = req.query as { status?: string };
    const transactions = await getAllTransactionsService(status);
    res.status(200).json({ success: true, message: 'OK', data: transactions });
  } catch (error) {
    next(error);
  }
}

export async function getTransactionById(req: Request, res: Response, next: NextFunction) {
  try {
    const transaction = await getTransactionByIdService(req.params['id'] as string);
    res.status(200).json({ success: true, message: 'OK', data: transaction });
  } catch (error) {
    next(error);
  }
}

export async function createTransaction(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const { customerName, paymentMethod, items } = req.body;
    if (!customerName || !paymentMethod || !items?.length) {
      throw AppError('customerName, paymentMethod, dan items wajib diisi', 400);
    }

    const transaction = await createTransactionService({
      cashierId: req.user!.id,
      customerName,
      paymentMethod,
      items,
    });

    res.status(201).json({ success: true, message: 'Transaksi berhasil dibuat', data: transaction });
  } catch (error) {
    next(error);
  }
}

export async function updateTransactionStatus(req: Request, res: Response, next: NextFunction) {
  try {
    const { status } = req.body;
    if (!status) throw AppError('Status wajib diisi', 400);
    const transaction = await updateTransactionStatusService(req.params['id'] as string, status);
    res.status(200).json({ success: true, message: 'Status transaksi diperbarui', data: transaction });
  } catch (error) {
    next(error);
  }
}
