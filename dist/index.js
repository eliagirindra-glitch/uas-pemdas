"use strict";
/*
====================================================
PROJECT UAS
SISTEM MANAJEMEN PENYEWAAN KENDARAAN
Mata Kuliah: Pemrograman Dasar
Kelas: T1G / Kelompok 7
====================================================
*/
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
// Mengimpor readline-sync untuk menerima input pengguna
const readlineSync = __importStar(require("readline-sync"));
// ==================================================
// 2. VARIABEL DAN DATA AWAL
// ==================================================
// Array untuk menyimpan data kendaraan
let dataKendaraan = [
    {
        id: 1,
        nama: "Toyota Avanza",
        jenis: "Mobil",
        hargaSewa: 350000,
        status: "Tersedia"
    },
    {
        id: 2,
        nama: "Toyota Innova",
        jenis: "Mobil",
        hargaSewa: 500000,
        status: "Tersedia"
    },
    {
        id: 3,
        nama: "Daihatsu Sigra",
        jenis: "Mobil",
        hargaSewa: 275000,
        status: "Tersedia"
    },
    {
        id: 4,
        nama: "Toyota Calya",
        jenis: "Mobil",
        hargaSewa: 250000,
        status: "Tersedia"
    },
    {
        id: 5,
        nama: "Honda Brio",
        jenis: "Mobil",
        hargaSewa: 300000,
        status: "Tersedia"
    },
    {
        id: 6,
        nama: "Honda Beat",
        jenis: "Motor",
        hargaSewa: 75000,
        status: "Tersedia"
    },
    {
        id: 7,
        nama: "Honda Vario 150",
        jenis: "Motor",
        hargaSewa: 90000,
        status: "Tersedia"
    },
    {
        id: 8,
        nama: "Honda Scoopy",
        jenis: "Motor",
        hargaSewa: 85000,
        status: "Tersedia"
    },
    {
        id: 9,
        nama: "Yamaha NMAX",
        jenis: "Motor",
        hargaSewa: 125000,
        status: "Tersedia"
    },
    {
        id: 10,
        nama: "Honda Stylo",
        jenis: "Motor",
        hargaSewa: 100000,
        status: "Tersedia"
    }
];
// Array untuk menyimpan data pelanggan
let dataPelanggan = [];
// Array untuk menyimpan data transaksi
let dataTransaksi = [];
// Variabel untuk mengontrol perulangan menu
let berjalan = true;
// ==================================================
// 3. FUNGSI VALIDASI INPUT DASAR
// ==================================================
// Fungsi untuk meminta input teks yang tidak boleh kosong
function inputTeksValid(pesan) {
    let hasil = "";
    // Perulangan sampai pengguna memasukkan teks yang valid
    while (hasil.trim() === "") {
        hasil = readlineSync.question(pesan);
        if (hasil.trim() === "") {
            console.log("Input tidak boleh kosong!");
        }
    }
    return hasil.trim();
}
// Fungsi untuk meminta input angka bulat positif
function inputAngkaPositif(pesan) {
    let angka = 0;
    let valid = false;
    while (!valid) {
        let input = readlineSync.question(pesan);
        // Memeriksa apakah input hanya berupa angka
        if (/^\d+$/.test(input)) {
            angka = Number(input);
            // Memeriksa apakah angka lebih dari 0
            if (angka > 0) {
                valid = true;
            }
            else {
                console.log("Angka harus lebih dari 0!");
            }
        }
        else {
            console.log("Input harus berupa angka bulat!");
        }
    }
    return angka;
}
// Fungsi untuk memvalidasi nomor telepon
function inputNomorTelepon() {
    let nomor = "";
    while (true) {
        nomor = readlineSync.question("Masukkan nomor telepon: ");
        // Nomor telepon harus terdiri dari 10-13 digit angka
        if (/^\d{10,13}$/.test(nomor)) {
            return nomor;
        }
        else {
            console.log("Nomor telepon harus terdiri dari 10-13 digit angka!");
        }
    }
}
// ==================================================
// 4. FUNGSI TAMPILAN
// ==================================================
// Fungsi untuk menampilkan garis pemisah
function garis() {
    console.log("========================================");
}
// Fungsi untuk mengubah angka menjadi format Rupiah
function formatRupiah(nominal) {
    return nominal.toLocaleString("id-ID");
}
// Fungsi untuk menampilkan menu utama
function tampilkanMenu() {
    garis();
    console.log(" SISTEM MANAJEMEN PENYEWAAN KENDARAAN");
    garis();
    console.log("1. Data Kendaraan");
    console.log("2. Data Pelanggan");
    console.log("3. Data Transaksi");
    console.log("4. Tambah Transaksi Penyewaan");
    console.log("5. Hitung Biaya Penyewaan");
    console.log("6. Ringkasan Data");
    console.log("7. Keluar");
    garis();
}
// ==================================================
// 5. FUNGSI READ / MENAMPILKAN DATA
// ==================================================
// Fungsi untuk menampilkan data kendaraan
function tampilkanKendaraan() {
    console.log("\n===== DATA KENDARAAN =====");
    if (dataKendaraan.length === 0) {
        console.log("Data kendaraan belum tersedia.");
    }
    else {
        for (let kendaraan of dataKendaraan) {
            console.log(`ID            : ${kendaraan.id}`);
            console.log(`Nama          : ${kendaraan.nama}`);
            console.log(`Jenis         : ${kendaraan.jenis}`);
            console.log(`Harga Sewa    : Rp${formatRupiah(kendaraan.hargaSewa)}`);
            console.log(`Status        : ${kendaraan.status}`);
            garis();
        }
    }
}
// Fungsi untuk menampilkan data pelanggan
function tampilkanPelanggan() {
    console.log("\n===== DATA PELANGGAN =====");
    if (dataPelanggan.length === 0) {
        console.log("Belum ada data pelanggan.");
    }
    else {
        for (let pelanggan of dataPelanggan) {
            console.log(`ID          : ${pelanggan.id}`);
            console.log(`Nama        : ${pelanggan.nama}`);
            console.log(`No. Telepon : ${pelanggan.noTelepon}`);
            garis();
        }
    }
}
// Fungsi untuk menampilkan data transaksi
function tampilkanTransaksi() {
    console.log("\n===== DATA TRANSAKSI =====");
    if (dataTransaksi.length === 0) {
        console.log("Belum ada transaksi penyewaan.");
    }
    else {
        for (let transaksi of dataTransaksi) {
            console.log(`ID Transaksi    : ${transaksi.id}`);
            console.log(`Nama Pelanggan  : ${transaksi.namaPelanggan}`);
            console.log(`Nama Kendaraan  : ${transaksi.namaKendaraan}`);
            console.log(`Lama Sewa       : ${transaksi.lamaSewa} hari`);
            console.log(`Total Biaya     : Rp${formatRupiah(transaksi.totalBiaya)}`);
            console.log(`Status           : ${transaksi.status}`);
            garis();
        }
    }
}
// ==================================================
// 6. FUNGSI PERHITUNGAN BIAYA
// ==================================================
// Fungsi untuk menghitung biaya penyewaan
function hitungBiayaSewa(hargaSewa, lamaSewa) {
    // Menghitung harga sewa dikalikan lama penyewaan
    let totalBiaya = hargaSewa * lamaSewa;
    return totalBiaya;
}
// ==================================================
// 7. IMPLEMENTASI CREATE TRANSAKSI
// ==================================================
function tambahTransaksi() {
    console.log("\n===== TAMBAH TRANSAKSI PENYEWAAN =====");
    // ----------------------------------------------
    // Input data pelanggan
    // ----------------------------------------------
    let namaPelanggan = inputTeksValid("Masukkan nama pelanggan: ");
    let noTelepon = inputNomorTelepon();
    // ----------------------------------------------
    // Menampilkan kendaraan yang tersedia
    // ----------------------------------------------
    console.log("\n===== KENDARAAN TERSEDIA =====");
    let kendaraanTersedia = dataKendaraan.filter(kendaraan => kendaraan.status === "Tersedia");
    if (kendaraanTersedia.length === 0) {
        console.log("Tidak ada kendaraan yang tersedia.");
        return;
    }
    for (let kendaraan of kendaraanTersedia) {
        console.log(`ID: ${kendaraan.id} | ${kendaraan.nama} | ` +
            `${kendaraan.jenis} | Rp${formatRupiah(kendaraan.hargaSewa)}/hari`);
    }
    // ----------------------------------------------
    // Input dan validasi ID kendaraan
    // ----------------------------------------------
    let idKendaraan = inputAngkaPositif("\nMasukkan ID kendaraan yang ingin disewa: ");
    let kendaraanDipilih = dataKendaraan.find(kendaraan => kendaraan.id === idKendaraan);
    // Memeriksa apakah kendaraan ditemukan
    if (kendaraanDipilih === undefined) {
        console.log("Kendaraan dengan ID tersebut tidak ditemukan.");
        return;
    }
    // Memeriksa apakah kendaraan tersedia
    if (kendaraanDipilih.status !== "Tersedia") {
        console.log("Kendaraan sedang tidak tersedia untuk disewa.");
        return;
    }
    // ----------------------------------------------
    // Input dan validasi lama sewa
    // ----------------------------------------------
    let lamaSewa = inputAngkaPositif("Masukkan lama sewa (hari): ");
    // ----------------------------------------------
    // Perhitungan total biaya
    // ----------------------------------------------
    let totalBiaya = hitungBiayaSewa(kendaraanDipilih.hargaSewa, lamaSewa);
    // ----------------------------------------------
    // Membuat ID pelanggan
    // ----------------------------------------------
    let pelangganDitemukan = dataPelanggan.find(pelanggan => pelanggan.noTelepon === noTelepon);
    let idPelanggan;
    // Jika pelanggan sudah terdaftar, gunakan data yang ada
    if (pelangganDitemukan !== undefined) {
        idPelanggan = pelangganDitemukan.id;
        namaPelanggan = pelangganDitemukan.nama;
        console.log("\nPelanggan sudah terdaftar.");
    }
    else {
        // Membuat ID pelanggan baru
        idPelanggan = dataPelanggan.length + 1;
        let pelangganBaru = {
            id: idPelanggan,
            nama: namaPelanggan,
            noTelepon: noTelepon
        };
        // Menyimpan pelanggan ke dalam array
        dataPelanggan.push(pelangganBaru);
    }
    // ----------------------------------------------
    // Membuat ID transaksi otomatis
    // ----------------------------------------------
    let idTransaksi = dataTransaksi.length + 1;
    // Membuat objek transaksi baru
    let transaksiBaru = {
        id: idTransaksi,
        namaPelanggan: namaPelanggan,
        namaKendaraan: kendaraanDipilih.nama,
        lamaSewa: lamaSewa,
        totalBiaya: totalBiaya,
        status: "Aktif"
    };
    // ----------------------------------------------
    // Menyimpan transaksi ke array
    // ----------------------------------------------
    dataTransaksi.push(transaksiBaru);
    // ----------------------------------------------
    // Mengubah status kendaraan
    // ----------------------------------------------
    kendaraanDipilih.status = "Disewa";
    // ----------------------------------------------
    // Menampilkan bukti transaksi
    // ----------------------------------------------
    garis();
    console.log("TRANSAKSI BERHASIL DIBUAT");
    garis();
    console.log(`ID Transaksi    : ${idTransaksi}`);
    console.log(`ID Pelanggan    : ${idPelanggan}`);
    console.log(`Nama Pelanggan  : ${namaPelanggan}`);
    console.log(`No. Telepon     : ${noTelepon}`);
    console.log(`Kendaraan       : ${kendaraanDipilih.nama}`);
    console.log(`Jenis Kendaraan : ${kendaraanDipilih.jenis}`);
    console.log(`Harga Per Hari  : Rp${formatRupiah(kendaraanDipilih.hargaSewa)}`);
    console.log(`Lama Sewa       : ${lamaSewa} hari`);
    console.log(`Total Biaya     : Rp${formatRupiah(totalBiaya)}`);
    console.log(`Status Transaksi: Aktif`);
    garis();
    console.log("Data transaksi berhasil disimpan.");
    console.log("Status kendaraan sekarang: Disewa");
}
// ==================================================
// 8. SIMULASI PERHITUNGAN BIAYA SEWA
// ==================================================
function simulasiBiayaSewa() {
    console.log("\n===== PERHITUNGAN BIAYA SEWA =====");
    let idKendaraan = inputAngkaPositif("Masukkan ID kendaraan: ");
    let kendaraanDipilih = dataKendaraan.find(kendaraan => kendaraan.id === idKendaraan);
    if (kendaraanDipilih === undefined) {
        console.log("Kendaraan tidak ditemukan.");
        return;
    }
    if (kendaraanDipilih.status !== "Tersedia") {
        console.log("Kendaraan sedang tidak tersedia untuk disewa.");
        return;
    }
    let lamaSewa = inputAngkaPositif("Masukkan lama sewa (hari): ");
    let totalBiaya = hitungBiayaSewa(kendaraanDipilih.hargaSewa, lamaSewa);
    garis();
    console.log(`Nama Kendaraan : ${kendaraanDipilih.nama}`);
    console.log(`Harga Per Hari : Rp${formatRupiah(kendaraanDipilih.hargaSewa)}`);
    console.log(`Lama Sewa      : ${lamaSewa} hari`);
    console.log(`Total Biaya    : Rp${formatRupiah(totalBiaya)}`);
    garis();
}
// ==================================================
// 9. FUNGSI RINGKASAN DATA
// ==================================================
function tampilkanRingkasan() {
    let jumlahKendaraan = dataKendaraan.length;
    let kendaraanTersedia = 0;
    let kendaraanDisewa = 0;
    let jumlahPelanggan = dataPelanggan.length;
    let jumlahTransaksi = dataTransaksi.length;
    let totalPendapatan = 0;
    // Menghitung status kendaraan
    for (let kendaraan of dataKendaraan) {
        if (kendaraan.status === "Tersedia") {
            kendaraanTersedia++;
        }
        else if (kendaraan.status === "Disewa") {
            kendaraanDisewa++;
        }
    }
    // Menghitung total biaya transaksi
    for (let transaksi of dataTransaksi) {
        totalPendapatan += transaksi.totalBiaya;
    }
    console.log("\n===== RINGKASAN DATA =====");
    console.log(`Jumlah Kendaraan  : ${jumlahKendaraan}`);
    console.log(`Kendaraan Tersedia: ${kendaraanTersedia}`);
    console.log(`Kendaraan Disewa  : ${kendaraanDisewa}`);
    console.log(`Jumlah Pelanggan  : ${jumlahPelanggan}`);
    console.log(`Jumlah Transaksi  : ${jumlahTransaksi}`);
    console.log(`Total Pendapatan  : Rp${formatRupiah(totalPendapatan)}`);
    garis();
}
// ==================================================
// 6B. PERHITUNGAN DENDA KETERLAMBATAN
// ==================================================
// Denda per hari terlambat = 50% dari harga sewa per hari
const PERSEN_DENDA_PER_HARI = 0.5;
// Fungsi menghitung denda keterlambatan
function hitungDenda(hargaSewa, hariTerlambat) {
    // Jika tidak terlambat, denda 0
    if (hariTerlambat <= 0) {
        return 0;
    }
    // Denda per hari, lalu dikalikan jumlah hari terlambat
    let denda = hargaSewa * PERSEN_DENDA_PER_HARI;
    denda *= hariTerlambat;
    return denda;
}
// Fungsi meminta jumlah hari terlambat (boleh 0)
function inputHariTerlambat() {
    while (true) {
        let input = readlineSync.question("Masukkan hari terlambat (0 jika tidak terlambat): ");
        // Hanya menerima angka bulat 0 atau lebih
        if (/^\d+$/.test(input)) {
            return Number(input);
        }
        console.log("Input harus berupa angka bulat 0 atau lebih!");
    }
}
// Fungsi menampilkan total biaya sewa + denda untuk satu transaksi
function hitungBiayaDanDenda() {
    console.log("\n===== HITUNG BIAYA + DENDA =====");
    if (dataTransaksi.length === 0) {
        console.log("Belum ada transaksi penyewaan.");
        return;
    }
    let idTransaksi = inputAngkaPositif("Masukkan ID transaksi: ");
    const transaksi = dataTransaksi.find(t => t.id === idTransaksi);
    if (transaksi === undefined) {
        console.log("Transaksi dengan ID tersebut tidak ditemukan.");
        return;
    }
    // Mengambil harga sewa dari data kendaraan
    const kendaraan = dataKendaraan.find(k => k.nama === transaksi.namaKendaraan);
    if (kendaraan === undefined) {
        console.log("Data kendaraan transaksi ini tidak ditemukan.");
        return;
    }
    let hariTerlambat = inputHariTerlambat();
    let denda = hitungDenda(kendaraan.hargaSewa, hariTerlambat);
    let totalAkhir = transaksi.totalBiaya + denda;
    // Konversi hari ke minggu + sisa hari (memakai operator / dan %)
    let minggu = Math.floor(hariTerlambat / 7);
    let sisaHari = hariTerlambat % 7;
    garis();
    console.log(`ID Transaksi   : ${transaksi.id}`);
    console.log(`Kendaraan      : ${transaksi.namaKendaraan}`);
    console.log(`Biaya Sewa     : Rp${formatRupiah(transaksi.totalBiaya)}`);
    console.log(`Terlambat      : ${hariTerlambat} hari (${minggu} minggu ${sisaHari} hari)`);
    console.log(`Denda          : Rp${formatRupiah(denda)}`);
    console.log(`Total Bayar    : Rp${formatRupiah(totalAkhir)}`);
    garis();
}
// Sub-menu untuk menu Hitung Biaya Penyewaan
function menuHitungBiaya() {
    console.log("\n1. Simulasi biaya sewa");
    console.log("2. Hitung biaya + denda transaksi");
    console.log("3. Kembali");
    let pilihanSub = inputAngkaPositif("Pilih (1-3): ");
    switch (pilihanSub) {
        case 1:
            simulasiBiayaSewa();
            break;
        case 2:
            hitungBiayaDanDenda();
            break;
        case 3:
            console.log("Kembali ke menu utama.");
            break;
        default:
            console.log("Pilihan tidak valid.");
            break;
    }
}
// ==================================================
// 10. KERANGKA MENU UTAMA (LOOP)
// ==================================================
while (berjalan) {
    // Menampilkan menu utama
    tampilkanMenu();
    // Input pilihan menu
    let pilihan = readlineSync.questionInt("Pilih menu (1-7): ");
    // Seleksi kondisi menggunakan switch
    switch (pilihan) {
        case 1:
            tampilkanKendaraan();
            break;
        case 2:
            tampilkanPelanggan();
            break;
        case 3:
            tampilkanTransaksi();
            break;
        case 4:
            tambahTransaksi();
            break;
        case 5:
            menuHitungBiaya();
            break;
        case 6:
            tampilkanRingkasan();
            break;
        case 7:
            berjalan = false;
            console.log("\nTerima kasih telah menggunakan sistem.");
            break;
        default:
            console.log("\nPilihan tidak valid. Silakan pilih menu 1-7.");
            break;
    }
    // Menunggu ENTER sebelum kembali ke menu
    if (berjalan) {
        readlineSync.question("\nTekan ENTER untuk kembali ke menu...");
    }
}
// ==================================================
// PROGRAM SELESAI
// ==================================================
//# sourceMappingURL=index.js.map