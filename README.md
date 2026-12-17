# F Hasan Production

Website statis berbahasa Indonesia untuk menjelaskan layanan, cara kerja, perkiraan dasar biaya, contoh ilustrasi pekerjaan, dan kanal konsultasi F Hasan Production. Situs menggunakan HTML, CSS, dan JavaScript tanpa framework atau dependensi eksternal saat runtime.

## Menjalankan secara lokal

Buka `index.html` langsung di browser, atau jalankan server statis dari folder proyek:

```sh
python3 -m http.server 8000
```

Lalu buka `http://localhost:8000`. Tidak ada proses build atau package manager yang diperlukan.

## Halaman

- `index.html` — pengenalan, kategori layanan, alur kerja, FAQ, dan konsultasi.
- `layanan.html` — rincian enam kategori layanan.
- `portfolio.html` — contoh pekerjaan berlabel ilustrasi, filter, dan slider demonstrasi.
- `harga.html` — faktor penentu biaya tanpa nominal yang belum ditetapkan.
- `tentang.html` — profil dan prinsip kerja.
- `kontak.html` — email, WhatsApp, dan formulir konsultasi.
- `404.html` — halaman untuk URL yang tidak ditemukan pada GitHub Pages.

## Formulir dan kontak

Formulir di `kontak.html` memvalidasi nama, nomor WhatsApp, kategori, dan kebutuhan di browser. Setelah validasi, formulir membuka WhatsApp `+62 831-8957-8421` dengan pesan terstruktur. Pesan baru terkirim setelah pengunjung menekan tombol Kirim di WhatsApp. Tidak ada backend, penyimpanan, atau pengiriman data oleh situs. Email konsultasi menggunakan `mailto:` ke `cukakamu55@gmail.com`.

Tautan WhatsApp dan alamat email ditulis langsung pada halaman dan `script.js`; jika kontak berubah, perbarui seluruh tautan yang terkait agar tujuan dan nomor yang ditampilkan tetap sama.

## SEO dan domain

Domain kustom GitHub Pages diatur pada `CNAME` (`fhasan.my.id`). Canonical, Open Graph, sitemap, dan robots.txt memakai domain tersebut. Jika domain berubah, perbarui juga URL kanonis dan metadata pada enam halaman, `sitemap.xml`, `robots.txt`, serta URL sumber pada structured data di `index.html`.

## Deploy

Unggah isi folder ini ke branch atau folder publikasi GitHub Pages yang dipilih. Pastikan `CNAME` ikut terpublikasi, HTTPS aktif di pengaturan Pages, dan DNS domain menunjuk ke GitHub Pages. Situs tidak memerlukan build command. Setelah deploy, periksa enam halaman, `404.html`, canonical, aset, dan tautan kontak melalui domain publik.

## Struktur folder

```text
.
├── index.html, layanan.html, portfolio.html, harga.html, tentang.html, kontak.html, 404.html
├── styles.css            # stylesheet bersama
├── script.js             # menu mobile, filter, slider, formulir WhatsApp
├── favicon.svg           # ikon situs
├── og-image.png          # gambar pratinjau berbagi
├── og-image.svg          # sumber gambar pratinjau
├── robots.txt            # aturan crawler
├── sitemap.xml           # daftar URL publik
├── CNAME                 # domain kustom GitHub Pages
├── docs/                 # laporan audit & pengujian
└── CHANGELOG.md          # catatan perubahan
```

## Dokumentasi proyek

- `docs/AUDIT_REPORT.md` — temuan awal, perbaikan, dan hal yang perlu dikonfirmasi pemilik.
- `docs/TEST_REPORT.md` — prosedur dan hasil pemeriksaan aktual.
- `CHANGELOG.md` — catatan perubahan.
- `../Domain-main-backup-20261121-224022/` — salinan source dan konfigurasi sebelum perubahan (di luar folder publikasi).
