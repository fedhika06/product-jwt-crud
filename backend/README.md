# Tugas 12 — Product CRUD API dengan JWT Authentication (NestJS)

REST API CRUD **Product** menggunakan NestJS + TypeORM + MySQL, dilengkapi
autentikasi **JWT** (register, login, protected endpoint) sesuai Modul
Praktikum 12.

## Fitur

- `POST /auth/register` — registrasi user baru (password di-hash dengan bcrypt)
- `POST /auth/login` — login, mengembalikan `accessToken` (JWT)
- `GET /auth/profile` — data profil user yang sedang login (protected)
- `GET /api/v1/products` — list produk (protected, mendukung `?search=`)
- `GET /api/v1/products/:id` — detail produk (protected)
- `POST /api/v1/products` — tambah produk (protected)
- `PUT /api/v1/products/:id` — update produk (protected)
- `DELETE /api/v1/products/:id` — hapus produk (protected)
- Semua endpoint `api/v1/products/*` dilindungi `JwtAuthGuard` -> 401 jika token
  tidak ada / tidak valid / expired
- Register dengan email yang sudah terdaftar -> 409 Conflict

## Struktur Folder

```
src/
├── auth/
│   ├── dto/
│   │   ├── register.dto.ts
│   │   └── login.dto.ts
│   ├── auth.controller.ts
│   ├── auth.service.ts
│   ├── auth.module.ts
│   └── jwt-auth.guard.ts
├── users/
│   └── entities/user.entity.ts
├── products/
│   ├── dto/
│   │   ├── create-product.dto.ts
│   │   └── update-product.dto.ts
│   ├── entities/product.entity.ts
│   ├── products.controller.ts
│   ├── products.service.ts
│   └── products.module.ts
├── app.module.ts
└── main.ts
```

## Menjalankan Proyek

1. Pastikan MySQL server sudah berjalan dan sudah membuat database kosong
   (misal `product_jwt_crud`).
2. Install dependencies:
   ```bash
   npm install
   ```
3. Salin `.env.example` menjadi `.env` dan sesuaikan kredensial database +
   `JWT_SECRET`:
   ```bash
   cp .env.example .env
   ```
4. Jalankan server (mode development):
   ```bash
   npm run start:dev
   ```
5. Server berjalan di `http://localhost:3000`. Tabel `user` & `product` akan
   otomatis dibuat oleh TypeORM (`synchronize: true`, khusus development).

## Testing dengan Postman

Import `Product-JWT-API-Tugas12.postman_collection.json` ke Postman. Alur
pengujian:

1. **Register** -> dapatkan `accessToken`
2. **Login** -> dapatkan `accessToken` (simpan ke variable `accessToken`)
3. **Get All Products** (dengan header `Authorization: Bearer <token>`) -> 200
4. **Get All Products** (tanpa header Authorization) -> 401
5. **Register** dengan email yang sama -> 409

## Alur Autentikasi JWT (ringkas)

1. User `POST /auth/register` atau `/auth/login` -> password diverifikasi
   dengan `bcrypt.compare`.
2. Jika valid, server membuat JWT (`JwtService.sign`) berisi payload
   `{ sub, email, name }`, ditandatangani dengan `JWT_SECRET`.
3. Token dikirim ke client sebagai `accessToken`.
4. Client menyimpan token dan mengirimkannya di header
   `Authorization: Bearer <token>` pada setiap request ke endpoint yang
   dilindungi.
5. `JwtAuthGuard` mengekstrak token dari header, memverifikasinya dengan
   `JwtService.verifyAsync`, lalu menempelkan payload ke `request.user`.
   Jika token tidak ada/invalid/expired -> `401 Unauthorized`.
