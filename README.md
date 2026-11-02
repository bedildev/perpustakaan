# Web Perpustakaan

Website sirkulasi perpustakaan mandiri berbasis localhost, dibangun untuk kelulusan sertifikasi KKNI Level II Rekayasa Perangkat Lunak.

## Tech Stack

- PHP, MySQL, HTML, CSS, JavaScript
- Laravel (lihat `composer.json`), dengan Inertia.js dan React di sisi frontend (lihat `package.json`)

## Menjalankan Proyek Ini

```bash
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate
npm install
npm run build
php artisan serve
```

## Tentang Proyek Ini

Proyek ini adalah aplikasi perpustakaan yang saya bangun sebagai Full Stack Developer untuk sertifikasi KKNI Level II. Repositori ini memuat kode aplikasinya; README ini menggantikan template bawaan Laravel yang sebelumnya ada di sini, supaya pengunjung langsung paham apa proyek ini.
