/* =========================================
   PART 1: VARIABEL DAN TIPE DATA
   ========================================= */

const nama = "Andra";
const jurusan = "Sistem Informasi";
const tahunMasuk = 2024;
const sedangMagang = false;

console.log(
  `Halo, saya ${nama} dari jurusan ${jurusan} angkatan ${tahunMasuk}.`,
);

// --- Operator matematika ---
const tahunSekarang = 2026;
const lamaKuliah = tahunSekarang - tahunMasuk;
console.log(`Saya sudah berkuliah selama ${lamaKuliah} tahun.`);

// --- Cek tipe data ---
console.log(typeof nama); // string
console.log(typeof tahunMasuk); // number
console.log(typeof sedangMagang); // boolean

// --- Type coercion ---
console.log("10" + 5); // "105" -> + menggabungkan teks kalau ada string
console.log("10" - 5); // 5     -> - mengubah "10" jadi angka dulu

/* =========================================
   PART 2: KONDISI (if / else)
   ========================================= */

// --- Status magang ---
if (sedangMagang) {
  console.log("Saya sedang magang.");
} else {
  console.log("Saya sedang mencari magang.");
}

// --- Tingkatan mahasiswa ---
if (lamaKuliah < 1) {
  console.log("Anda adalah mahasiswa baru.");
} else if (lamaKuliah >= 3) {
  console.log("Anda adalah mahasiswa tingkat akhir.");
} else {
  console.log("Anda adalah mahasiswa tingkat awal.");
}

/* =========================================
   PART 3: OPERATOR LOGIKA (&&, ||, !)
   ========================================= */

// && : kedua kondisi harus benar
if (lamaKuliah >= 2 && !sedangMagang) {
  console.log("Sudah kuliah 2 tahun dan belum magang, ayo cari magang!");
}

// || : salah satu kondisi benar
const hari = "Senin";

if (hari === "Sabtu" || hari === "Minggu") {
  console.log("Weekend!");
} else {
  console.log("Ayo belajar FE!");
}

/* =========================================
   PART 4: FUNCTION
   ========================================= */

// --- Function tanpa parameter ---
function sapaUmum() {
  console.log("Halo!");
}

sapaUmum();

// --- Function dengan satu parameter ---
function sapa(namaOrang) {
  console.log(`Halo, ${namaOrang}!`);
}

sapa("Andra");

// --- Function dengan dua parameter ---
function perkenalan(namaOrang, jurusanOrang) {
  console.log(`Halo, ${namaOrang} dari ${jurusanOrang}.`);
}

perkenalan("Andra", "Sistem Informasi");

// --- Arrow function dengan return otomatis ---
const berapaTahun = (sekarang, masuk) => sekarang - masuk;

console.log(berapaTahun(2026, 2024)); // 2

// --- Latihan Part 4 (kerjakan di bawah ini) ---
// 1. hitungLamaKuliah(tahunMasuk) -> return 2026 - tahunMasuk
// 2. cekTingkatan(lama) -> return teks tingkatan
// 3. console.log(cekTingkatan(hitungLamaKuliah(2024)));
// 4. tes cekTingkatan(0), cekTingkatan(2), cekTingkatan(4)

function hitungLamaKuliah(tahunMasuk) {
  return 2026 - tahunMasuk;
}

function cekTingkatan(lama) {
  if (lama <= 1) {
    return "Mahasiswa baru";
  } else if (lama >= 3) {
    return "Mahasiswa akhir";
  } else {
    return "Mahasiswa tingkat awal";
  }
}

console.log(cekTingkatan(hitungLamaKuliah(2024)));
console.log(cekTingkatan(3));

const skills = ["HTML", "CSS", "Git", "BurpSuite", "WireShark"];

console.log(skills[0]);
console.log(skills[skills.length - 1]);

skills.push("JavaScript");
console.log(skills);

for (const skill of skills) {
  console.log(`Skill: ${skills}`);
}

console.log(`Skills: ${skills[0]}`);

if (skills.includes("React")) {
  console.log("Anda bisa React");
} else {
  console.log("Anda tidak bisa React");
}

const proyek = {
  judul: "Access Up",
  tahun: 2025,
  role: "PL",
  peserta: 100,
  selesai: true,
};

console.log(proyek.judul, proyek.role);

console.log(`${proyek.judul} ${proyek.tahun} sebagai ${proyek.role}`);

proyek.peserta = 120;
proyek.lokasi = "Online";
console.log(proyek);

const profil = {
  nama: "Andra",
  jurusan: "Sistem Informasi",
  tahunMasuk: 2024,
  skills: skills,
};

console.log(`Halo, nama saya ${profil.nama}`);
console.log(`Saya memiliki skill ${profil.skills[0]}`);

const organisasi = [
  { nama: "TSA Brawijaya", posisi: "Vice President", tahun: 2026 },
  { nama: "MW Brawijaya", posisi: "Staff", tahun: 2026 },
  { nama: "POROS FILKOM", posisi: "Staff", tahun: 2026 },
];

for (const org of organisasi) {
  console.log(`${org.nama} ${org.tahun} - ${org.posisi}`);
}

const daftarProyek = [
  { nama: "Benchmarking", peran: "Project Leader", peserta: 85 },
  { nama: "AU", peran: "Project Leader", peserta: 100 },
  { nama: "Company Visit", peran: "Steering Committee", peserta: 50 },
];

const proyekBesar = daftarProyek.filter((proyek) => proyek.peserta >= 80);
console.log(proyekBesar);

const accessUp = daftarProyek.find((proyek) => proyek.nama === "AU");
console.log(accessUp);
