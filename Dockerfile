FROM php:8.2-apache

# Menginstal dependensi sistem dan Node.js
RUN apt-get update && apt-get install -y \
    git \
    curl \
    libpng-dev \
    libonig-dev \
    libxml2-dev \
    zip \
    unzip \
    nodejs \
    npm

RUN apt-get clean && rm -rf /var/lib/apt/lists/*

# Menginstal ekstensi PHP yang dibutuhkan Laravel
RUN docker-php-ext-install pdo_mysql mbstring exif pcntl bcmath gd

# Mengaktifkan Apache mod_rewrite
RUN a2enmod rewrite

# Mengubah Document Root Apache ke folder public Laravel
ENV APACHE_DOCUMENT_ROOT /var/www/html/public
RUN sed -ri -e 's!/var/www/html!${APACHE_DOCUMENT_ROOT}!g' /etc/apache2/sites-available/*.conf
RUN sed -ri -e 's!/var/www/!${APACHE_DOCUMENT_ROOT}!g' /etc/apache2/apache2.conf /etc/apache2/conf-available/*.conf

# Memasukkan Composer
COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

# Mengatur direktori kerja
WORKDIR /var/www/html

# Menyalin seluruh kode proyek ke dalam container
COPY . .

# Menginstal dependensi PHP (Laravel) dan mem-build Node (React/Vite)
RUN composer install --optimize-autoloader --no-dev
RUN npm install
RUN npm run build

# Mengatur hak akses folder
RUN chown -R www-data:www-data /var/www/html/storage /var/www/html/bootstrap/cache
