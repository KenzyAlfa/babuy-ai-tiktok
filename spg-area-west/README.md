# Data Dashboard SPG Area West

Folder ini menampung data untuk dashboard **Sales Report SPG Area West**.
Dashboard membaca file-file ini langsung dari GitHub setiap kali halaman dibuka
atau tombol **Refresh** ditekan — tautan dashboard tidak pernah berubah,
update data cukup commit ulang file JSON di sini.

- `meta.json` — daftar bulan yang tersedia + tanggal update terakhir (`updated`, format YYYY-MM-DD).
- `rows-YYYY-MM.json` — baris penjualan bulan itu: `[tanggal, SPG, grup produk, toko, chain, pcs]`.
- `ach.json` — `ACH_BY_MONTH` (aktual & target Pringles/Kellogg per SPG per bulan) dan `FD_DATA` (free display).
- `prod.json` — `PROD_DATA`: agregat pcs per produk untuk daftar Top Products.

Menambah bulan baru: buat `rows-YYYY-MM.json`, tambahkan bulan itu ke `meta.json`
(termasuk entri barunya di `ach.json` / `prod.json` bila ada), lalu ubah `updated`.
Akses tulis hanya lewat Babuy AI atas perintah Rizki; audiens dashboard hanya bisa melihat & memfilter.
