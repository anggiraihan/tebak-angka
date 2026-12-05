let angkaAcak = Math.floor(Math.random() * 100) + 1;
let angkaRahasia = angkaAcak;

let kesempatan = 5;
let percobaan = 0;
let menang = false;

const riwayatTebakan = [];

function cekTebakan() {

    const input = document.getElementById("tebakan");

    const tebakan = Number(input.value);

    if (tebakan < 1 || tebakan > 100) {
        document.getElementById("pesan").textContent =
        " ❌ Masukkan angka antara 1 sampai 100!";

        return;
    }

    if (kesempatan <= 0 || menang === true) {
        document.getElementById("pesan").textContent = "Game sudah selesai";

        return;
    }

    percobaan++,

    kesempatan--,

    riwayatTebakan.push(tebakan);

    if (tebakan === angkaRahasia) {
        document.getElementById("pesan").textContent =
        " 🎉 BENAR! Kamu berhasil menebak angka!";

        menang = true;
    }   else if (tebakan < angkaRahasia) {
        document.getElementById("pesan").textContent =
        " 📉 Terlalu kecil! Coba angka yang lebih besar.";
    }   else {
        document.getElementById("pesan").textContent =
        " 📈 Terlalu besar! Coba angka yang lebih kecil.";
    }

    document.getElementById("kesempatan").textContent = kesempatan;

    document.getElementById("percobaan").textContent = percobaan;


    document.getElementById("riwayat").textContent = riwayatTebakan.join(", ");



    if (kesempatan === 0 && menang === false) {
        document.getElementById("pesan").textContent =
        " 😒 Game Over! Angka rahasianya adalah " + angkaRahasia;
    }

    input.value = "";
}

function resetGame() {
    kesempatan = 5;
    percobaan = 0;
    menang = false;

    angkaAcak = Math.floor(Math.random() * 100) + 1;
    angkaRahasia = angkaAcak;

    riwayatTebakan.length = 0;

    document.getElementById("kesempatan").textContent = kesempatan;

    document.getElementById("percobaan").textContent = percobaan;

    document.getElementById("pesan").textContent = "Masukkan tebakanmu!";

    document.getElementById("riwayat").textContent = "Belum ada tebakan";

    document.getElementById("tebakan").value = "";
}