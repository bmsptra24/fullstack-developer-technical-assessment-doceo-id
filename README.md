# Product Management, Fullstack Technical Assessment

Aplikasi manajemen produk sederhana dengan fitur CRUD lengkap. Backend memakai Express dan PostgreSQL (Neon), frontend memakai Vue 3 dan Tailwind CSS.

## Daftar Fitur

- CRUD produk lengkap: tambah, lihat daftar, lihat detail, ubah, hapus.
- Pencarian nama produk, filter kategori, serta pengurutan hasil (nama, harga, tanggal dibuat).
- Paginasi daftar produk.
- Validasi input di sisi server (Zod) dan sisi client, selaras satu sama lain.
- Indikator visual untuk stok habis dan stok menipis.
- Format harga dalam Rupiah lewat `Intl.NumberFormat`.
- Konfirmasi hapus lewat modal, bukan `window.confirm` bawaan browser.
- Notifikasi toast untuk aksi sukses maupun gagal.
- Tampilan responsif: satu kolom di layar kecil, dua kolom di tablet ke atas.

## Tech Stack

**Backend**

- Bun sebagai runtime dan package manager
- Express.js dengan TypeScript (strict mode)
- Drizzle ORM dan drizzle-kit
- Driver `postgres` (postgres.js) untuk koneksi ke Neon dengan SSL
- Zod untuk validasi environment variable dan request
- `cors`, `helmet`, `morgan`

**Frontend**

- Bun sebagai package manager
- Vue 3 dengan Vite dan TypeScript, Composition API (`<script setup>`)
- Vue Router
- Tailwind CSS v4 lewat plugin `@tailwindcss/vite`
- State cukup dikelola lewat composable, tanpa Pinia

## Struktur Folder

```
.
├── README.md
├── .gitignore
├── database/
│   └── schema.sql          # skema SQL manual untuk Neon SQL Editor
├── backend/
│   ├── .env.example
│   ├── drizzle/             # hasil generate migration Drizzle
│   └── src/
│       ├── index.ts         # entry point, start server dan graceful shutdown
│       ├── app.ts            # factory Express app (middleware, routing, error handler)
│       ├── config/env.ts     # validasi environment variable dengan Zod
│       ├── db/                # koneksi database, schema Drizzle, seeder
│       ├── modules/product/ # routes, controller, service, repository, validation product
│       ├── middlewares/      # validate, not-found, error-handler
│       ├── utils/             # AppError, asyncHandler, api-response
│       └── routes/            # penggabung semua router modul
└── frontend/
    ├── .env.example
    └── src/
        ├── main.ts, App.vue
        ├── router/            # definisi route Vue Router
        ├── lib/http.ts        # satu-satunya tempat fetch dipanggil
        ├── services/          # fungsi pemanggil API per endpoint
        ├── composables/      # useProducts, useProduct, useToast
        ├── types/              # tipe TypeScript domain product
        ├── constants/          # opsi sorting dan warna badge stok
        ├── utils/format.ts   # format tanggal dan format mata uang Rupiah
        ├── components/
        │   ├── product/       # ProductList, ProductForm, ProductDetail, ProductCard, dll
        │   ├── layout/        # AppHeader
        │   └── ui/             # komponen dasar (button, input, modal, dll)
        └── views/              # halaman per route
```

## Prasyarat

