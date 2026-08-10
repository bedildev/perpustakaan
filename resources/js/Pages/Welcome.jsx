import { Head, Link, router, usePage } from '@inertiajs/react';
import Swal from 'sweetalert2';
import { useEffect } from 'react';

export default function Welcome({ auth, bukuTerbaru, beritaTerbaru, namaPeminjam = [] }) {
    const { flash } = usePage().props;

    // Menampilkan notifikasi jika ada pesan dari backend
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

    // Fungsi ketika tombol Pinjam diklik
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

    // Fungsi untuk menampilkan form Buku Tamu dinamis
    const handleBukuTamu = () => {
        Swal.fire({
            title: 'Isi Buku Tamu',
            html: `
                <div style="text-align: left; font-size: 14px; margin-bottom: 5px; font-weight: bold; color: #374151;">Nama Lengkap:</div>
                <input id="input-nama" class="swal2-input" placeholder="Masukkan nama..." style="width: 90%; margin: 0 auto 15px;">

                <div style="text-align: left; font-size: 14px; margin-bottom: 5px; font-weight: bold; color: #374151;">Status / Peran:</div>
                <select id="input-peran" class="swal2-select" style="width: 90%; margin: 0 auto 15px;" onchange="
                    var isGuru = this.value === 'guru';
                    document.getElementById('wrapper-kelas').style.display = isGuru ? 'none' : 'block';
                    document.getElementById('wrapper-posisi').style.display = isGuru ? 'block' : 'none';
                ">
                    <option value="siswa">Siswa</option>
                    <option value="guru">Guru</option>
                </select>

                <!-- Form kelas untuk Siswa -->
                <div id="wrapper-kelas" style="display: block;">
                    <div style="text-align: left; font-size: 14px; margin-bottom: 5px; font-weight: bold; color: #374151;">Kelas (Hanya Angka):</div>
                    <input id="input-kelas" type="number" min="1" max="12" class="swal2-input" placeholder="Contoh: 10" style="width: 90%; margin: 0 auto 15px;">
                </div>

                <!-- Form posisi jabatan untuk Guru -->
                <div id="wrapper-posisi" style="display: none;">
                    <div style="text-align: left; font-size: 14px; margin-bottom: 5px; font-weight: bold; color: #374151;">Posisi / Jabatan:</div>
                    <input id="input-posisi" class="swal2-input" placeholder="Contoh: Guru Matematika" style="width: 90%; margin: 0 auto 15px;">
                </div>

                <div style="text-align: left; font-size: 14px; margin-bottom: 5px; font-weight: bold; color: #374151;">Tujuan Kunjungan:</div>
                <select id="input-tujuan" class="swal2-select" style="width: 90%; margin: 0 auto 15px;" onchange="
                    document.getElementById('wrapper-tujuan-lainnya').style.display = this.value === 'Lainnya' ? 'block' : 'none';
                ">
                    <option value="Membaca Buku">Membaca Buku</option>
                    <option value="Meminjam Buku">Meminjam Buku</option>
                    <option value="Mengembalikan Buku">Mengembalikan Buku</option>
                    <option value="Lainnya">Lainnya</option>
                </select>

                <!-- Form tujuan lainnya (muncul saat pilih "Lainnya") -->
                <div id="wrapper-tujuan-lainnya" style="display: none;">
                    <div style="text-align: left; font-size: 14px; margin-bottom: 5px; font-weight: bold; color: #374151;">Tuliskan Tujuan Anda:</div>
                    <input id="input-tujuan-lainnya" class="swal2-input" placeholder="Masukkan tujuan kunjungan..." style="width: 90%; margin: 0 auto 15px;">
                </div>
            `,
            showCancelButton: true,
            confirmButtonColor: '#059669',
            cancelButtonColor: '#dc2626',
            confirmButtonText: 'Simpan Kehadiran',
            cancelButtonText: 'Batal',
            preConfirm: () => {
                const nama = document.getElementById('input-nama').value;
                const peran = document.getElementById('input-peran').value;
                const tujuanSelect = document.getElementById('input-tujuan').value;
                const tujuanLainnya = document.getElementById('input-tujuan-lainnya').value;
                let kelas = document.getElementById('input-kelas').value;
                const posisi = document.getElementById('input-posisi').value;

                if (!nama) {
                    Swal.showValidationMessage('Nama wajib diisi!');
                    return false;
                }

                // Validasi: siswa wajib isi kelas
                if (peran === 'siswa' && !kelas) {
                    Swal.showValidationMessage('Kelas wajib diisi untuk siswa!');
                    return false;
                }

                // Validasi: kelas harus antara 1-12
                if (peran === 'siswa' && (parseInt(kelas) < 1 || parseInt(kelas) > 12)) {
                    Swal.showValidationMessage('Kelas harus antara 1 sampai 12!');
                    return false;
                }

                // Validasi: guru wajib isi posisi jabatan
                if (peran === 'guru' && !posisi) {
                    Swal.showValidationMessage('Posisi / Jabatan wajib diisi untuk guru!');
                    return false;
                }

                // Validasi: jika pilih "Lainnya", harus isi alasan
                if (tujuanSelect === 'Lainnya' && !tujuanLainnya.trim()) {
                    Swal.showValidationMessage('Silakan tuliskan tujuan kunjungan Anda!');
                    return false;
                }

                // Tentukan tujuan final
                const tujuan = tujuanSelect === 'Lainnya' ? tujuanLainnya.trim() : tujuanSelect;

                return {
                    nama_lengkap: nama,
                    peran: peran,
                    kelas: peran === 'siswa' ? kelas : null,
                    posisi_jabatan: peran === 'guru' ? posisi : null,
                    tujuan: tujuan
                };
            }
        }).then((result) => {
            if (result.isConfirmed) {
                router.post('/kunjungan', result.value, {
                    onSuccess: () => {
                        Swal.fire('Berhasil!', 'Kehadiran Anda telah dicatat di Buku Tamu.', 'success');
                    },
                    onError: (errors) => {
                        console.log(errors);
                        Swal.fire('Gagal Disimpan', 'Pastikan semua format data sesuai dengan sistem.', 'error');
                    }
                });
            }
        });
    };

    return (
        <div className="min-h-screen bg-gray-50 selection:bg-emerald-500 selection:text-white">
            <Head title="Selamat Datang" />

            {/* Navbar Public */}
            <nav className="bg-white shadow-sm border-b border-emerald-100 p-4 sticky top-0 z-50">
                <div className="max-w-7xl mx-auto flex justify-between items-center">
                    <div className="flex items-center space-x-3">
                        <img src="/images/logo.png" alt="Logo Yayasan" className="h-10 w-auto" />
                        <span className="font-bold text-xl text-emerald-800">MI. ASH-SHIDIQQIN</span>
                    </div>
                    <div>
                        {auth.user ? (
                            <Link href="/dashboard" className="text-emerald-700 font-semibold hover:text-emerald-900 underline">
                                Masuk ke Dashboard
                            </Link>
                        ) : (
                            <Link href="/login" className="bg-emerald-600 text-white px-5 py-2 rounded-full font-bold hover:bg-emerald-700 transition">
                                Login Admin
                            </Link>
                        )}
                    </div>
                </div>
            </nav>

            {/* Hero Section dengan Tombol Buku Tamu */}
            <div className="bg-emerald-800 text-white py-20 px-6 text-center">
                <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Sistem Informasi Perpustakaan</h1>
                <p className="text-lg md:text-xl text-emerald-200 mb-8 max-w-2xl mx-auto">
                    Temukan koleksi buku terbaik dan baca pengumuman terbaru dari Yayasan Ash-Shiddiqin Syahdan.
                </p>
                <button
                    onClick={handleBukuTamu}
                    className="bg-white text-emerald-800 px-6 py-3 rounded-full font-bold shadow-lg hover:bg-emerald-50 transition transform hover:scale-105"
                >
                    📝 Isi Buku Tamu Kunjungan
                </button>
            </div>

            {/* Katalog Buku Section */}
            <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-gray-800 border-l-4 border-emerald-600 pl-3">Koleksi Buku Terbaru</h2>
                    <Link href="/katalog" className="text-emerald-600 hover:text-emerald-800 font-semibold text-sm">
                        Lihat Semua Buku &rarr;
                    </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {bukuTerbaru && bukuTerbaru.length > 0 ? (
                        bukuTerbaru.map((buku) => (
                            <div key={buku.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition flex flex-col">
                                <div className="p-6 flex-1 flex flex-col">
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
                                    <p className="text-sm text-gray-500 mb-4">Penulis: {buku.penulis || 'Tidak diketahui'}</p>

                                    <div className="mt-auto">
                                        <p className="text-sm font-semibold text-gray-700 mb-3">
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
                        <p className="text-gray-500 col-span-3">Belum ada koleksi buku yang ditambahkan.</p>
                    )}
                </div>
            </div>

            {/* Berita Section */}
            <div className="bg-gray-100 py-12 px-4 sm:px-6 lg:px-8 border-t border-gray-200">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-2xl font-bold text-gray-800 mb-6 border-l-4 border-emerald-600 pl-3">Berita & Informasi</h2>

                    <div className="space-y-4">
                        {beritaTerbaru && beritaTerbaru.length > 0 ? (
                            beritaTerbaru.map((berita) => (
                                <div key={berita.id} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 flex flex-col md:flex-row gap-6">
                                    {berita.gambar_berita && (
                                        <div className="shrink-0">
                                            <img src={`/storage/${berita.gambar_berita}`} alt={berita.judul} className="h-40 w-full md:w-64 object-cover rounded-lg shadow-sm" />
                                        </div>
                                    )}
                                    <div>
                                        <h3 className="text-lg font-bold text-gray-900">{berita.judul}</h3>
                                        <p className="text-xs text-gray-400 mb-3">{new Date(berita.created_at).toLocaleDateString('id-ID')}</p>
                                        <p className="text-gray-600 whitespace-pre-line">{berita.konten}</p>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <p className="text-gray-500">Belum ada informasi terbaru.</p>
                        )}
                    </div>
                </div>
            </div>

            {/* Footer */}
            <footer className="bg-white py-6 text-center text-sm text-gray-500 border-t border-gray-200">
                &copy; {new Date().getFullYear()} Yayasan Ash-Shiddiqin Syahdan.
            </footer>
        </div>
    );
}
