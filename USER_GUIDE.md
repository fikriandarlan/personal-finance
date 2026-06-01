
---

## 📘 File `USER_GUIDE.md` (panduan detail, simpan di root folder proyek)

```markdown
# Panduan Pengguna Aplikasi Catatan Keuangan Pribadi

Selamat datang! Aplikasi ini membantu Anda mencatat setiap pemasukan dan pengeluaran, memantau grafik bulanan, menabung sesuai target, dan mengekspor laporan.

## Daftar Isi

1. [Menambah Transaksi](#1-menambah-transaksi)
2. [Mengedit Transaksi](#2-mengedit-transaksi)
3. [Menghapus Transaksi](#3-menghapus-transaksi)
4. [Melihat Ringkasan](#4-melihat-ringkasan)
5. [Grafik Bulanan](#5-grafik-bulanan)
6. [Target Tabungan](#6-target-tabungan)
7. [Mengekspor Laporan (Excel/PDF)](#7-mengekspor-laporan-excelpdf)
8. [Penyimpanan Data](#8-penyimpanan-data)
9. [Troubleshooting](#9-troubleshooting)

---

### 1. Menambah Transaksi

1. Pada form **Tambah Transaksi**, pilih jenis **Pemasukan** (hijau) atau **Pengeluaran** (merah).
2. Isi **Nominal (Rp)** – cukup ketik angka, akan otomatis muncul titik pemisah ribuan.
3. Pilih **Kategori** dari daftar (Makanan, Transportasi, dll).
4. **Catatan** (opsional) – bisa diisi keterangan.
5. **Tanggal** – default hari ini, bisa diubah.
6. Klik tombol **Tambah Transaksi**.

> Transaksi baru akan muncul di daftar "Riwayat Transaksi" dengan animasi slide-in.

### 2. Mengedit Transaksi

1. Di daftar transaksi, cari transaksi yang ingin diubah.
2. Klik tombol **✏️** (edit).
3. Ubah nominal, kategori, catatan, atau tanggal pada form edit yang muncul.
4. Klik **Simpan**.
5. Klik **Batal** jika tidak jadi mengubah.

### 3. Menghapus Transaksi

- Di daftar transaksi, klik tombol **🗑️** pada baris transaksi yang ingin dihapus.
- Data akan langsung terhapus tanpa konfirmasi (hati-hati). (Jika perlu konfirmasi, bisa ditambahkan kemudian.)

### 4. Melihat Ringkasan

Tiga kartu ringkasan di sebelah kanan atas menampilkan:
- **Total Pemasukan** (hijau)
- **Total Pengeluaran** (merah)
- **Saldo Bersih** (biru jika positif, merah jika negatif)

Nilai selalu dalam format Rupiah dengan titik ribuan.

### 5. Grafik Bulanan

Grafik bar menampilkan perbandingan pemasukan vs pengeluaran per bulan.  
- Data dikelompokkan berdasarkan bulan dari tanggal transaksi (format YYYY-MM).
- Arahkan kursor ke bar untuk melihat nilai persis.
- Grafik dilengkapi animasi saat pertama kali dimuat.

### 6. Target Tabungan

**Set Target**:
1. Masukkan angka pada kolom "Target (Rp)".
2. Klik **Set Target**.

**Tambah Tabungan**:
1. Masukkan jumlah yang ingin ditambahkan (misal 100.000).
2. Klik **Tambah**.
3. Progress bar akan bertambah dan berkedip hijau (animasi pulse).
4. Informasi "Terkumpul" dan "Sisa" terupdate otomatis.

> Jika target tercapai (100% atau lebih), akan muncul pesan sukses.

### 7. Mengekspor Laporan (Excel/PDF)

- **Export Excel** – menyimpan seluruh data transaksi ke file `.xlsx` dengan kolom: Tipe, Jumlah, Kategori, Catatan, Tanggal.
- **Export PDF** – mengambil *screenshot* area laporan (ringkasan + grafik + daftar transaksi) dan menyimpannya sebagai file `.pdf`.

> File hasil ekspor disimpan di folder *Downloads* (tergantung browser) dengan nama `keuangan_YYYY-MM-DD.xlsx` atau `laporan_keuangan.pdf`.

### 8. Penyimpanan Data

Semua transaksi dan target tabungan disimpan di **localStorage** browser Anda. Artinya:
- Data tetap ada meskipun Anda menutup tab atau mematikan komputer.
- Data tidak hilang kecuali Anda sengaja menghapus *local storage* browser atau membersihkan data situs.
- Untuk pindah komputer, Anda bisa ekspor Excel lalu impor (fitur impor belum tersedia, bisa ditambahkan).

### 9. Troubleshooting

| Masalah | Solusi |
|---------|--------|
| Nominal tidak bisa diisi | Pastikan menggunakan angka, bukan huruf. Biarkan titik otomatis muncul. |
| Grafik kosong | Tambahkan minimal satu transaksi dengan tanggal yang valid. |
| Tombol export PDF tidak menghasilkan file | Pastikan tidak ada error di console browser (F12). Jika masih, coba muat ulang halaman. |
| Tampilan berantakan | Refresh dengan Ctrl+F5 (hard refresh) atau hapus cache browser. |
| Data hilang setelah refresh | Periksa apakah browser mode penyamaran (incognito) – di mode itu data tidak permanen. |

## 🔄 Backup Data

Meskipun data tersimpan otomatis, disarankan untuk rutin mengekspor file Excel sebagai cadangan.

## 📞 Dukungan

Jika menemukan bug atau ingin request fitur, silakan buka *issue* di repository GitHub.

---

**Selamat mencatat keuangan!** 💰