<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\KunjunganController;
use App\Models\Buku;
use App\Models\Berita;
use App\Models\Kategori;
use App\Models\Peminjaman;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\AdminController;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,

        // Data untuk ditampilkan di Landing Page
        'bukuTerbaru' => Buku::with('kategori')->latest()->take(6)->get(),
        'beritaTerbaru' => Berita::latest()->take(3)->get(),
        // Nama-nama peminjam unik untuk auto-complete
        'namaPeminjam' => Peminjaman::select('nama_peminjam')->distinct()->pluck('nama_peminjam'),
    ]);
});

Route::get('/dashboard', [AdminController::class, 'dashboard'])
    ->middleware(['auth', 'verified', 'is_admin'])->name('dashboard');

Route::middleware(['auth', 'is_admin'])->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    Route::get('/admin/kunjungan', [AdminController::class, 'dataKunjungan'])->name('admin.kunjungan');
    Route::delete('/admin/kunjungan/{id}', [AdminController::class, 'destroyKunjungan'])->name('admin.kunjungan.destroy');

    // Rute Buku
    Route::get('/admin/buku', [AdminController::class, 'dataBuku'])->name('admin.buku');
    Route::get('/admin/buku/tambah', [AdminController::class, 'createBuku'])->name('admin.buku.create');
    Route::post('/admin/buku', [AdminController::class, 'storeBuku'])->name('admin.buku.store');

    Route::get('/admin/buku/{id}/edit', [AdminController::class, 'editBuku'])->name('admin.buku.edit');
    Route::put('/admin/buku/{id}', [AdminController::class, 'updateBuku'])->name('admin.buku.update');
    Route::delete('/admin/buku/{id}', [AdminController::class, 'destroyBuku'])->name('admin.buku.destroy');

    // --- TAMBAHAN RUTE KATEGORI ---
    Route::get('/admin/kategori', [AdminController::class, 'dataKategori'])->name('admin.kategori');
    Route::post('/admin/kategori', [AdminController::class, 'storeKategori'])->name('admin.kategori.store');
    Route::put('/admin/kategori/{id}', [AdminController::class, 'updateKategori'])->name('admin.kategori.update');
    Route::delete('/admin/kategori/{id}', [AdminController::class, 'destroyKategori'])->name('admin.kategori.destroy');

    // --- TAMBAHAN RUTE BERITA ---
    Route::get('/admin/berita', [AdminController::class, 'dataBerita'])->name('admin.berita');
    Route::get('/admin/berita/tambah', [AdminController::class, 'createBerita'])->name('admin.berita.create');
    Route::post('/admin/berita', [AdminController::class, 'storeBerita'])->name('admin.berita.store');
    Route::get('/admin/berita/{id}/edit', [AdminController::class, 'editBerita'])->name('admin.berita.edit');
    Route::put('/admin/berita/{id}', [AdminController::class, 'updateBerita'])->name('admin.berita.update');
    Route::delete('/admin/berita/{id}', [AdminController::class, 'destroyBerita'])->name('admin.berita.destroy');

    // --- TAMBAHAN RUTE PEMINJAMAN ---
    Route::get('/admin/peminjaman', [AdminController::class, 'dataPeminjaman'])->name('admin.peminjaman');
    Route::put('/admin/peminjaman/{id}/status', [AdminController::class, 'updateStatusPeminjaman'])->name('admin.peminjaman.update-status');
    Route::delete('/admin/peminjaman/{id}', [AdminController::class, 'destroyPeminjaman'])->name('admin.peminjaman.destroy');
});

// Route Kunjungan (Mesin Absensi) - Rate limited: max 10 per menit per IP
Route::post('/kunjungan', [KunjunganController::class, 'store'])->middleware('throttle:10,1');
Route::post('/peminjaman/public', [AdminController::class, 'storePeminjamanPublic'])->name('peminjaman.store-public')->middleware('throttle:10,1');

// Halaman Katalog Buku Lengkap (Publik)
Route::get('/katalog', function () {
    return Inertia::render('Katalog', [
        'semuaBuku' => Buku::with('kategori')->latest()->get(),
        'kategoriList' => Kategori::all(),
        'namaPeminjam' => Peminjaman::select('nama_peminjam')->distinct()->pluck('nama_peminjam'),
    ]);
})->name('katalog');

require __DIR__.'/auth.php';