- [Bun](https://bun.sh) versi 1.2 atau lebih baru.
- Akun [Neon](https://neon.tech) (tersedia paket gratis).

## Setup Database

1. Buat project baru di [Neon Console](https://console.neon.tech).
2. Buka menu **Connect** pada dashboard project, salin connection string yang muncul (pastikan memakai host pooler dan parameter `sslmode=require`).
3. Pilih salah satu cara membuat skema:
   - **Opsi A, manual:** buka **SQL Editor** di Neon, tempel isi file `database/schema.sql`, lalu jalankan.
   - **Opsi B, lewat Drizzle:** isi `DATABASE_URL` di `backend/.env`, lalu jalankan `bun run db:generate` diikuti `bun run db:migrate` dari folder `backend`.
4. Isi data contoh dengan menjalankan `bun run db:seed` dari folder `backend`. Seeder aman dijalankan berulang kali karena akan berhenti otomatis kalau tabel `products` sudah berisi data.

## Environment Variables

**Backend** (`backend/.env`, contoh di `backend/.env.example`)

| Variabel       | Wajib | Contoh Nilai                                                                                                 | Keterangan                                    |
| -------------- | ----- | ------------------------------------------------------------------------------------------------------------ | --------------------------------------------- |
| `PORT`         | Tidak | `3000`                                                                                                       | Port server Express, default `3000`.          |
| `NODE_ENV`     | Tidak | `development`                                                                                                | `development`, `production`, atau `test`.     |
| `DATABASE_URL` | Ya    | `postgresql://user:password@host-pooler.region.aws.neon.tech/neondb?sslmode=require&channel_binding=require` | Connection string Neon, dari menu Connect.    |
| `CORS_ORIGIN`  | Tidak | `http://localhost:5173`                                                                                      | Origin frontend yang diizinkan mengakses API. |

**Frontend** (`frontend/.env`, contoh di `frontend/.env.example`)

| Variabel            | Wajib | Contoh Nilai                | Keterangan                 |
| ------------------- | ----- | --------------------------- | -------------------------- |
| `VITE_API_BASE_URL` | Ya    | `http://localhost:3000/api` | Base URL REST API backend. |

## Cara Menjalankan Backend

```bash
cd backend
bun install
cp .env.example .env
# isi DATABASE_URL di .env dengan connection string Neon
bun run db:migrate
bun run db:seed
bun run dev
```

Server berjalan di `http://localhost:3000` secara default. Endpoint kesehatan tersedia di `GET /health`.

## Cara Menjalankan Frontend

```bash
cd frontend
bun install
cp .env.example .env
bun run dev
```

Frontend berjalan di `http://localhost:5173` secara default (port bawaan Vite).

## Dokumentasi API

Base URL: `http://localhost:3000/api`

| Method | Endpoint                   | Fungsi                                                       |
| ------ | -------------------------- | ------------------------------------------------------------ |
| GET    | `/products`                | Mengambil daftar produk (dengan filter, pencarian, paginasi) |
| GET    | `/products/:id`            | Mengambil detail produk berdasarkan ID                       |
| POST   | `/products`                | Menambah produk baru                                         |
| PUT    | `/products/:id`            | Mengubah seluruh data produk                                 |
| DELETE | `/products/:id`            | Menghapus produk                                             |
| GET    | `/health` (di luar `/api`) | Mengecek status server dan koneksi database                  |

### Query Parameter `GET /products`

| Parameter  | Tipe   | Default     | Keterangan                                    |
| ---------- | ------ | ----------- | --------------------------------------------- |
| `search`   | string | -           | Pencarian ILIKE pada kolom `name`.            |
| `category` | string | -           | Filter berdasarkan kategori (exact match).    |
| `page`     | number | `1`         | Halaman data.                                 |
| `limit`    | number | `10`        | Jumlah data per halaman, maksimal `100`.      |
| `sortBy`   | enum   | `createdAt` | Salah satu dari `name`, `price`, `createdAt`. |
| `order`    | enum   | `desc`      | `asc` atau `desc`.                            |

### Contoh Request Body

`POST /products` dan `PUT /products/:id`:

```json
{
  "name": "Kopi Arabika Gayo 250g",
  "description": "Biji kopi arabika pilihan dari dataran tinggi Gayo",
  "price": 85000,
  "stock": 120,
  "category": "Makanan & Minuman",
  "imageUrl": "https://images.example.com/products/kopi-arabika-gayo.jpg"
}
```

### Contoh Response Sukses

```json
{
  "success": true,
  "data": { "id": 1, "name": "..." },
  "message": "Product created successfully"
}
```

Untuk daftar (`GET /products`):

```json
{
  "success": true,
  "data": [],
  "meta": { "page": 1, "limit": 10, "total": 10, "totalPages": 1 }
}
```

### Contoh Response Gagal

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid request data",
    "details": [
      { "field": "name", "message": "Name must be at least 3 characters" }
    ]
  }
}
```

### Tabel Kode Error

| Kode                    | Status HTTP | Keterangan                             |
| ----------------------- | ----------- | -------------------------------------- |
| `VALIDATION_ERROR`      | 400         | Body, query, atau params tidak valid.  |
| `PRODUCT_NOT_FOUND`     | 404         | Produk dengan ID tersebut tidak ada.   |
| `DUPLICATE_ENTRY`       | 409         | Konflik unique constraint di database. |
| `ROUTE_NOT_FOUND`       | 404         | Route yang diminta tidak dikenal.      |
| `INTERNAL_SERVER_ERROR` | 500         | Kesalahan tak terduga di server.       |

### Contoh Perintah curl

```bash
# Mengambil semua produk
curl http://localhost:3000/api/products

# Mengambil detail produk
curl http://localhost:3000/api/products/1

# Menambah produk baru
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Kopi Arabika Gayo 250g","price":85000,"stock":120}'

# Mengubah seluruh data produk
curl -X PUT http://localhost:3000/api/products/1 \
  -H "Content-Type: application/json" \
  -d '{"name":"Nama baru","price":90000,"stock":100}'

# Menghapus produk
curl -X DELETE http://localhost:3000/api/products/1

# Mengecek kesehatan server dan database
curl http://localhost:3000/health
```

## Troubleshooting

- **Error SSL saat konek ke Neon**, pastikan `DATABASE_URL` mengandung `sslmode=require`. Neon mewajibkan koneksi terenkripsi, koneksi tanpa SSL akan ditolak.
- **Error CORS di browser**, pastikan `CORS_ORIGIN` di `backend/.env` sama persis dengan origin tempat frontend berjalan, termasuk protokol dan port, misalnya `http://localhost:5173`.
- **Port sudah dipakai (`EADDRINUSE`)**, ubah `PORT` di `backend/.env` untuk backend, atau jalankan `bun run dev -- --port <angka>` di folder frontend untuk mengganti port Vite.
