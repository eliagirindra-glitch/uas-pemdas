# Project-UAS
# Sistem Manajemen Penyewaan Kendaraan

Aplikasi console berbasis TypeScript untuk membantu pengelolaan penyewaan kendaraan yang menyimpan banyak transaksi dalam array di memori dan menyediakan fitur Create, Read, Update, Delete, serta Search untuk mencatat data kendaraan, pelanggan, transaksi penyewaan, menghitung biaya sewa secara otomatis, dan mengelola data penyewaan agar lebih mudah dan teratur.

**Mata Kuliah:** Pemrograman Dasar
**Kelas / Kelompok:** T1G / Kelompok 7
**Dosen Pengampu:** Faruq A.Akmal ST.,Msc.

## Anggota Tim

| No | Nama | NIM | Akun GitHub |
|----|------|-----|-------------|
| 1 | Ellia Girindra Ahmad | 263140700111060 | [@eliagirindra-glitch](https://github.com/eliagirindra-glitch) |
| 2 | Viat Herlino Putra Hidayat | 263140700111062 | [@viatherlino](https://github.com/viatherlino) |
| 3 | Qodhri Al Azhar Hidayatullah | 2631407001111069 | [@Qodhri](https://github.com/Qodhri) |

## Pembagian Tugas dan Kontribusi

| Nama | Akun GitHub | Fitur / Bagian Kode yang Dikerjakan | Link Pull Request Utama |
|------|-------------|--------------------------------------|--------------------------|
| Qodhri Al Azhar Hidayatullah | @Qodhri | Setup project, tipe data kendaraan dan transaksi, data awal (seed), fungsi input dan validasi, fitur CREATE (menambahkan data kendaraan dan transaksi penyewaan), serta menu utama (loop) | https://github.com/eliagirindra-glitch/uas-pemdas |
| Elia Girindra Ahmad | @eliagrindra-glith | Logika perhitungan biaya sewa dan denda keterlambatan, fitur DELETE (menghapus data transaksi dengan konfirmasi Y/N), serta SEARCH (pencarian berdasarkan kata kunci dan filter status kendaraan) | https://github.com/eliagirindra-glitch/uas-pemdas |
| Viat Herlino Putra Hidayat | @viatherlino | Fungsi tampilan data, fitur READ (menampilkan semua data, detail transaksi berdasarkan ID, dan ringkasan penyewaan), serta UPDATE (mengubah data kendaraan dan transaksi) | https://github.com/eliagirindra-glitch/uas-pemdas |

## Daftar Fitur

- Menu utama (berulang sampai pengguna memilih keluar).
- Create (menambahkan data kendaraan, data pelanggan, dan transaksi penyewaan).
- Read (menampilkan seluruh data kendaraan dan transaksi serta detail berdasarkan ID).
- Update (mengubah data kendaraan, data pelanggan, dan transaksi penyewaan).
- Delete (menghapus data kendaraan atau transaksi dengan konfirmasi Y/N).
- Search (mencari kendaraan atau transaksi berdasarkan kata kunci dan filter).
- Perhitungan biaya penyewaan kendaraan secara otomatis berdasarkan jenis kendaraan, harga sewa per hari, dan lama penyewaan.
- Pengelolaan status kendaraan (tersedia, sedang disewa, dan dalam perawatan).
- Fitur pengembalian kendaraan untuk memperbarui status kendaraan.
- Perhitungan denda keterlambatan pengembalian kendaraan apabila melewati batas waktu penyewaan.
- Ringkasan transaksi penyewaan untuk menampilkan jumlah transaksi, kendaraan tersedia, kendaraan disewa, dan total pendapatan.
