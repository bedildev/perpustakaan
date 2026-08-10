import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router } from '@inertiajs/react';
import { useState } from 'react';
import Swal from 'sweetalert2';

export default function Kunjungan({ auth, kunjungan }) {
    const [search, setSearch] = useState('');
    const [filterPeran, setFilterPeran] = useState('');
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [page, setPage] = useState(1);
    const perPage = 15;

    const handleDelete = (id) => {
        Swal.fire({
            title: 'Hapus Data Kunjungan?',
            text: 'Data kunjungan ini akan dihapus permanen!',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#dc2626',
            cancelButtonColor: '#6b7280',
            confirmButtonText: 'Ya, Hapus!',
            cancelButtonText: 'Batal',
        }).then((result) => {
            if (result.isConfirmed) {
                router.delete(route('admin.kunjungan.destroy', id));
            }
        });
    };

    // Filter Logic
    const filtered = kunjungan.filter((item) => {
        const q = search.toLowerCase();
        const cocokSearch = search === '' ||
            item.nama_lengkap.toLowerCase().includes(q) ||
            (item.tujuan && item.tujuan.toLowerCase().includes(q)) ||
            (item.posisi_jabatan && item.posisi_jabatan.toLowerCase().includes(q));
        
        const cocokPeran = filterPeran === '' || item.peran === filterPeran;

        // Ambil tanggal saja (YYYY-MM-DD) dari created_at
        const itemDate = new Date(item.created_at).toISOString().split('T')[0];
        const cocokStartDate = startDate === '' || itemDate >= startDate;
        const cocokEndDate = endDate === '' || itemDate <= endDate;

        return cocokSearch && cocokPeran && cocokStartDate && cocokEndDate;
    });

    const totalPages = Math.ceil(filtered.length / perPage);
    const paginated = filtered.slice((page - 1) * perPage, page * perPage);

    // --- FITUR EXPORT CSV ---
    const handleExportCSV = () => {
        if (filtered.length === 0) return Swal.fire('Kosong', 'Tidak ada data untuk diekspor.', 'info');

        const headers = ['No', 'Waktu Hadir', 'Nama Lengkap', 'Peran', 'Kelas / Posisi', 'Tujuan'];
        const rows = filtered.map((item, index) => [
            index + 1,
            new Date(item.created_at).toLocaleString('id-ID'),
            `"${item.nama_lengkap}"`, // Kutip agar koma dalam nama tidak merusak CSV
            item.peran,
            item.peran === 'siswa' ? `Kelas ${item.kelas}` : (item.posisi_jabatan || '-'),
            `"${item.tujuan || '-'}"`
        ]);

        const csvContent = "data:text/csv;charset=utf-8," 
            + [headers.join(','), ...rows.map(e => e.join(','))].join("\n");
        
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", `Laporan_Kunjungan_${new Date().toISOString().split('T')[0]}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    // --- FITUR CETAK (PRINT / PDF) ---
    const handlePrint = () => {
        if (filtered.length === 0) return Swal.fire('Kosong', 'Tidak ada data untuk dicetak.', 'info');

        const printWindow = window.open('', '_blank');
        const html = `
            <html>
            <head>
                <title>Laporan Kunjungan</title>
                <style>
                    body { font-family: Arial, sans-serif; padding: 20px; color: #333; }
                    table { width: 100%; border-collapse: collapse; margin-top: 20px; font-size: 14px; }
                    th, td { border: 1px solid #ddd; padding: 8px 12px; text-align: left; }
                    th { background-color: #059669; color: white; }
                    .header { text-align: center; margin-bottom: 30px; border-bottom: 2px solid #059669; padding-bottom: 10px; }
                    .header h2 { margin: 0 0 5px 0; color: #059669; }
                    .header p { margin: 0; color: #555; }
                    .periode { font-weight: bold; margin-top: 10px; }
                </style>
            </head>
            <body>
                <div class="header">
                    <h2>Laporan Data Kunjungan Perpustakaan</h2>
                    <p>Yayasan Ash-Shiddiqin Syahdan</p>
                    ${(startDate || endDate) ? `<p class="periode">Periode: ${startDate || 'Awal'} s/d ${endDate || 'Sekarang'}</p>` : '<p class="periode">Semua Waktu</p>'}
                </div>
                <table>
                    <thead>
                        <tr>
                            <th>No</th>
                            <th>Waktu Hadir</th>
                            <th>Nama Lengkap</th>
                            <th>Peran</th>
                            <th>Kelas / Posisi</th>
                            <th>Tujuan</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${filtered.map((item, index) => `
                            <tr>
                                <td>${index + 1}</td>
                                <td>${new Date(item.created_at).toLocaleString('id-ID')}</td>
                                <td>${item.nama_lengkap}</td>
                                <td style="text-transform: capitalize;">${item.peran}</td>
                                <td>${item.peran === 'siswa' ? `Kelas ${item.kelas}` : (item.posisi_jabatan || '-')}</td>
                                <td>${item.tujuan || '-'}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
                <script>
                    window.onload = () => { window.print(); }
                </script>
            </body>
            </html>
        `;
        printWindow.document.write(html);
        printWindow.document.close();
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Data Kunjungan Perpustakaan</h2>}
        >
            <Head title="Data Kunjungan" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">

                        {/* Control Bar: Search, Filter & Export */}
                        <div className="flex flex-col lg:flex-row flex-wrap gap-4 justify-between items-end mb-6 bg-gray-50 p-4 rounded-lg border border-gray-100">
                            
                            {/* Kiri: Filter & Pencarian */}
                            <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
                                <div>
                                    <label className="block text-xs font-semibold text-gray-500 mb-1">Pencarian</label>
                                    <input
                                        type="text"
                                        placeholder="Cari nama, tujuan..."
                                        value={search}
                                        onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                                        className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-emerald-500 focus:border-emerald-500 w-full sm:w-48"
                                    />
                                </div>
                                
                                <div>
                                    <label className="block text-xs font-semibold text-gray-500 mb-1">Peran</label>
                                    <select
                                        value={filterPeran}
                                        onChange={(e) => { setFilterPeran(e.target.value); setPage(1); }}
                                        className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-emerald-500 focus:border-emerald-500"
                                    >
                                        <option value="">Semua Peran</option>
                                        <option value="siswa">Siswa</option>
                                        <option value="guru">Guru</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-gray-500 mb-1">Tanggal Mulai</label>
                                    <input
                                        type="date"
                                        value={startDate}
                                        onChange={(e) => { setStartDate(e.target.value); setPage(1); }}
                                        className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-emerald-500 focus:border-emerald-500"
                                    />
                                </div>
                                
                                <div>
                                    <label className="block text-xs font-semibold text-gray-500 mb-1">Tanggal Akhir</label>
                                    <input
                                        type="date"
                                        value={endDate}
                                        onChange={(e) => { setEndDate(e.target.value); setPage(1); }}
                                        className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-emerald-500 focus:border-emerald-500"
                                    />
                                </div>
                            </div>

                            {/* Kanan: Tombol Export */}
                            <div className="flex space-x-2 w-full lg:w-auto justify-end mt-4 lg:mt-0">
                                <button
                                    onClick={handleExportCSV}
                                    className="bg-gray-800 hover:bg-gray-900 text-white font-bold py-2 px-4 rounded shadow text-sm flex items-center transition"
                                >
                                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                                    Export CSV
                                </button>
                                <button
                                    onClick={handlePrint}
                                    className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 px-4 rounded shadow text-sm flex items-center transition"
                                >
                                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"></path></svg>
                                    Cetak PDF
                                </button>
                            </div>
                        </div>

                        {/* Tabel Data Kunjungan */}
                        <div className="overflow-x-auto">
                            <table className="min-w-full bg-white border border-gray-200">
                                <thead className="bg-emerald-50">
                                    <tr>
                                        <th className="px-6 py-3 border-b text-left text-xs font-bold text-emerald-800 uppercase tracking-wider">No</th>
                                        <th className="px-6 py-3 border-b text-left text-xs font-bold text-emerald-800 uppercase tracking-wider">Waktu Hadir</th>
                                        <th className="px-6 py-3 border-b text-left text-xs font-bold text-emerald-800 uppercase tracking-wider">Nama Lengkap</th>
                                        <th className="px-6 py-3 border-b text-left text-xs font-bold text-emerald-800 uppercase tracking-wider">Peran</th>
                                        <th className="px-6 py-3 border-b text-left text-xs font-bold text-emerald-800 uppercase tracking-wider">Kelas / Posisi</th>
                                        <th className="px-6 py-3 border-b text-left text-xs font-bold text-emerald-800 uppercase tracking-wider">Tujuan</th>
                                        <th className="px-6 py-3 border-b text-center text-xs font-bold text-emerald-800 uppercase tracking-wider">Aksi</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    {paginated.length > 0 ? (
                                        paginated.map((item, index) => (
                                            <tr key={item.id} className="hover:bg-gray-50">
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{(page - 1) * perPage + index + 1}</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                    {new Date(item.created_at).toLocaleString('id-ID')}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{item.nama_lengkap}</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 capitalize">{item.peran}</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                    {item.peran === 'siswa' ? `Kelas ${item.kelas}` : item.posisi_jabatan || '-'}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 font-medium">
                                                    {item.tujuan || '-'}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-center">
                                                    <button
                                                        onClick={() => handleDelete(item.id)}
                                                        className="text-red-600 hover:text-red-900 font-semibold"
                                                    >
                                                        Hapus
                                                    </button>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="7" className="px-6 py-8 text-center text-sm text-gray-500">
                                                Tidak ada data kunjungan yang sesuai dengan filter.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination */}
                        {totalPages > 1 && (
                            <div className="flex justify-between items-center mt-6 p-4 border-t border-gray-100">
                                <span className="text-sm text-gray-500">Halaman {page} dari {totalPages} (Total: {filtered.length} baris)</span>
                                <div className="flex space-x-2">
                                    <button
                                        onClick={() => setPage(page - 1)}
                                        disabled={page === 1}
                                        className="px-4 py-2 text-sm border rounded font-medium text-gray-600 disabled:opacity-50 disabled:bg-gray-50 hover:bg-gray-100 transition"
                                    >
                                        Sebelumnya
                                    </button>
                                    <button
                                        onClick={() => setPage(page + 1)}
                                        disabled={page === totalPages}
                                        className="px-4 py-2 text-sm border rounded font-medium text-gray-600 disabled:opacity-50 disabled:bg-gray-50 hover:bg-gray-100 transition"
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
