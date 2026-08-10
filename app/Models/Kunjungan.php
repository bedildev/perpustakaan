<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Kunjungan extends Model
{
    use HasFactory;

    protected $fillable = [
        'nama_lengkap',
        'peran',
        'kelas',
        'posisi_jabatan',
        'tujuan',
    ];
}
