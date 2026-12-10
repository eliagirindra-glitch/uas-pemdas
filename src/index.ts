
/*
====================================================
PROJECT UAS
SISTEM MANAJEMEN PENYEWAAN KENDARAAN
Mata Kuliah: Pemrograman Dasar
Kelas: T1G / Kelompok 7
====================================================
*/

// Mengimpor readline-sync untuk menerima input pengguna
import * as readlineSync from "readline-sync";

// ==================================================
// 1. TIPE DATA DAN DESAIN STRUKTUR DATA
// ==================================================

// Interface untuk menyimpan data kendaraan
interface Kendaraan {
    id: number;
    nama: string;
    jenis: string;
    hargaSewa: number;
    status: string;
}

// Interface untuk menyimpan data pelanggan
interface Pelanggan {
    id: number;
    nama: string;
    noTelepon: string;
}

// Interface untuk menyimpan data transaksi penyewaan
interface Transaksi {
    id: number;
    namaPelanggan: string;
    namaKendaraan: string;
    lamaSewa: number;
    totalBiaya: number;
    status: string;
}

// ==================================================
// 2. VARIABEL DAN DATA AWAL
// ==================================================

// Array untuk menyimpan data kendaraan
let dataKendaraan: Kendaraan[] = [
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
let dataPelanggan: Pelanggan[] = [];

// Array untuk menyimpan data transaksi
let dataTransaksi: Transaksi[] = [];

// Variabel untuk mengontrol perulangan menu
let berjalan: boolean = true;

// ==================================================
// 3. FUNGSI VALIDASI INPUT DASAR
// ==================================================

// Fungsi untuk meminta input teks yang tidak boleh kosong
function inputTeksValid(pesan: string): string {
    let hasil: string = "";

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
function inputAngkaPositif(pesan: string): number {
    let angka: number = 0;
    let valid: boolean = false;

    while (!valid) {
        let input: string = readlineSync.question(pesan);

        // Memeriksa apakah input hanya berupa angka
        if (/^\d+$/.test(input)) {
            angka = Number(input);

            // Memeriksa apakah angka lebih dari 0
            if (angka > 0) {
                valid = true;
            } else {
                console.log("Angka harus lebih dari 0!");
            }
        } else {
            console.log("Input harus berupa angka bulat!");
        }
    }

    return angka;
}

// Fungsi untuk memvalidasi nomor telepon
function inputNomorTelepon(): string {
    let nomor: string = "";

    while (true) {
        nomor = readlineSync.question("Masukkan nomor telepon: ");

        // Nomor telepon harus terdiri dari 10-13 digit angka
        if (/^\d{10,13}$/.test(nomor)) {
            return nomor;
        } else {
            console.log(
                "Nomor telepon harus terdiri dari 10-13 digit angka!"
            );
        }
    }
}

// ==================================================
// 4. FUNGSI TAMPILAN
// ==================================================

// Fungsi untuk menampilkan garis pemisah
function garis(): void {
    console.log("========================================");
}

// Fungsi untuk mengubah angka menjadi format Rupiah
function formatRupiah(nominal: number): string {
    return nominal.toLocaleString("id-ID");
}

// Fungsi untuk menampilkan menu utama
function tampilkanMenu(): void {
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
function tampilkanKendaraan(): void {
    console.log("\n===== DATA KENDARAAN =====");

    if (dataKendaraan.length === 0) {
        console.log("Data kendaraan belum tersedia.");
    } else {
        for (let kendaraan of dataKendaraan) {
            console.log(`ID            : ${kendaraan.id}`);
            console.log(`Nama          : ${kendaraan.nama}`);
            console.log(`Jenis         : ${kendaraan.jenis}`);
            console.log(
                `Harga Sewa    : Rp${formatRupiah(kendaraan.hargaSewa)}`
            );
            console.log(`Status        : ${kendaraan.status}`);
            garis();
        }
    }
}

// Fungsi untuk menampilkan data pelanggan
function tampilkanPelanggan(): void {
    console.log("\n===== DATA PELANGGAN =====");

    if (dataPelanggan.length === 0) {
        console.log("Belum ada data pelanggan.");
    } else {
        for (let pelanggan of dataPelanggan) {
            console.log(`ID          : ${pelanggan.id}`);
            console.log(`Nama        : ${pelanggan.nama}`);
            console.log(`No. Telepon : ${pelanggan.noTelepon}`);
            garis();
        }
    }
}

// Fungsi untuk menampilkan data transaksi
function tampilkanTransaksi(): void {
    console.log("\n===== DATA TRANSAKSI =====");

    if (dataTransaksi.length === 0) {
        console.log("Belum ada transaksi penyewaan.");
    } else {
        for (let transaksi of dataTransaksi) {
            console.log(`ID Transaksi    : ${transaksi.id}`);
            console.log(`Nama Pelanggan  : ${transaksi.namaPelanggan}`);
            console.log(`Nama Kendaraan  : ${transaksi.namaKendaraan}`);
            console.log(`Lama Sewa       : ${transaksi.lamaSewa} hari`);
            console.log(
                `Total Biaya     : Rp${formatRupiah(transaksi.totalBiaya)}`
            );
            console.log(`Status           : ${transaksi.status}`);
            garis();
        }
    }
}

// ==================================================
// 6. FUNGSI PERHITUNGAN BIAYA
// ==================================================

// Fungsi untuk menghitung biaya penyewaan
function hitungBiayaSewa(
    hargaSewa: number,
    lamaSewa: number
): number {
    // Menghitung harga sewa dikalikan lama penyewaan
    let totalBiaya: number = hargaSewa * lamaSewa;

    return totalBiaya;
}

// ==================================================
// 7. IMPLEMENTASI CREATE TRANSAKSI
// ==================================================

function tambahTransaksi(): void {
    console.log("\n===== TAMBAH TRANSAKSI PENYEWAAN =====");

    // ----------------------------------------------
    // Input data pelanggan
    // ----------------------------------------------

    let namaPelanggan: string = inputTeksValid(
        "Masukkan nama pelanggan: "
    );

    let noTelepon: string = inputNomorTelepon();

    // ----------------------------------------------
    // Menampilkan kendaraan yang tersedia
    // ----------------------------------------------

    console.log("\n===== KENDARAAN TERSEDIA =====");

    let kendaraanTersedia: Kendaraan[] =
        dataKendaraan.filter(
            kendaraan => kendaraan.status === "Tersedia"
        );

    if (kendaraanTersedia.length === 0) {
        console.log("Tidak ada kendaraan yang tersedia.");
        return;
    }

    for (let kendaraan of kendaraanTersedia) {
        console.log(
            `ID: ${kendaraan.id} | ${kendaraan.nama} | ` +
            `${kendaraan.jenis} | Rp${formatRupiah(kendaraan.hargaSewa)}/hari`
        );
    }

    // ----------------------------------------------
    // Input dan validasi ID kendaraan
    // ----------------------------------------------

    let idKendaraan: number = inputAngkaPositif(
        "\nMasukkan ID kendaraan yang ingin disewa: "
    );

    let kendaraanDipilih: Kendaraan | undefined =
        dataKendaraan.find(
            kendaraan => kendaraan.id === idKendaraan
        );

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

    let lamaSewa: number = inputAngkaPositif(
        "Masukkan lama sewa (hari): "
    );

    // ----------------------------------------------
    // Perhitungan total biaya
    // ----------------------------------------------

    let totalBiaya: number = hitungBiayaSewa(
        kendaraanDipilih.hargaSewa,
        lamaSewa
    );

    // ----------------------------------------------
    // Membuat ID pelanggan
    // ----------------------------------------------

    let pelangganDitemukan: Pelanggan | undefined =
        dataPelanggan.find(
            pelanggan => pelanggan.noTelepon === noTelepon
        );

    let idPelanggan: number;

    // Jika pelanggan sudah terdaftar, gunakan data yang ada
    if (pelangganDitemukan !== undefined) {
        idPelanggan = pelangganDitemukan.id;
        namaPelanggan = pelangganDitemukan.nama;

        console.log("\nPelanggan sudah terdaftar.");
    } else {
        // Membuat ID pelanggan baru
        idPelanggan = dataPelanggan.length + 1;

        let pelangganBaru: Pelanggan = {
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

    let idTransaksi: number = dataTransaksi.length + 1;

    // Membuat objek transaksi baru
    let transaksiBaru: Transaksi = {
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

function simulasiBiayaSewa(): void {
    console.log("\n===== PERHITUNGAN BIAYA SEWA =====");

    let idKendaraan: number = inputAngkaPositif(
        "Masukkan ID kendaraan: "
    );

    let kendaraanDipilih: Kendaraan | undefined =
        dataKendaraan.find(
            kendaraan => kendaraan.id === idKendaraan
        );

    if (kendaraanDipilih === undefined) {
        console.log("Kendaraan tidak ditemukan.");
        return;
    }

    if (kendaraanDipilih.status !== "Tersedia") {
        console.log("Kendaraan sedang tidak tersedia untuk disewa.");
        return;
    }

    let lamaSewa: number = inputAngkaPositif(
        "Masukkan lama sewa (hari): "
    );

    let totalBiaya: number = hitungBiayaSewa(
        kendaraanDipilih.hargaSewa,
        lamaSewa
    );

    garis();
    console.log(`Nama Kendaraan : ${kendaraanDipilih.nama}`);
    console.log(
        `Harga Per Hari : Rp${formatRupiah(kendaraanDipilih.hargaSewa)}`
    );
    console.log(`Lama Sewa      : ${lamaSewa} hari`);
    console.log(`Total Biaya    : Rp${formatRupiah(totalBiaya)}`);
    garis();
}

// ==================================================
// 9. FUNGSI RINGKASAN DATA
// ==================================================

function tampilkanRingkasan(): void {
    let jumlahKendaraan: number = dataKendaraan.length;
    let kendaraanTersedia: number = 0;
    let kendaraanDisewa: number = 0;

    let jumlahPelanggan: number = dataPelanggan.length;
    let jumlahTransaksi: number = dataTransaksi.length;

    let totalPendapatan: number = 0;

    // Menghitung status kendaraan
    for (let kendaraan of dataKendaraan) {
        if (kendaraan.status === "Tersedia") {
            kendaraanTersedia++;
        } else if (kendaraan.status === "Disewa") {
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
const PERSEN_DENDA_PER_HARI: number = 0.5;

// Fungsi menghitung denda keterlambatan
function hitungDenda(hargaSewa: number, hariTerlambat: number): number {
    // Jika tidak terlambat, denda 0
    if (hariTerlambat <= 0) {
        return 0;
    }

    // Denda per hari, lalu dikalikan jumlah hari terlambat
    let denda: number = hargaSewa * PERSEN_DENDA_PER_HARI;
    denda *= hariTerlambat;

    return denda;
}
// Fungsi meminta jumlah hari terlambat (boleh 0)
function inputHariTerlambat(): number {
    while (true) {
        let input: string = readlineSync.question(
            "Masukkan hari terlambat (0 jika tidak terlambat): "
        );

        // Hanya menerima angka bulat 0 atau lebih
        if (/^\d+$/.test(input)) {
            return Number(input);
        }
        console.log("Input harus berupa angka bulat 0 atau lebih!");
    }
}

// Fungsi menampilkan total biaya sewa + denda untuk satu transaksi
function hitungBiayaDanDenda(): void {
    console.log("\n===== HITUNG BIAYA + DENDA =====");

    if (dataTransaksi.length === 0) {
        console.log("Belum ada transaksi penyewaan.");
        return;
    }

    let idTransaksi: number = inputAngkaPositif("Masukkan ID transaksi: ");
    const transaksi: Transaksi | undefined =
        dataTransaksi.find(t => t.id === idTransaksi);

    if (transaksi === undefined) {
        console.log("Transaksi dengan ID tersebut tidak ditemukan.");
        return;
    }

    // Mengambil harga sewa dari data kendaraan
    const kendaraan: Kendaraan | undefined =
        dataKendaraan.find(k => k.nama === transaksi.namaKendaraan);

    if (kendaraan === undefined) {
        console.log("Data kendaraan transaksi ini tidak ditemukan.");
        return;
    }

    let hariTerlambat: number = inputHariTerlambat();
    let denda: number = hitungDenda(kendaraan.hargaSewa, hariTerlambat);
    let totalAkhir: number = transaksi.totalBiaya + denda;

    // Konversi hari ke minggu + sisa hari (memakai operator / dan %)
    let minggu: number = Math.floor(hariTerlambat / 7);
    let sisaHari: number = hariTerlambat % 7;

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
function menuHitungBiaya(): void {
    console.log("\n1. Simulasi biaya sewa");
    console.log("2. Hitung biaya + denda transaksi");
    console.log("3. Kembali");

    let pilihanSub: number = inputAngkaPositif("Pilih (1-3): ");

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
    let pilihan: number = readlineSync.questionInt(
        "Pilih menu (1-7): "
    );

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
        readlineSync.question(
            "\nTekan ENTER untuk kembali ke menu..."
        );
    }
}

// ==================================================
// PROGRAM SELESAI
// ==================================================
