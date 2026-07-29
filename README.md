# SkyTicket 

Website pencarian & pemesanan **tiket pesawat**, terinspirasi desain
Traveloka, dibangun full-stack dengan menerapkan konsep dari Modul
Praktikum 1–12:

| Modul | Konsep | Diterapkan di |
|---|---|---|
| 1 | HTML dasar & struktur | `index.html`, semantic tags di semua komponen |
| 2 | Tabel, Form, Semantic HTML, Validasi | Form login/register/booking, tabel booking admin |
| 3 | React + Vite, komponen, styling | Seluruh `frontend/src` |
| 4 | Tailwind CSS | `index.css` + utility classes di semua komponen |
| 5 | useState, useEffect, localStorage | `AuthContext.jsx`, semua halaman fetch data |
| 6 | Axios, fetching API | `src/api/*.js` |
| 7 | NestJS: Module, Controller, Service, DI | `backend/src/*` |
| 8 | MongoDB/Mongoose (konsep CRUD) | Diterapkan versi MySQL di Modul 9 |
| 9 | TypeORM + MySQL, Entity, DTO, Repository | `backend/src/**/entities`, `**/dto` |
| 10 | CORS, Axios instance + interceptor | `main.ts` (enableCors), `axiosInstance.js` |
| 11 | Full CRUD, Modal, Toast, konfirmasi hapus | `Dashboard.jsx`, `Modal.jsx`, `Toast.jsx` |
| 12 | JWT Auth, bcrypt, Protected Route | `auth/*`, `ProtectedRoute.jsx` |

## Struktur Proyek

```
SkyTicket/
├── backend/     # NestJS + TypeORM + MySQL + JWT
└── frontend/    # React + Vite + Tailwind CSS v4
```

## 1. Setup Database (MySQL via XAMPP)

1. Buka **XAMPP Control Panel**, start **MySQL**.
2. Buka phpMyAdmin (`http://localhost/phpmyadmin`), buat database baru bernama:
   ```
   skyticket_db
   ```
   (Tidak perlu buat tabel manual — TypeORM akan otomatis membuatnya lewat `synchronize: true`)

## 2. Menjalankan Backend

```bash
cd backend
npm install
npm run start:dev
```

Backend berjalan di `http://localhost:3000/api/v1`.

Cek file `.env` di folder `backend/` — defaultnya sudah sesuai setting default
XAMPP (`root` tanpa password, port `3306`). Sesuaikan jika konfigurasi
MySQL kamu berbeda.

### Seed data awal (penerbangan + akun admin)

Setelah backend berhasil connect ke database, jalankan sekali:

```bash
npm run seed
```

Ini akan membuat data penerbangan domestik & internasional contoh, dan 1 akun admin:
- Email: `admin@skyticket.com`
- Password: `admin123`
user bebas misal 
fauzi2@gmail.com
admin123

## 3. Menjalankan Frontend

Buka terminal baru:

```bash
cd frontend
npm install
npm run dev
```

Frontend berjalan di `http://localhost:5173`.

## 4. Alur Pemakaian

- **Halaman utama** — hero dengan form pencarian tiket (One-way/Round-trip, dari/ke, tanggal), rekomendasi tiket, "Flight Schedules & Special Deals" (tab Domestic/International), "Flight Deals to Popular Destinations", testimoni
- **Daftar/Login** — bikin akun baru (otomatis role `user`) atau login pakai akun admin di atas
- **Cari Tiket** — search & filter berdasarkan kota asal/tujuan, tanggal, dan tipe trip
- **Detail penerbangan** — lihat info maskapai, jadwal, kelas kursi + form booking (jumlah dewasa/anak/bayi, total harga otomatis)
- **Booking Saya** — user melihat riwayat booking dan bisa membatalkan
- **Dashboard Admin** *(khusus role admin)* — CRUD data penerbangan (tambah/edit/hapus lewat modal) dan kelola status semua booking pengguna

## 5. Endpoint API Penting

| Method | Endpoint | Akses |
|---|---|---|
| POST | `/api/v1/auth/register` | Publik |
| POST | `/api/v1/auth/login` | Publik |
| GET | `/api/v1/auth/profile` | Login |
| GET | `/api/v1/flights?originCity=&destinationCity=&departureDate=&tripType=&isDomestic=&isPopular=` | Publik |
| GET | `/api/v1/flights/:id` | Publik |
| POST/PUT/DELETE | `/api/v1/flights` | Admin |
| GET/POST | `/api/v1/bookings` | Login |
| PUT/DELETE | `/api/v1/bookings/:id` | Login (pemilik) / Admin |

## 6. Penjelasan Framework & Alasan Penggunaan

