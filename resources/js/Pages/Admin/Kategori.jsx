import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, router } from '@inertiajs/react';
import Swal from 'sweetalert2';
import { useState } from 'react';

export default function Kategori({ auth, kategori }) {
    const { data, setData, post, processing, reset, errors, clearErrors } = useForm({
        nama_kategori: '',
    });

    const [editId, setEditId] = useState(null);
    const [editNama, setEditNama] = useState('');
    const [search, setSearch] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('admin.kategori.store'), {
            onSuccess: () => {
                reset('nama_kategori');
                clearErrors();
            },
        });
    };

    const handleEdit = (item) => {
        setEditId(item.id);
        setEditNama(item.nama_kategori);
    };

    const handleCancelEdit = () => {
        setEditId(null);
        setEditNama('');
    };

    const handleUpdate = (id) => {
        router.put(route('admin.kategori.update', id), {
            nama_kategori: editNama,
        }, {
            onSuccess: () => {
                setEditId(null);
                setEditNama('');
            },
        });
    };

    const handleDelete = (id, nama) => {
        Swal.fire({
            title: 'Hapus Kategori?',
            text: `Kategori "${nama}" dan semua buku di dalamnya akan ikut terhapus!`,
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#dc2626',
            cancelButtonColor: '#6b7280',
            confirmButtonText: 'Ya, Hapus!',
            cancelButtonText: 'Batal',
        }).then((result) => {
            if (result.isConfirmed) {
                router.delete(route('admin.kategori.destroy', id));
            }
        });
    };

    // Filter
    const filtered = kategori.filter((item) =>
        item.nama_kategori.toLowerCase().includes(search.toLowerCase())
    );

    // Pagination
    const [page, setPage] = useState(1);
    const perPage = 10;
    const totalPages = Math.ceil(filtered.length / perPage);
    const paginated = filtered.slice((page - 1) * perPage, page * perPage);

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Manajemen Kategori</h2>}
        >
            <Head title="Manajemen Kategori" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">

                    {/* Bagian Kiri: Form Tambah Kategori */}
                    <div className="md:col-span-1">
                        <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                            <h3 className="text-lg font-bold text-gray-700 mb-4">Tambah Kategori Baru</h3>
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Nama Kategori</label>
                                    <input
                                        type="text"
                                        value={data.nama_kategori}
                                        onChange={(e) => setData('nama_kategori', e.target.value)}
                                        className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                        placeholder="Misal: Novel, Sejarah..."
                                        required
                                    />
                                    {errors.nama_kategori && <span className="text-red-500 text-sm mt-1">{errors.nama_kategori}</span>}
                                </div>
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 font-semibold disabled:opacity-50"
                                >
                                    {processing ? 'Menyimpan...' : '+ Tambah'}
                                </button>
                            </form>
                        </div>
                    </div>

                    {/* Bagian Kanan: Tabel Daftar Kategori */}
                    <div className="md:col-span-2">
                        <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="text-lg font-bold text-gray-700">Daftar Kategori</h3>
                                <input
                                    type="text"
                                    placeholder="Cari kategori..."
                                    value={search}
                                    onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                                    className="border border-gray-300 rounded-md px-3 py-1.5 text-sm focus:ring-blue-500 focus:border-blue-500"
                                />
                            </div>
                            <div className="overflow-x-auto">
                                <table className="min-w-full bg-white border border-gray-200">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th className="px-6 py-3 border-b text-left text-xs font-medium text-gray-500 uppercase">No</th>
                                            <th className="px-6 py-3 border-b text-left text-xs font-medium text-gray-500 uppercase">Nama Kategori</th>
                                            <th className="px-6 py-3 border-b text-left text-xs font-medium text-gray-500 uppercase">Total Buku</th>
                                            <th className="px-6 py-3 border-b text-center text-xs font-medium text-gray-500 uppercase">Aksi</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-200">
                                        {paginated.length > 0 ? (
                                            paginated.map((item, index) => (
                                                <tr key={item.id} className="hover:bg-gray-50">
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{(page - 1) * perPage + index + 1}</td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                                        {editId === item.id ? (
                                                            <input
                                                                type="text"
                                                                value={editNama}
                                                                onChange={(e) => setEditNama(e.target.value)}
                                                                className="border border-gray-300 rounded px-2 py-1 text-sm w-full focus:ring-blue-500 focus:border-blue-500"
                                                                autoFocus
                                                            />
                                                        ) : (
                                                            item.nama_kategori
                                                        )}
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-blue-600">
                                                        {item.bukus_count} Buku
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-center">
                                                        {editId === item.id ? (
                                                            <>
                                                                <button
                                                                    onClick={() => handleUpdate(item.id)}
                                                                    className="text-emerald-600 hover:text-emerald-900 mx-1 font-semibold"
                                                                >
                                                                    Simpan
                                                                </button>
                                                                <button
                                                                    onClick={handleCancelEdit}
                                                                    className="text-gray-500 hover:text-gray-700 mx-1 font-semibold"
                                                                >
                                                                    Batal
                                                                </button>
                                                            </>
                                                        ) : (
                                                            <>
                                                                <button
                                                                    onClick={() => handleEdit(item)}
                                                                    className="text-yellow-600 hover:text-yellow-900 mx-1 font-semibold"
                                                                >
                                                                    Edit
                                                                </button>
                                                                <button
                                                                    onClick={() => handleDelete(item.id, item.nama_kategori)}
                                                                    className="text-red-600 hover:text-red-900 mx-1 font-semibold"
                                                                >
                                                                    Hapus
                                                                </button>
                                                            </>
                                                        )}
                                                    </td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td colSpan="4" className="px-6 py-4 text-center text-sm text-gray-500">
                                                    {search ? 'Tidak ada kategori yang cocok.' : 'Belum ada kategori.'}
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>

                            {/* Pagination */}
                            {totalPages > 1 && (
                                <div className="flex justify-between items-center mt-4">
                                    <span className="text-sm text-gray-500">Halaman {page} dari {totalPages}</span>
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
            </div>
        </AuthenticatedLayout>
    );
}
