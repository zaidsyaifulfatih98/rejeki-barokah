'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { trackWhatsAppClick } from '@/utils/gtag';

/* Color theme from zaidsyaifulfatih.online
   Navy: #1e3c72 | Light navy: #2a5298 | Gold: #FFD700 | Light bg: #f8f9fa | Footer: #1a1a2e | WA: #25d366 */

const products = [
  { title: 'Besi Standart', desc: 'Besi standar berkualitas untuk berbagai kebutuhan konstruksi bangunan', image: '/products/besi-standart.jpeg' },
  { title: 'Besi Sepatu',   desc: 'Besi sepatu untuk pondasi dan struktur bangunan yang kuat',            image: '/products/besi-sepatu.jpeg' },
  { title: 'Besi Kolom',    desc: 'Besi kolom untuk tiang dan struktur vertikal bangunan',                image: '/products/besi-kolom.jpeg' },
  { title: 'Besi Begel',    desc: 'Besi begel untuk pengikatan struktur beton bertulang',                image: '/products/besi-begel.jpeg' },
  { title: 'Besi Afalan',   desc: 'Besi afalan dengan harga ekonomis untuk kebutuhan konstruksi',        image: '/products/besi-afalan.jpeg' },
  { title: 'Triplek',       desc: 'Triplek berbagai ukuran untuk bekisting dan kebutuhan lainnya',        image: '/products/triplek.jpeg' },
];

const services = [
  { title: 'Jasa Rakit Besi',    desc: 'Layanan perakitan besi untuk struktur bangunan sesuai kebutuhan dan spesifikasi proyek Anda' },
  { title: 'Potong & Tekuk Besi',desc: 'Jasa pemotongan dan penekukan besi sesuai ukuran yang Anda butuhkan' },
  { title: 'Pengiriman',         desc: 'Layanan pengiriman ke lokasi proyek Anda di area Jombang dan sekitarnya' },
];

const testimonials = [
  {
    initials: 'AS',
    name: 'Ahmad Syaiful',
    role: 'Kontraktor - Jombang',
    text: 'Pelayanan sangat memuaskan, besi berkualitas dan harga bersaing. Pak Mashadi sangat ramah dan membantu. Sudah langganan dari awal bangun rumah!',
    rating: 5,
  },
  {
    initials: 'BW',
    name: 'Budi Wijaya',
    role: 'Pemilik Rumah - Diwek',
    text: 'Jasa rakit besinya rapi dan cepat. Pengiriman tepat waktu. Sangat membantu proyek pembangunan rumah saya. Recommended!',
    rating: 5,
  },
  {
    initials: 'SR',
    name: 'Slamet Riyadi',
    role: 'Tukang Bangunan - Mojoagung',
    text: 'Sudah 3 tahun langganan di sini. Kualitas besi terjamin, harga transparan, dan pelayanan cepat. Pak Mashadi orangnya jujur dan amanah.',
    rating: 5,
  },
];

const WA_URL =
  'https://wa.me/6281555704055?text=Halo%20Pak%20Mashadi,%20saya%20ingin%20bertanya%20tentang%20produk%20besi%20bangunan';
const WA_ORDER_URL =
  'https://wa.me/6281555704055?text=Halo%20Pak%20Mashadi,%20saya%20ingin%20memesan%20besi%20bangunan';
const TEL = 'tel:+6281555704055';

const serviceIcons = [
  // Jasa Rakit - wrench
  <svg key='0' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth={2} strokeLinecap='round' strokeLinejoin='round' className='w-7 h-7'><path d='M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z' /></svg>,
  // Potong - scissors
  <svg key='1' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth={2} strokeLinecap='round' strokeLinejoin='round' className='w-7 h-7'><circle cx='6' cy='6' r='3' /><circle cx='6' cy='18' r='3' /><line x1='20' y1='4' x2='8.12' y2='15.88' /><line x1='14.47' y1='14.48' x2='20' y2='20' /><line x1='8.12' y1='8.12' x2='12' y2='12' /></svg>,
  // Pengiriman - truck
  <svg key='2' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth={2} strokeLinecap='round' strokeLinejoin='round' className='w-7 h-7'><rect x='1' y='3' width='15' height='13' /><polygon points='16 8 20 8 23 11 23 16 16 16 16 8' /><circle cx='5.5' cy='18.5' r='2.5' /><circle cx='18.5' cy='18.5' r='2.5' /></svg>,
];

