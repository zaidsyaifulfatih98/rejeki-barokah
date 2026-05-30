'use client';
import { FiBell } from 'react-icons/fi';
import { usePathname } from 'next/navigation';

const pageTitles: Record<string, string> = {
  '/dashboard': 'Ringkasan Dashboard',
  '/dashboard/menus-management': 'Manajemen Produk',
  '/dashboard/categories': 'Manajemen Kategori',
  '/dashboard/transactions': 'Data Transaksi',
  '/dashboard/users': 'Manajemen Pengguna',
  '/dashboard/reports': 'Laporan & Analitik',
};

export default function DashboardHeader() {
  const pathname = usePathname();
  const title = pageTitles[pathname] ?? 'Dashboard';

  return (
    <header className='flex h-16 items-center justify-between border-b border-gray-100 bg-white px-6'>
      <div>
        <h1 className='text-base font-bold text-gray-800'>{title}</h1>
        <p className='text-xs text-gray-400'>Toko Besi Rejeki Barokah — Jombang</p>
      </div>
      <div className='flex items-center gap-3'>
        <button className='relative rounded-xl p-2 text-gray-500 hover:bg-gray-100 transition'>
          <FiBell className='text-xl' />
          <span className='absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500' />
        </button>
        <div
          className='flex h-9 w-9 items-center justify-center rounded-xl font-bold text-sm text-[#1e3c72]'
          style={{ background: '#FFD700' }}
        >
          RB
        </div>
      </div>
    </header>
  );
}