**Frontend: React.js (menggunakan Vite) + Tailwind CSS**
*   **React.js:** Digunakan karena arsitektur berbasis *Component* (komponen yang bisa didaur ulang) sehingga sangat cocok untuk membangun UI yang kompleks seperti form pencarian tiket dan dashboard. Konsep *Virtual DOM* juga membuat *website* terasa sangat cepat sebagai *Single Page Application (SPA)*.
*   **Vite:** Dipilih sebagai *bundler* karena waktu *build* dan *Hot Module Replacement (HMR)* yang jauh lebih cepat dibandingkan Create React App (CRA) biasa.
*   **Tailwind CSS:** Digunakan untuk *styling* karena pendekatan *Utility-First*. Ini sangat memudahkan dalam meniru *Design System* ala Traveloka (seperti warna Ocean Blue dan *border-radius* spesifik) tanpa perlu menulis file CSS terpisah yang panjang.

**Backend: NestJS + TypeORM + MySQL**
*   **NestJS:** Dipilih karena struktur foldernya yang sangat rapi (*opinionated framework*) dengan konsep *Module, Controller, dan Service*. Sangat cocok untuk proyek skala besar dan menggunakan TypeScript yang meminimalisir *error* berkat *static typing*.
*   **TypeORM:** Digunakan sebagai *Object Relational Mapper (ORM)* untuk menghubungkan kode TypeScript langsung ke database MySQL. Memudahkan operasi CRUD tanpa harus menulis *query SQL* manual, serta fitur `synchronize` yang otomatis membuat tabel.
*   **MySQL:** Dipilih sebagai Relational Database Management System (RDBMS) karena data penerbangan, pengguna, dan pemesanan memiliki relasi yang terstruktur dan butuh konsistensi data yang tinggi.

---

## 7. Relasi Tabel (Entity Relationship Diagram)

*(Untuk menampilkan gambar di sini, simpan hasil screenshot relasi dari phpMyAdmin ke dalam folder project misal `frontend/src/assets/erd.png`, lalu gunakan kode di bawah ini)*

![Relasi Tabel SkyTicket](./path/ke/gambar/erd.png)

**Cara melihat relasi tabel di phpMyAdmin:**
Buka database `skyticket_db` > klik tab **Designer** (biasanya ada di menu *Lainnya/More* di ujung kanan) > rapikan kotak-kotak tabelnya agar garis relasinya terlihat jelas > **Screenshot**.

*Terdapat relasi antara:*
*   Tabel `User` (1) ke Tabel `Bookings` (N) -> Satu user bisa memiliki banyak pesanan tiket.
*   Tabel `Flight` (1) ke Tabel `Bookings` (N) -> Satu jadwal penerbangan bisa dipesan dalam banyak transaksi booking.
*   *(Tambahkan penjelasan relasi tabel promo_codes jika ada)*

---

## 8. Penjelasan Singkat Source Code (Per Halaman)

Berikut adalah penjelasan komponen kode berdasarkan halaman utama yang dibuat:

**A. Halaman Utama (Homepage / Landing Page)**
*   `frontend/src/pages/Home.jsx`: Menyatukan komponen *Hero*, *Promo*, dan *Testimonial*.
*   `frontend/src/components/FlightSearchForm.jsx`: Komponen form pencarian tiket. Menggunakan `useState` untuk menyimpan input asal, tujuan, dan tanggal.

**B. Halaman Autentikasi (Login & Register)**
*   `frontend/src/pages/Login.jsx` & `Register.jsx`: Menangani form *input* dan validasi. Saat tombol di-klik, fungsi akan memanggil `AuthContext.jsx` yang berisi Axios POST *request* ke endpoint backend `/api/v1/auth/...`. Token JWT yang didapat disimpan di `localStorage`.

**C. Halaman Pencarian Tiket (Flight Search Result)**
*   `frontend/src/pages/FlightList.jsx`: Membaca parameter dari URL, lalu menggunakan `useEffect` untuk menembak API `/api/v1/flights` dengan filter. Hasilnya di-*map* ke komponen `FlightCard.jsx`.

**D. Halaman Booking Saya (Riwayat)**
*   `frontend/src/pages/MyBookings.jsx`: Mengambil data pesanan dari API khusus user yang sedang login. Menggunakan JWT di *headers* Authorization. Menampilkan status tiket (Menunggu Konfirmasi / Terkonfirmasi).

**E. Dashboard Admin (Khusus Admin)**
*   `frontend/src/pages/AdminDashboard.jsx`: Mengambil seluruh data *flights* dan *bookings*. Dilengkapi tombol untuk CRUD.
*   `backend/src/flights/flights.controller.ts`: Berisi *decorator* seperti `@Post()` dan `@Delete()` yang dihubungkan ke `flights.service.ts` untuk memanipulasi *database* lewat metode TypeORM. Dilindungi dengan `@UseGuards(JwtAuthGuard)`.