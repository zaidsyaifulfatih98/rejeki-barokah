'use client';

import { useEffect, useState } from 'react';
import axiosInstance from '@/utils/axiosInstance';

type Stats = {
  totalProducts: number;
  totalCategories: number;
  totalTransactions: number;
  totalRevenue: number;
  recentTransactions: {
    id: string;
    customerName: string | null;
    totalPrice: number;
    status: string;
    paymentMethod: string;
    createdAt: string;
  }[];
};

function formatRupiah(value: number) {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(value);
}

function formatDate(d: string) {
  return new Date(d).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });
}

const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? '';
const GA_CONFIGURED = GA_ID && GA_ID !== 'G-XXXXXXXXXX';

export default function ReportsPage() {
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
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Laporan & Analitik</h1>
        <p className="text-gray-500 text-sm mt-1">Ringkasan performa toko dan data pengunjung website</p>
      </div>

      {/* Google Analytics Status */}
      <div
        className={`rounded-xl border p-5 mb-6 ${GA_CONFIGURED ? 'bg-green-50 border-green-200' : 'bg-amber-50 border-amber-200'}`}
      >
        <div className="flex items-start gap-4">
          <div
            className={`flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center ${GA_CONFIGURED ? 'bg-green-100' : 'bg-amber-100'}`}
          >
            <svg className={`w-5 h-5 ${GA_CONFIGURED ? 'text-green-600' : 'text-amber-600'}`} fill="currentColor" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
          </div>
          <div className="flex-1">
            {GA_CONFIGURED ? (
              <>
                <p className="font-semibold text-green-800">Google Analytics Aktif ✓</p>
                <p className="text-sm text-green-700 mt-0.5">
                  Measurement ID: <code className="bg-green-100 px-1 rounded font-mono text-xs">{GA_ID}</code>
                </p>
                <p className="text-sm text-green-700 mt-1">
                  Tracking aktif untuk kunjungan halaman dan klik tombol WhatsApp. Lihat data lengkap di{' '}
                  <a
                    href={`https://analytics.google.com/analytics/web/#/p${GA_ID.replace('G-', '')}/reports/intelligenthome`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline font-medium hover:opacity-80"
                  >
                    Google Analytics Dashboard →
                  </a>
                </p>
              </>
            ) : (
              <>
                <p className="font-semibold text-amber-800">Google Analytics Belum Dikonfigurasi</p>
                <p className="text-sm text-amber-700 mt-1">
                  Untuk mengaktifkan tracking, ikuti langkah berikut:
                </p>
                <ol className="text-sm text-amber-700 mt-2 space-y-1 list-decimal list-inside">
                  <li>Buka <a href="https://analytics.google.com" target="_blank" rel="noopener noreferrer" className="underline">analytics.google.com</a> dan buat properti GA4 baru</li>
                  <li>Pada menu <strong>Admin → Data Streams → Web</strong>, salin <strong>Measurement ID</strong> (format: G-XXXXXXXXXX)</li>
                  <li>Buka file <code className="bg-amber-100 px-1 rounded font-mono text-xs">pos-app/.env.local</code></li>
                  <li>Ubah nilai <code className="bg-amber-100 px-1 rounded font-mono text-xs">NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX</code> dengan ID Anda</li>
                  <li>Restart server frontend</li>
                </ol>
              </>
            )}
          </div>
        </div>
      </div>

      {/* GA Event Tracking Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
              <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            </div>
            <div>
              <p className="font-semibold text-gray-800 text-sm">Kunjungan Halaman</p>
              <p className="text-xs text-gray-500">Event: <code className="bg-gray-100 px-1 rounded font-mono">page_view</code></p>
            </div>
          </div>
          <p className="text-xs text-gray-600">
            GA4 otomatis merekam setiap kunjungan ke homepage. Lihat di GA4:{' '}
            <strong>Reports → Engagement → Pages and screens</strong>
          </p>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#dcfce7' }}>
              <svg className="w-4 h-4" style={{ color: '#16a34a' }} fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
            </div>
            <div>
              <p className="font-semibold text-gray-800 text-sm">Klik Tombol WhatsApp</p>
              <p className="text-xs text-gray-500">Event: <code className="bg-gray-100 px-1 rounded font-mono">whatsapp_click</code></p>
            </div>
          </div>
          <p className="text-xs text-gray-600">
            Semua tombol WA di homepage dilacak dengan label sumber: <br />
            <code className="bg-gray-100 px-1 rounded font-mono text-xs">navbar</code>{' '}
            <code className="bg-gray-100 px-1 rounded font-mono text-xs">hero</code>{' '}
            <code className="bg-gray-100 px-1 rounded font-mono text-xs">cta_banner</code>{' '}
            <code className="bg-gray-100 px-1 rounded font-mono text-xs">footer</code>{' '}
            <code className="bg-gray-100 px-1 rounded font-mono text-xs">floating_button</code>
          </p>
        </div>
      </div>

      {/* GA Analytics Button */}
      {GA_CONFIGURED && (
        <div className="mb-6">
          <a
            href="https://analytics.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#1e3c72] hover:bg-[#2a5298] text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
            Buka Google Analytics Dashboard
          </a>
        </div>
      )}

      {/* ===== Internal Sales Report ===== */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden mb-6">
        <div className="px-5 py-4 border-b border-gray-100">
          <h2 className="font-semibold text-gray-700">Laporan Penjualan Internal</h2>
          <p className="text-xs text-gray-400 mt-0.5">Data dari database toko</p>
        </div>

        {loading ? (
          <div className="p-8 text-center text-gray-400">Memuat data...</div>
        ) : !stats ? (
          <div className="p-8 text-center text-gray-400">Gagal memuat data laporan</div>
        ) : (
          <div>
            {/* Stat Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-gray-100">
              {[
                { label: 'Total Pendapatan', value: formatRupiah(stats.totalRevenue), icon: '💰', color: 'text-green-600' },
                { label: 'Total Transaksi', value: stats.totalTransactions.toString(), icon: '🧾', color: 'text-blue-600' },
                { label: 'Jumlah Produk', value: stats.totalProducts.toString(), icon: '📦', color: 'text-purple-600' },
                { label: 'Kategori', value: stats.totalCategories.toString(), icon: '🏷️', color: 'text-orange-500' },
              ].map((item) => (
                <div key={item.label} className="p-5">
                  <p className="text-2xl mb-1">{item.icon}</p>
                  <p className={`text-2xl font-bold ${item.color}`}>{item.value}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{item.label}</p>
                </div>
              ))}
            </div>

            {/* Recent Transactions */}
            <div className="border-t border-gray-100">
              <div className="px-5 py-3 bg-gray-50">
                <p className="text-sm font-medium text-gray-600">Transaksi Terbaru</p>
              </div>
              <table className="w-full">
                <thead>
                  <tr className="text-xs font-semibold text-gray-500 uppercase tracking-wider text-left">
                    <th className="px-5 py-3">Pelanggan</th>
                    <th className="px-5 py-3 text-right">Total</th>
                    <th className="px-5 py-3 text-center">Status</th>
                    <th className="px-5 py-3 hidden sm:table-cell">Tanggal</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {stats.recentTransactions.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="px-5 py-6 text-center text-gray-400 text-sm">
                        Belum ada transaksi
                      </td>
                    </tr>
                  ) : (
                    stats.recentTransactions.map((trx) => (
                      <tr key={trx.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-5 py-3 text-sm font-medium text-gray-800">
                          {trx.customerName || 'Umum'}
                        </td>
                        <td className="px-5 py-3 text-sm font-semibold text-gray-800 text-right">
                          {formatRupiah(trx.totalPrice)}
                        </td>
                        <td className="px-5 py-3 text-center">
                          <span
                            className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                              trx.status === 'PAID'
                                ? 'bg-green-100 text-green-700'
                                : trx.status === 'WAITING_FOR_PAYMENT'
                                ? 'bg-yellow-100 text-yellow-700'
                                : trx.status === 'CANCELLED'
                                ? 'bg-red-100 text-red-700'
                                : 'bg-gray-100 text-gray-600'
                            }`}
                          >
                            {trx.status === 'PAID'
                              ? 'Lunas'
                              : trx.status === 'WAITING_FOR_PAYMENT'
                              ? 'Menunggu'
                              : trx.status === 'CANCELLED'
                              ? 'Batal'
                              : 'Kedaluwarsa'}
                          </span>
                        </td>
                        <td className="px-5 py-3 text-xs text-gray-500 hidden sm:table-cell">
                          {formatDate(trx.createdAt)}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* GA4 Where to find WhatsApp data */}
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <h3 className="font-semibold text-gray-700 mb-3 flex items-center gap-2">
          <span className="w-5 h-5 text-blue-600">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </span>
          Cara Melihat Data WhatsApp di Google Analytics
        </h3>
        <ol className="space-y-3 text-sm text-gray-600">
          <li className="flex gap-3">
            <span className="flex-shrink-0 w-6 h-6 bg-[#1e3c72] text-white rounded-full flex items-center justify-center text-xs font-bold">1</span>
            <span>Buka <a href="https://analytics.google.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">analytics.google.com</a> dan pilih properti website Anda</span>
          </li>
          <li className="flex gap-3">
            <span className="flex-shrink-0 w-6 h-6 bg-[#1e3c72] text-white rounded-full flex items-center justify-center text-xs font-bold">2</span>
            <span>Pergi ke <strong>Reports → Engagement → Events</strong></span>
          </li>
          <li className="flex gap-3">
            <span className="flex-shrink-0 w-6 h-6 bg-[#1e3c72] text-white rounded-full flex items-center justify-center text-xs font-bold">3</span>
            <span>Cari event <code className="bg-gray-100 px-1 rounded font-mono text-xs">whatsapp_click</code> untuk melihat berapa kali tombol WhatsApp diklik</span>
          </li>
          <li className="flex gap-3">
            <span className="flex-shrink-0 w-6 h-6 bg-[#1e3c72] text-white rounded-full flex items-center justify-center text-xs font-bold">4</span>
            <span>Klik event tersebut lalu lihat <strong>event_label</strong> untuk mengetahui tombol mana yang paling banyak diklik (hero, floating_button, dll.)</span>
          </li>
          <li className="flex gap-3">
            <span className="flex-shrink-0 w-6 h-6 bg-[#1e3c72] text-white rounded-full flex items-center justify-center text-xs font-bold">5</span>
            <span>Untuk data kunjungan homepage, pergi ke <strong>Reports → Engagement → Pages and screens</strong> dan cari path <code className="bg-gray-100 px-1 rounded font-mono text-xs">/</code></span>
          </li>
        </ol>
      </div>
    </div>
  );
}
