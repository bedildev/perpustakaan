<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('kunjungans', function (Blueprint $table) {
            $table->id();
            $table->string('nama_lengkap');

            // Kolom penanda apakah dia Siswa atau Guru
            $table->enum('peran', ['siswa', 'guru']);

            // Kelas untuk Siswa (Boleh kosong/nullable jika yang mengisi adalah Guru)
            $table->unsignedTinyInteger('kelas')->nullable();

            // Posisi untuk Guru (Boleh kosong/nullable jika yang mengisi adalah Siswa)
            $table->string('posisi_jabatan')->nullable();

            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('kunjungans');
    }
};
