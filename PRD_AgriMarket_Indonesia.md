# Product Requirements Document (PRD)
# AgriMarket Indonesia — Marketplace Pertanian Nasional

**Version:** 1.0.0
**Status:** Draft
**Last Updated:** 25 Mei 2026
**Stack:** MERN (MongoDB Atlas · Express.js · React.js · Node.js)

---

## Daftar Isi

1. [Problem Statement](#1-problem-statement)
2. [Vision & Mission](#2-vision--mission)
3. [User Persona](#3-user-persona)
4. [Overview Produk](#4-overview-produk)
5. [Core Features](#5-core-features)
6. [User Flow](#6-user-flow)
7. [MVP Scope](#7-mvp-scope)
8. [Architecture](#8-architecture)
9. [Database Schema](#9-database-schema)
10. [Design & Technical Constraints](#10-design--technical-constraints)
11. [Monetization](#11-monetization)
12. [KPI & Metrics](#12-kpi--metrics)
13. [Roadmap](#13-roadmap)
14. [Risk & Mitigasi](#14-risk--mitigasi)

---

## 1. Problem Statement

### Latar Belakang

Sektor pertanian Indonesia menyumbang sekitar 13% PDB nasional dan mempekerjakan lebih dari 40 juta orang. Namun, ekosistem distribusi produk pertanian masih menghadapi masalah struktural yang dalam:

### Pain Points

#### Sisi Petani (Produsen)
- **Ketergantungan pada tengkulak** — petani menjual hasil panen jauh di bawah harga pasar karena tidak punya akses langsung ke pembeli.
- **Informasi harga tidak transparan** — petani tidak tahu harga komoditas real-time di berbagai daerah.
- **Modal saprodi mahal** — pembelian bibit dan pupuk melalui distributor berlapis menyebabkan harga tinggi.
- **Jangkauan pasar terbatas** — petani di daerah terpencil sulit menjangkau pembeli di kota besar.
- **Tidak ada sistem manajemen stok dan pesanan** yang terjangkau untuk petani skala kecil-menengah.

#### Sisi Pembeli (Konsumen / Bisnis)
- **Rantai pasok panjang** — harga sampai ke konsumen sudah 3–5x harga petani.
- **Kualitas tidak konsisten** — tidak ada standar grading produk yang transparan.
- **Susah menemukan supplier pertanian** terpercaya dalam satu platform.
- **Reseller dan UMKM kuliner** kesulitan mendapat pasokan rutin dengan harga bersaing.

#### Sisi Ekosistem
- **Tidak ada marketplace vertikal pertanian** yang benar-benar menjawab kebutuhan hulu-hilir (dari saprodi hingga hasil panen) dalam satu platform di Indonesia.

---

## 2. Vision & Mission

### Vision
> Menjadi ekosistem digital pertanian terbesar di Indonesia yang menghubungkan petani, pembeli, dan pemasok saprodi secara langsung, transparan, dan efisien.

### Mission
- Memotong rantai distribusi agar **petani mendapat harga lebih adil**.
- Memberikan **akses pasar nasional** bagi petani lokal.
- Menyediakan **saprodi berkualitas dengan harga terjangkau** melalui pembelian kolektif dan langsung dari distributor.
- Membangun **ekosistem data pertanian** yang membantu semua pihak mengambil keputusan lebih baik.

---

## 3. User Persona

### Persona 1 — Budi, Petani Sayuran (38 tahun)
| Atribut | Detail |
|---|---|
| Lokasi | Lembang, Jawa Barat |
| Pendidikan | SMA |
| Penghasilan | Rp 3–5 juta/bulan |
| Device | Android mid-range, internet seluler |
| Goals | Jual sayuran langsung ke restoran/supermarket, beli pupuk lebih murah |
| Pain Points | Harga dari tengkulak rendah, tidak tahu cara jualan online, susah dapat pupuk subsidi |
| Tech Savvy | Rendah–Sedang (familiar WhatsApp, Tokopedia) |

### Persona 2 — Siti, Reseller & Ibu Rumah Tangga (32 tahun)
| Atribut | Detail |
|---|---|
| Lokasi | Surabaya, Jawa Timur |
| Profesi | Reseller produk segar, catering rumahan |
| Device | iPhone, Wi-Fi rumah |
| Goals | Dapat suplai sayur & buah segar langsung dari petani, harga grosir |
| Pain Points | Harga pasar tradisional fluktuatif, kualitas tidak konsisten |
| Tech Savvy | Tinggi (aktif pakai Shopee, Tokopedia, GoFood) |

### Persona 3 — Andi, Manajer Procurement Restoran (29 tahun)
| Atribut | Detail |
|---|---|
| Lokasi | Jakarta Selatan |
| Profesi | F&B Manager di restoran chain |
| Device | MacBook + iPhone |
| Goals | Vendor sayur & buah tetap dengan harga kontrak, invoice digital |
| Pain Points | Vendor tidak konsisten, tidak ada platform B2B yang proper untuk produk segar |
| Tech Savvy | Sangat tinggi |

### Persona 4 — Pak Rahmat, Distributor Pupuk (52 tahun)
| Atribut | Detail |
|---|---|
| Lokasi | Malang, Jawa Timur |
| Profesi | Distributor pupuk & bibit regional |
| Goals | Memperluas jangkauan penjualan saprodi ke lebih banyak petani |
| Pain Points | Sulit menjangkau petani di daerah terpencil, tidak ada platform digital khusus pertanian |
| Tech Savvy | Sedang |

---

## 4. Overview Produk

**AgriMarket Indonesia** adalah marketplace vertikal berbasis web yang menghubungkan:

- **Petani/Koperasi** sebagai penjual produk pertanian (hasil panen)
- **Distributor/Toko Saprodi** sebagai penjual bibit, pupuk, pestisida, dan alat pertanian
- **Pembeli** (konsumen individu, reseller, UMKM, restoran, supermarket) sebagai pembeli

Platform beroperasi dengan model **C2C + B2B + B2C**, mendukung transaksi retail maupun grosir, dengan fitur negosiasi harga untuk pembelian dalam jumlah besar.

**Target Pasar:** Nasional (Indonesia), dengan fokus awal Pulau Jawa dan Sumatera.

**Kategori Produk Utama:**
1. Hasil Panen — sayuran, buah-buahan, beras, umbi-umbian, rempah
2. Saprodi — bibit, pupuk organik/anorganik, pestisida, herbisida, alat tanam

---

## 5. Core Features

### 5.1 Authentication & User Management
- Registrasi multi-role: Pembeli, Penjual (Petani/Distributor), Admin
- Login via email/password dan OTP WhatsApp/SMS
- Verifikasi identitas penjual (KTP + foto lahan/toko)
- Profil toko dengan rating, ulasan, dan riwayat transaksi
- Manajemen alamat pengiriman (multiple address)

### 5.2 Product Catalog & Search
- Upload produk dengan foto, deskripsi, harga satuan & grosir, MOQ (Minimum Order Quantity)
- Kategori & sub-kategori produk pertanian (hierarkis)
- Filter pencarian: kategori, lokasi petani/distributor, harga, rating, ketersediaan
- Full-text search dengan Elasticsearch-ready indexing via MongoDB Atlas Search
- Badge: "Produk Lokal", "Organik Tersertifikasi", "Stok Terbatas"
- Pengelolaan stok real-time dengan notifikasi low-stock

### 5.3 Pricing & Negotiation
- Harga eceran dan harga grosir (tier pricing berdasarkan kuantitas)
- Fitur **Request for Quote (RFQ)** — pembeli B2B bisa minta penawaran khusus
- Fitur tawar-menawar (negosiasi harga) via chat untuk order di atas threshold tertentu
- Diskon voucher dan promo flash sale

### 5.4 Shopping & Order Management
- Keranjang belanja multi-seller
- Checkout dengan pilihan pengiriman (Ekspedisi nasional: JNE, J&T, SiCepat, Anteraja + pengiriman mandiri petani)
- Kalkulasi ongkos kirim otomatis via Raja Ongkir API
- Status order real-time (Pending → Confirmed → Packed → Shipped → Delivered → Completed)
- Sistem pesanan berulang (recurring order) untuk pembeli B2B

### 5.5 Payment Gateway
- Integrasi Midtrans / Xendit
- Metode pembayaran: Transfer Bank, Virtual Account, QRIS, GoPay, OVO, Dana, Kartu Kredit
- Sistem escrow — dana ditahan platform hingga pembeli konfirmasi penerimaan
- Pencairan dana otomatis ke penjual dalam T+2 hari kerja setelah konfirmasi

### 5.6 Logistics & Shipping
- Integrasi Raja Ongkir untuk kalkulasi ongkir
- Tracking pengiriman real-time
- Dukungan pengiriman berpendingin (cold chain) sebagai opsi premium
- Pickup point / dropship support

### 5.7 Review & Rating System
- Rating produk (1–5 bintang) + ulasan teks + foto
- Rating toko/penjual (keandalan, kecepatan packing, kesesuaian produk)
- Sistem pelaporan produk/penjual tidak sesuai
- Verified Purchase badge pada ulasan

### 5.8 Chat & Komunikasi
- In-app chat antara pembeli dan penjual
- Notifikasi push (browser) & email untuk update order, chat baru, promo
- Template pesan cepat untuk penjual
- Broadcast pesan ke pembeli langganan (untuk penjual)

### 5.9 Dashboard Penjual
- Ringkasan penjualan harian, mingguan, bulanan
- Grafik pendapatan & tren produk terlaris
- Manajemen produk (tambah, edit, nonaktifkan)
- Manajemen pesanan masuk
- Laporan keuangan & riwayat penarikan saldo
- Analitik pengunjung toko

### 5.10 Dashboard Admin (Back-office)
- Manajemen user & verifikasi penjual
- Moderasi produk & konten
- Pengelolaan kategori & banner promosi
- Monitoring transaksi & dispute resolution
- Konfigurasi komisi & fee
- Laporan keuangan platform
- Log aktivitas & audit trail

### 5.11 Fitur Komunitas & Edukasi (Post-MVP)
- Forum tanya jawab antar petani
- Artikel & video edukasi pertanian
- Informasi harga komoditas real-time (integrasi data PIHPS/BAPPENAS)
- Program kemitraan dengan penyuluh pertanian

---

## 6. User Flow

### 6.1 Alur Registrasi & Onboarding Penjual

```
Kunjungi Landing Page
        │
        ▼
Klik "Daftar sebagai Penjual"
        │
        ▼
Isi Data: Nama, Email, No. HP, Password
        │
        ▼
Verifikasi OTP (WhatsApp/SMS)
        │
        ▼
Pilih Tipe Penjual: Petani / Koperasi / Distributor Saprodi
        │
        ▼
Upload Dokumen Verifikasi (KTP + Foto Lahan/Toko)
        │
        ▼
Setup Toko: Nama Toko, Lokasi, Deskripsi, Logo
        │
        ▼
[Status: Pending Review] ──► Admin Review (maks. 1×24 jam)
        │
        ▼
[Approved] → Notifikasi Email/WA → Mulai Upload Produk
```

### 6.2 Alur Pembelian (Pembeli Retail)

```
Cari Produk (Search / Browse Kategori)
        │
        ▼
Halaman Detail Produk
(Foto, Deskripsi, Harga, Ulasan, Info Toko)
        │
        ▼
Pilih Varian / Kuantitas → Tambah ke Keranjang
        │
        ▼
Keranjang Belanja (multi-seller)
        │
        ▼
Checkout → Pilih Alamat Pengiriman
        │
        ▼
Pilih Ekspedisi & Lihat Estimasi Ongkir + ETA
        │
        ▼
Pilih Metode Pembayaran
        │
        ▼
Review Order → Konfirmasi Bayar
        │
        ▼
Payment Gateway (Midtrans/Xendit)
        │
   ┌────┴────┐
   ▼         ▼
Sukses     Gagal → Kembali ke Checkout
   │
   ▼
Dana Masuk Escrow → Notifikasi ke Penjual
        │
        ▼
Penjual Konfirmasi & Packing → Update Status
        │
        ▼
Pengiriman → Tracking Real-time
        │
        ▼
Produk Diterima → Pembeli Konfirmasi
        │
        ▼
Dana Dilepas ke Penjual (T+2)
        │
        ▼
Pembeli Beri Ulasan & Rating
```

### 6.3 Alur Request for Quote (Pembeli B2B)

```
Pembeli Temukan Produk yang Diminati
        │
        ▼
Klik "Minta Penawaran (RFQ)"
        │
        ▼
Isi Form: Kuantitas, Frekuensi, Tanggal Butuh, Catatan Khusus
        │
        ▼
RFQ Dikirim ke Penjual → Notifikasi
        │
        ▼
Penjual Beri Penawaran (Harga, Syarat, Estimasi)
        │
        ▼
Negosiasi via In-App Chat (opsional)
        │
        ▼
Pembeli Terima Penawaran → Proses ke Checkout
        │
        ▼
[Lanjut ke Alur Pembelian Normal]
```

### 6.4 Alur Dispute / Komplain

```
Pembeli Terima Produk Tidak Sesuai
        │
        ▼
Buka Order → Klik "Ajukan Komplain"
        │
        ▼
Pilih Alasan + Upload Bukti Foto/Video
        │
        ▼
Penjual Diberi Waktu 2×24 jam untuk Respons
        │
   ┌────┴────┐
   ▼         ▼
Selesai   Tidak Ada Respons / Tidak Sepakat
(Refund/    │
 Kirim      ▼
 Ulang)  Admin Mediasi
            │
        ┌───┴───┐
        ▼       ▼
    Refund   Ditolak
   ke Pembeli
```

---

## 7. MVP Scope

MVP difokuskan untuk **go-live dalam 4 bulan** dengan fitur inti yang memvalidasi product-market fit.

### Termasuk dalam MVP

| Fitur | Prioritas |
|---|---|
| Auth (email + OTP WA) | P0 |
| Registrasi & verifikasi penjual | P0 |
| Upload & manajemen produk (basic) | P0 |
| Pencarian & filter produk | P0 |
| Halaman detail produk | P0 |
| Keranjang & checkout | P0 |
| Integrasi payment gateway (Midtrans) | P0 |
| Sistem escrow sederhana | P0 |
| Manajemen order (penjual & pembeli) | P0 |
| Integrasi Raja Ongkir | P0 |
| Rating & ulasan produk | P1 |
| In-app chat (basic) | P1 |
| Dashboard penjual (basic) | P1 |
| Dashboard admin (basic) | P1 |
| Notifikasi email & push | P1 |
| Tier pricing (harga grosir) | P1 |

### Tidak Termasuk MVP (Fase Berikutnya)
- RFQ & negosiasi harga
- Recurring order
- Komunitas & forum
- Integrasi harga komoditas eksternal
- Cold chain / pengiriman berpendingin
- Mobile app native (Android/iOS)
- Program afiliasi & referral

---

## 8. Architecture

### 8.1 High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        CLIENT LAYER                          │
│  React.js (Vite) + Tailwind CSS + Redux Toolkit + React Query│
│  Web Browser (Desktop & Mobile Responsive)                   │
└─────────────────────┬───────────────────────────────────────┘
                      │ HTTPS / REST API
                      ▼
┌─────────────────────────────────────────────────────────────┐
│                    API GATEWAY / LOAD BALANCER               │
│              Nginx (Reverse Proxy + SSL Termination)         │
└──────────┬──────────────────────────────────────────────────┘
           │
           ▼
┌─────────────────────────────────────────────────────────────┐
│                     APPLICATION LAYER                        │
│                Node.js + Express.js (REST API)               │
│                                                              │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────────┐   │
│  │Auth      │ │Product   │ │Order     │ │Payment       │   │
│  │Service   │ │Service   │ │Service   │ │Service       │   │
│  └──────────┘ └──────────┘ └──────────┘ └──────────────┘   │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────────┐   │
│  │User      │ │Chat      │ │Notif     │ │Admin         │   │
│  │Service   │ │Service   │ │Service   │ │Service       │   │
│  └──────────┘ └──────────┘ └──────────┘ └──────────────┘   │
└──────────┬──────────────────────────────────────────────────┘
           │
    ┌──────┴───────┬────────────────────┬─────────────────┐
    ▼              ▼                    ▼                  ▼
┌────────┐  ┌───────────┐     ┌──────────────┐   ┌──────────────┐
│MongoDB │  │Redis Cache│     │ Cloudinary   │   │External APIs │
│Atlas   │  │(Sessions, │     │ (Image/Media │   │- Midtrans    │
│        │  │ Rate Limit│     │  Storage)    │   │- Raja Ongkir │
│        │  │ Hot Data) │     └──────────────┘   │- WA/SMS OTP  │
└────────┘  └───────────┘                        └──────────────┘
```

### 8.2 Tech Stack Detail

| Layer | Teknologi | Justifikasi |
|---|---|---|
| Frontend | React.js 18 + Vite | Fast HMR, ekosistem luas |
| State Management | Redux Toolkit + React Query | Server state (RQ) + global state (RTK) |
| Styling | Tailwind CSS + shadcn/ui | Rapid UI dev, konsisten |
| Backend | Node.js 20 LTS + Express.js | Non-blocking I/O, cocok untuk marketplace |
| Database | MongoDB Atlas | Fleksibel schema, cloud-managed, Atlas Search |
| Cache | Redis (Upstash) | Session, rate limiting, hot product cache |
| Auth | JWT + Refresh Token | Stateless auth, scalable |
| File Storage | Cloudinary | CDN + image optimization bawaan |
| Payment | Midtrans | Populer di Indonesia, dokumentasi lengkap |
| Shipping | Raja Ongkir API | Ongkir multi-ekspedisi Indonesia |
| OTP | Fonnte / Twilio (WA + SMS) | Autentikasi petani (WA preferred) |
| Email | Nodemailer + SendGrid | Transaksional email |
| Real-time | Socket.io | In-app chat & notifikasi real-time |
| Deployment | Railway / Render (Backend), Vercel (Frontend) | MVP cost-efficient |
| CI/CD | GitHub Actions | Automated test + deploy |
| Monitoring | Sentry + MongoDB Atlas Monitoring | Error tracking + DB performance |

### 8.3 API Design Principles
- RESTful API dengan versioning: `/api/v1/...`
- Autentikasi via Bearer JWT di header `Authorization`
- Response format standar:
```json
{
  "success": true,
  "data": { ... },
  "message": "OK",
  "meta": { "page": 1, "limit": 20, "total": 150 }
}
```
- Rate limiting: 100 req/menit per IP (publik), 300 req/menit per user terautentikasi
- Input validation dengan Zod / Joi
- Error handling terpusat dengan kode error standar

---

## 9. Database Schema

> MongoDB Atlas — semua collection menggunakan `_id` ObjectId. Timestamps (`createdAt`, `updatedAt`) ada di semua collection.

### 9.1 Collection: `users`
```javascript
{
  _id: ObjectId,
  name: String,
  email: String,               // unique, indexed
  phone: String,               // unique, indexed
  passwordHash: String,
  role: Enum["buyer", "seller", "admin"],
  avatar: String,              // Cloudinary URL
  isVerified: Boolean,         // Email/OTP verified
  isActive: Boolean,
  address: [{
    label: String,             // "Rumah", "Kantor"
    fullAddress: String,
    province: String,
    city: String,
    district: String,
    postalCode: String,
    isDefault: Boolean,
    coordinates: {
      lat: Number,
      lng: Number
    }
  }],
  refreshToken: String,
  lastLoginAt: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### 9.2 Collection: `stores`
```javascript
{
  _id: ObjectId,
  userId: ObjectId,            // ref: users, indexed
  storeType: Enum["petani", "koperasi", "distributor_saprodi"],
  name: String,                // indexed for search
  slug: String,                // unique, URL-friendly
  description: String,
  logo: String,                // Cloudinary URL
  banner: String,
  province: String,
  city: String,
  fullAddress: String,
  coordinates: { lat: Number, lng: Number },
  verificationStatus: Enum["pending", "approved", "rejected"],
  verificationDocs: {
    ktpUrl: String,
    businessPhotoUrl: String,
    ktpNumber: String
  },
  rejectionReason: String,
  rating: {
    average: Number,           // 0-5, computed
    count: Number
  },
  totalSales: Number,          // denormalized
  isOpen: Boolean,
  operatingHours: String,
  bankAccount: {
    bankName: String,
    accountNumber: String,
    accountName: String
  },
  balance: Number,             // available withdrawal balance
  createdAt: Date,
  updatedAt: Date
}
```

### 9.3 Collection: `categories`
```javascript
{
  _id: ObjectId,
  name: String,
  slug: String,                // unique
  parentId: ObjectId,          // null for root categories
  icon: String,
  image: String,
  level: Number,               // 1 = root, 2 = sub, 3 = leaf
  isActive: Boolean,
  order: Number,               // display order
  createdAt: Date,
  updatedAt: Date
}
```

### 9.4 Collection: `products`
```javascript
{
  _id: ObjectId,
  storeId: ObjectId,           // ref: stores, indexed
  categoryId: ObjectId,        // ref: categories, indexed
  name: String,                // text indexed
  slug: String,                // unique
  description: String,         // text indexed
  images: [String],            // Cloudinary URLs, max 8
  productType: Enum["hasil_panen", "saprodi"],
  unit: String,                // "kg", "ikat", "karung", "liter", "pcs"
  stock: Number,
  minOrderQty: Number,         // MOQ
  weight: Number,              // grams, for shipping calc
  dimensions: { length: Number, width: Number, height: Number }, // cm
  pricing: {
    basePrice: Number,         // eceran
    wholesaleTiers: [{
      minQty: Number,
      price: Number
    }]
  },
  attributes: {                // flexible key-value
    variety: String,           // varietas (e.g., "Bayam Hijau")
    harvestDate: Date,
    origin: String,            // asal daerah
    isOrganic: Boolean,
    certifications: [String]
  },
  tags: [String],              // text indexed
  status: Enum["active", "inactive", "draft", "rejected"],
  rating: {
    average: Number,
    count: Number
  },
  totalSold: Number,           // denormalized
  viewCount: Number,
  isFeatured: Boolean,
  createdAt: Date,
  updatedAt: Date
}
// Indexes: storeId, categoryId, status, text(name+description+tags), 
//          productType, "attributes.isOrganic"
```

### 9.5 Collection: `orders`
```javascript
{
  _id: ObjectId,
  orderNumber: String,         // unique, e.g. "AGR-20260525-0001"
  buyerId: ObjectId,           // ref: users, indexed
  status: Enum[
    "pending_payment", "payment_expired",
    "paid", "confirmed", "packed",
    "shipped", "delivered", "completed",
    "cancelled", "disputed", "refunded"
  ],
  items: [{
    productId: ObjectId,
    storeId: ObjectId,
    productName: String,       // snapshot at order time
    productImage: String,
    unit: String,
    qty: Number,
    pricePerUnit: Number,
    subtotal: Number
  }],
  shippingAddress: {           // snapshot at order time
    fullAddress: String,
    city: String,
    province: String,
    postalCode: String
  },
  shipping: {
    courier: String,           // "JNE", "J&T", etc.
    service: String,           // "REG", "YES"
    cost: Number,
    trackingNumber: String,
    estimatedDelivery: Date
  },
  payment: {
    method: String,
    gateway: Enum["midtrans", "xendit"],
    transactionId: String,     // gateway transaction ID
    paidAt: Date,
    expiredAt: Date
  },
  pricing: {
    subtotal: Number,
    shippingCost: Number,
    discount: Number,
    platformFee: Number,
    total: Number
  },
  escrow: {
    status: Enum["held", "released", "refunded"],
    releasedAt: Date
  },
  notes: String,               // catatan dari pembeli
  confirmedAt: Date,
  packedAt: Date,
  shippedAt: Date,
  deliveredAt: Date,
  completedAt: Date,
  cancelledAt: Date,
  cancelReason: String,
  createdAt: Date,
  updatedAt: Date
}
```

### 9.6 Collection: `reviews`
```javascript
{
  _id: ObjectId,
  orderId: ObjectId,           // ref: orders
  productId: ObjectId,         // ref: products, indexed
  storeId: ObjectId,           // ref: stores, indexed
  reviewerId: ObjectId,        // ref: users
  rating: Number,              // 1-5
  comment: String,
  images: [String],
  sellerReply: String,
  sellerRepliedAt: Date,
  isVerifiedPurchase: Boolean,
  helpfulCount: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### 9.7 Collection: `carts`
```javascript
{
  _id: ObjectId,
  userId: ObjectId,            // ref: users, unique indexed
  items: [{
    productId: ObjectId,
    storeId: ObjectId,
    qty: Number,
    addedAt: Date
  }],
  updatedAt: Date
}
```

### 9.8 Collection: `chats`
```javascript
{
  _id: ObjectId,
  participants: [ObjectId],    // [buyerId, sellerId], indexed
  orderId: ObjectId,           // optional, linked order
  lastMessage: {
    content: String,
    senderId: ObjectId,
    sentAt: Date
  },
  unreadCount: { [userId]: Number },
  createdAt: Date,
  updatedAt: Date
}
```

### 9.9 Collection: `messages`
```javascript
{
  _id: ObjectId,
  chatId: ObjectId,            // indexed
  senderId: ObjectId,
  content: String,
  type: Enum["text", "image", "order_ref"],
  imageUrl: String,
  orderRef: ObjectId,
  readBy: [ObjectId],
  sentAt: Date
}
```

### 9.10 Collection: `transactions`
```javascript
{
  _id: ObjectId,
  storeId: ObjectId,           // indexed
  orderId: ObjectId,
  type: Enum["sale", "refund", "withdrawal", "fee"],
  amount: Number,
  status: Enum["pending", "completed", "failed"],
  note: String,
  processedAt: Date,
  createdAt: Date
}
```

### 9.11 Collection: `notifications`
```javascript
{
  _id: ObjectId,
  userId: ObjectId,            // indexed
  type: String,                // "order_update", "chat", "promo", etc.
  title: String,
  body: String,
  data: Object,                // arbitrary payload (orderId, etc.)
  isRead: Boolean,
  readAt: Date,
  createdAt: Date
}
```

---

## 10. Design & Technical Constraints

### 10.1 Design Constraints

| Constraint | Detail |
|---|---|
| **Responsive** | Mobile-first; mendukung viewport 320px–1920px |
| **Bahasa** | Full Bahasa Indonesia; i18n-ready untuk ekspansi |
| **Aksesibilitas** | WCAG 2.1 AA minimum (kontras warna, label form, keyboard nav) |
| **Brand Colors** | Hijau agraris (#2D6A2E), Kuning padi (#F4C430), Putih bersih |
| **Typography** | Inter / Plus Jakarta Sans — bersih & terbaca di layar kecil |
| **Image Quality** | Foto produk min. 800×800px, dioptimasi Cloudinary (WebP) |
| **Loading Time** | Target LCP < 2.5 detik pada koneksi 4G |

### 10.2 Technical Constraints

| Constraint | Detail |
|---|---|
| **Browser Support** | Chrome 90+, Firefox 88+, Safari 14+, Edge 90+ |
| **Node Version** | Node.js 20 LTS |
| **MongoDB Atlas** | Tier M10+ untuk production (dedicated cluster) |
| **API Rate Limiting** | 100 req/mnt (publik), 300 req/mnt (auth), 30 req/mnt (upload) |
| **File Upload** | Maks. 5MB per gambar, maks. 8 gambar per produk |
| **Session TTL** | JWT Access Token: 15 menit; Refresh Token: 7 hari |
| **Timezone** | UTC+7 (WIB) sebagai default server timezone |
| **Currency** | IDR (Rupiah), format: Rp 1.000 |
| **Max Cart Items** | 50 item berbeda per keranjang |
| **Escrow Hold** | Dana ditahan maks. 7 hari; auto-release jika tidak ada komplain |

### 10.3 Security Requirements

- HTTPS wajib (SSL/TLS 1.2+)
- Password hashing dengan bcrypt (cost factor 12)
- Input sanitization untuk mencegah XSS & NoSQL injection
- CORS whitelist domain tertentu
- Helmet.js untuk HTTP security headers
- Rate limiting & brute-force protection pada endpoint auth
- PCI-DSS delegasi ke payment gateway (tidak menyimpan data kartu)
- Data sensitif (nomor rekening, KTP) dienkripsi at rest

### 10.4 Compliance
- **UU PDP (Perlindungan Data Pribadi)** Indonesia — consent, data minimization, right to erasure
- **OJK** — untuk fitur escrow dan pembayaran, perlu koordinasi regulasi fintech
- **SNI Organik** — badge "organik" hanya untuk produk dengan sertifikasi resmi

---

## 11. Monetization

### 11.1 Model Pendapatan Utama

#### a) Komisi Transaksi (Transaction Fee) — Sumber Utama
- **3–5% dari nilai transaksi neto** (setelah diskon, sebelum ongkir)
- Struktur tiered berdasarkan kategori:
  | Kategori | Komisi |
  |---|---|
  | Hasil Panen (sayur, buah) | 3% |
  | Beras & Komoditas Utama | 2.5% |
  | Saprodi (bibit, pupuk) | 4% |
  | Alat Pertanian | 5% |
- Komisi dipotong otomatis saat escrow dilepas ke penjual

#### b) Subscription Penjual (Seller Premium Plan)
| Paket | Harga/Bulan | Benefit |
|---|---|---|
| Gratis | Rp 0 | Maks. 20 produk, komisi standar |
| Tani Plus | Rp 99.000 | Maks. 100 produk, analitik basic, badge toko |
| Tani Pro | Rp 299.000 | Produk unlimited, analitik lengkap, prioritas verifikasi, slot featured |

#### c) Featured Listing & Iklan
- **Produk Featured** di halaman utama & kategori: Rp 50.000–150.000 per 7 hari
- **Banner Iklan** halaman utama: Rp 500.000–2.000.000 per minggu
- **Sponsored Products** (CPC model) — dikembangkan Fase 2

#### d) Layanan Nilai Tambah (Fase 2+)
- **AgriLogistik Premium** — cold chain / pengiriman berpendingin dengan markup logistik
- **AgriFinancing** — pinjaman modal kerja untuk petani (kemitraan fintech/BPR)
- **AgriInsurance** — asuransi gagal panen (kemitraan asuransi pertanian)
- **Data & Analytics** — laporan tren komoditas untuk institusi/korporat

### 11.2 Unit Economics Proyeksi (Tahun 1)

| Metrik | Target |
|---|---|
| GMV Target Tahun 1 | Rp 10 Miliar |
| Rata-rata Komisi | 3.5% |
| Revenue dari Komisi | ~Rp 350 Juta |
| Revenue dari Subscription | ~Rp 120 Juta |
| Revenue dari Featured/Iklan | ~Rp 80 Juta |
| **Total Revenue Proyeksi** | **~Rp 550 Juta** |

---

## 12. KPI & Metrics

### 12.1 North Star Metric
> **Gross Merchandise Value (GMV)** — total nilai transaksi yang berhasil diselesaikan per bulan.

### 12.2 Business KPIs

| Kategori | Metrik | Target Bulan 3 | Target Bulan 12 |
|---|---|---|---|
| **Akuisisi** | Total Registered Users | 500 | 10.000 |
| | Total Verified Sellers | 50 | 1.000 |
| | Total Active Buyers (MAU) | 200 | 5.000 |
| **Transaksi** | Monthly GMV | Rp 50 Juta | Rp 1 Miliar |
| | Monthly Orders | 200 | 4.000 |
| | Average Order Value (AOV) | Rp 250.000 | Rp 250.000 |
| | Transaction Success Rate | >85% | >92% |
| **Retensi** | Buyer Repeat Purchase Rate | >30% | >50% |
| | Seller Monthly Active Rate | >60% | >70% |
| | Churn Rate (Seller) | <10% | <7% |
| **Kualitas** | Average Product Rating | - | >4.2/5 |
| | Dispute Rate | <5% | <3% |
| | Successful Dispute Resolution | >80% | >90% |
| **Revenue** | Monthly Revenue | Rp 2 Juta | Rp 45 Juta |
| | Take Rate (Revenue/GMV) | - | ~4.5% |

### 12.3 Product KPIs

| Metrik | Target |
|---|---|
| Page Load Time (LCP) | < 2.5 detik |
| API Response Time (p95) | < 500ms |
| Uptime | > 99.5% |
| App Crash Rate | < 0.5% |
| Search-to-Purchase Conversion | > 5% |
| Cart Abandonment Rate | < 60% |
| Seller Onboarding Completion Rate | > 70% |

### 12.4 Tracking & Analytics Tools
- **Google Analytics 4** — user behavior & funnel
- **Mixpanel** — event tracking & retention analysis
- **MongoDB Atlas Monitoring** — database performance
- **Sentry** — error & crash monitoring
- **Custom Admin Dashboard** — real-time business metrics

---

## 13. Roadmap

### Phase 1 — MVP (Bulan 1–4)
**Goal:** Validasi product-market fit dengan fitur transaksi inti.

```
Bulan 1: Foundation
├── Setup proyek (monorepo, CI/CD, MongoDB Atlas, deployment)
├── Authentication system (JWT + OTP WA)
├── User & Store management
└── Admin panel dasar

Bulan 2: Core Marketplace
├── Product catalog (CRUD, categories, search)
├── Shopping cart
├── Order management
└── Payment gateway (Midtrans)

Bulan 3: Fulfillment & Trust
├── Escrow system
├── Shipping integration (Raja Ongkir)
├── Order tracking
├── Rating & review
└── In-app chat (basic)

Bulan 4: Polish & Launch
├── Seller dashboard (analytics basic)
├── Notification system (email + push)
├── Performance optimization
├── Security audit
└── Beta launch (closed, 50 seller)
```

### Phase 2 — Growth (Bulan 5–8)
**Goal:** Tingkatkan engagement, tambah fitur B2B, mulai monetisasi.

- Fitur RFQ & negosiasi harga
- Seller subscription plans
- Featured listing & iklan dasar
- Recurring order untuk B2B
- Program referral & voucher
- Enhanced seller analytics
- Public launch & marketing campaign

### Phase 3 — Expansion (Bulan 9–12)
**Goal:** Ekspansi fitur, tingkatkan GMV, persiapkan scaling.

- Mobile app (React Native / PWA)
- Komunitas & forum petani
- Integrasi harga komoditas real-time (PIHPS)
- AgriLogistik Premium (cold chain)
- Kemitraan koperasi & gapoktan
- Sponsored Products (CPC ads)
- Multi-bahasa daerah (Jawa, Sunda, Madura)

### Phase 4 — Scale (Tahun 2+)
**Goal:** Diversifikasi revenue, ekspansi ekosistem.

- AgriFinancing (pinjaman modal petani)
- AgriInsurance (asuransi panen)
- Ekspansi ke Kalimantan & Sulawesi
- B2G (Business to Government) — pasokan ke program pemerintah
- Data & Analytics product untuk institusi
- Series A fundraising

---

## 14. Risk & Mitigasi

| Risiko | Probabilitas | Dampak | Mitigasi |
|---|---|---|---|
| Seller acquisition lambat | Tinggi | Tinggi | Partnership dengan koperasi & gapoktan dari awal; onboarding agent di daerah |
| Kualitas produk tidak konsisten | Tinggi | Tinggi | Sistem grading, foto verifikasi packing, review system ketat |
| Trust gap petani terhadap platform digital | Tinggi | Tinggi | UI sangat simpel, dukungan onboarding WA/telepon, testimoni sesama petani |
| Kompetisi dari marketplace umum (Tokopedia, Shopee) | Sedang | Sedang | Fokus vertikal: fitur khusus pertanian yang tidak ada di marketplace umum |
| Masalah logistik produk segar | Tinggi | Tinggi | Standar packaging, SLA pengiriman, cold chain Fase 3 |
| Regulasi fintech untuk escrow | Sedang | Tinggi | Konsultasi OJK sedini mungkin; gunakan rekening penampungan bank konvensional dulu |
| Fraud penjual (produk tidak terkirim) | Sedang | Tinggi | Verifikasi KTP, escrow ketat, batas transaksi awal untuk penjual baru |
| Skalabilitas teknis | Rendah | Tinggi | MongoDB Atlas auto-scaling, Redis caching, desain stateless |
| Cash flow negatif | Sedang | Sedang | Bootstrap hemat, monetisasi subscription sejak bulan ke-6 |

---

## Appendix A: API Endpoint Summary (MVP)

```
Auth
  POST   /api/v1/auth/register
  POST   /api/v1/auth/login
  POST   /api/v1/auth/logout
  POST   /api/v1/auth/refresh
  POST   /api/v1/auth/send-otp
  POST   /api/v1/auth/verify-otp

Users
  GET    /api/v1/users/me
  PUT    /api/v1/users/me
  POST   /api/v1/users/me/address
  PUT    /api/v1/users/me/address/:id
  DELETE /api/v1/users/me/address/:id

Stores
  POST   /api/v1/stores           (seller: create store)
  GET    /api/v1/stores/:slug
  PUT    /api/v1/stores/:id
  GET    /api/v1/stores/:id/products

Products
  GET    /api/v1/products          (list + search)
  GET    /api/v1/products/:slug
  POST   /api/v1/products          (seller only)
  PUT    /api/v1/products/:id      (seller only)
  DELETE /api/v1/products/:id      (seller only)

Categories
  GET    /api/v1/categories
  GET    /api/v1/categories/:id/children

Cart
  GET    /api/v1/cart
  POST   /api/v1/cart/items
  PUT    /api/v1/cart/items/:productId
  DELETE /api/v1/cart/items/:productId

Orders
  POST   /api/v1/orders            (checkout)
  GET    /api/v1/orders            (buyer: my orders)
  GET    /api/v1/orders/:id
  PUT    /api/v1/orders/:id/confirm-received
  POST   /api/v1/orders/:id/cancel

Seller Orders
  GET    /api/v1/seller/orders
  PUT    /api/v1/seller/orders/:id/confirm
  PUT    /api/v1/seller/orders/:id/ship

Payment
  POST   /api/v1/payments/create   (create payment intent)
  POST   /api/v1/payments/webhook  (Midtrans callback)
  GET    /api/v1/payments/:orderId/status

Shipping
  GET    /api/v1/shipping/cost     (Raja Ongkir)
  GET    /api/v1/shipping/provinces
  GET    /api/v1/shipping/cities

Reviews
  POST   /api/v1/reviews           (buyer only, after completed order)
  GET    /api/v1/reviews/product/:productId
  GET    /api/v1/reviews/store/:storeId
  POST   /api/v1/reviews/:id/reply (seller only)

Chat
  GET    /api/v1/chats
  POST   /api/v1/chats
  GET    /api/v1/chats/:id/messages
  POST   /api/v1/chats/:id/messages

Notifications
  GET    /api/v1/notifications
  PUT    /api/v1/notifications/:id/read
  PUT    /api/v1/notifications/read-all

Admin
  GET    /api/v1/admin/users
  PUT    /api/v1/admin/stores/:id/verify
  GET    /api/v1/admin/orders
  GET    /api/v1/admin/dashboard/stats
```

---

## Appendix B: Environment Variables

```env
# App
NODE_ENV=production
PORT=5000
CLIENT_URL=https://agrimarket.id

# MongoDB Atlas
MONGODB_URI=mongodb+srv://...

# JWT
JWT_ACCESS_SECRET=...
JWT_REFRESH_SECRET=...
JWT_ACCESS_EXPIRES=15m
JWT_REFRESH_EXPIRES=7d

# Redis (Upstash)
REDIS_URL=redis://...

# Cloudinary
CLOUDINARY_CLOUD_NAME=...
CLOUDINARY_API_KEY=...
CLOUDINARY_API_SECRET=...

# Midtrans
MIDTRANS_SERVER_KEY=...
MIDTRANS_CLIENT_KEY=...
MIDTRANS_IS_PRODUCTION=false

# Raja Ongkir
RAJAONGKIR_API_KEY=...

# WhatsApp OTP (Fonnte)
FONNTE_TOKEN=...

# Email (SendGrid)
SENDGRID_API_KEY=...
EMAIL_FROM=noreply@agrimarket.id
```

---

*Dokumen ini adalah living document dan akan diperbarui sesuai perkembangan produk.*
*Versi berikutnya akan mencakup: UI/UX Wireframe Reference, Test Plan, dan Go-to-Market Strategy.*

---
**AgriMarket Indonesia** — *Dari Sawah ke Meja Makan, Lebih Adil & Lebih Mudah.*
