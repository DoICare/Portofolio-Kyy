# Website Portofolio Resmi — Rizky Maulana Saputra, S.Kom. (v8)

Paket lengkap website portofolio profesional (**Obsidian Slate & Emerald-Indigo Bento UI**) untuk **Rizky Maulana Saputra, S.Kom.** — Junior IT Intern (Business Analyst) di PT Bank Syariah Indonesia Tbk (BSI), Lulusan S1 Informatika Universitas Gunadarma (IPK 3.68/4.00), & BNSP Certified Junior Web Programmer.

---

## Pembaruan Utama di Versi v8
- **Pengalaman Kerja & Magang (BSI):** Section baru `02 // Work & Internship Experience` yang menyoroti peran **Junior IT Intern (Business Analyst)** di Kantor Pusat PT Bank Syariah Indonesia Tbk (MagangHub Batch 3B) — mencakup pengujian Salesforce (SIT/UAT), migrasi & validasi data, analisis proses bisnis & *usability* web mobile affiliate, serta kepatuhan keamanan data perbankan.
- **CV ATS Terbaru (ID & EN):** Kedua file PDF CV ATS di `assets/cv/` sudah diperbarui dengan pengalaman BSI, format rentang tahun yang rapi (`2024 – 2026`), dan tautan klik langsung dalam format 1 halaman.
- **Peningkatan UI/UX:** Menu navigasi *mobile* (*drawer*), perbaikan efek *hover* pada *navbar* & formulir, penghapusan duplikasi foto PKM, *accordion* tabel 8 unit SKKNI BNSP, Lucide Icons pada seluruh kartu keahlian, penyimpanan bahasa di `localStorage`, serta sinkronisasi penuh mode ID & EN (termasuk template pesan kontak).

---

## Struktur Folder
```text
├── index.html                  # Halaman utama website portofolio (Dual-Language ID & EN)
├── vercel.json                 # Konfigurasi deployment Vercel
├── README.md                   # Dokumentasi & panduan update
└── assets/
    ├── css/
    │   └── style.css           # Styling Bento Grid, Glass Panel, & Marquee
    ├── js/
    │   └── main.js             # Logika Bahasa (ID/EN), Filter Skills & Sertifikat, Accordion & Lightbox
    ├── img/
    │   ├── profile-formal.jpg  # Foto profil formal (3:4)
    │   ├── lsp-sertifikasi.png # Bukti 8 Unit Kompetensi LSP
    │   └── pkm/                # 9 Foto Dokumentasi PKM Kelurahan Manggarai Selatan
    ├── cv/
    │   ├── CV_ATS_Rizky_Maulana_Saputra_ID.pdf   # CV ATS Indonesia v8 (1 Halaman)
    │   └── CV_ATS_Rizky_Maulana_Saputra_EN.pdf   # CV ATS English v8 (1 Page)
    └── certificates/           # 12 File PDF Sertifikat Resmi (BNSP, Universitas Gunadarma, Yureka)
```

---

## Cara Update ke GitHub & Vercel
1. Ekstrak seluruh isi file ZIP ini dan timpa (*replace*) ke dalam folder repositori lokal `portofolio-kyy` Anda.
2. Uji terlebih dahulu di lokal dengan membuka `index.html` (atau jalankan **Live Server** di VS Code).
3. Jalankan perintah Git berikut di terminal folder proyek:
   ```bash
   git status
   git add .
   git commit -m "Update portfolio v8: BSI Business Analyst experience, updated ATS CVs & UI/UX upgrades"
   git push origin main
   ```
4. Tunggu ±30 detik hingga status *deployment* di Vercel Dashboard berubah menjadi **Ready**, lalu buka `https://portofoliokyy.vercel.app/` dengan *hard refresh* (`Ctrl + Shift + R`).
