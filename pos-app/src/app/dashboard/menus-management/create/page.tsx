'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import axiosInstance from '@/utils/axiosInstance';
import { useFormik } from 'formik';
import { useEffect, useState } from 'react';
import { FiArrowLeft, FiSave } from 'react-icons/fi';

export default function CreateNewMenuPage() {
  const router = useRouter();
  const [categories, setCategories] = useState<{ id: string; name: string }[]>([]);
  const [error, setError] = useState('');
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
        if (!name.trim() || !price || !categoryId) {
          setError('Nama, harga, dan kategori wajib diisi');
          return;
        }

        const fd = new FormData();
        fd.append('name', name.trim());
        fd.append('price', price.toString());
        fd.append('categoryId', categoryId);
        fd.append('isAvailable', String(isAvailable));
        if (image) fd.append('menuImages', image);

        await axiosInstance.post('/menus', fd);
        router.push('/dashboard/menus-management');
      } catch (err: unknown) {
        const msg = (err as { response?: { data?: { message?: string } } })?.response?.data?.message;
        setError(msg || 'Gagal membuat produk');
      }
    },
  });

  useEffect(() => {
    axiosInstance.get('/categories').then((res) => setCategories(res.data.data)).catch(() => {});
  }, []);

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
          <h1 className="text-2xl font-bold text-gray-800">Tambah Produk Baru</h1>
          <p className="text-gray-500 text-sm mt-0.5">Isi detail produk yang ingin ditambahkan</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <form onSubmit={formik.handleSubmit} className="space-y-5">
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Nama Produk <span className="text-red-500">*</span>
            </label>
            <input
              name="name"
              value={formik.values.name}
              onChange={formik.handleChange}
              type="text"
              placeholder="Contoh: Besi Hollow 4x4"
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Price */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Harga (Rp) <span className="text-red-500">*</span>
            </label>
            <input
              name="price"
              value={formik.values.price}
              onChange={formik.handleChange}
              type="number"
              min="0"
              placeholder="Contoh: 50000"
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Kategori <span className="text-red-500">*</span>
            </label>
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
                    else setPreview(null);
                  }}
                  className="w-full text-sm text-gray-600 file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-[#1e3c72] file:text-white hover:file:bg-[#2a5298] cursor-pointer"
                />
                <p className="text-xs text-gray-400 mt-1">JPG, PNG, WEBP. Maks 2MB</p>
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
              {formik.isSubmitting ? 'Menyimpan...' : 'Simpan Produk'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}


export default function CreateNewMenuPage() {
  const [categories, setCategories] = useState<any[]>([]);

  const formik = useFormik({
    initialValues: {
      name: '',
      price: 0,
      categoryId: '',
      images: [] as File[],
    },
    onSubmit: async({name, price, categoryId, images}) => {
      try {
        if (!categoryId) {
          alert('Please select a category');
          return;
        }

        const fd = new FormData(); 
        fd.append('name', name);
        fd.append('price', price.toString());
        fd.append('categoryId', categoryId);
        images?.forEach((image) => {
          fd.append('menuImages', image)
        });

        await axiosInstance.post('/menus', fd);

      } catch (error) {
        console.log(error);
      }
    },
  });

  const onGetCategories = async () => {
    try {
      const res = await axiosInstance.get('/categories');
      console.log(res)
      setCategories(res?.data?.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    onGetCategories();
  }, []);

  return (
    <>
      <h2 className='text-2xl font-bold mb-4'>Create New Menu</h2>
      <form onSubmit={formik?.handleSubmit}>
        <fieldset className='fieldset'>
          <legend className='fieldset-legend'>Menu Name</legend>
          <input
            name='name'
            onChange={formik?.handleChange}
            type='text'
            className='input w-full'
            placeholder='Type here'
          />
          <p className='label'>Optional</p>
        </fieldset>

        <fieldset className='fieldset'>
          <legend className='fieldset-legend'>Price</legend>
          <input
            name='price'
            onChange={formik?.handleChange}
            type='text'
            className='input w-full'
            placeholder='Type here'
          />
          <p className='label'>Optional</p>
        </fieldset>

        <fieldset className='fieldset'>
          <legend className='fieldset-legend'>Category</legend>
          <select
            name='categoryId'
            value={formik?.values?.categoryId}
            onChange={formik?.handleChange}
            className='select'
          >
            <option value='' disabled>Pick a category</option>
            {categories?.map((category: any, index: number) => {
              return (
                <option key={index} value={category?.id}>
                  {category?.name}
                </option>
              );
            })}
          </select>
          <div className='label'>Optional</div>
        </fieldset>

        <fieldset className='fieldset'>
          <legend className='fieldset-legend'>Menu Image(s)</legend>
          <input
            name='images'
            onChange={(e: any) => {
              if (e.currentTarget.files) {
                formik?.setFieldValue(
                  'images',
                  Array.from(e.currentTarget.files),
                );
              }
            }}
            type='file'
            className='file-input w-full'
            multiple
          />
          <label className='label'>Max size 2MB</label>
        </fieldset>

        <div className='form-control mb-3'>
          <label className='label cursor-pointer justify-start gap-3'>
            <input type='checkbox' className='toggle toggle-primary' />
            <span className='label-text'>Is Available</span>
          </label>
        </div>

        <div className='form-control'>
          <button type='submit' className='btn btn-primary w-full'>
            Save Menu
          </button>
        </div>
      </form>
    </>
  );
}