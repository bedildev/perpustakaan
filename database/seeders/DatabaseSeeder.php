<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\Kategori;
use App\Models\Buku;
use App\Models\Berita;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Membuat Akun Admin
        User::create([
            'name' => 'Administrator',
            'email' => 'admin@perpustakaan.com',
            'password' => Hash::make('password'), // Password login: password
        ]);

        // 2. Membuat Kategori
        $fiksi = Kategori::create(['nama_kategori' => 'Cerita Bergambar']);
        $sains = Kategori::create(['nama_kategori' => 'Sains & Pengetahuan']);

        // 3. Membuat Buku
        Buku::create([
            'kategori_id' => $fiksi->id,
            'judul' => 'Petualangan Si Kancil',
            'penulis' => 'Rahman Hakim',
            'stok' => 5,
        ]);

        Buku::create([
            'kategori_id' => $sains->id,
            'judul' => 'Mengenal Tata Surya Kita',
            'penulis' => 'Prof. Yohanes',
            'stok' => 3,
        ]);

        // 4. Membuat Berita/Pengumuman
        Berita::create([
            'judul' => 'Perpustakaan Kedatangan Buku Baru!',
            'konten' => 'Halo semuanya! Bulan ini perpustakaan kita kedatangan banyak buku cerita dan sains baru lho. Jangan lupa mampir dan baca ya!',
        ]);
    }
}
