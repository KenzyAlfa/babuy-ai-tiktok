# Data live — Dashboard Sales Report SPG Area West

`dashboard-data.json` adalah data yang dibaca LANGSUNG oleh dashboard publik
Sales Report SPG Area West setiap kali halaman dibuka (fetch + cache-busting).

- **Update data = update file ini saja.** Dashboard ikut baru saat pengunjung
  refresh — tidak perlu share ulang tautan publik.
- File ini dibuat oleh Babuy AI dari file Excel `Report_Sellout_*_SPG.xlsx`
  dengan skrip `build-dashboard-data.py` (di workspace Babuy AI).
- Isi: baris penjualan harian Sep–Nov 2026 (`rows`), target bulanan per SPG
  dari sheet SUMMARY (`targets`), dan Free Display Okt–Nov (`freeDisplay`).
- JANGAN edit manual — edit akan tertimpa saat Babuy AI regenerate dari Excel.
- Data ini sudah publik lewat tautan dashboard; repo ini tidak menambah
  eksposur baru.
