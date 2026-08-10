import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import Swal from 'sweetalert2';
import { useState } from 'react';

export default function Buku({ auth, buku }) {
    const [search, setSearch] = useState('');
    const [page, setPage] = useState(1);
    const perPage = 10;

    const handleDelete = (id) => {
        Swal.fire({
            title: 'Apakah Anda yakin?',
            text: "Buku yang dihapus tidak dapat dikembalikan!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#059669',
            cancelButtonColor: '#dc2626',
            confirmButtonText: 'Ya, hapus!',
            cancelButtonText: 'Batal'
        }).then((result) => {
            if (result.isConfirmed) {
                router.delete(route('admin.buku.destroy', id));
            }
        });
    };

    // Filter
    const filtered = buku.filter((item) => {
        const q = search.toLowerCase();
        return item.judul.toLowerCase().includes(q) ||
            (item.penulis && item.penulis.toLowerCase().includes(q)) ||
            (item.kategori?.nama_kategori && item.kategori.nama_kategori.toLowerCase().includes(q));
    });

    const totalPages = Math.ceil(filtered.length / perPage);
    const paginated = filtered.slice((page - 1) * perPage, page * perPage);

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Manajemen Buku</h2>}
        >
            <Head title="Manajemen Buku" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">

                    {/* Header */}
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-lg font-bold text-gray-700">Daftar Koleksi Buku</h3>
                        <Link href={route('admin.buku.create')} className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
                             + Tambah Buku
                        </Link>
                    </div>

                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                        {/* Search */}
                        <div className="mb-4">
                            <input
                                type="text"
                                placeholder="Cari judul, penulis, atau kategori..."
                                value={search}
                                onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                                className="w-full sm:w-80 border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-blue-500 focus:border-blue-500"
                            />
                        </div>

                        {/* Tabel */}
                        <div className="overflow-x-auto">
                            <table className="min-w-full bg-white border border-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 border-b text-left text-xs font-medium text-gray-500 uppercase">No</th>
                                        <th className="px-6 py-3 border-b text-left text-xs font-medium text-gray-500 uppercase">Cover</th>
                                        <th className="px-6 py-3 border-b text-left text-xs font-medium text-gray-500 uppercase">Judul Buku</th>
                                        <th className="px-6 py-3 border-b text-left text-xs font-medium text-gray-500 uppercase">Kategori</th>
                                        <th className="px-6 py-3 border-b text-left text-xs font-medium text-gray-500 uppercase">Penulis</th>
                                        <th className="px-6 py-3 border-b text-left text-xs font-medium text-gray-500 uppercase">Stok</th>
                                        <th className="px-6 py-3 border-b text-center text-xs font-medium text-gray-500 uppercase">Aksi</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    {paginated.length > 0 ? (
                                        paginated.map((item, index) => (
                                            <tr key={item.id} className="hover:bg-gray-50">
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{(page - 1) * perPage + index + 1}</td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    {item.cover_buku ? (
                                                        <img src={`/storage/${item.cover_buku}`} alt="Cover" className="h-16 w-12 object-cover rounded shadow-sm border border-gray-200" />
                                                    ) : (
                                                        <div className="h-16 w-12 bg-gray-100 flex items-center justify-center rounded border border-gray-200 text-xs text-gray-400">No Image</div>
                                                    )}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{item.judul}</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                    <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded">
                                                        {item.kategori?.nama_kategori || '-'}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.penulis}</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-bold">{item.stok}</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-center">
                                                    <Link
                                                        href={route('admin.buku.edit', item.id)}
                                                        className="text-yellow-600 hover:text-yellow-900 mx-2 font-semibold"
                                                    >
                                                        Edit
                                                    </Link>
                                                    <button
                                                        onClick={() => handleDelete(item.id)}
                                                        className="text-red-600 hover:text-red-900 mx-2 font-semibold"
                                                    >
                                                        Hapus
                                                    </button>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="7" className="px-6 py-4 text-center text-sm text-gray-500">
                                                {search ? 'Tidak ada buku yang cocok.' : 'Belum ada data buku.'}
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
