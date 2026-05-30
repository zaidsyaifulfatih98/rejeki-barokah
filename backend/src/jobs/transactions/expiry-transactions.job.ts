import cron from 'node-cron';
import { statusTransaction } from '@prisma/client';
import prisma from '../../configs/pool-connection.config';
import { log } from '../../utils/logger-error.util';

export function expiryTransactionsJob() {
  // Run every minute: expire transactions that passed their expiredAt deadline
  cron.schedule('* * * * *', async () => {
    try {
      const result = await prisma.transaction.updateMany({
        where: {
          status: statusTransaction.WAITING_FOR_PAYMENT,
          expiredAt: { lte: new Date() },
        },
        data: { status: statusTransaction.EXPIRED },
      });

      if (result.count > 0) {
        log.info(`[ExpiryJob] ${result.count} transaksi ditandai EXPIRED`);
      }
    } catch (error) {
      log.error('[ExpiryJob] Gagal menjalankan expiry job', { error });
    }
  });

  log.info('[ExpiryJob] Expiry transactions job dimulai');
}
