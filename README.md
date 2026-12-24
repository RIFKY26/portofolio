# Rifky Fadhillah Akbar — Portfolio

Portofolio statis berbasis Next.js App Router, TypeScript, dan Tailwind CSS. Tidak memerlukan database atau variabel lingkungan.

## Menjalankan lokal

Gunakan Node.js 20.9 atau lebih baru.

```bash
npm ci
npm run dev
```

Buka http://localhost:3000.

```bash
npm run build
npx tsc --noEmit
```

## Mengubah konten

- `src/data/profile.ts` menyimpan profil dan tautan kontak. Isi `email`, `linkedin`, dan `cvUrl` untuk menampilkan tautan terkait.
- `src/data/projects.json` menyimpan proyek. `show` mengatur visibilitas dan `pin` mengatur prioritas Featured Projects. Isi `demoUrl` dan `role` jika sudah tersedia.
- Kategori yang didukung adalah `Web Full-Stack`, `Game`, dan `AI & Algoritma`.
- `src/data/skills.ts` menyimpan kelompok keterampilan.

JSON memuat sembilan entri hasil kurasi, termasuk metadata proyek private yang disembunyikan dari halaman. Jika repositori portofolio akan dipublikasikan, hapus entri private dari JSON sebelum commit apabila metadata tersebut ingin tetap privat.

## Deploy

Buat repository GitHub baru yang kosong, lalu push folder ini. Di Vercel pilih New Project, impor repository tersebut, gunakan preset Next.js dan root directory `./`, kemudian Deploy. Tidak ada konfigurasi database atau environment variable yang diperlukan.

