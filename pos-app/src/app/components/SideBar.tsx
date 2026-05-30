'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAuthStore } from '@/stores/useAuthStore';
import axiosInstance from '@/utils/axiosInstance';
import {
  FiHome,
  FiShoppingCart,
  FiBox,
  FiGrid,
  FiUsers,
  FiBarChart2,
  FiLogOut,
} from 'react-icons/fi';

const menuMain = [
  { label: 'Dashboard', icon: FiHome, href: '/dashboard' },
  { label: 'Transaksi', icon: FiShoppingCart, href: '/dashboard/transactions' },
  { label: 'Produk', icon: FiBox, href: '/dashboard/menus-management' },
  { label: 'Kategori', icon: FiGrid, href: '/dashboard/categories' },
  { label: 'Pengguna', icon: FiUsers, href: '/dashboard/users' },
];

const menuAdmin = [
  { label: 'Laporan', icon: FiBarChart2, href: '/dashboard/reports' },
];

export default function SideBar() {
  const { user } = useAuthStore();
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await axiosInstance.post('/auth/logout');
    } catch {}
    router.push('/login');
  };

  return (
    <aside
      className='flex h-screen flex-col border-r border-gray-100'
      style={{ background: 'linear-gradient(180deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)' }}
    >
      {/* Logo */}
      <div className='flex items-center gap-3 px-5 py-5 border-b border-white/10'>
        <div className='flex h-10 w-10 items-center justify-center rounded-xl bg-yellow-400 shadow font-black text-[#1e3c72] text-lg'>
          RB
        </div>
        <div>
          <p className='text-sm font-bold text-white leading-tight'>Rejeki Barokah</p>
          <p className='text-[10px] text-blue-300'>Admin Panel</p>
        </div>
      </div>

      {/* Menu */}
      <nav className='flex-1 px-3 py-4 overflow-y-auto'>
        <p className='mb-2 px-3 text-[10px] font-semibold uppercase tracking-widest text-blue-400'>
          Menu Utama
        </p>
        <ul className='space-y-1'>
          {menuMain.map((item) => {
            const isActive = pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href));
            return (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all
                    ${isActive
                      ? 'bg-yellow-400 text-[#1e3c72] shadow'
                      : 'text-blue-100 hover:bg-white/10 hover:text-white'
                    }`}
                >
                  <item.icon className='text-base flex-shrink-0' />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <p className='mb-2 mt-6 px-3 text-[10px] font-semibold uppercase tracking-widest text-blue-400'>
          Laporan & Analitik
        </p>
        <ul className='space-y-1'>
          {menuAdmin.map((item) => {
            const isActive = pathname === item.href;
            return (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all
                    ${isActive
                      ? 'bg-yellow-400 text-[#1e3c72] shadow'
                      : 'text-blue-100 hover:bg-white/10 hover:text-white'
                    }`}
                >
                  <item.icon className='text-base flex-shrink-0' />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* User Profile */}
      <div className='border-t border-white/10 px-4 py-4'>
        <div className='flex items-center gap-3'>
          <div className='flex h-9 w-9 items-center justify-center rounded-full bg-yellow-400 font-bold text-[#1e3c72] text-sm flex-shrink-0'>
            {user?.firstName?.[0]}{user?.lastName?.[0]}
          </div>
          <div className='flex-1 min-w-0'>
            <p className='text-sm font-semibold text-white truncate'>
              {user?.firstName} {user?.lastName}
            </p>
            <p className='text-[11px] text-blue-300 truncate'>
              {user?.role === 'SUPER_ADMIN' ? 'Super Admin' : 'Kasir'}
            </p>
          </div>
          <button
            onClick={handleLogout}
            title='Logout'
            className='text-blue-300 hover:text-red-400 transition'
          >
            <FiLogOut className='text-base' />
          </button>
        </div>
      </div>
    </aside>
  );
}

