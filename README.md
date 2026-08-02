# Product JWT CRUD — NestJS + React

Aplikasi full-stack CRUD Product dengan autentikasi JWT.
Backend: NestJS + TypeORM + MySQL | Frontend: React + Vite

## Tentang Proyek — Tugas 12 (Pemrograman Web ST084)

Proyek ini dibuat untuk memenuhi **Tugas 12: Full-Stack CRUD dengan JWT
Authentication**, topik *"Penggunaan JWT pada Full-Stack CRUD Lengkap"*
pada mata kuliah Pemrograman Web (ST084). Tujuannya adalah mengamankan
aplikasi CRUD Product yang sebelumnya dibangun tanpa autentikasi (Modul
9–11), dengan menambahkan lapisan JWT (JSON Web Token) di backend dan
pengelolaan token di frontend.

Fitur autentikasi yang diimplementasikan:
- **Register** — pendaftaran akun baru, password di-hash dengan bcrypt
  sebelum disimpan, menolak email yang sudah terdaftar (409 Conflict)
- **Login** — verifikasi kredensial, mengembalikan JWT `accessToken`
- **Protected CRUD** — seluruh endpoint `/api/v1/products` (GET, POST,
  PUT, DELETE) hanya bisa diakses dengan token valid (401 jika tidak ada
  atau token tidak valid/kedaluwarsa)
- **Axios Interceptor** — token otomatis disisipkan ke setiap request
  dari frontend, dan otomatis logout + redirect ke halaman login saat
  menerima response 401
- **Protected Route** — halaman `/products` di frontend hanya bisa
  diakses setelah login berhasil

## Struktur
- `backend/` — REST API (auth + CRUD product, dilindungi JWT)
- `frontend/` — React app (login, register, manajemen produk)

## Menjalankan Backend
\```bash
cd backend
npm install
cp .env.example .env   # isi JWT_SECRET, DB_HOST, dll
npm run start:dev
\```
Berjalan di `http://localhost:3000`

## Menjalankan Frontend
\```bash
cd frontend
npm install
npm run dev
\```
Berjalan di `http://localhost:5173`

## Environment Variables (backend/.env)
| Key | Contoh |
|---|---|
| DB_HOST | localhost |
| DB_PORT | 3306 |
| DB_USERNAME | root |
| DB_PASSWORD | |
| DB_DATABASE | product_jwt_crud |
| JWT_SECRET | (ganti dengan string acak yang aman) |
| JWT_EXPIRES_IN | 1h |

## Testing API
Koleksi Postman tersedia di `backend/Product-JWT-API-Tugas12.postman_collection.json`,
mencakup skenario register/login berhasil & gagal, akses endpoint dengan
dan tanpa token, serta token invalid.

## Penulis
Fedhika Gatya Arzena — 24.11.6094 — 24S1IF03
Universitas AMIKOM Yogyakarta