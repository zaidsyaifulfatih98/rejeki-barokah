'use client';

import Link from 'next/link';
import { useRouter, useParams } from 'next/navigation';
import axiosInstance from '@/utils/axiosInstance';
import { useFormik } from 'formik';
import { useEffect, useState } from 'react';
import { FiArrowLeft, FiSave } from 'react-icons/fi';

export default function EditMenuPage() {
  const router = useRouter();
  const params = useParams();
  const id = params['id'] as string;

  const [categories, setCategories] = useState<{ id: string; name: string }[]>([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [preview, setPreview] = useState<string | null>(null);

  const formik = useFormik({
    initialValues: {
      name: '',
      price: '',
      categoryId: '',
      isAvailable: true,
      image: null as File | null,
    },
    onSubmit: async ({ name, price, categoryId, isAvailable, image }) => {
      setError('');
      try {
        const fd = new FormData();
        if (name) fd.append('name', name.trim());
        if (price) fd.append('price', price.toString());
        if (categoryId) fd.append('categoryId', categoryId);
        fd.append('isAvailable', String(isAvailable));
        if (image) fd.append('menuImages', image);

        await axiosInstance.patch(`/menus/${id}`, fd);
        router.push('/dashboard/menus-management');
      } catch (err: unknown) {
        const msg = (err as { response?: { data?: { message?: string } } })?.response?.data?.message;
        setError(msg || 'Gagal memperbarui produk');
      }
    },
  });

  useEffect(() => {
    Promise.all([
      axiosInstance.get('/categories'),
      axiosInstance.get(`/menus/${id}`),
    ])
      .then(([catRes, menuRes]) => {
        setCategories(catRes.data.data);
        const product = menuRes.data.data;
        formik.setValues({
          name: product.name,
          price: product.price,
          categoryId: product.categories?.id ?? '',
          isAvailable: product.isAvailable,
          image: null,
        });
        if (product.productImages?.[0]?.url) {
          setPreview(product.productImages[0].url);
        }
      })
      .catch(() => setError('Gagal memuat data produk'))
      .finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64 text-gray-400">Memuat data...</div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6 flex items-center gap-3">
        <Link
          href="/dashboard/menus-management"
          className="p-2 rounded-lg hover:bg-gray-200 transition-colors text-gray-600"
        >
          <FiArrowLeft size={20} />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Edit Produk</h1>
          <p className="text-gray-500 text-sm mt-0.5">Perbarui detail produk</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <form onSubmit={formik.handleSubmit} className="space-y-5">
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Nama Produk</label>
            <input
              name="name"
              value={formik.values.name}
              onChange={formik.handleChange}
              type="text"
              placeholder="Nama produk"
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Price */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Harga (Rp)</label>
            <input
              name="price"
              value={formik.values.price}
              onChange={formik.handleChange}
              type="number"
              min="0"
              placeholder="Harga produk"
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Kategori</label>
            <select
              name="categoryId"
              value={formik.values.categoryId}
              onChange={formik.handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
            >
              <option value="">-- Pilih Kategori --</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          {/* Image */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Foto Produk</label>
            <div className="flex items-start gap-4">
              {preview && (
                <img
                  src={preview}
                  alt="Preview"
                  className="w-20 h-20 object-cover rounded-lg border border-gray-200"
                />
              )}
              <div className="flex-1">
                <input
                  name="image"
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.currentTarget.files?.[0] ?? null;
                    formik.setFieldValue('image', file);
                    if (file) setPreview(URL.createObjectURL(file));
                  }}
                  className="w-full text-sm text-gray-600 file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-[#1e3c72] file:text-white hover:file:bg-[#2a5298] cursor-pointer"
                />
                <p className="text-xs text-gray-400 mt-1">Biarkan kosong jika tidak ingin mengubah foto</p>
              </div>
            </div>
          </div>

          {/* Availability */}
          <div className="flex items-center gap-3">
            <input
              id="isAvailable"
              name="isAvailable"
              type="checkbox"
              checked={formik.values.isAvailable}
              onChange={formik.handleChange}
              className="w-4 h-4 accent-blue-600"
            />
            <label htmlFor="isAvailable" className="text-sm text-gray-700 cursor-pointer">
              Produk tersedia untuk dijual
            </label>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-lg">
              {error}
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <Link
              href="/dashboard/menus-management"
              className="flex-1 text-center border border-gray-300 text-gray-700 hover:bg-gray-50 py-2.5 rounded-lg text-sm font-medium transition-colors"
            >
              Batal
            </Link>
            <button
              type="submit"
              disabled={formik.isSubmitting}
              className="flex-1 flex items-center justify-center gap-2 bg-[#1e3c72] hover:bg-[#2a5298] text-white py-2.5 rounded-lg text-sm font-medium transition-colors disabled:opacity-50"
            >
              <FiSave size={16} />
              {formik.isSubmitting ? 'Menyimpan...' : 'Simpan Perubahan'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
