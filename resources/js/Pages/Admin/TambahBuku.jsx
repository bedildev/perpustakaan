import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { useState } from 'react';

export default function TambahBuku({ auth, kategori }) {
    const { data, setData, post, processing, errors } = useForm({
        judul: '',
        kategori_id: '',
        penulis: '',
        stok: '',
        cover_buku: null,
    });

    const [preview, setPreview] = useState(null);

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        setData('cover_buku', file);
        if (file) {
            setPreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('admin.buku.store'), {
            forceFormData: true,
        });
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Tambah Buku Baru</h2>}
        >
            <Head title="Tambah Buku" />

            <div className="py-12">
                <div className="max-w-2xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-8">

                        <form onSubmit={handleSubmit} className="space-y-6" encType="multipart/form-data">
                            {/* Input Judul */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Judul Buku</label>
                                <input
                                    type="text"
                                    value={data.judul}
                                    onChange={(e) => setData('judul', e.target.value)}
                                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                    placeholder="Masukkan judul buku"
                                    required
                                />
                                {errors.judul && <span className="text-red-500 text-sm mt-1">{errors.judul}</span>}
                            </div>

                            {/* Dropdown Kategori */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Kategori</label>
                                <select
                                    value={data.kategori_id}
                                    onChange={(e) => setData('kategori_id', e.target.value)}
                                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                    required
                                >
                                    <option value="" disabled>-- Pilih Kategori --</option>
                                    {kategori.map((kat) => (
                                        <option key={kat.id} value={kat.id}>
                                            {kat.nama_kategori}
                                        </option>
                                    ))}
                                </select>
                                {errors.kategori_id && <span className="text-red-500 text-sm mt-1">{errors.kategori_id}</span>}
                            </div>

                            {/* Input Penulis */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Penulis (Opsional)</label>
                                <input
                                    type="text"
                                    value={data.penulis}
                                    onChange={(e) => setData('penulis', e.target.value)}
                                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                    placeholder="Nama penulis"
                                />
                                {errors.penulis && <span className="text-red-500 text-sm mt-1">{errors.penulis}</span>}
                            </div>

                            {/* Input Stok */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Stok Buku</label>
                                <input
                                    type="number"
                                    min="0"
                                    value={data.stok}
                                    onChange={(e) => setData('stok', e.target.value)}
                                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                    placeholder="0"
                                    required
                                />
                                {errors.stok && <span className="text-red-500 text-sm mt-1">{errors.stok}</span>}
                            </div>

                            {/* Upload Cover Buku */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Cover Buku (Opsional)</label>
                                <input
                                    type="file"
                                    accept="image/jpeg,image/png,image/jpg,image/webp"
                                    onChange={handleFileChange}
                                    className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                                />
                                {errors.cover_buku && <span className="text-red-500 text-sm mt-1">{errors.cover_buku}</span>}
                                {preview && (
                                    <img src={preview} alt="Preview" className="mt-3 h-32 w-auto rounded shadow object-cover" />
                                )}
                            </div>

                            {/* Tombol Aksi */}
                            <div className="flex items-center justify-end space-x-3 pt-4 border-t">
                                <Link
                                    href={route('admin.buku')}
                                    className="px-4 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400 font-semibold"
                                >
                                    Batal
                                </Link>
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 font-semibold disabled:opacity-50"
                                >
                                    {processing ? 'Menyimpan...' : 'Simpan Buku'}
                                </button>
                            </div>
                        </form>

                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
