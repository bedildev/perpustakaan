import { Head, Link, router, usePage } from '@inertiajs/react';
import Swal from 'sweetalert2';
import { useState, useEffect } from 'react';

export default function Katalog({ auth, semuaBuku, kategoriList, namaPeminjam = [] }) {
    const { flash } = usePage().props;
    const [search, setSearch] = useState('');
    const [filterKategori, setFilterKategori] = useState('');

    useEffect(() => {
        if (flash.message) {
            Swal.fire({
                title: 'Berhasil!',
                text: flash.message,
                icon: 'success',
                confirmButtonColor: '#059669'
            });
        }
    }, [flash.message]);

    const handlePinjam = (buku) => {
        if (buku.stok < 1) {
            Swal.fire('Maaf', 'Stok buku ini sedang habis.', 'error');
            return;
        }

        // Tampilkan Detail Buku Dulu
        Swal.fire({
            title: buku.judul,
            html: `
                <div class="text-left mt-4 text-sm text-gray-700">
                    <div class="flex justify-center mb-4">
                        ${buku.cover_buku 
                            ? `<img src="/storage/${buku.cover_buku}" alt="Cover" class="h-48 w-32 object-cover rounded shadow-md border border-gray-200" />`
                            : `<div class="h-48 w-32 bg-gray-100 flex items-center justify-center rounded shadow-sm border border-gray-200 text-gray-400">No Cover</div>`
                        }
                    </div>
                    <table class="w-full">
                        <tr><td class="py-1 font-semibold w-1/3">Penulis</td><td>: ${buku.penulis || 'Tidak diketahui'}</td></tr>
                        <tr><td class="py-1 font-semibold">Kategori</td><td>: ${buku.kategori?.nama_kategori || 'Tanpa Kategori'}</td></tr>
                        <tr><td class="py-1 font-semibold">Sisa Stok</td><td>: <span class="text-emerald-600 font-bold">${buku.stok}</span> buku</td></tr>
                    </table>
                </div>
            `,
            showCancelButton: true,
            confirmButtonColor: '#059669',
            cancelButtonColor: '#6b7280',
            confirmButtonText: 'Lanjut Pinjam',
            cancelButtonText: 'Tutup',
        }).then((result) => {
            if (result.isConfirmed) {
                // Lanjut ke Form Input Nama
                Swal.fire({
                    title: `Data Peminjam`,
                    html: `Silakan isi nama Anda untuk meminjam <b>${buku.judul}</b>`,
                    input: 'text',
                    inputPlaceholder: 'Nama Lengkap...',
                    icon: 'info',
                    showCancelButton: true,
                    confirmButtonColor: '#059669',
                    cancelButtonColor: '#dc2626',
                    confirmButtonText: 'Ajukan Pinjaman',
                    cancelButtonText: 'Batal',
                    inputValidator: (value) => {
                        if (!value || value.trim() === '') {
                            return 'Nama tidak boleh kosong!';
                        }
                    }
                }).then((formResult) => {
                    if (formResult.isConfirmed) {
                        router.post(route('peminjaman.store-public'), {
                            nama_peminjam: formResult.value,
                            buku_id: buku.id
                        });
                    }
                });
            }
        });
    };

    // Filter buku berdasarkan pencarian dan kategori
    const bukuFiltered = semuaBuku.filter((buku) => {
        const cocokSearch = search === '' ||
            buku.judul.toLowerCase().includes(search.toLowerCase()) ||
            (buku.penulis && buku.penulis.toLowerCase().includes(search.toLowerCase()));
        const cocokKategori = filterKategori === '' || buku.kategori_id === parseInt(filterKategori);
        return cocokSearch && cocokKategori;
    });

    return (
        <div className="min-h-screen bg-gray-50 selection:bg-emerald-500 selection:text-white">
            <Head title="Katalog Buku" />

            {/* Navbar */}
            <nav className="bg-white shadow-sm border-b border-emerald-100 p-4 sticky top-0 z-50">
                <div className="max-w-7xl mx-auto flex justify-between items-center">
                    <div className="flex items-center space-x-3">
                        <Link href="/">
                            <img src="/images/logo.png" alt="Logo Yayasan" className="h-10 w-auto" />
                        </Link>
                        <Link href="/" className="font-bold text-xl text-emerald-800">Perpus Ash-Shiddiqin</Link>
                    </div>
                    <div className="flex items-center space-x-4">
                        <Link href="/" className="text-emerald-700 font-semibold hover:text-emerald-900">
                            Beranda
                        </Link>
                        {auth.user ? (
                            <Link href="/dashboard" className="text-emerald-700 font-semibold hover:text-emerald-900 underline">
                                Dashboard
                            </Link>
                        ) : (
                            <Link href="/login" className="bg-emerald-600 text-white px-5 py-2 rounded-full font-bold hover:bg-emerald-700 transition">
                                Login Admin
                            </Link>
                        )}
                    </div>
                </div>
            </nav>

            {/* Header */}
            <div className="bg-emerald-800 text-white py-12 px-6 text-center">
                <h1 className="text-3xl md:text-4xl font-extrabold mb-2">Katalog Buku Perpustakaan</h1>
                <p className="text-emerald-200 text-lg">Temukan dan pinjam buku yang tersedia di perpustakaan kami.</p>
            </div>

            {/* Search & Filter */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="flex flex-col sm:flex-row gap-4 mb-8">
                    <input
                        type="text"
                        placeholder="Cari judul atau penulis..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:ring-emerald-500 focus:border-emerald-500"
                    />
                    <select
                        value={filterKategori}
                        onChange={(e) => setFilterKategori(e.target.value)}
                        className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-emerald-500 focus:border-emerald-500"
                    >
                        <option value="">Semua Kategori</option>
                        {kategoriList.map((kat) => (
                            <option key={kat.id} value={kat.id}>{kat.nama_kategori}</option>
                        ))}
                    </select>
                </div>

                {/* Info jumlah */}
                <p className="text-sm text-gray-500 mb-4">
                    Menampilkan {bukuFiltered.length} dari {semuaBuku.length} buku
                </p>

                {/* Grid Buku */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {bukuFiltered.length > 0 ? (
                        bukuFiltered.map((buku) => (
                            <div key={buku.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition flex flex-col">
                                <div className="p-5 flex-1 flex flex-col">
                                    <div className="flex justify-center mb-4">
                                        {buku.cover_buku ? (
                                            <img src={`/storage/${buku.cover_buku}`} alt={buku.judul} className="h-48 w-32 object-cover rounded shadow-md border border-gray-200" />
                                        ) : (
                                            <div className="h-48 w-32 bg-gray-100 flex items-center justify-center rounded shadow-sm border border-gray-200 text-gray-400">
                                                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                                            </div>
                                        )}
                                    </div>
                                    <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded mb-2 inline-block self-start">
                                        {buku.kategori?.nama_kategori || 'Tanpa Kategori'}
                                    </span>
                                    <h3 className="text-lg font-bold text-gray-900 mt-2 mb-1">{buku.judul}</h3>
                                    <p className="text-sm text-gray-500 mb-3">Penulis: {buku.penulis || 'Tidak diketahui'}</p>
                                    <div className="mt-auto">
                                        <p className="text-sm font-semibold text-gray-700">
                                            Sisa Stok: <span className={buku.stok > 0 ? "text-emerald-600" : "text-red-600"}>{buku.stok}</span>
                                        </p>
                                    </div>
                                </div>
                                <div className="p-4 bg-gray-50 border-t border-gray-100 text-center">
                                    <button
                                        onClick={() => handlePinjam(buku)}
                                        className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 px-4 rounded transition"
                                    >
                                        Pinjam Buku Ini
                                    </button>
                                </div>
                            </div>
                        ))
                    ) : (
                        <p className="text-gray-500 col-span-full text-center py-8">Tidak ada buku yang cocok dengan pencarian.</p>
                    )}
                </div>
            </div>

            {/* Footer */}
            <footer className="bg-white py-6 text-center text-sm text-gray-500 border-t border-gray-200">
                &copy; {new Date().getFullYear()} Yayasan Ash-Shiddiqin Syahdan.
            </footer>
        </div>
    );
}
