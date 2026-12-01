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
// Mengimpor readline-sync untuk menerima input dari pengguna
const readlineSync = __importStar(require("readline-sync"));
// ==================================================
// 2. VARIABEL DAN DATA AWAL (ARRAY)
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
// Array untuk menyimpan data transaksi penyewaan
let dataTransaksi = [];
// Variabel untuk mengontrol perulangan menu
let berjalan = true;
// ==================================================
// 3. FUNGSI
// ==================================================
// Fungsi untuk menampilkan garis pemisah
function garis() {
    console.log("========================================");
}
// Fungsi untuk menampilkan menu utama
function tampilkanMenu() {
    garis();
    console.log(" SISTEM MANAJEMEN PENYEWAAN KENDARAAN");
    garis();
    console.log("1. Data Kendaraan");
    console.log("2. Data Pelanggan");
    console.log("3. Data Transaksi");
    console.log("4. Hitung Biaya Penyewaan");
    console.log("5. Ringkasan Data");
    console.log("6. Keluar");
    garis();
}
// Fungsi untuk menampilkan data kendaraan
function tampilkanKendaraan() {
    console.log("\n===== DATA KENDARAAN =====");
    // Seleksi kondisi untuk memeriksa apakah data tersedia
    if (dataKendaraan.length === 0) {
        console.log("Data kendaraan belum tersedia.");
    }
    else {
        // Perulangan untuk menampilkan seluruh data kendaraan
        for (let kendaraan of dataKendaraan) {
            console.log(`ID            : ${kendaraan.id}`);
            console.log(`Nama          : ${kendaraan.nama}`);
            console.log(`Jenis         : ${kendaraan.jenis}`);
            console.log(`Harga Sewa    : Rp${kendaraan.hargaSewa}`);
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
            console.log(`ID Transaksi     : ${transaksi.id}`);
            console.log(`Nama Pelanggan   : ${transaksi.namaPelanggan}`);
            console.log(`Nama Kendaraan   : ${transaksi.namaKendaraan}`);
            console.log(`Lama Sewa        : ${transaksi.lamaSewa} hari`);
            console.log(`Total Biaya       : Rp${transaksi.totalBiaya}`);
            console.log(`Status            : ${transaksi.status}`);
            garis();
        }
    }
}
// Fungsi untuk menghitung biaya penyewaan
function hitungBiayaSewa(hargaSewa, lamaSewa) {
    // Operator perkalian digunakan untuk menghitung total biaya
    let totalBiaya = hargaSewa * lamaSewa;
    return totalBiaya;
}
// Fungsi untuk menampilkan ringkasan data
function tampilkanRingkasan() {
    // Menghitung jumlah kendaraan
    let jumlahKendaraan = dataKendaraan.length;
    // Menghitung kendaraan yang tersedia
    let kendaraanTersedia = 0;
    // Menghitung kendaraan yang sedang disewa
    let kendaraanDisewa = 0;
    // Menghitung jumlah pelanggan dan transaksi
    let jumlahPelanggan = dataPelanggan.length;
    let jumlahTransaksi = dataTransaksi.length;
    // Perulangan untuk menghitung status kendaraan
    for (let kendaraan of dataKendaraan) {
        if (kendaraan.status === "Tersedia") {
            kendaraanTersedia++;
        }
        else if (kendaraan.status === "Disewa") {
            kendaraanDisewa++;
        }
    }
    console.log("\n===== RINGKASAN DATA =====");
    console.log(`Jumlah Kendaraan : ${jumlahKendaraan}`);
    console.log(`Kendaraan Tersedia : ${kendaraanTersedia}`);
    console.log(`Kendaraan Disewa : ${kendaraanDisewa}`);
    console.log(`Jumlah Pelanggan : ${jumlahPelanggan}`);
    console.log(`Jumlah Transaksi : ${jumlahTransaksi}`);
    garis();
}
// Fungsi untuk menampilkan simulasi perhitungan biaya sewa
function simulasiBiayaSewa() {
    console.log("\n===== PERHITUNGAN BIAYA SEWA =====");
    // Input ID kendaraan
    let idKendaraan = readlineSync.questionInt("Masukkan ID kendaraan: ");
    // Mencari kendaraan berdasarkan ID
    let kendaraanDipilih = dataKendaraan.find(kendaraan => kendaraan.id === idKendaraan);
    // Seleksi kondisi untuk memeriksa kendaraan
    if (kendaraanDipilih === undefined) {
        console.log("Kendaraan tidak ditemukan.");
        return;
    }
    // Memeriksa ketersediaan kendaraan
    if (kendaraanDipilih.status !== "Tersedia") {
        console.log("Kendaraan sedang tidak tersedia untuk disewa.");
        return;
    }
    // Input lama penyewaan
    let lamaSewa = readlineSync.questionInt("Masukkan lama sewa (hari): ");
    // Validasi lama penyewaan
    if (lamaSewa <= 0) {
        console.log("Lama sewa harus lebih dari 0 hari.");
        return;
    }
    // Memanggil fungsi untuk menghitung total biaya
    let totalBiaya = hitungBiayaSewa(kendaraanDipilih.hargaSewa, lamaSewa);
    // Menampilkan hasil perhitungan
    garis();
    console.log(`Nama Kendaraan : ${kendaraanDipilih.nama}`);
    console.log(`Harga Per Hari : Rp${kendaraanDipilih.hargaSewa}`);
    console.log(`Lama Sewa      : ${lamaSewa} hari`);
    console.log(`Total Biaya    : Rp${totalBiaya}`);
    garis();
}
// ==================================================
// 4. SELEKSI KONDISI DAN KERANGKA MENU
// ==================================================
// Perulangan menu akan berjalan selama berjalan bernilai true
while (berjalan) {
    // Memanggil fungsi untuk menampilkan menu
    tampilkanMenu();
    // Input pilihan menu dari pengguna
    let pilihan = readlineSync.questionInt("Pilih menu (1-6): ");
    // Seleksi kondisi menggunakan switch
    switch (pilihan) {
        case 1:
            // Menampilkan data kendaraan
            tampilkanKendaraan();
            break;
        case 2:
            // Menampilkan data pelanggan
            tampilkanPelanggan();
            break;
        case 3:
            // Menampilkan data transaksi
            tampilkanTransaksi();
            break;
        case 4:
            // Menjalankan perhitungan biaya sewa
            simulasiBiayaSewa();
            break;
        case 5:
            // Menampilkan ringkasan data
            tampilkanRingkasan();
            break;
        case 6:
            // Mengubah nilai variabel agar loop berhenti
            berjalan = false;
            console.log("\nTerima kasih telah menggunakan sistem.");
            break;
        default:
            // Kondisi jika pilihan tidak sesuai menu
            console.log("\nPilihan tidak valid. Silakan pilih menu 1-6.");
            break;
    }
    // Menunggu input sebelum kembali ke menu utama
    if (berjalan) {
        readlineSync.question("\nTekan ENTER untuk kembali ke menu...");
    }
}
// ==================================================
// PROGRAM SELESAI
// ==================================================
//# sourceMappingURL=index.js.map