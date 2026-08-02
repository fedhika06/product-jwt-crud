# Tugas 12 — Product Frontend dengan JWT Authentication (React + Vite)

Frontend React (Vite) untuk aplikasi CRUD **Product**, terintegrasi dengan
`nestjs-product-jwt-crud` API dan dilengkapi alur autentikasi JWT (login,
register, protected route, axios interceptor, logout) sesuai Modul
Praktikum 12.

## Fitur

- **Login Page** — form login (email + password), menampilkan pesan error
- **Register Page** — form registrasi user baru, validasi + pesan error
  (termasuk email sudah terdaftar)
- **Protected Route** — halaman `/products` hanya bisa diakses jika sudah
  login; jika belum, otomatis redirect ke `/login`
- **Axios Interceptor** — otomatis menambahkan header
  `Authorization: Bearer <token>` ke setiap request, dan otomatis redirect
  ke `/login` saat menerima response `401`
- **Logout** — menghapus token dari `localStorage` dan mengembalikan ke
  halaman login
- **CRUD Produk** — tambah, lihat, cari, edit, hapus produk (semua request
  otomatis membawa token JWT)

## Struktur Folder

```
src/
├── api/
│   ├── axiosInstance.js   # axios instance + interceptor JWT
│   ├── authApi.js         # register/login/profile
│   └── productsApi.js     # CRUD produk
├── context/
│   └── AuthContext.jsx    # state login, register, logout
├── components/
│   ├── ProtectedRoute.jsx
│   ├── Modal.jsx
│   ├── ProductForm.jsx
│   └── ProductItem.jsx
├── pages/
│   ├── Login.jsx
│   ├── Register.jsx
│   └── ProductApp.jsx
├── App.jsx                # routing
└── main.jsx
```

## Menjalankan Proyek

1. Pastikan backend `nestjs-product-jwt-crud` sudah berjalan di
   `http://localhost:3000`.
2. Install dependencies:
   ```bash
   npm install
   ```
3. (Opsional) salin `.env.example` menjadi `.env` jika URL API berbeda:
   ```bash
   cp .env.example .env
   ```
4. Jalankan development server:
   ```bash
   npm run dev
   ```
5. Buka `http://localhost:5173` di browser.

## Alur Pengujian

1. Buka `/register`, buat akun baru → otomatis login & diarahkan ke
   `/products`.
2. Logout, lalu login kembali di `/login`.
3. Coba akses `/products` tanpa login (mode incognito / setelah logout) →
   otomatis diarahkan ke `/login`.
4. Tambah, edit, hapus produk — buka DevTools Console untuk melihat log
   axios interceptor yang menyertakan token.
5. Hapus/ubah token di `localStorage` secara manual lalu refresh — request
   akan gagal 401 dan otomatis redirect ke `/login`.

## Cara Kerja Singkat

- **Axios Interceptor**: setiap request yang dibuat melalui `api` (instance
  di `axiosInstance.js`) otomatis membaca `accessToken` dari `localStorage`
  dan menambahkannya sebagai header `Authorization`. Response interceptor
  memantau status `401` untuk menghapus token dan redirect ke login.
- **ProtectedRoute**: membaca status `user`/`loading` dari `AuthContext`
  dan token dari `localStorage`. Jika tidak ada token atau user belum
  tervalidasi, route akan me-redirect ke `/login` menggunakan
  `<Navigate />` dari `react-router-dom`.
- **AuthContext**: menyimpan state `user` di memory React dan token di
  `localStorage`. Saat aplikasi pertama kali dimuat, context memvalidasi
  token yang tersimpan dengan memanggil `GET /auth/profile`.
