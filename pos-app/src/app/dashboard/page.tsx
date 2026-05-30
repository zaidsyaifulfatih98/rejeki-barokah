'use client';

import { useEffect, useState } from 'react';
import axiosInstance from '@/utils/axiosInstance';
import {
  FiDollarSign,
  FiShoppingCart,
  FiBox,
  FiGrid,
  FiTrendingUp,
  FiClock,
} from 'react-icons/fi';
import Link from 'next/link';

type Stats = {
  totalProducts: number;
  totalCategories: number;
  totalTransactions: number;
  totalRevenue: number;
  recentTransactions: {
    id: string;
    customerName: string;
    totalPrice: number;
    paymentMethod: string;
    createdAt: string;
  }[];
};

function formatRupiah(value: number) {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(value);
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });
}

const statsCards = (stats: Stats) => [
  {
    label: 'Total Pendapatan',
    value: formatRupiah(stats.totalRevenue),
    icon: FiDollarSign,
    bg: 'bg-emerald-100',
    color: 'text-emerald-600',
    border: 'border-emerald-200',
  },
  {
    label: 'Total Transaksi',
    value: stats.totalTransactions.toLocaleString('id-ID'),
    icon: FiShoppingCart,
    bg: 'bg-blue-100',
    color: 'text-blue-600',
    border: 'border-blue-200',
  },
  {
    label: 'Jumlah Produk',
    value: stats.totalProducts.toLocaleString('id-ID'),
    icon: FiBox,
    bg: 'bg-amber-100',
    color: 'text-amber-600',
    border: 'border-amber-200',
  },
  {
    label: 'Jumlah Kategori',
    value: stats.totalCategories.toLocaleString('id-ID'),
    icon: FiGrid,
    bg: 'bg-purple-100',
    color: 'text-purple-600',
    border: 'border-purple-200',
  },
];

export default function DashboardPage() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axiosInstance
      .get('/transaction/stats')
      .then((res) => setStats(res.data.data))
      .catch(() => setStats(null))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className='space-y-6'>
      {/* Welcome Banner */}
      <div
        className='rounded-2xl p-6 text-white shadow-lg'
        style={{ background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)' }}
      >
        <div className='flex items-center justify-between flex-wrap gap-4'>
          <div>
            <h2 className='text-xl font-bold'>Selamat Datang di Panel Admin 👋</h2>
            <p className='text-blue-200 text-sm mt-1'>Toko Besi Rejeki Barokah — Jombang, Jawa Timur</p>
          </div>
          <div className='flex items-center gap-2 bg-white/10 rounded-xl px-4 py-2 text-sm'>
            <FiClock />
            <span>{new Date().toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</span>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
        {loading
          ? Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className='h-24 rounded-2xl bg-gray-100 animate-pulse' />
            ))
          : stats
          ? statsCards(stats).map((card) => (
              <div
                key={card.label}
                className={`rounded-2xl border ${card.border} bg-white p-5 shadow-sm hover:shadow-md transition-shadow`}
              >
                <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${card.bg}`}>
                  <card.icon className={`text-xl ${card.color}`} />
                </div>
                <p className='mt-3 text-sm text-gray-500'>{card.label}</p>
                <p className='text-xl font-bold text-gray-900 truncate'>{card.value}</p>
              </div>
            ))
          : null}
      </div>

      {/* Recent Transactions + Quick Actions */}
      <div className='grid gap-6 lg:grid-cols-3'>
        {/* Recent Transactions */}
        <div className='lg:col-span-2 rounded-2xl border border-gray-200 bg-white shadow-sm'>
          <div className='flex items-center justify-between border-b border-gray-100 px-6 py-4'>
            <div className='flex items-center gap-2'>
              <FiTrendingUp className='text-[#1e3c72]' />
              <h3 className='font-semibold text-gray-800 text-sm'>Transaksi Terbaru</h3>
            </div>
            <Link href='/dashboard/transactions' className='text-xs text-[#2a5298] hover:underline'>
              Lihat Semua
            </Link>
          </div>
          <div className='overflow-x-auto'>
            {loading ? (
              <div className='p-6 space-y-3'>
                {Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className='h-10 rounded-lg bg-gray-100 animate-pulse' />
                ))}
              </div>
            ) : !stats?.recentTransactions?.length ? (
              <div className='p-8 text-center text-sm text-gray-400'>Belum ada transaksi</div>
            ) : (
              <table className='w-full text-sm'>
                <thead className='bg-gray-50 text-xs text-gray-500 uppercase'>
                  <tr>
                    <th className='px-6 py-3 text-left'>Pelanggan</th>
                    <th className='px-6 py-3 text-left'>Metode</th>
                    <th className='px-6 py-3 text-left'>Total</th>
                    <th className='px-6 py-3 text-left'>Tanggal</th>
                  </tr>
                </thead>
                <tbody className='divide-y divide-gray-50'>
                  {stats.recentTransactions.map((tx) => (
                    <tr key={tx.id} className='hover:bg-gray-50'>
                      <td className='px-6 py-3 font-medium text-gray-800'>{tx.customerName}</td>
                      <td className='px-6 py-3'>
                        <span className='rounded-full bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-700'>
                          {tx.paymentMethod}
                        </span>
                      </td>
                      <td className='px-6 py-3 font-semibold text-emerald-600'>
                        {formatRupiah(tx.totalPrice)}
                      </td>
                      <td className='px-6 py-3 text-gray-400 text-xs'>{formatDate(tx.createdAt)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className='rounded-2xl border border-gray-200 bg-white shadow-sm p-5'>
          <h3 className='font-semibold text-gray-800 text-sm mb-4'>Aksi Cepat</h3>
          <div className='space-y-3'>
            <Link
              href='/dashboard/menus-management/create'
              className='flex items-center gap-3 rounded-xl border border-dashed border-gray-300 px-4 py-3 text-sm text-gray-700 hover:border-[#2a5298] hover:text-[#2a5298] hover:bg-blue-50 transition'
            >
              <FiBox className='text-base flex-shrink-0' />
              <span>Tambah Produk Baru</span>
            </Link>
            <Link
              href='/dashboard/categories'
              className='flex items-center gap-3 rounded-xl border border-dashed border-gray-300 px-4 py-3 text-sm text-gray-700 hover:border-[#2a5298] hover:text-[#2a5298] hover:bg-blue-50 transition'
            >
              <FiGrid className='text-base flex-shrink-0' />
              <span>Tambah Kategori</span>
            </Link>
            <Link
              href='/dashboard/transactions'
              className='flex items-center gap-3 rounded-xl border border-dashed border-gray-300 px-4 py-3 text-sm text-gray-700 hover:border-[#2a5298] hover:text-[#2a5298] hover:bg-blue-50 transition'
            >
              <FiShoppingCart className='text-base flex-shrink-0' />
              <span>Lihat Semua Transaksi</span>
            </Link>
          </div>

          {/* Store Info */}
          <div
            className='mt-6 rounded-xl p-4 text-white text-xs space-y-1'
            style={{ background: 'linear-gradient(135deg, #1e3c72, #2a5298)' }}
          >
            <p className='font-bold text-sm'>Toko Besi Rejeki Barokah</p>
            <p className='text-blue-200'>📍 Jombang, Jawa Timur</p>
            <p className='text-blue-200'>📞 +62 815-5570-4055</p>
            <p className='text-blue-200'>🕐 Senin–Sabtu, 07.00–17.00</p>
          </div>
        </div>
      </div>
    </div>
  );
}

