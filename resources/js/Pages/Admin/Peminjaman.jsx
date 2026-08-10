import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router } from '@inertiajs/react';
import Swal from 'sweetalert2';
import { useState } from 'react';

export default function Peminjaman({ auth, peminjaman }) {
    const [search, setSearch] = useState('');
    const [filterStatus, setFilterStatus] = useState('');
    const [page, setPage] = useState(1);
    const perPage = 10;

    const handleUpdateStatus = (id, newStatus, pesan) => {
        Swal.fire({
            title: 'Konfirmasi Tindakan',
            text: pesan,
            icon: 'question',
            showCancelButton: true,
            confirmButtonColor: '#059669',
            cancelButtonColor: '#dc2626',
            confirmButtonText: 'Ya, Lanjutkan',
            cancelButtonText: 'Batal',
        }).then((result) => {
            if (result.isConfirmed) {
                router.put(route('admin.peminjaman.update-status', id), {
                    status: newStatus
                });
            }
        });
    };

    const handleDelete = (id) => {
        Swal.fire({
            title: 'Hapus Data Peminjaman?',
            text: 'Data peminjaman ini akan dihapus permanen! Jika sedang dipinjam, stok buku akan dikembalikan.',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#dc2626',
            cancelButtonColor: '#6b7280',
            confirmButtonText: 'Ya, Hapus!',
            cancelButtonText: 'Batal',
        }).then((result) => {
            if (result.isConfirmed) {
                router.delete(route('admin.peminjaman.destroy', id));
            }
        });
    };

    // Filter
    const filtered = peminjaman.filter((item) => {
        const q = search.toLowerCase();
        const cocokSearch = search === '' ||
            item.nama_peminjam.toLowerCase().includes(q) ||
            (item.buku?.judul && item.buku.judul.toLowerCase().includes(q));
        const cocokStatus = filterStatus === '' || item.status === filterStatus;
        return cocokSearch && cocokStatus;
    });

    // Hitung apakah suatu peminjaman terlambat (> 7 hari)
    const isOverdue = (tanggal_pinjam, status) => {
        if (status !== 'dipinjam') return false; // Hanya hitung yang sedang dipinjam
        
        const pinjamDate = new Date(tanggal_pinjam);
        const hariIni = new Date();
        const selisihWaktu = hariIni.getTime() - pinjamDate.getTime();
        const selisihHari = Math.floor(selisihWaktu / (1000 * 3600 * 24));
        
        return selisihHari > 7; // Terlambat jika lebih dari 7 hari
    };

    const totalPages = Math.ceil(filtered.length / perPage);
    const paginated = filtered.slice((page - 1) * perPage, page * perPage);

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Data Peminjaman Buku</h2>}
        >
            <Head title="Peminjaman Buku" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">

                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-bold text-gray-700">Daftar Antrean & Peminjaman Aktif</h3>
                        </div>

                        {/* Search & Filter */}
                        <div className="flex flex-col sm:flex-row gap-3 mb-4">
                            <input
                                type="text"
                                placeholder="Cari nama peminjam atau judul buku..."
                                value={search}
                                onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                                className="flex-1 border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-blue-500 focus:border-blue-500"
                            />
                            <select
                                value={filterStatus}
                                onChange={(e) => { setFilterStatus(e.target.value); setPage(1); }}
                                className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-blue-500 focus:border-blue-500"
                            >
                                <option value="">Semua Status</option>
                                <option value="menunggu">Menunggu</option>
                                <option value="dipinjam">Sedang Dipinjam</option>
                                <option value="selesai">Selesai</option>
                                <option value="hilang">Hilang / Rusak</option>
                            </select>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="min-w-full bg-white border border-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 border-b text-left text-xs font-medium text-gray-500 uppercase">No</th>
                                        <th className="px-6 py-3 border-b text-left text-xs font-medium text-gray-500 uppercase">Nama Peminjam</th>
                                        <th className="px-6 py-3 border-b text-left text-xs font-medium text-gray-500 uppercase">Buku</th>
                                        <th className="px-6 py-3 border-b text-left text-xs font-medium text-gray-500 uppercase">Tgl Pinjam</th>
                                        <th className="px-6 py-3 border-b text-left text-xs font-medium text-gray-500 uppercase">Tgl Kembali</th>
                                        <th className="px-6 py-3 border-b text-center text-xs font-medium text-gray-500 uppercase">Status</th>
                                        <th className="px-6 py-3 border-b text-center text-xs font-medium text-gray-500 uppercase">Aksi</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    {paginated.length > 0 ? (
                                        paginated.map((item, index) => {
                                            const terlambat = isOverdue(item.tanggal_pinjam, item.status);
                                            return (
                                            <tr key={item.id} className={`hover:bg-gray-50 transition-colors ${terlambat ? 'bg-red-50' : ''}`}>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{(page - 1) * perPage + index + 1}</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900">
                                                    {item.nama_peminjam}
                                                    {terlambat && (
                                                        <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-red-100 text-red-800">
                                                            <svg className="mr-1 h-3 w-3 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                                                                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                                                            </svg>
                                                            Overdue
                                                        </span>
                                                    )}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{item.buku?.judul || 'Buku Dihapus'}</td>
                                                <td className={`px-6 py-4 whitespace-nowrap text-sm ${terlambat ? 'text-red-600 font-bold' : 'text-gray-500'}`}>
                                                    {new Date(item.tanggal_pinjam).toLocaleDateString('id-ID')}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                    {item.tanggal_kembali
                                                        ? new Date(item.tanggal_kembali).toLocaleDateString('id-ID')
                                                        : '-'}
                                                </td>

                                                {/* Badge Status */}
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-center">
                                                    {item.status === 'menunggu' && (
                                                        <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-xs font-bold">Menunggu</span>
                                                    )}
                                                    {item.status === 'dipinjam' && (
                                                        <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-bold">Sedang Dipinjam</span>
                                                    )}
                                                    {item.status === 'selesai' && (
                                                        <span className="bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full text-xs font-bold">Selesai / Kembali</span>
                                                    )}
                                                    {item.status === 'hilang' && (
                                                        <span className="bg-gray-800 text-white px-3 py-1 rounded-full text-xs font-bold">Hilang / Rusak</span>
                                                    )}
                                                </td>

                                                {/* Aksi */}
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-center space-x-2">
                                                    {item.status === 'menunggu' && (
                                                        <button
                                                            onClick={() => handleUpdateStatus(item.id, 'dipinjam', 'Setujui peminjaman ini? Stok buku akan otomatis berkurang 1.')}
                                                            className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold py-2 px-3 rounded shadow"
                                                        >
                                                            Setujui Pinjaman
                                                        </button>
                                                    )}
                                                    {item.status === 'dipinjam' && (
                                                        <div className="flex justify-center space-x-1">
                                                            <button
                                                                onClick={() => handleUpdateStatus(item.id, 'selesai', 'Tandai buku ini sudah dikembalikan? Stok buku akan bertambah kembali.')}
                                                                className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold py-2 px-3 rounded shadow"
                                                            >
                                                                Tandai Selesai
                                                            </button>
                                                            <button
                                                                onClick={() => handleUpdateStatus(item.id, 'hilang', 'PERINGATAN: Buku dilaporkan hilang/rusak? Stok buku TIDAK AKAN ditambahkan kembali.')}
                                                                className="bg-gray-600 hover:bg-gray-700 text-white text-xs font-bold py-2 px-3 rounded shadow"
                                                            >
                                                                Lapor Hilang
                                                            </button>
                                                        </div>
                                                    )}
                                                    {item.status === 'selesai' && (
                                                        <span className="text-gray-400 text-xs italic">- Selesai -</span>
                                                    )}
                                                    {item.status === 'hilang' && (
                                                        <span className="text-gray-400 text-xs italic">- Ditutup -</span>
                                                    )}
                                                    <button
                                                        onClick={() => handleDelete(item.id)}
                                                        className="text-red-600 hover:text-red-900 text-xs font-semibold ml-2"
                                                    >
                                                        Hapus
                                                    </button>
                                                </td>
                                            </tr>
                                            );
                                        })
                                    ) : (
                                        <tr>
                                            <td colSpan="7" className="px-6 py-4 text-center text-sm text-gray-500">
                                                {search || filterStatus ? 'Tidak ada data yang cocok.' : 'Belum ada data peminjaman saat ini.'}
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination */}
                        {totalPages > 1 && (
                            <div className="flex justify-between items-center mt-4">
                                <span className="text-sm text-gray-500">Halaman {page} dari {totalPages} ({filtered.length} data)</span>
                                <div className="flex space-x-2">
                                    <button
                                        onClick={() => setPage(page - 1)}
                                        disabled={page === 1}
                                        className="px-3 py-1 text-sm border rounded disabled:opacity-50 hover:bg-gray-100"
                                    >
                                        Sebelumnya
                                    </button>
                                    <button
                                        onClick={() => setPage(page + 1)}
                                        disabled={page === totalPages}
                                        className="px-3 py-1 text-sm border rounded disabled:opacity-50 hover:bg-gray-100"
                                    >
                                        Berikutnya
                                    </button>
                                </div>
                            </div>
                        )}

                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
