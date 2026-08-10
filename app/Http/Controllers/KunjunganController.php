<?php

namespace App\Http\Controllers;

use App\Models\Kunjungan;
use Illuminate\Http\Request;

class KunjunganController extends Controller
{
    public function store(Request $request)
    {
        // Validasi input dinamis berdasarkan peran
        $validated = $request->validate([
            'nama_lengkap' => 'required|string|max:255',
            'peran' => 'required|in:siswa,guru',
            // Kelas wajib jika peran=siswa, boleh kosong jika guru
            'kelas' => 'required_if:peran,siswa|nullable|integer|between:1,12', // Saya sesuaikan batasnya agar bisa sampai kelas 12
            // Posisi wajib jika peran=guru, boleh kosong jika siswa
            'posisi_jabatan' => 'required_if:peran,guru|nullable|string',
            // --- TAMBAHAN: Validasi tujuan agar datanya tidak dibuang Laravel ---
            'tujuan' => 'required|string|max:255',
        ]);

        // Simpan ke database
        Kunjungan::create($validated);

        // Kembali dengan flash message
        return redirect()->back()->with('message', 'Kunjungan berhasil dicatat!');
    }
}
