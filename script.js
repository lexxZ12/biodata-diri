// ==========================================
// 1. FITUR JAM REAL-TIME
// ==========================================

// Mengambil elemen HTML yang memiliki id="jam"
const jam = document.getElementById("jam");

// Membuat fungsi untuk menampilkan waktu
function tampilkanJam() {
    // Mengambil waktu saat ini
    const sekarang = new Date();

    // Mengubah waktu menjadi format jam:menit:detik
    const waktu = sekarang.toLocaleTimeString("id-ID");

    // Menampilkan waktu ke halaman HTML
    jam.textContent = waktu;
}

// Menjalankan fungsi setiap 1 detik
setInterval(tampilkanJam, 1000);

// Menampilkan jam langsung ketika halaman dibuka
tampilkanJam();


// ==========================================
// 2. FITUR HITUNG UMUR OTOMATIS & DATE PICKER
// ==========================================

// Mengambil elemen input tanggal lahir dan tempat menampilkan umur
const inputTanggalLahir = document.getElementById("tanggal-lahir");
const tampilanUmur = document.getElementById("umur");

// Membuat fungsi untuk menghitung umur
function hitungUmur() {
    // Mengambil nilai tanggal dari input date picker
    const nilaiTanggal = inputTanggalLahir.value;

    // Jika input tanggal dikosongkan
    if (!nilaiTanggal) {
        tampilanUmur.textContent = "-";
        return;
    }

    // Mengubah teks tanggal menjadi objek Date
    const tglLahir = new Date(nilaiTanggal);
    const hariIni = new Date();

    // Menghitung selisih tahun
    let umur = hariIni.getFullYear() - tglLahir.getFullYear();
    const selisihBulan = hariIni.getMonth() - tglLahir.getMonth();

    // Mengurangi 1 tahun jika bulan/tanggal ulang tahun di tahun ini belum tiba
    if (selisihBulan < 0 || (selisihBulan === 0 && hariIni.getDate() < tglLahir.getDate())) {
        umur--;
    }

    // Menampilkan hasil umur ke halaman HTML
    if (umur < 0) {
        tampilanUmur.textContent = "Tanggal belum terjadi";
    } else {
        tampilanUmur.textContent = umur + " tahun";
    }
}

// Menghitung ulang umur secara otomatis setiap kali tanggal di date picker diubah
inputTanggalLahir.addEventListener("change", hitungUmur);

// Menampilkan umur langsung ketika halaman dibuka
hitungUmur();

