import prisma from '../configs/pool-connection.config';
import { AppError } from '../utils/app-error.utils';

export async function getDashboardStatsService() {
  const [totalProducts, totalCategories, totalTransactions, revenueResult, recentTransactions] =
    await Promise.all([
      prisma.product.count({ where: { deletedAt: null } }),
      prisma.category.count({ where: { deletedAt: null } }),
      prisma.transaction.count({ where: { status: 'PAID' } }),
      prisma.transaction.aggregate({
        where: { status: 'PAID' },
        _sum: { totalPrice: true },
      }),
      prisma.transaction.findMany({
        where: { status: 'PAID' },
        orderBy: { createdAt: 'desc' },
        take: 5,
        select: {
          id: true,
          customerName: true,
          totalPrice: true,
          status: true,
          paymentMethod: true,
          createdAt: true,
        },
      }),
    ]);

  return {
    totalProducts,
    totalCategories,
    totalTransactions,
    totalRevenue: revenueResult._sum.totalPrice ?? 0,
    recentTransactions,
  };
}

export async function getAllTransactionsService(status?: string) {
  return prisma.transaction.findMany({
    where: {
      ...(status ? { status: status as any } : {}),
    },
    include: {
      users: { select: { id: true, firstName: true, lastName: true } },
      transactionDetails: {
        include: { products: { select: { id: true, name: true, price: true } } },
      },
    },
    orderBy: { createdAt: 'desc' },
  });
}

export async function getTransactionByIdService(id: string) {
  const tx = await prisma.transaction.findFirst({
    where: { id },
    include: {
      users: { select: { id: true, firstName: true, lastName: true } },
      transactionDetails: {
        include: {
          products: {
            select: { id: true, name: true, price: true },
          },
        },
      },
    },
  });
  if (!tx) throw AppError('Transaksi tidak ditemukan', 404);
  return tx;
}

export async function createTransactionService(data: {
  cashierId: string;
  customerName: string;
  paymentMethod: string;
  items: { productId: string; quantity: number }[];
}) {
  const products = await prisma.product.findMany({
    where: { id: { in: data.items.map((i) => i.productId) }, deletedAt: null },
  });

  if (products.length !== data.items.length) throw AppError('Salah satu produk tidak ditemukan', 404);

  const subtotal = data.items.reduce((acc, item) => {
    const product = products.find((p) => p.id === item.productId)!;
    return acc + Number(product.price) * item.quantity;
  }, 0);

  const TAX_PERCENT = 0;
  const tax = Math.round(subtotal * (TAX_PERCENT / 100));
  const totalPrice = subtotal + tax;
  const totalItem = data.items.reduce((acc, i) => acc + i.quantity, 0);

  const expiredAt = new Date(Date.now() + 30 * 60 * 1000); // 30 min

  const transaction = await prisma.transaction.create({
    data: {
      cashierId: data.cashierId,
      customerName: data.customerName,
      paymentMethod: data.paymentMethod as any,
      totalItem,
      totalPrice,
      tax,
      status: 'WAITING_FOR_PAYMENT',
      expiredAt,
      transactionDetails: {
        create: data.items.map((item) => {
          const product = products.find((p) => p.id === item.productId)!;
          return {
            productId: item.productId,
            quantity: item.quantity,
            totalPrice: Number(product.price) * item.quantity,
          };
        }),
      },
    },
    include: {
      transactionDetails: {
        include: { products: { select: { id: true, name: true, price: true } } },
      },
    },
  });

  return transaction;
}

export async function updateTransactionStatusService(id: string, status: string) {
  const tx = await prisma.transaction.findFirst({ where: { id } });
  if (!tx) throw AppError('Transaksi tidak ditemukan', 404);

  return prisma.transaction.update({
    where: { id },
    data: { status: status as any },
  });
}
