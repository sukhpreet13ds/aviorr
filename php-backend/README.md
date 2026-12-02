# Aviorr PHP + MySQL Backend

This folder contains the standalone PHP REST API and MySQL schema for Aviorr.

## Running Locally with PHP
1. Start the PHP server from the project root:
   ```bash
   php -S localhost:8000 -t php-backend
   ```
2. Set `NEXT_PUBLIC_PHP_API_URL=http://localhost:8000/api` in `.env` and restart `npm run dev`.
3. Uploaded images are saved to `public/uploads/` so both PHP and Next.js can serve them at `/uploads/<filename>`.

## Migrating Mock JSON (`php-backend/data/*.json`) to MySQL
1. Import `php-backend/database/schema.sql` into MySQL / phpMyAdmin.
2. Open `php-backend/config/database.php`, set `USE_MYSQL` to `true`, and enter your `DB_HOST`, `DB_NAME`, `DB_USER`, and `DB_PASS`.
