import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';

export default function Dashboard({ auth, totalKunjungan, totalBuku, totalKategori, totalBerita, totalPeminjaman, peminjamanMenunggu, peminjamanAktif }) {
    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-emerald-800 leading-tight">Dashboard Utama</h2>}
        >
            <Head title="Dashboard" />

            <div className="py-12 min-h-screen bg-gray-50">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">

                    {/* Banner Selamat Datang & Logo */}
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg mb-8 flex items-center p-8 border-l-8 border-emerald-700">
                        <img
                            src="/images/logo.png"
                            alt="Logo Yayasan Ash-Shiddiqin"
                            className="w-24 h-24 object-contain mr-6 drop-shadow-sm"
                        />
                        <div>
                            <h3 className="text-3xl font-extrabold text-emerald-800 tracking-tight">Yayasan Ash-Shiddiqin Syahdan</h3>
                            <h4 className="text-lg font-semibold text-gray-600 mt-1">Sistem Informasi Perpustakaan</h4>
                            <p className="text-gray-500 mt-2">Selamat datang kembali, <span className="font-semibold text-emerald-700">{auth.user.name}</span>! Berikut adalah ringkasan data perpustakaan hari ini.</p>
                        </div>
                    </div>

                    {/* Kartu Statistik */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                        {/* Kartu Kunjungan */}
                        <div className="bg-white rounded-xl shadow-sm p-6 border border-emerald-100 flex items-center hover:shadow-md transition-shadow">
                            <div className="p-4 rounded-full bg-emerald-100 text-emerald-700 mr-4">
                                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                                </svg>
                            </div>
                            <div>
                                <p className="text-sm font-semibold text-gray-500">Total Kunjungan</p>
                                <p className="text-3xl font-bold text-gray-800">{totalKunjungan}</p>
                            </div>
                        </div>

                        {/* Kartu Koleksi Buku */}
                        <div className="bg-white rounded-xl shadow-sm p-6 border border-emerald-100 flex items-center hover:shadow-md transition-shadow">
                            <div className="p-4 rounded-full bg-emerald-100 text-emerald-700 mr-4">
                                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                                </svg>
                            </div>
                            <div>
                                <p className="text-sm font-semibold text-gray-500">Koleksi Buku</p>
                                <p className="text-3xl font-bold text-gray-800">{totalBuku}</p>
                            </div>
                        </div>

                        {/* Kartu Kategori */}
                        <div className="bg-white rounded-xl shadow-sm p-6 border border-emerald-100 flex items-center hover:shadow-md transition-shadow">
                            <div className="p-4 rounded-full bg-emerald-100 text-emerald-700 mr-4">
                                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"></path>
                                </svg>
                            </div>
                            <div>
                                <p className="text-sm font-semibold text-gray-500">Kategori Buku</p>
                                <p className="text-3xl font-bold text-gray-800">{totalKategori}</p>
                            </div>
                        </div>

                        {/* Kartu Berita */}
                        <div className="bg-white rounded-xl shadow-sm p-6 border border-emerald-100 flex items-center hover:shadow-md transition-shadow">
                            <div className="p-4 rounded-full bg-emerald-100 text-emerald-700 mr-4">
                                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"></path>
                                </svg>
                            </div>
                            <div>
                                <p className="text-sm font-semibold text-gray-500">Berita/Info</p>
                                <p className="text-3xl font-bold text-gray-800">{totalBerita}</p>
                            </div>
                        </div>

                        {/* Kartu Total Peminjaman */}
                        <div className="bg-white rounded-xl shadow-sm p-6 border border-emerald-100 flex items-center hover:shadow-md transition-shadow">
                            <div className="p-4 rounded-full bg-blue-100 text-blue-700 mr-4">
                                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
                                </svg>
                            </div>
                            <div>
                                <p className="text-sm font-semibold text-gray-500">Total Peminjaman</p>
                                <p className="text-3xl font-bold text-gray-800">{totalPeminjaman}</p>
                            </div>
                        </div>

                        {/* Kartu Menunggu Persetujuan */}
                        <div className="bg-white rounded-xl shadow-sm p-6 border border-yellow-200 flex items-center hover:shadow-md transition-shadow">
                            <div className="p-4 rounded-full bg-yellow-100 text-yellow-700 mr-4">
                                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                </svg>
                            </div>
                            <div>
                                <p className="text-sm font-semibold text-gray-500">Menunggu Persetujuan</p>
                                <p className="text-3xl font-bold text-yellow-600">{peminjamanMenunggu}</p>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
