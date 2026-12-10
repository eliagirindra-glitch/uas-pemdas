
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
    tanggalSewa: string;
    tanggalKembali: string;
    totalBiaya: number;
    denda: number;
    totalAkhir: number;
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
    const DENDA_PER_HARI: number = 50000;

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

function inputTanggalValid(pesan: string): string {
    while (true) {
        let tanggal = readlineSync.question(pesan).trim();

        if (!/^\d{4}-\d{2}-\d{2}$/.test(tanggal)) {
            console.log("Format tanggal harus YYYY-MM-DD!");
            continue;
        }

        let bagian = tanggal.split("-").map(Number);

        let tahun = bagian[0]!;
        let bulan = bagian[1]!;
        let hari = bagian[2]!;

        let cek = new Date(tahun, bulan - 1, hari);

        if (
            cek.getFullYear() === tahun &&
            cek.getMonth() === bulan - 1 &&
            cek.getDate() === hari
        ) {
            return tanggal;
        }

        console.log("Tanggal tidak valid!");
    }
}

function tambahHari(
    tanggal: string,
    jumlahHari: number
): string {
    let hasil = new Date(tanggal + "T00:00:00");

    hasil.setDate(hasil.getDate() + jumlahHari);

    let tahun = hasil.getFullYear();
    let bulan = String(hasil.getMonth() + 1).padStart(2, "0");
    let hari = String(hasil.getDate()).padStart(2, "0");

    return `${tahun}-${bulan}-${hari}`;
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
   console.log("7. Update Data Kendaraan");
   console.log("8. Hitung Denda dan Pengembalian");
   console.log("9. Hapus Data Transaksi");
   console.log("10. Search Kendaraan");
   console.log("11. Keluar");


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
            console.log(`Harga Sewa    : Rp${formatRupiah(kendaraan.hargaSewa)}`);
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
            console.log(`Tanggal Sewa    : ${transaksi.tanggalSewa}`);
            console.log(`Tanggal Kembali : ${transaksi.tanggalKembali}`);
            console.log(`Total Denda     : Rp${formatRupiah(transaksi.denda)}`);
            console.log(`Total Akhir     : Rp${formatRupiah(transaksi.totalAkhir)}`);
            console.log(`Total Biaya     : Rp${formatRupiah(transaksi.totalBiaya)}`);
            console.log(`Status          : ${transaksi.status}`);
            garis();
        }
    }
}

// ==================================================
// 6. IMPLEMENTASI UPDATE DATA KENDARAAN
// ==================================================

