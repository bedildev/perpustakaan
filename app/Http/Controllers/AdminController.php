<?php

namespace App\Http\Controllers;

use App\Models\Kunjungan;
use App\Models\Buku;
use App\Models\Kategori;
use App\Models\Berita;
use App\Models\Peminjaman;
use Inertia\Inertia;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class AdminController extends Controller
{
    // ==========================================
    // --- DASHBOARD UTAMA ---
    // ==========================================
    public function dashboard()
    {
        return Inertia::render('Dashboard', [
            'totalKunjungan' => Kunjungan::count(),
            'totalBuku' => Buku::count(),
            'totalKategori' => Kategori::count(),
            'totalBerita' => Berita::count(),
            'totalPeminjaman' => Peminjaman::count(),
            'peminjamanMenunggu' => Peminjaman::where('status', 'menunggu')->count(),
            'peminjamanAktif' => Peminjaman::where('status', 'dipinjam')->count(),
        ]);
    }

    // ==========================================
    // --- MANAJEMEN KUNJUNGAN ---
    // ==========================================
    public function dataKunjungan()
    {
        $kunjungan = Kunjungan::latest()->get();
        return Inertia::render('Admin/Kunjungan', ['kunjungan' => $kunjungan]);
    }

    public function destroyKunjungan($id)
    {
        $kunjungan = Kunjungan::findOrFail($id);
        $kunjungan->delete();
        return redirect()->back()->with('message', 'Data kunjungan berhasil dihapus!');
    }

    // ==========================================
    // --- MANAJEMEN BUKU ---
    // ==========================================
    public function dataBuku()
    {
        $buku = Buku::with('kategori')->latest()->get();
        return Inertia::render('Admin/Buku', ['buku' => $buku]);
    }

    public function createBuku()
    {
        $kategori = Kategori::all();
        return Inertia::render('Admin/TambahBuku', ['kategori' => $kategori]);
    }

    public function storeBuku(Request $request)
    {
        $validated = $request->validate([
            'judul' => 'required|string|max:255',
            'kategori_id' => 'required|exists:kategoris,id',
            'penulis' => 'nullable|string|max:255',
            'stok' => 'required|integer|min:0',
            'cover_buku' => 'nullable|image|mimes:jpeg,png,jpg,webp|max:2048',
        ]);

        if ($request->hasFile('cover_buku')) {
            $validated['cover_buku'] = $request->file('cover_buku')->store('covers', 'public');
        }

        Buku::create($validated);
        return redirect()->route('admin.buku')->with('message', 'Buku berhasil ditambahkan!');
    }

    public function editBuku($id)
    {
        $buku = Buku::findOrFail($id);
        $kategori = Kategori::all();
        return Inertia::render('Admin/EditBuku', [
            'buku' => $buku,
            'kategori' => $kategori
        ]);
    }

    public function updateBuku(Request $request, $id)
    {
        $validated = $request->validate([
            'judul' => 'required|string|max:255',
            'kategori_id' => 'required|exists:kategoris,id',
            'penulis' => 'nullable|string|max:255',
            'stok' => 'required|integer|min:0',
            'cover_buku' => 'nullable|image|mimes:jpeg,png,jpg,webp|max:2048',
        ]);

        $buku = Buku::findOrFail($id);

        if ($request->hasFile('cover_buku')) {
            // Hapus cover lama jika ada
            if ($buku->cover_buku) {
                Storage::disk('public')->delete($buku->cover_buku);
            }
            $validated['cover_buku'] = $request->file('cover_buku')->store('covers', 'public');
        }

        $buku->update($validated);
        return redirect()->route('admin.buku')->with('message', 'Buku berhasil diperbarui!');
    }

    public function destroyBuku($id)
    {
        $buku = Buku::findOrFail($id);

        // #13: Cek apakah ada peminjaman aktif (menunggu/dipinjam)
        $peminjamanAktif = Peminjaman::where('buku_id', $id)
            ->whereIn('status', ['menunggu', 'dipinjam'])
            ->count();

        if ($peminjamanAktif > 0) {
            return redirect()->back()->with('message', "Gagal! Buku ini masih memiliki {$peminjamanAktif} peminjaman aktif.");
        }

        // Hapus cover jika ada
        if ($buku->cover_buku) {
            Storage::disk('public')->delete($buku->cover_buku);
        }

        $buku->delete();
        return redirect()->back()->with('message', 'Buku berhasil dihapus!');
    }

    // ==========================================
    // --- MANAJEMEN KATEGORI ---
    // ==========================================
    public function dataKategori()
    {
        $kategori = Kategori::withCount('bukus')->latest()->get();
        return Inertia::render('Admin/Kategori', ['kategori' => $kategori]);
    }

    public function storeKategori(Request $request)
    {
        $validated = $request->validate([
            'nama_kategori' => 'required|string|max:255|unique:kategoris,nama_kategori',
        ]);

        Kategori::create($validated);
        return redirect()->back()->with('message', 'Kategori berhasil ditambahkan!');
    }

    public function updateKategori(Request $request, $id)
    {
        $validated = $request->validate([
            'nama_kategori' => 'required|string|max:255|unique:kategoris,nama_kategori,' . $id,
        ]);

        $kategori = Kategori::findOrFail($id);
        $kategori->update($validated);
        return redirect()->back()->with('message', 'Kategori berhasil diperbarui!');
    }

    public function destroyKategori($id)
    {
        $kategori = Kategori::findOrFail($id);
        $kategori->delete();
        return redirect()->back()->with('message', 'Kategori berhasil dihapus!');
    }

    // ==========================================
    // --- MANAJEMEN BERITA ---
    // ==========================================
    public function dataBerita()
    {
        $berita = Berita::latest()->get();
        return Inertia::render('Admin/Berita', ['berita' => $berita]);
    }

    public function createBerita()
    {
        return Inertia::render('Admin/TambahBerita');
    }

    public function storeBerita(Request $request)
    {
        $validated = $request->validate([
            'judul' => 'required|string|max:255',
            'konten' => 'required|string',
            'gambar_berita' => 'nullable|image|mimes:jpeg,png,jpg,webp|max:2048',
        ]);

        if ($request->hasFile('gambar_berita')) {
            $validated['gambar_berita'] = $request->file('gambar_berita')->store('berita', 'public');
        }

        Berita::create($validated);
        return redirect()->route('admin.berita')->with('message', 'Berita berhasil ditambahkan!');
    }

    public function editBerita($id)
    {
        $berita = Berita::findOrFail($id);
        return Inertia::render('Admin/EditBerita', ['berita' => $berita]);
    }

    public function updateBerita(Request $request, $id)
    {
        $validated = $request->validate([
            'judul' => 'required|string|max:255',
            'konten' => 'required|string',
            'gambar_berita' => 'nullable|image|mimes:jpeg,png,jpg,webp|max:2048',
        ]);

        $berita = Berita::findOrFail($id);

        if ($request->hasFile('gambar_berita')) {
            if ($berita->gambar_berita) {
                Storage::disk('public')->delete($berita->gambar_berita);
            }
            $validated['gambar_berita'] = $request->file('gambar_berita')->store('berita', 'public');
        }

        $berita->update($validated);
        return redirect()->route('admin.berita')->with('message', 'Berita berhasil diperbarui!');
    }

    public function destroyBerita($id)
    {
        $berita = Berita::findOrFail($id);

        if ($berita->gambar_berita) {
            Storage::disk('public')->delete($berita->gambar_berita);
        }

        $berita->delete();
        return redirect()->back()->with('message', 'Berita berhasil dihapus!');
    }

    // ==========================================
    // --- MANAJEMEN PEMINJAMAN ---
    // ==========================================
    public function dataPeminjaman()
    {
        $peminjaman = Peminjaman::with('buku')->latest()->get();
        return Inertia::render('Admin/Peminjaman', ['peminjaman' => $peminjaman]);
    }

    public function updateStatusPeminjaman(Request $request, $id)
    {
        $validated = $request->validate([
            'status' => 'required|in:menunggu,dipinjam,selesai,hilang',
        ]);

        $peminjaman = Peminjaman::findOrFail($id);

        // #14: Validasi transisi status — hanya maju, tidak boleh mundur
        $allowed = [
            'menunggu' => ['dipinjam'],
            'dipinjam' => ['selesai', 'hilang'],
            'selesai' => [],
            'hilang' => [],
        ];

        if (!in_array($validated['status'], $allowed[$peminjaman->status] ?? [])) {
            return redirect()->back()->with('message', 'Gagal! Perubahan status tidak diperbolehkan.');
        }

        // Logika otomatis untuk mengurangi/menambah stok buku
        if ($validated['status'] == 'dipinjam') {
            $buku = $peminjaman->buku;
            if ($buku->stok > 0) {
                $buku->decrement('stok');
            } else {
                return redirect()->back()->with('message', 'Gagal! Stok buku habis.');
            }
        } elseif ($validated['status'] == 'selesai') {
            $peminjaman->buku->increment('stok');
            $peminjaman->update(['tanggal_kembali' => now()]);
        } elseif ($validated['status'] == 'hilang') {
            // Buku tidak dikembalikan (stok tetap berkurang/hilang secara permanen)
            $peminjaman->update(['tanggal_kembali' => now()]); // Catat kapan diputuskannya
        }

        $peminjaman->update(['status' => $validated['status']]);

        return redirect()->back()->with('message', 'Status peminjaman diperbarui!');
    }

    public function destroyPeminjaman($id)
    {
        $peminjaman = Peminjaman::findOrFail($id);

        // Jika sedang dipinjam, kembalikan stok dulu
        if ($peminjaman->status === 'dipinjam') {
            $peminjaman->buku->increment('stok');
        }

        $peminjaman->delete();
        return redirect()->back()->with('message', 'Data peminjaman berhasil dihapus!');
    }

    // Fungsi untuk memproses form peminjaman dari Landing Page (Pengunjung)
    public function storePeminjamanPublic(Request $request)
    {
        $request->validate([
            'nama_peminjam' => 'required|string|max:255',
            'buku_id' => 'required|exists:bukus,id',
        ]);

        Peminjaman::create([
            'nama_peminjam' => $request->nama_peminjam,
            'buku_id' => $request->buku_id,
            'tanggal_pinjam' => now(),
            'status' => 'menunggu',
        ]);

        return redirect()->back()->with('message', 'Permintaan terkirim!');
    }
}
