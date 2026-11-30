# Sanctum SPA-authenticatie

```bash
composer install
npm install
cp .env.example .env
php artisan key:generate
php artisan migrate --seed
npm run build
php artisan serve
```

Open <http://127.0.0.1:8000>.
