'use client';

import { useEffect, useState } from 'react';
import axiosInstance from '@/utils/axiosInstance';

type Transaction = {
  id: string;
  customerName: string | null;
  totalPrice: number;
  totalItem: number;
  tax: number;
  paymentMethod: string;
  status: string;
  createdAt: string;
  cashier?: { firstName: string; lastName: string };
};

const STATUS_LABELS: Record<string, { label: string; color: string }> = {
  WAITING_FOR_PAYMENT: { label: 'Menunggu Bayar', color: 'bg-yellow-100 text-yellow-700' },
  PAID: { label: 'Lunas', color: 'bg-green-100 text-green-700' },
  CANCELLED: { label: 'Dibatalkan', color: 'bg-red-100 text-red-700' },
  EXPIRED: { label: 'Kedaluwarsa', color: 'bg-gray-100 text-gray-600' },
};

const PAYMENT_LABELS: Record<string, string> = {
  CASH: 'Tunai',
  DEBIT: 'Debit',
  CREDIT: 'Kredit',
  QR: 'QR Code',
  EWALLET: 'E-Wallet',
};

function formatRupiah(value: number) {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(value);
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleString('id-ID', {
    day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  });
}

export default function TransactionsPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('');
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const fetchTransactions = async () => {
    setLoading(true);
    try {
      const params = statusFilter ? `?status=${statusFilter}` : '';
      const res = await axiosInstance.get(`/transaction${params}`);
      setTransactions(res.data.data);
    } catch {
      setTransactions([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [statusFilter]);

  const handleUpdateStatus = async (id: string, status: string) => {
    setUpdatingId(id);
    try {
      await axiosInstance.patch(`/transaction/${id}/status`, { status });
      setTransactions((prev) =>
        prev.map((t) => (t.id === id ? { ...t, status } : t)),
      );
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: { message?: string } } })?.response?.data?.message;
      alert(msg || 'Gagal mengubah status transaksi');
    } finally {
      setUpdatingId(null);
    }
  };

  const totalRevenue = transactions
    .filter((t) => t.status === 'PAID')
    .reduce((sum, t) => sum + t.totalPrice, 0);

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Manajemen Transaksi</h1>
        <p className="text-gray-500 text-sm mt-1">Pantau dan kelola semua transaksi toko</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {(['', 'WAITING_FOR_PAYMENT', 'PAID', 'CANCELLED'] as const).map((s) => {
          const count = s ? transactions.filter((t) => t.status === s).length : transactions.length;
          const info = s ? STATUS_LABELS[s] : { label: 'Semua', color: 'bg-blue-100 text-blue-700' };
          return (
            <button
              key={s || 'all'}
              onClick={() => setStatusFilter(s)}
              className={`bg-white rounded-xl border-2 p-4 text-left transition-all ${statusFilter === s ? 'border-[#1e3c72] shadow-md' : 'border-gray-200 hover:border-gray-300'}`}
            >
              <p className="text-2xl font-bold text-gray-800">{count}</p>
              <span className={`text-xs font-medium px-2 py-0.5 rounded-full mt-1 inline-block ${info.color}`}>
                {info.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Revenue */}
      <div className="bg-gradient-to-r from-[#1e3c72] to-[#2a5298] text-white rounded-xl p-4 mb-6 flex items-center justify-between">
        <div>
          <p className="text-sm opacity-80">Total Pendapatan (Lunas)</p>
          <p className="text-2xl font-bold mt-1">{formatRupiah(totalRevenue)}</p>
        </div>
        <div className="text-4xl opacity-20">💰</div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
          <h2 className="font-semibold text-gray-700">Daftar Transaksi</h2>
          <span className="text-sm text-gray-400">{transactions.length} transaksi</span>
        </div>

        {loading ? (
          <div className="p-8 text-center text-gray-400">Memuat data...</div>
        ) : transactions.length === 0 ? (
          <div className="p-8 text-center text-gray-400">Belum ada transaksi</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px]">
              <thead>
                <tr className="bg-gray-50 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  <th className="px-5 py-3">Pelanggan</th>
                  <th className="px-5 py-3">Kasir</th>
                  <th className="px-5 py-3 text-right">Total</th>
                  <th className="px-5 py-3 text-center">Pembayaran</th>
                  <th className="px-5 py-3 text-center">Status</th>
                  <th className="px-5 py-3">Waktu</th>
                  <th className="px-5 py-3 text-center">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {transactions.map((trx) => {
                  const statusInfo = STATUS_LABELS[trx.status] ?? { label: trx.status, color: 'bg-gray-100 text-gray-600' };
                  return (
                    <tr key={trx.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-5 py-3 text-sm font-medium text-gray-800">
                        {trx.customerName || 'Umum'}
                      </td>
                      <td className="px-5 py-3 text-sm text-gray-600">
                        {trx.cashier ? `${trx.cashier.firstName} ${trx.cashier.lastName}` : '-'}
                      </td>
                      <td className="px-5 py-3 text-sm font-semibold text-gray-800 text-right">
                        {formatRupiah(trx.totalPrice)}
                      </td>
                      <td className="px-5 py-3 text-center">
                        <span className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full font-medium">
                          {PAYMENT_LABELS[trx.paymentMethod] ?? trx.paymentMethod}
                        </span>
                      </td>
                      <td className="px-5 py-3 text-center">
                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusInfo.color}`}>
                          {statusInfo.label}
                        </span>
                      </td>
                      <td className="px-5 py-3 text-xs text-gray-500">
                        {formatDate(trx.createdAt)}
                      </td>
                      <td className="px-5 py-3 text-center">
                        {trx.status === 'WAITING_FOR_PAYMENT' && (
                          <div className="flex items-center justify-center gap-2">
                            <button
                              onClick={() => handleUpdateStatus(trx.id, 'PAID')}
                              disabled={updatingId === trx.id}
                              className="text-xs bg-green-600 hover:bg-green-700 text-white px-2 py-1 rounded-md transition-colors disabled:opacity-50"
                            >
                              Lunas
                            </button>
                            <button
                              onClick={() => handleUpdateStatus(trx.id, 'CANCELLED')}
                              disabled={updatingId === trx.id}
                              className="text-xs bg-red-500 hover:bg-red-600 text-white px-2 py-1 rounded-md transition-colors disabled:opacity-50"
                            >
                              Batal
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
