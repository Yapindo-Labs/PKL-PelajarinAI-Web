# PKL-PelajarinAI-Web

Frontend aplikasi **Pelajarin AI** (aplikasi belajar berbasis catatan, kuis, dan flashcard) yang dibangun menggunakan Next.js App Router, TypeScript, Tailwind CSS, dan Lucide React.

## Prasyarat

Pastikan perangkat sudah terpasang:
- **Node.js** (disarankan versi 20 LTS atau lebih baru)
- **npm**

## Cara Menjalankan Project di Lokal

1. **Clone repository dan masuk ke folder project:**
   ```bash
   git clone https://github.com/Yapindo-Labs/PKL-PelajarinAI-Web.git
   cd PKL-PelajarinAI-Web
   ```

2. **Install dependensi:**
   ```bash
   npm ci
   ```

3. **Jalankan server development:**
   ```bash
   npm run dev
   ```

4. **Buka aplikasi di browser:**
   Akses `http://localhost:3000` untuk melihat halaman utama aplikasi.

## Perintah Tambahan

- `npm run dev`: Menjalankan server development.
- `npm run lint`: Memeriksa kualitas kode dan aturan ESLint.
- `npm run build`: Memastikan aplikasi dapat di-build tanpa error untuk produksi.
- `npm run start`: Menjalankan hasil build produksi di lokal.

## Section Landing Page (`/`)

Landing page saat ini menggunakan data statis (belum terhubung ke API):

1. Navbar responsif
2. Hero section
3. Preview demo interaktif produk
4. Marquee komunitas belajar (placeholder fiktif)
5. Bagian masalah belajar (Hampir semua pernah begini)
6. Fitur Utama
7. Banyak Format Didukung
8. Tabel perbandingan (Kenapa pilih Pelajarin AI?)
9. Statistik dan ulasan simulasi (Belajar Terasa Lebih Terarah)
10. Showcase aplikasi mobile dengan efek tilt 3D
11. CTA Banner
12. Tanya Jawab (FAQ)

## Struktur Folder

```text
PKL-PelajarinAI-Web/
├── public/
│   └── assets/
│       ├── brand/          # Logo Pelajarin AI
│       └── mascot/         # Aset maskot Kiko (PNG transparan)
├── src/
│   ├── app/
│   │   ├── globals.css     # Konfigurasi Tailwind dan stylesheet global
│   │   ├── layout.tsx      # Root layout dan font
│   │   └── page.tsx        # Route / (landing page)
│   ├── components/
│   │   └── landing/        # Section landing page dan hero-demo
│   └── data/
│       └── faq.ts          # Data statis Tanya Jawab
├── eslint.config.mjs
├── next.config.ts
├── package.json
└── tsconfig.json
```

## Catatan

- Pengembangan fitur dilakukan melalui branch terpisah dari `staging` (contoh: `feat/landing-page`).
- Logo dan maskot **Kiko** menggunakan aset lokal orisinal.
- Angka statistik, ulasan, dan nama komunitas masih berupa data contoh untuk kebutuhan pengembangan UI.