export default function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className='min-h-screen bg-white text-gray-800'>

      {/* ===== NAVBAR ===== */}
      <nav style={{ backgroundColor: 'rgba(30,60,114,0.98)' }} className='fixed top-0 left-0 right-0 z-50 shadow-md'>
        <div className='max-w-6xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='flex items-center justify-between h-16'>
            {/* Logo */}
            <a href='#' className='flex items-center gap-2'>
              <span className='font-bold text-xl' style={{ color: '#FFD700' }}>
                UD. Rejeki Barokah
              </span>
            </a>

            {/* Desktop Nav */}
            <div className='hidden md:flex items-center gap-8'>
              {['#produk|Produk', '#layanan|Layanan', '#toko|Info Toko', '#kontak|Kontak'].map((item) => {
                const [href, label] = item.split('|');
                return (
                  <a key={href} href={href} className='text-sm font-medium text-white/80 hover:text-yellow-300 transition-colors'>
                    {label}
                  </a>
                );
              })}
              <a
                href={WA_URL}
                target='_blank'
                rel='noopener noreferrer'
                onClick={() => trackWhatsAppClick('navbar')}
                className='rounded-lg px-4 py-2 text-sm font-semibold text-[#1e3c72] transition-colors hover:opacity-90'
                style={{ backgroundColor: '#FFD700' }}
              >
                Hubungi Kami
              </a>
            </div>

            {/* Mobile Hamburger */}
            <button
              className='md:hidden p-2 rounded-lg text-white hover:text-yellow-300 transition-colors'
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label='Toggle menu'
            >
              {menuOpen ? (
                <svg className='w-6 h-6' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                  <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M6 18L18 6M6 6l12 12' />
                </svg>
              ) : (
                <svg className='w-6 h-6' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                  <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M4 6h16M4 12h16M4 18h16' />
                </svg>
              )}
            </button>
          </div>

          {/* Mobile Menu */}
          {menuOpen && (
            <div className='md:hidden border-t border-white/10 py-3 flex flex-col gap-1'>
              {['#produk|Produk', '#layanan|Layanan', '#toko|Info Toko', '#kontak|Kontak'].map((item) => {
                const [href, label] = item.split('|');
                return (
                  <a
                    key={href}
                    href={href}
                    onClick={() => setMenuOpen(false)}
                    className='px-3 py-2 text-sm font-medium text-white/80 hover:text-yellow-300 rounded-lg transition-colors'
                  >
                    {label}
                  </a>
                );
              })}
              <a
                href={WA_URL}
                target='_blank'
                rel='noopener noreferrer'
                onClick={() => { setMenuOpen(false); trackWhatsAppClick('navbar_mobile'); }}
                className='mx-3 mt-2 rounded-lg px-4 py-2.5 text-center text-sm font-semibold text-[#1e3c72]'
                style={{ backgroundColor: '#FFD700' }}
              >
                Hubungi Kami
              </a>
            </div>
          )}
        </div>
      </nav>

      {/* ===== HERO ===== */}
      <section
        className='relative pt-16 text-white overflow-hidden'
        style={{
          backgroundImage:
            'linear-gradient(135deg, rgba(30,60,114,0.92) 0%, rgba(42,82,152,0.92) 100%), url("https://images.unsplash.com/photo-1504307651254-35680f356dfd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className='relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-36 text-center'>
          {/* Badge */}
          <div
            className='inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-medium mb-6'
            style={{ backgroundColor: 'rgba(255,215,0,0.2)', borderColor: '#FFD700', color: '#FFD700' }}
          >
            <svg style={{ color: '#FFD700' }} className='w-4 h-4 fill-current' viewBox='0 0 20 20'><path d='M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z' /></svg>
            Terpercaya Sejak Lama
          </div>

          <h1 className='text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight'>
            UD. Rejeki Barokah
          </h1>
          <p className='text-lg sm:text-xl font-semibold mb-4' style={{ color: '#FFD700' }}>
            Toko Besi Bangunan & Jasa Rakit Profesional
          </p>
          <p className='text-base sm:text-lg text-gray-200 mb-10 max-w-2xl mx-auto'>
            Menyediakan berbagai kebutuhan besi bangunan berkualitas tinggi dan jasa rakit terpercaya
            dengan harga kompetitif di Jombang
          </p>

          <div className='flex flex-col sm:flex-row gap-4 justify-center'>
            <a
              href={WA_URL}
              target='_blank'
              rel='noopener noreferrer'
              onClick={() => trackWhatsAppClick('hero')}
              className='inline-flex items-center justify-center gap-2 rounded-xl px-7 py-3.5 text-base font-bold text-[#1e3c72] transition-opacity hover:opacity-90 shadow-lg'
              style={{ backgroundColor: '#FFD700' }}
            >
              <svg className='w-5 h-5' fill='currentColor' viewBox='0 0 24 24'>
                <path d='M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z' />
              </svg>
              Hubungi Kami
            </a>
            <a
              href='#produk'
              className='inline-flex items-center justify-center gap-2 rounded-xl border-2 border-white/40 bg-white/10 px-7 py-3.5 text-base font-bold text-white hover:bg-white/20 transition-all'
            >
              Lihat Produk
              <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M19 9l-7 7-7-7' />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* ===== PRODUCTS ===== */}
      <section id='produk' style={{ backgroundColor: '#f8f9fa' }} className='py-20'>
        <div className='max-w-6xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='text-center mb-12'>
            <h2 className='text-3xl sm:text-4xl font-bold mb-2' style={{ color: '#1e3c72' }}>Produk Kami</h2>
            <div className='mx-auto mb-3 h-1 w-16 rounded-full' style={{ backgroundColor: '#FFD700' }} />
            <p className='text-gray-500 max-w-xl mx-auto'>Berbagai macam besi bangunan berkualitas tinggi</p>
          </div>
          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
            {products.map((product) => (
              <div
                key={product.title}
                className='rounded-2xl bg-white shadow-sm hover:shadow-md transition-all border border-gray-100 overflow-hidden'
              >
                {/* Product Image */}
                <div className='relative h-48 w-full bg-gray-100'>
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    className='object-cover'
                    sizes='(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw'
                  />
                </div>
                {/* Card Body */}
                <div className='p-5'>
                  <h3 className='text-lg font-semibold mb-1' style={{ color: '#1e3c72' }}>{product.title}</h3>
                  <p className='text-sm text-gray-500 leading-relaxed'>{product.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SERVICES ===== */}
      <section
        id='layanan'
        className='py-20 text-white'
        style={{
          backgroundImage: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)',
        }}
      >
        <div className='max-w-6xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='text-center mb-12'>
            <h2 className='text-3xl sm:text-4xl font-bold text-white mb-2'>Layanan Kami</h2>
            <div className='mx-auto mb-3 h-1 w-16 rounded-full' style={{ backgroundColor: '#FFD700' }} />
            <p className='text-white/70 max-w-xl mx-auto'>Jasa profesional untuk kebutuhan konstruksi Anda</p>
          </div>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
            {services.map((service, i) => (
              <div
                key={service.title}
                className='rounded-2xl p-8 border border-white/20 hover:border-white/40 transition-all'
                style={{ backgroundColor: 'rgba(255,255,255,0.1)' }}
              >
                <div
                  className='mb-4 flex h-14 w-14 items-center justify-center rounded-2xl'
                  style={{ backgroundColor: 'rgba(255,215,0,0.2)', color: '#FFD700' }}
                >
                  {serviceIcons[i]}
                </div>
                <h3 className='text-xl font-semibold text-white mb-3'>{service.title}</h3>
                <p className='text-sm text-white/70 leading-relaxed'>{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== STORE INFO ===== */}
      <section id='toko' className='py-20 bg-white'>
        <div className='max-w-6xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='text-center mb-12'>
            <h2 className='text-3xl sm:text-4xl font-bold mb-2' style={{ color: '#1e3c72' }}>Informasi Toko</h2>
            <div className='mx-auto mb-3 h-1 w-16 rounded-full' style={{ backgroundColor: '#FFD700' }} />
            <p className='text-gray-500 max-w-xl mx-auto'>Temukan kami dan dapatkan besi bangunan terbaik</p>
          </div>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
            {[
              {
                icon: (
                  <svg className='w-6 h-6' fill='none' stroke='white' viewBox='0 0 24 24'>
                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z' />
                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M15 11a3 3 0 11-6 0 3 3 0 016 0z' />
                  </svg>
                ),
                title: 'Alamat',
                content: <p className='text-sm text-gray-600 leading-relaxed'>Jl. Dusun Gedangan RT.01 RW.07, Gedangan, Ngudirejo, Kec. Diwek, Kabupaten Jombang, Jawa Timur 61471</p>,
              },
              {
                icon: (
                  <svg className='w-6 h-6' fill='none' stroke='white' viewBox='0 0 24 24'>
                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' />
                  </svg>
                ),
                title: 'Jam Operasional',
                content: (
                  <>
                    <p className='text-sm text-gray-600'>Senin - Sabtu</p>
                    <p className='text-base font-bold mt-1' style={{ color: '#1e3c72' }}>07.00 AM - 04.00 PM</p>
                  </>
                ),
              },
              {
                icon: (
                  <svg className='w-6 h-6' fill='none' stroke='white' viewBox='0 0 24 24'>
                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z' />
                  </svg>
                ),
                title: 'Hubungi Kami',
                content: (
                  <>
                    <a href={TEL} className='text-base font-bold hover:opacity-80' style={{ color: '#1e3c72' }}>0815-5570-4055</a>
                    <p className='text-sm text-gray-500 mt-1'>(Pak Mashadi)</p>
                  </>
                ),
              },
            ].map((item) => (
              <div key={item.title} style={{ backgroundColor: '#f8f9fa' }} className='rounded-2xl p-6 border border-gray-200'>
                <div className='mb-4 flex h-12 w-12 items-center justify-center rounded-xl' style={{ backgroundColor: '#1e3c72' }}>
                  {item.icon}
                </div>
                <h3 className='text-lg font-semibold mb-2' style={{ color: '#1e3c72' }}>{item.title}</h3>
                {item.content}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section style={{ backgroundColor: '#f8f9fa' }} className='py-20'>
        <div className='max-w-6xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='text-center mb-12'>
            <h2 className='text-3xl sm:text-4xl font-bold mb-2' style={{ color: '#1e3c72' }}>Testimoni Pelanggan</h2>
            <div className='mx-auto mb-3 h-1 w-16 rounded-full' style={{ backgroundColor: '#FFD700' }} />
            <p className='text-gray-500 max-w-xl mx-auto'>Apa kata pelanggan kami tentang layanan kami</p>
          </div>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
            {testimonials.map((t) => (
              <div key={t.name} className='rounded-2xl bg-white border border-gray-100 p-6 shadow-sm'>
                <div className='flex gap-1 mb-4'>
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <svg key={i} style={{ color: '#FFD700' }} className='w-4 h-4 fill-current' viewBox='0 0 20 20'><path d='M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z' /></svg>
                  ))}
                </div>
                <p className='text-sm text-gray-600 leading-relaxed mb-6 italic'>&ldquo;{t.text}&rdquo;</p>
                <div className='flex items-center gap-3'>
                  <div
                    className='flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold text-white'
                    style={{ backgroundColor: '#1e3c72' }}
                  >
                    {t.initials}
                  </div>
                  <div>
                    <p className='text-sm font-semibold' style={{ color: '#1e3c72' }}>{t.name}</p>
                    <p className='text-xs text-gray-400'>{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA BANNER ===== */}
      <section
        className='py-20 text-white'
        style={{ backgroundImage: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)' }}
      >
        <div className='max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center'>
          <h2 className='text-3xl sm:text-4xl font-bold text-white mb-4'>
            Butuh Besi Bangunan Berkualitas?
          </h2>
          <p className='text-white/80 text-lg mb-8 max-w-2xl mx-auto'>
            Hubungi kami sekarang untuk konsultasi dan pemesanan. Kami siap melayani kebutuhan konstruksi Anda!
          </p>
          <div className='flex flex-col sm:flex-row gap-4 justify-center'>
            <a
              href={WA_ORDER_URL}
              target='_blank'
              rel='noopener noreferrer'
              onClick={() => trackWhatsAppClick('cta_banner')}
              className='inline-flex items-center justify-center gap-2 rounded-xl px-7 py-3.5 text-base font-bold text-white transition-opacity hover:opacity-90 shadow-lg'
              style={{ backgroundColor: '#25d366' }}
            >
              <svg className='w-5 h-5' fill='currentColor' viewBox='0 0 24 24'>
                <path d='M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z' />
              </svg>
              Chat WhatsApp
            </a>
            <a
              href={TEL}
              className='inline-flex items-center justify-center gap-2 rounded-xl border-2 border-white/40 bg-white/10 px-7 py-3.5 text-base font-bold text-white hover:bg-white/20 transition-all'
            >
              <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z' />
              </svg>
              Telepon Sekarang
            </a>
          </div>
        </div>
      </section>

      {/* ===== CONTACT & MAP ===== */}
      <section id='kontak' className='py-20 bg-white'>
        <div className='max-w-6xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='text-center mb-12'>
            <h2 className='text-3xl sm:text-4xl font-bold mb-2' style={{ color: '#1e3c72' }}>Hubungi & Kunjungi Kami</h2>
            <div className='mx-auto mb-3 h-1 w-16 rounded-full' style={{ backgroundColor: '#FFD700' }} />
            <p className='text-gray-500 max-w-xl mx-auto'>Kami siap melayani Anda</p>
          </div>
          <div className='grid grid-cols-1 lg:grid-cols-2 gap-8 items-start'>
            {/* Contact Info */}
            <div>
              <h3 className='text-xl font-semibold mb-3' style={{ color: '#1e3c72' }}>Informasi Kontak</h3>
              <p className='text-gray-500 text-sm mb-6'>
                Jangan ragu untuk menghubungi kami jika ada pertanyaan tentang produk atau layanan kami.
              </p>
              <ul className='space-y-5'>
                {[
                  {
                    icon: (
                      <svg className='w-5 h-5 text-white' fill='none' stroke='white' viewBox='0 0 24 24'>
                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z' />
                      </svg>
                    ),
                    label: 'Nama Pemilik',
                    value: 'Pak Mashadi',
                    href: undefined as string | undefined,
                  },
                  {
                    icon: (
                      <svg className='w-5 h-5' fill='none' stroke='white' viewBox='0 0 24 24'>
                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z' />
                      </svg>
                    ),
                    label: 'Telepon / WhatsApp',
                    value: '0815-5570-4055',
                    href: TEL,
                  },
                  {
                    icon: (
                      <svg className='w-5 h-5' fill='none' stroke='white' viewBox='0 0 24 24'>
                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z' />
                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M15 11a3 3 0 11-6 0 3 3 0 016 0z' />
                      </svg>
                    ),
                    label: 'Alamat Lengkap',
                    value: 'Jl. Dusun Gedangan RT.01 RW.07, Gedangan, Ngudirejo, Kec. Diwek, Kabupaten Jombang, Jawa Timur 61471',
                    href: undefined as string | undefined,
                  },
                  {
                    icon: (
                      <svg className='w-5 h-5' fill='none' stroke='white' viewBox='0 0 24 24'>
                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' />
                      </svg>
                    ),
                    label: 'Jam Operasional',
                    value: 'Senin - Minggu: 07.00 - 16.00 WIB',
                    href: undefined as string | undefined,
                  },
                ].map((item) => (
                  <li key={item.label} className='flex items-start gap-4'>
                    <div className='flex h-10 w-10 shrink-0 items-center justify-center rounded-xl' style={{ backgroundColor: '#1e3c72' }}>
                      {item.icon}
                    </div>
                    <div>
                      <p className='text-xs font-semibold uppercase tracking-wide text-gray-400'>{item.label}</p>
                      {item.href ? (
                        <a href={item.href} className='text-sm font-semibold hover:opacity-80' style={{ color: '#1e3c72' }}>
                          {item.value}
                        </a>
                      ) : (
                        <p className='text-sm text-gray-700'>{item.value}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            {/* Map */}
            <div className='rounded-2xl overflow-hidden border border-gray-200 shadow-sm' style={{ minHeight: '360px' }}>
              <iframe
                src='https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3955.3547304195905!2d112.22068537496673!3d-7.610143592389082!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e786b97153b1025%3A0xc2fab330f8ec574d!2sUD.%20Rejeki%20Barokah!5e0!3m2!1sid!2sid!4v1716900000000!5m2!1sid!2sid'
                width='100%'
                height='400'
                style={{ border: 0 }}
                allowFullScreen
                loading='lazy'
                referrerPolicy='no-referrer-when-downgrade'
                title='Lokasi UD. Rejeki Barokah'
              />
            </div>
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer style={{ backgroundColor: '#1a1a2e' }} className='text-gray-400'>
        <div className='max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12'>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-10'>
            {/* Brand */}
            <div>
              <div className='flex items-center gap-2 mb-4'>
                <span className='font-bold text-lg' style={{ color: '#FFD700' }}>UD. Rejeki Barokah</span>
              </div>
              <p className='text-sm leading-relaxed'>
                Toko besi bangunan dan jasa rakit terpercaya di Jombang. Menyediakan berbagai kebutuhan besi konstruksi dengan kualitas terbaik dan harga kompetitif.
              </p>
              <div className='flex gap-3 mt-4'>
                <a
                  href={WA_ORDER_URL}
                  target='_blank'
                  rel='noopener noreferrer'
                  onClick={() => trackWhatsAppClick('footer')}
                  className='flex h-9 w-9 items-center justify-center rounded-lg transition-opacity hover:opacity-80'
                  style={{ backgroundColor: '#25d366' }}
                  aria-label='WhatsApp'
                >
                  <svg className='w-4 h-4 text-white' fill='currentColor' viewBox='0 0 24 24'>
                    <path d='M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z' />
                  </svg>
                </a>
                <a
                  href={TEL}
                  className='flex h-9 w-9 items-center justify-center rounded-lg transition-opacity hover:opacity-80'
                  style={{ backgroundColor: '#1e3c72' }}
                  aria-label='Telepon'
                >
                  <svg className='w-4 h-4 text-white' fill='none' stroke='white' viewBox='0 0 24 24'>
                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z' />
                  </svg>
                </a>
              </div>
            </div>
            {/* Menu */}
            <div>
              <h4 className='font-semibold text-white mb-4'>Menu</h4>
              <ul className='space-y-2 text-sm'>
                {[
                  { href: '#produk', label: 'Produk' },
                  { href: '#layanan', label: 'Layanan' },
                  { href: '#toko', label: 'Info Toko' },
                  { href: '#kontak', label: 'Kontak' },
                ].map((item) => (
                  <li key={item.href}>
                    <a href={item.href} className='hover:text-yellow-400 transition-colors'>
                      {item.label}
                    </a>
                  </li>
                ))}
                <li>
                  <Link href='/login' className='hover:text-yellow-400 transition-colors'>
                    Login Admin
                  </Link>
                </li>
              </ul>
            </div>
            {/* Kontak Cepat */}
            <div>
              <h4 className='font-semibold text-white mb-4'>Kontak Cepat</h4>
              <ul className='space-y-3 text-sm'>
                <li className='flex items-start gap-2'>
                  <svg style={{ color: '#FFD700' }} className='w-4 h-4 mt-0.5 shrink-0' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z' />
                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M15 11a3 3 0 11-6 0 3 3 0 016 0z' />
                  </svg>
                  <span>Kec. Diwek, Kabupaten Jombang, Jawa Timur</span>
                </li>
                <li className='flex items-center gap-2'>
                  <svg style={{ color: '#FFD700' }} className='w-4 h-4 shrink-0' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z' />
                  </svg>
                  <a href={TEL} className='hover:text-yellow-400 transition-colors'>0815-5570-4055</a>
                </li>
                <li className='flex items-center gap-2'>
                  <svg style={{ color: '#FFD700' }} className='w-4 h-4 shrink-0' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' />
                  </svg>
                  <span>Senin - Minggu, 07.00 - 16.00 WIB</span>
                </li>
              </ul>
            </div>
          </div>
          <div className='mt-10 border-t border-white/10 pt-6 text-center text-xs text-gray-500'>
            &copy; {new Date().getFullYear()} UD. Rejeki Barokah. All rights reserved.
          </div>
        </div>
      </footer>

      {/* ===== WHATSAPP FLOATING BUTTON ===== */}
      <a
        href={WA_URL}
        target='_blank'
        rel='noopener noreferrer'
        onClick={() => trackWhatsAppClick('floating_button')}
        className='fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full shadow-lg transition-transform hover:scale-110'
        style={{ backgroundColor: '#25d366' }}
        aria-label='Chat WhatsApp'
      >
        <svg className='w-7 h-7 text-white' fill='currentColor' viewBox='0 0 24 24'>
          <path d='M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z' />
        </svg>
      </a>
    </div>
  );
}
