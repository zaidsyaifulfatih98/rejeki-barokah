'use client';

import { useState } from 'react';
import { HiOutlineEye, HiOutlineEyeOff } from 'react-icons/hi';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import axiosInstance from '@/utils/axiosInstance';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

const registerSchema = Yup.object().shape({
  firstName: Yup.string().min(2, 'Minimal 2 karakter').max(25).required('Nama depan wajib diisi'),
  lastName: Yup.string().min(2, 'Minimal 2 karakter').max(25).required('Nama belakang wajib diisi'),
  email: Yup.string().email('Format email tidak valid').required('Email wajib diisi'),
  password: Yup.string().min(6, 'Password minimal 6 karakter').required('Password wajib diisi'),
  role: Yup.string().oneOf(['SUPER_ADMIN', 'CASHIER']).required('Role wajib dipilih'),
});

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useRouter();

  const formik = useFormik({
    initialValues: {
      firstName: '',
      lastName: '',
      email: '',
      password: '',
      role: 'CASHIER',
    },
    validationSchema: registerSchema,
    onSubmit: async (values) => {
      try {
        setLoading(true);
        setErrorMsg('');
        await axiosInstance.post('/auth/register', values);
        setSuccessMsg('Akun berhasil dibuat! Mengarahkan ke halaman login...');
        setTimeout(() => navigate.push('/login'), 1500);
      } catch (error: any) {
        setErrorMsg(error?.response?.data?.massage || 'Registrasi gagal. Coba lagi.');
      } finally {
        setLoading(false);
      }
    },
  });

  return (
    <div className='min-h-screen flex'>
      {/* Left Panel - Branding */}
      <div
        className='hidden lg:flex lg:w-1/2 flex-col items-center justify-center p-12 text-white'
        style={{ background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)' }}
      >
        <div className='max-w-md text-center'>
          <div className='flex h-20 w-20 mx-auto mb-6 items-center justify-center rounded-2xl bg-yellow-400 shadow-lg'>
            <span className='text-4xl font-black text-[#1e3c72]'>RB</span>
          </div>
          <h1 className='text-3xl font-bold mb-2'>Toko Besi Rejeki Barokah</h1>
          <p className='text-blue-200 text-sm mb-8'>Daftarkan akun admin atau kasir baru</p>
          <div className='space-y-3 text-left text-sm text-blue-100'>
            <div className='flex items-center gap-3 bg-white/10 rounded-xl px-4 py-3'>
              <span className='text-yellow-400 text-lg'>🔑</span>
              <span>Akun <strong>Super Admin</strong>: akses penuh ke semua fitur</span>
            </div>
            <div className='flex items-center gap-3 bg-white/10 rounded-xl px-4 py-3'>
              <span className='text-yellow-400 text-lg'>🧾</span>
              <span>Akun <strong>Kasir</strong>: akses transaksi & penjualan</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel - Form */}
      <div className='flex w-full lg:w-1/2 items-center justify-center bg-gray-50 px-6 py-12'>
        <div className='w-full max-w-md'>
          {/* Mobile Logo */}
          <div className='flex flex-col items-center mb-8 lg:hidden'>
            <div className='flex h-14 w-14 items-center justify-center rounded-2xl bg-yellow-400 shadow mb-3'>
              <span className='text-2xl font-black text-[#1e3c72]'>RB</span>
            </div>
            <h1 className='text-lg font-bold text-[#1e3c72]'>Toko Besi Rejeki Barokah</h1>
          </div>

          <h2 className='mb-1 text-2xl font-bold text-gray-900'>Buat Akun Baru</h2>
          <p className='mb-8 text-sm text-gray-500'>Isi data di bawah untuk mendaftarkan akun</p>

          {errorMsg && (
            <div className='mb-4 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700'>
              {errorMsg}
            </div>
          )}
          {successMsg && (
            <div className='mb-4 rounded-lg bg-green-50 border border-green-200 px-4 py-3 text-sm text-green-700'>
              {successMsg}
            </div>
          )}

          <form onSubmit={formik.handleSubmit}>
            {/* Name row */}
            <div className='mb-4 grid grid-cols-2 gap-3'>
              <div>
                <label className='mb-1.5 block text-sm font-medium text-gray-700'>Nama Depan</label>
                <input
                  type='text'
                  name='firstName'
                  onChange={formik.handleChange}
                  value={formik.values.firstName}
                  placeholder='Budi'
                  className='w-full rounded-xl border border-gray-300 px-4 py-3 text-sm transition focus:border-[#2a5298] focus:outline-none focus:ring-2 focus:ring-[#2a5298]/20'
                />
                {formik.errors.firstName && (
                  <p className='mt-1 text-xs text-red-500'>{formik.errors.firstName}</p>
                )}
              </div>
              <div>
                <label className='mb-1.5 block text-sm font-medium text-gray-700'>Nama Belakang</label>
                <input
                  type='text'
                  name='lastName'
                  onChange={formik.handleChange}
                  value={formik.values.lastName}
                  placeholder='Santoso'
                  className='w-full rounded-xl border border-gray-300 px-4 py-3 text-sm transition focus:border-[#2a5298] focus:outline-none focus:ring-2 focus:ring-[#2a5298]/20'
                />
                {formik.errors.lastName && (
                  <p className='mt-1 text-xs text-red-500'>{formik.errors.lastName}</p>
                )}
              </div>
            </div>

            {/* Email */}
            <div className='mb-4'>
              <label className='mb-1.5 block text-sm font-medium text-gray-700'>Email</label>
              <input
                type='email'
                name='email'
                onChange={formik.handleChange}
                value={formik.values.email}
                placeholder='budi@rejekibarokah.com'
                className='w-full rounded-xl border border-gray-300 px-4 py-3 text-sm transition focus:border-[#2a5298] focus:outline-none focus:ring-2 focus:ring-[#2a5298]/20'
              />
              {formik.errors.email && (
                <p className='mt-1 text-xs text-red-500'>{formik.errors.email}</p>
              )}
            </div>

            {/* Password */}
            <div className='mb-4'>
              <label className='mb-1.5 block text-sm font-medium text-gray-700'>Password</label>
              <div className='relative'>
                <input
                  type={showPassword ? 'text' : 'password'}
                  name='password'
                  onChange={formik.handleChange}
                  value={formik.values.password}
                  placeholder='Minimal 6 karakter'
                  className='w-full rounded-xl border border-gray-300 px-4 py-3 pr-11 text-sm transition focus:border-[#2a5298] focus:outline-none focus:ring-2 focus:ring-[#2a5298]/20'
                />
                <button
                  type='button'
                  onClick={() => setShowPassword(!showPassword)}
                  className='absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600'
                >
                  {showPassword ? <HiOutlineEyeOff className='h-5 w-5' /> : <HiOutlineEye className='h-5 w-5' />}
                </button>
              </div>
              {formik.errors.password && (
                <p className='mt-1 text-xs text-red-500'>{formik.errors.password}</p>
              )}
            </div>

            {/* Role */}
            <div className='mb-6'>
              <label className='mb-1.5 block text-sm font-medium text-gray-700'>Role</label>
              <select
                name='role'
                onChange={formik.handleChange}
                value={formik.values.role}
                className='w-full rounded-xl border border-gray-300 px-4 py-3 text-sm transition focus:border-[#2a5298] focus:outline-none focus:ring-2 focus:ring-[#2a5298]/20 bg-white'
              >
                <option value='CASHIER'>Kasir</option>
                <option value='SUPER_ADMIN'>Super Admin</option>
              </select>
            </div>

            <button
              type='submit'
              disabled={loading}
              className='w-full rounded-xl py-3 text-sm font-semibold text-white transition disabled:opacity-60'
              style={{ background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)' }}
            >
              {loading ? 'Memproses...' : 'Daftar Sekarang →'}
            </button>
          </form>

          <p className='mt-6 text-center text-sm text-gray-500'>
            Sudah punya akun?{' '}
            <Link href='/login' className='font-medium text-[#2a5298] hover:underline'>
              Masuk di sini
            </Link>
          </p>

          <p className='mt-8 text-center text-xs text-gray-400'>
            © 2025 Toko Besi Rejeki Barokah — Jombang
          </p>
        </div>
      </div>
    </div>
  );
}
