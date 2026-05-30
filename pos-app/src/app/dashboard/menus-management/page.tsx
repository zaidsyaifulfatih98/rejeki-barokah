'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { FiSearch, FiPlus, FiEdit2, FiTrash2 } from 'react-icons/fi';
import { HiOutlinePhoto } from 'react-icons/hi2';
import axiosInstance from '@/utils/axiosInstance';

type Category = { id: string; name: string };
type Product = {
  id: string;
  name: string;
  price: number;
  isAvailable: boolean;
  categories: Category;
  productImages: { id: string; url: string }[];
};

function formatRupiah(value: number) {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(value);
}

export default function MenusManagementPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [search, setSearch] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState<string | null>(null);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search) params.set('search', search);
      if (categoryId) params.set('categoryId', categoryId);
      const res = await axiosInstance.get(`/menus?${params.toString()}`);
      setProducts(res.data.data);
    } catch {
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    axiosInstance.get('/categories').then((res) => setCategories(res.data.data)).catch(() => {});
  }, []);

  useEffect(() => {
    const timeout = setTimeout(fetchProducts, 300);
    return () => clearTimeout(timeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, categoryId]);

  const handleDelete = async (id: string) => {
    if (!confirm('Yakin ingin menghapus produk ini?')) return;
    setDeleting(id);
    try {
      await axiosInstance.delete(`/menus/${id}`);
      setProducts((prev) => prev.filter((p) => p.id !== id));
    } catch {
      alert('Gagal menghapus produk');
    } finally {
      setDeleting(null);
    }
  };

  const handleToggleAvailability = async (id: string, current: boolean) => {
    try {
      await axiosInstance.patch(`/menus/${id}`, { isAvailable: !current });
      setProducts((prev) =>
        prev.map((p) => (p.id === id ? { ...p, isAvailable: !current } : p)),
      );
    } catch {
      alert('Gagal mengubah status produk');
    }
  };

  return (
    <div className='space-y-5'>
      {/* Toolbar */}
      <div className='flex flex-wrap items-center gap-3'>
        <div className='relative flex-1 min-w-[220px]'>
          <FiSearch className='absolute left-4 top-1/2 -translate-y-1/2 text-gray-400' />
          <input
            type='text'
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder='Cari nama produk...'
            className='w-full rounded-xl bg-white border border-gray-200 py-2.5 pl-11 pr-4 text-sm text-gray-700 shadow-sm focus:border-[#2a5298] focus:outline-none focus:ring-2 focus:ring-[#2a5298]/20'
          />
        </div>

        <select
          value={categoryId}
          onChange={(e) => setCategoryId(e.target.value)}
          className='rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-700 shadow-sm focus:border-[#2a5298] focus:outline-none'
        >
          <option value=''>Semua Kategori</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>

        <Link
          href='/dashboard/menus-management/create'
          className='flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-90'
          style={{ background: 'linear-gradient(135deg, #1e3c72, #2a5298)' }}
        >
          <FiPlus className='text-base' />
          Tambah Produk
        </Link>
      </div>

      {/* Table */}
      <div className='rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden'>
        <div className='flex items-center justify-between px-6 py-4 border-b border-gray-100'>
          <h3 className='font-semibold text-gray-800 text-sm'>
            Daftar Produk Besi Bangunan
          </h3>
          <span className='text-xs text-gray-400'>{products.length} produk</span>
        </div>

        <div className='overflow-x-auto'>
          {loading ? (
            <div className='p-8 space-y-3'>
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className='h-12 rounded-lg bg-gray-100 animate-pulse' />
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className='p-12 text-center'>
              <div className='text-5xl mb-3'>📦</div>
              <p className='text-sm text-gray-500'>Belum ada produk. Tambahkan produk pertama Anda!</p>
              <Link
                href='/dashboard/menus-management/create'
                className='mt-4 inline-block rounded-xl px-4 py-2 text-sm font-semibold text-white'
                style={{ background: 'linear-gradient(135deg, #1e3c72, #2a5298)' }}
              >
                + Tambah Produk
              </Link>
            </div>
          ) : (
            <table className='w-full text-sm'>
              <thead className='bg-gray-50 text-xs uppercase text-gray-500'>
                <tr>
                  <th className='px-6 py-4 text-left'>Produk</th>
                  <th className='px-6 py-4 text-left'>Kategori</th>
                  <th className='px-6 py-4 text-left'>Harga</th>
                  <th className='px-6 py-4 text-left'>Status</th>
                  <th className='px-6 py-4 text-right'>Aksi</th>
                </tr>
              </thead>
              <tbody className='divide-y divide-gray-100'>
                {products.map((product) => (
                  <tr key={product.id} className='hover:bg-gray-50 transition'>
                    <td className='px-6 py-4'>
                      <div className='flex items-center gap-3'>
                        {product.productImages?.[0]?.url ? (
                          <img
                            src={product.productImages[0].url}
                            alt={product.name}
                            className='h-10 w-10 rounded-lg object-cover'
                          />
                        ) : (
                          <div className='flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100 text-gray-400'>
                            <HiOutlinePhoto className='h-5 w-5' />
                          </div>
                        )}
                        <p className='font-medium text-gray-900'>{product.name}</p>
                      </div>
                    </td>
                    <td className='px-6 py-4'>
                      <span className='rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700'>
                        {product.categories?.name}
                      </span>
                    </td>
                    <td className='px-6 py-4 font-semibold text-gray-800'>
                      {formatRupiah(product.price)}
                    </td>
                    <td className='px-6 py-4'>
                      <button
                        onClick={() => handleToggleAvailability(product.id, product.isAvailable)}
                        className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                          product.isAvailable
                            ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'
                            : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                        }`}
                      >
                        {product.isAvailable ? 'Tersedia' : 'Tidak Tersedia'}
                      </button>
                    </td>
                    <td className='px-6 py-4'>
                      <div className='flex justify-end gap-2'>
                        <Link
                          href={`/dashboard/menus-management/${product.id}/edit`}
                          className='flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 hover:bg-blue-50 hover:text-blue-600 transition'
                        >
                          <FiEdit2 className='h-4 w-4' />
                        </Link>
                        <button
                          onClick={() => handleDelete(product.id)}
                          disabled={deleting === product.id}
                          className='flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 hover:bg-red-50 hover:text-red-600 transition disabled:opacity-50'
                        >
                          <FiTrash2 className='h-4 w-4' />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