function updateKendaraan(): void {
    console.log("\n===== UPDATE DATA KENDARAAN =====");

    // Menampilkan seluruh data kendaraan
    tampilkanKendaraan();

    // Meminta ID kendaraan yang ingin diubah
    let id: number = inputAngkaPositif(
        "Masukkan ID kendaraan yang ingin diubah: "
    );

    // Mencari kendaraan berdasarkan ID
    let kendaraanDipilih: Kendaraan | undefined =
        dataKendaraan.find(
            kendaraan => kendaraan.id === id
        );

    // Memeriksa apakah kendaraan ditemukan
    if (kendaraanDipilih === undefined) {
        console.log("Kendaraan tidak ditemukan!");
        return;
    }

    // Menampilkan data lama
    console.log("\n===== DATA LAMA =====");
    console.log(`Nama: ${kendaraanDipilih.nama}`);
    console.log(`Jenis: ${kendaraanDipilih.jenis}`);
    console.log(`Harga: Rp${formatRupiah(kendaraanDipilih.hargaSewa)}`);
    console.log(`Status: ${kendaraanDipilih.status}`);

    // Memasukkan data baru
    console.log("\n===== MASUKKAN DATA BARU =====");

    kendaraanDipilih.nama = inputTeksValid(
        "Nama kendaraan baru: "
    );

    // Validasi jenis kendaraan
    while (true) {
        let jenisBaru = inputTeksValid(
            "Jenis kendaraan (Mobil/Motor): "
        );

        if (
            jenisBaru.toLowerCase() === "mobil" ||
            jenisBaru.toLowerCase() === "motor"
        ) {
            kendaraanDipilih.jenis =
                jenisBaru.charAt(0).toUpperCase() +
                jenisBaru.slice(1).toLowerCase();
            break;
        } else {
            console.log("Jenis harus Mobil atau Motor!");
        }
    }

    kendaraanDipilih.hargaSewa = inputAngkaPositif(
        "Harga sewa baru: "
    );

    // Memperbarui status kendaraan
    while (true) {
        let statusBaru = inputTeksValid(
            "Status (Tersedia/Disewa): "
        );

        if (
            statusBaru.toLowerCase() === "tersedia" ||
            statusBaru.toLowerCase() === "disewa"
        ) {
            kendaraanDipilih.status =
            statusBaru.charAt(0).toUpperCase() +
            statusBaru.slice(1).toLowerCase();
            break;
        } else {
            console.log("Status harus Tersedia atau Disewa!");
        }
    }

    // Menampilkan hasil UPDATE
    console.log("\n===== UPDATE BERHASIL =====");
    console.log("Data kendaraan berhasil diperbarui!");
    console.log(`ID: ${kendaraanDipilih.id}`);
    console.log(`Nama: ${kendaraanDipilih.nama}`);
    console.log(`Jenis: ${kendaraanDipilih.jenis}`);
    console.log(`Harga: Rp${formatRupiah(kendaraanDipilih.hargaSewa)}`);
    console.log(`Status: ${kendaraanDipilih.status}`);

    garis();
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

function hitungDendaKeterlambatan(
    tanggalKembali: string,
    tanggalAktual: string
): number {

    let batas = new Date(
        tanggalKembali + "T00:00:00"
    );

    let aktual = new Date(
        tanggalAktual + "T00:00:00"
    );

    let selisih = Math.ceil(
        (aktual.getTime() - batas.getTime()) /
        (1000 * 60 * 60 * 24)
    );

    let hariTerlambat = Math.max(0, selisih);

    return hariTerlambat * DENDA_PER_HARI;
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

    let tanggalSewa: string = inputTanggalValid(
    "Masukkan tanggal sewa (YYYY-MM-DD): "
    );

    let tanggalKembali: string = tambahHari(
    tanggalSewa,
    lamaSewa
    );

    console.log("Tanggal kembali maksimal: " + tanggalKembali);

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
        tanggalSewa: tanggalSewa,
        tanggalKembali: tanggalKembali,
        totalBiaya: totalBiaya,
        denda: 0,
        totalAkhir: totalBiaya,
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
        totalPendapatan += transaksi.totalAkhir;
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
// 10. KERANGKA MENU UTAMA (LOOP)
// ==================================================
function prosesDendaTransaksi(): void {
    console.log("\n===== HITUNG DENDA KETERLAMBATAN =====");

    tampilkanTransaksi();

    let id = inputAngkaPositif(
        "Masukkan ID transaksi: "
    );

    let transaksi = dataTransaksi.find(
        item => item.id === id
    );

    if (transaksi === undefined) {
        console.log("Transaksi tidak ditemukan!");
        return;
    }

    if (transaksi.status !== "Aktif") {
        console.log("Transaksi sudah selesai!");
        return;
    }

    let tanggalAktual = inputTanggalValid(
        "Tanggal pengembalian aktual (YYYY-MM-DD): "
    );

    if (tanggalAktual < transaksi.tanggalSewa) {
        console.log("Tanggal pengembalian tidak valid!");
        return;
    }

    let denda = hitungDendaKeterlambatan(
        transaksi.tanggalKembali,
        tanggalAktual
    );

    transaksi.denda = denda;

    transaksi.totalAkhir =
        transaksi.totalBiaya + denda;

    transaksi.status = "Selesai";

    let kendaraan = dataKendaraan.find(
        item => item.nama === transaksi.namaKendaraan
    );

    if (kendaraan !== undefined) {
        kendaraan.status = "Tersedia";
    }

    console.log("\n===== RINCIAN PEMBAYARAN =====");
    console.log("Nama Pelanggan : " + transaksi.namaPelanggan);
    console.log("Kendaraan      : " + transaksi.namaKendaraan);
    console.log("Tanggal Sewa   : " + transaksi.tanggalSewa);
    console.log("Batas Kembali  : " + transaksi.tanggalKembali);
    console.log("Tanggal Aktual : " + tanggalAktual);
    console.log("Biaya Sewa     : Rp" + formatRupiah(transaksi.totalBiaya));
    console.log("Total Denda    : Rp" + formatRupiah(denda));
    console.log("Total Bayar    : Rp" + formatRupiah(transaksi.totalAkhir));
    console.log("Status: Selesai");
    garis();
}

function hapusTransaksi(): void {
    console.log("\n===== HAPUS DATA TRANSAKSI =====");

    if (dataTransaksi.length === 0) {
        console.log("Belum ada transaksi yang bisa dihapus.");
        return;
    }

    tampilkanTransaksi();

    let id = inputAngkaPositif(
        "Masukkan ID transaksi yang ingin dihapus: "
    );

    let index = dataTransaksi.findIndex(
        transaksi => transaksi.id === id
    );

    if (index === -1) {
        console.log("Transaksi tidak ditemukan!");
        return;
    }

    let transaksiDipilih = dataTransaksi[index];

    if (transaksiDipilih === undefined) {
        console.log("Transaksi tidak ditemukan!");
        return;
    }

    console.log("\n===== DATA YANG AKAN DIHAPUS =====");
    console.log("ID Transaksi   : " + transaksiDipilih.id);
    console.log("Nama Pelanggan : " + transaksiDipilih.namaPelanggan);
    console.log("Kendaraan      : " + transaksiDipilih.namaKendaraan);
    console.log("Total Biaya    : Rp" + formatRupiah(transaksiDipilih.totalBiaya));

    let konfirmasi = readlineSync.question(
        "\nYakin ingin menghapus transaksi? (Y/N): "
    ).trim().toUpperCase();

    if (konfirmasi === "Y") {

        dataTransaksi.splice(index, 1);

        if (transaksiDipilih.status === "Aktif") {
            let masihDisewa = dataTransaksi.some(
                transaksi =>
                    transaksi.namaKendaraan === transaksiDipilih.namaKendaraan &&
                    transaksi.status === "Aktif"
            );

            if (!masihDisewa) {
                let kendaraan = dataKendaraan.find(
                    item => item.nama === transaksiDipilih.namaKendaraan
                );

                if (kendaraan !== undefined) {
                    kendaraan.status = "Tersedia";
                }
            }
        }

        console.log("\nTransaksi berhasil dihapus!");

    } else if (konfirmasi === "N") {

        console.log("\nPenghapusan transaksi dibatalkan!");

    } else {

        console.log("\nPilihan tidak valid. Gunakan Y atau N!");
    }

    garis();
}

function cariKendaraan(): void {
    console.log("\n===== SEARCH KENDARAAN =====");

    let kataKunci = inputTeksValid(
        "Masukkan nama atau jenis kendaraan: "
    ).toLowerCase();

    console.log("\nFilter Status Kendaraan:");
    console.log("1. Semua");
    console.log("2. Tersedia");
    console.log("3. Disewa");

    let pilihanFilter: string = "";

    while (
        pilihanFilter !== "1" &&
        pilihanFilter !== "2" &&
        pilihanFilter !== "3"
    ) {
        pilihanFilter = readlineSync.question(
            "Pilih filter (1-3): "
        );

        if (
            pilihanFilter !== "1" &&
            pilihanFilter !== "2" &&
            pilihanFilter !== "3"
        ) {
            console.log("Pilihan filter tidak valid!");
        }
    }

    let statusFilter = "";

    if (pilihanFilter === "2") {
        statusFilter = "Tersedia";
    } else if (pilihanFilter === "3") {
        statusFilter = "Disewa";
    }

    let hasilPencarian = dataKendaraan.filter(
        kendaraan => {

            let cocokKataKunci =
                kendaraan.nama.toLowerCase().includes(kataKunci) ||
                kendaraan.jenis.toLowerCase().includes(kataKunci) ||
                String(kendaraan.id).includes(kataKunci);

            let cocokStatus =
                statusFilter === "" ||
                kendaraan.status === statusFilter;

            return cocokKataKunci && cocokStatus;
        }
    );

    console.log("\n===== HASIL PENCARIAN =====");

    if (hasilPencarian.length === 0) {
        console.log("Kendaraan tidak ditemukan!");
        return;
    }

    for (let kendaraan of hasilPencarian) {
        console.log("ID          : " + kendaraan.id);
        console.log("Nama        : " + kendaraan.nama);
        console.log("Jenis       : " + kendaraan.jenis);
        console.log("Harga Sewa  : Rp" + formatRupiah(kendaraan.hargaSewa));
        console.log("Status      : " + kendaraan.status);
        garis();
    }

    console.log(
        "Jumlah kendaraan ditemukan: " +
        hasilPencarian.length
    );
}

while (berjalan) {

    // Menampilkan menu utama
    tampilkanMenu();

    // Input pilihan menu
    let pilihan: number = readlineSync.questionInt(
    "Pilih menu (1-11): "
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
            simulasiBiayaSewa();
            break;

        case 6:
            tampilkanRingkasan();
            break;

        case 7:
            updateKendaraan();
            break;

        case 8:
            prosesDendaTransaksi();
            break;

        case 9:
            hapusTransaksi();
            break; 
            
        case 10:
            cariKendaraan();
            break;
             
        case 11:
             berjalan = false;
            console.log("\nTerima kasih telah menggunakan sistem.");
            break;
            
        default:
            console.log("\nPilihan tidak valid. Silakan pilih menu 1-11.");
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
