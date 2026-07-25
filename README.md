# Sistem QC & Audit Material — PLN Icon Plus (versi Next.js)

Ini adalah hasil migrasi dari `QIYUCI.html` ke struktur project **Next.js**,
supaya siap di-deploy ke **Vercel** dan bisa dikembangkan lebih lanjut
(database, generate PDF otomatis, upload ke Google Drive otomatis, dll).

## Status migrasi

Tampilan dan seluruh perilaku (form 3 step, tabel 104 item, preview surat
7 halaman, simpan ke localStorage) dipindahkan **apa adanya** dari file HTML
sumber, supaya perilakunya identik dulu sebelum kita ubah cara datanya
disimpan. Belum ada perubahan logic di tahap ini.

## Struktur folder

```
app/
  layout.js              -> root layout, load Google Fonts + Font Awesome
  page.js                -> halaman utama, memanggil <QCApp />
  globals.css             -> semua CSS asli dari file HTML sumber
  components/
    QCApp.js              -> komponen client: render markup + jalankan logic
    qc-markup.js           -> markup HTML asli (form, tabel, modal preview)
    qc-legacy-logic.js     -> JS asli (masterItems, simpan draft, dsb)
```

## Menjalankan secara lokal

```bash
npm install
npm run dev
```

Buka http://localhost:3000

## Deploy ke Vercel

1. Push folder ini ke GitHub
2. Import repo di https://vercel.com/new
3. Vercel otomatis mendeteksi Next.js — tidak perlu setting tambahan untuk
   deploy pertama ini (masih localStorage, belum ada API/DB)

## Langkah berikutnya (belum dikerjakan di sini)

- [ ] Ganti `localStorage` dengan API route + database (Supabase/Neon/PlanetScale)
- [ ] Tambah API route untuk generate PDF otomatis (Puppeteer) menggantikan
      `window.print()` manual
- [ ] Upload PDF hasil generate ke Google Drive otomatis via Service Account
- [ ] Pindahkan `masterItems`, `dokList`, `cpList` dari `qc-legacy-logic.js`
      ke database supaya bisa diedit tanpa ubah kode
