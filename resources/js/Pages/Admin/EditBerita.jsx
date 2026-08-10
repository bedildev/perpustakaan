import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm, router } from '@inertiajs/react';
import { useState } from 'react';

export default function EditBerita({ auth, berita }) {
    const { data, setData, processing, errors } = useForm({
        judul: berita.judul || '',
        konten: berita.konten || '',
        gambar_berita: null,
    });

    const [preview, setPreview] = useState(
        berita.gambar_berita ? `/storage/${berita.gambar_berita}` : null
    );

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        setData('gambar_berita', file);
        if (file) {
            setPreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        router.post(route('admin.berita.update', berita.id), {
            _method: 'put',
            judul: data.judul,
            konten: data.konten,
            gambar_berita: data.gambar_berita,
        }, {
            forceFormData: true,
        });
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Edit Berita</h2>}
        >
            <Head title="Edit Berita" />

            <div className="py-12">
                <div className="max-w-2xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-8">
                        <form onSubmit={handleSubmit} className="space-y-6" encType="multipart/form-data">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Judul Berita</label>
                                <input
                                    type="text"
                                    value={data.judul}
                                    onChange={(e) => setData('judul', e.target.value)}
                                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                    required
                                />
                                {errors.judul && <span className="text-red-500 text-sm mt-1">{errors.judul}</span>}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700">Isi Pengumuman / Konten</label>
                                <textarea
                                    rows="5"
                                    value={data.konten}
                                    onChange={(e) => setData('konten', e.target.value)}
                                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                    required
                                ></textarea>
                                {errors.konten && <span className="text-red-500 text-sm mt-1">{errors.konten}</span>}
                            </div>

                            {/* Upload Gambar Berita */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Gambar Berita (Opsional)</label>
                                <input
                                    type="file"
                                    accept="image/jpeg,image/png,image/jpg,image/webp"
                                    onChange={handleFileChange}
                                    className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                                />
                                {errors.gambar_berita && <span className="text-red-500 text-sm mt-1">{errors.gambar_berita}</span>}
                                {preview && (
                                    <div className="mt-3">
                                        <p className="text-xs text-gray-400 mb-1">Preview:</p>
                                        <img src={preview} alt="Preview Gambar" className="h-32 w-auto rounded shadow object-cover" />
                                    </div>
                                )}
                            </div>

                            <div className="flex items-center justify-end space-x-3 pt-4 border-t">
                                <Link
                                    href={route('admin.berita')}
                                    className="px-4 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400 font-semibold"
                                >
                                    Batal
                                </Link>
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="px-4 py-2 bg-yellow-500 text-white rounded-md hover:bg-yellow-600 font-semibold disabled:opacity-50"
                                >
                                    {processing ? 'Menyimpan...' : 'Update Berita'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
