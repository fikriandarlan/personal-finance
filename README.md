# 📒 Catatan Keuangan Pribadi

Aplikasi pencatatan pemasukan dan pengeluaran pribadi berbasis React dengan fitur lengkap: CRUD transaksi, kategori, grafik bulanan, target tabungan, dan export PDF/Excel.

![Screenshot Aplikasi](screenshot.png) *(opsional: nanti bisa tambah screenshot)*

## ✨ Fitur

- ✅ **Pemasukan & Pengeluaran** – bedakan jenis transaksi dengan warna hijau/merah
- ✅ **Kategori Transaksi** – Makanan, Transportasi, Belanja, Tagihan, Hiburan, Pendapatan, Lainnya
- ✅ **CRUD Penuh** – Tambah, Edit, Hapus transaksi
- ✅ **Grafik Bulanan** – visualisasi dengan bar chart (recharts)
- ✅ **Target Tabungan** – set target, catat progres, animasi progress bar
- ✅ **Export Laporan** – ke Excel (.xlsx) dan PDF (.pdf)
- ✅ **Format Rupiah Otomatis** – titik pemisah ribuan
- ✅ **Animasi Halus** – hover, slide-in, pulse progress bar
- ✅ **Penyimpanan Lokal** – data tersimpan di browser (localStorage)
- ✅ **Responsif** – cocok untuk desktop, tablet, dan mobile

## 🛠️ Teknologi yang Digunakan

- React 18 + Vite
- Recharts (grafik)
- jsPDF + html2canvas (export PDF)
- SheetJS (XLSX) (export Excel)
- Lucide React (ikon)
- CSS murni (tanpa framework eksternal)

## 📦 Instalasi & Menjalankan

### Prasyarat
- Node.js (minimal versi 16)
- pnpm (jika belum: `npm install -g pnpm`)

### Langkah-langkah

1. Clone repository:
   ```bash
   git clone https://github.com/username/personal-finance.git
   cd personal-finance