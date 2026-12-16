# Laporan Pengujian — F Hasan Production

Tanggal: 22 November 2026

## Metode

Situs dijalankan dengan `python3 -m http.server 8765` dan diperiksa pada Google Chrome headless 158.0.8127.36 melalui Chrome DevTools Protocol. Pengujian layout memakai lebar viewport 390 px (mobile), 768 px (tablet), dan 1280 px (desktop). Pemeriksaan HTML memakai parser HTML5 `html5lib`; pemeriksaan link memakai BeautifulSoup dan pemeriksaan HTTP lokal.

## Hasil

- **Lulus:** enam halaman utama merespons HTTP 200; stylesheet, skrip, favicon, OG image, sitemap, robots.txt, dan CNAME juga merespons HTTP 200.
- **Lulus:** enam halaman diperiksa pada tiga ukuran viewport. Tiap halaman memiliki satu H1, elemen main, penanda navigasi aktif desktop/mobile, serta tidak memiliki overflow horizontal.
- **Lulus:** menu mobile membuka dan memperbarui `aria-expanded`, lalu menutup dengan Escape.
- **Lulus:** filter kategori menampilkan item yang cocok; filter dokumentasi asli menampilkan keadaan kosong.
- **Lulus:** slider demonstrasi memperbarui posisi dari input range.
- **Lulus:** formulir menandai kolom kosong sebagai invalid dan menampilkan umpan balik; data valid memunculkan pesan serah-terima WhatsApp.
- **Lulus:** tidak ada exception atau log error JavaScript pada sesi browser yang diuji.
- **Lulus:** enam halaman utama punya judul unik, satu H1, deskripsi, canonical, dan semua target internal/fragmen tersedia. Semua tautan `target="_blank"` yang diperiksa memakai `rel="noopener noreferrer"`.
- **Lulus:** seluruh tujuh dokumen HTML diparse tanpa error oleh html5lib.
- **Lulus:** nomor tujuan WhatsApp pada link adalah `6283189578421`; format nomor yang terlihat adalah `+62 831-8957-8421`.
- **Lulus:** CNAME tetap `fhasan.my.id`; sitemap dan robots.txt sesuai domain.
- **Visual:** screenshot beranda diperiksa pada desktop dan mobile.

## Belum dapat diverifikasi

- Lighthouse tidak dijalankan karena tidak tersedia pada toolchain pemeriksaan. Tidak ada skor performa, aksesibilitas, SEO, atau best-practices yang diklaim.
- Tautan eksternal WhatsApp/email tidak mengirim pesan sungguhan selama pengujian. Status bahwa pesan WhatsApp perlu dikirim oleh pengguna sudah dijelaskan di antarmuka.
- Pengujian dilakukan pada server lokal; DNS, HTTPS, konfigurasi GitHub Pages, dan perilaku domain publik belum diverifikasi.
- Tidak ada browser matrix lintas vendor/perangkat fisik.
