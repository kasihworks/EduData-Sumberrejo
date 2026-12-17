// ======================================
// IDENTITAS PENYUSUN
// ======================================

const IDENTITAS_PENYUSUN = {
  nama: "Kasih Fitri Almaghfiroh",
  nim: "26101008",
  prodi: "Informatika",
  instansi: "STTM AR. Fachruddin"
};

// ======================================
// DATA SEKOLAH EDUDATA SUMBERREJO
// ======================================

const DATA_SEKOLAH = [
  {
    nama: "SMAN 1 Sumberrejo",
    jenjang: "SMA",
    status: "Negeri",
    npsn: "20541242",
    alamat: "Jl. Raya Sumberrejo",
    desa: "Talun",
    akreditasi: "A",
    laki: 442,
    perempuan: 634,
    guru: 62,
    jurusan: "-",
    jalur: "Reguler"
  },
  {
    nama: "SMAS Muhammadiyah 2 Sumberrejo",
    jenjang: "SMA",
    status: "Swasta",
    npsn: "20541224",
    alamat: "Sumberrejo",
    desa: "Sumberrejo",
    akreditasi: "B",
    laki: 164,
    perempuan: 152,
    guru: 24,
    jurusan: "IPA, IPS",
    jalur: "Reguler"
  },
  {
    nama: "SMAS PGRI Sumberrejo",
    jenjang: "SMA",
    status: "Swasta",
    npsn: "20541253",
    alamat: "Talun",
    desa: "Talun",
    akreditasi: "B",
    laki: 46,
    perempuan: 38,
    guru: 13,
    jurusan: "IPA, IPS",
    jalur: "Reguler"
  },
  {
    nama: "SMKS Muhammadiyah 1 Sumberrejo",
    jenjang: "SMK",
    status: "Swasta",
    npsn: "20541256",
    alamat: "Sumberrejo",
    desa: "Sumberrejo",
    akreditasi: "A",
    laki: 518,
    perempuan: 224,
    guru: 48,
    jurusan: "Teknik, Bisnis",
    jalur: "Reguler"
  },
  {
    nama: "SMKS Muhammadiyah 2 Sumberrejo",
    jenjang: "SMK",
    status: "Swasta",
    npsn: "20504435",
    alamat: "Sumberrejo",
    desa: "Sumberrejo",
    akreditasi: "B",
    laki: 94,
    perempuan: 248,
    guru: 28,
    jurusan: "Teknik, Bisnis",
    jalur: "Reguler"
  },
  {
    nama: "SMKS Attanwir",
    jenjang: "SMK",
    status: "Swasta",
    npsn: "20553975",
    alamat: "Talun",
    desa: "Talun",
    akreditasi: "B",
    laki: 265,
    perempuan: 112,
    guru: 27,
    jurusan: "Teknik, Bisnis",
    jalur: "Reguler"
  },
  {
    nama: "SMKS Sabilul Muttaqin",
    jenjang: "SMK",
    status: "Swasta",
    npsn: "20577762",
    alamat: "Margoagung",
    desa: "Margoagung",
    akreditasi: "B",
    laki: 88,
    perempuan: 76,
    guru: 16,
    jurusan: "Teknik, Bisnis",
    jalur: "Reguler"
  },
  {
    nama: "MA Islamiyah Attanwir",
    jenjang: "MA",
    status: "Swasta",
    npsn: "20580132",
    alamat: "Talun",
    desa: "Talun",
    akreditasi: "A",
    laki: 545,
    perempuan: 685,
    guru: 74,
    jurusan: "IPA, IPS, Keagamaan",
    jalur: "Reguler"
  },
  {
    nama: "MA Islamiyah Banjarjo",
    jenjang: "MA",
    status: "Swasta",
    npsn: "20584154",
    alamat: "Banjarjo",
    desa: "Banjarjo",
    akreditasi: "A",
    laki: 112,
    perempuan: 134,
    guru: 22,
    jurusan: "IPA, IPS",
    jalur: "Reguler"
  },
  {
    nama: "MA Sabilul Muttaqin",
    jenjang: "MA",
    status: "Swasta",
    npsn: "20580146",
    alamat: "Margoagung",
    desa: "Margoagung",
    akreditasi: "A",
    laki: 138,
    perempuan: 162,
    guru: 25,
    jurusan: "IPA, IPS",
    jalur: "Reguler"
  },
  {
    nama: "MA Muhammadiyah 1 Sumberrejo",
    jenjang: "MA",
    status: "Swasta",
    npsn: "20580142",
    alamat: "Sumberrejo",
    desa: "Sumberrejo",
    akreditasi: "B",
    laki: 68,
    perempuan: 74,
    guru: 18,
    jurusan: "IPA, IPS",
    jalur: "Reguler"
  },
  {
    nama: "MA Darussalam Kedungrejo",
    jenjang: "MA",
    status: "Swasta",
    npsn: "20584150",
    alamat: "Kedungrejo",
    desa: "Kedungrejo",
    akreditasi: "B",
    laki: 52,
    perempuan: 58,
    guru: 15,
    jurusan: "IPA, IPS",
    jalur: "Reguler"
  },
  {
    nama: "MA Darussalam Deru",
    jenjang: "MA",
    status: "Swasta",
    npsn: "20584151",
    alamat: "Deru",
    desa: "Deru",
    akreditasi: "B",
    laki: 44,
    perempuan: 49,
    guru: 14,
    jurusan: "IPA, IPS",
    jalur: "Reguler"
  },
  {
    nama: "MA Wali Songo",
    jenjang: "MA",
    status: "Swasta",
    npsn: "20580150",
    alamat: "Wotan",
    desa: "Wotan",
    akreditasi: "C",
    laki: 24,
    perempuan: 22,
    guru: 11,
    jurusan: "IPA, IPS",
    jalur: "Reguler"
  }
];

// ======================================
// FUNGSI DASAR
// ======================================

const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];

const fmt = angka =>
  Number(angka).toLocaleString("id-ID");

const totalSiswa = DATA_SEKOLAH.reduce(
  (total, sekolah) => total + sekolah.laki + sekolah.perempuan,
  0
);

const totalLaki = DATA_SEKOLAH.reduce(
  (total, sekolah) => total + sekolah.laki,
  0
);

const totalPerempuan = DATA_SEKOLAH.reduce(
  (total, sekolah) => total + sekolah.perempuan,
  0
);

const totalGuru = DATA_SEKOLAH.reduce(
  (total, sekolah) => total + sekolah.guru,
  0
);

// ======================================
// TAMPILKAN IDENTITAS PENYUSUN
// ======================================

function renderPenyusun() {
  const footerAuthor = $("#footerAuthor");
  if (footerAuthor) {
    footerAuthor.textContent = `Disusun oleh: ${IDENTITAS_PENYUSUN.nama} (${IDENTITAS_PENYUSUN.nim}) · Prodi ${IDENTITAS_PENYUSUN.prodi} - ${IDENTITAS_PENYUSUN.instansi}`;
  }

  const sidebarName = $("#sidebarAuthorName");
  const sidebarInfo = $("#sidebarAuthorInfo");
  if (sidebarName && sidebarInfo) {
    sidebarName.textContent = IDENTITAS_PENYUSUN.nama;
    sidebarInfo.textContent = `${IDENTITAS_PENYUSUN.nim} · ${IDENTITAS_PENYUSUN.prodi}`;
  }

  const authorContainer = $("#authorProfileList");
  if (authorContainer) {
    authorContainer.innerHTML = `
      <div><span>Nama Penyusun</span><strong>${IDENTITAS_PENYUSUN.nama}</strong></div>
      <div><span>NIM</span><strong>${IDENTITAS_PENYUSUN.nim}</strong></div>
      <div><span>Program Studi</span><strong>${IDENTITAS_PENYUSUN.prodi}</strong></div>
      <div><span>Instansi</span><strong>${IDENTITAS_PENYUSUN.instansi}</strong></div>
    `;
  }
}

// ======================================
// NAVIGASI HALAMAN
// ======================================

function navigate(page) {
  $$(".page").forEach(halaman => {
    halaman.classList.toggle(
      "active",
      halaman.id === `page-${page}`
    );
  });

  $$(".nav-link").forEach(tombol => {
    tombol.classList.toggle(
      "active",
      tombol.dataset.page === page
    );
  });

  const active = $(`.nav-link[data-page="${page}"]`);

  $("#crumb").textContent = active
    ? active.textContent.trim()
    : "Beranda";

  $("#sidebar").classList.remove("open");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

$$("[data-page]").forEach(tombol => {
  tombol.addEventListener("click", event => {
    event.preventDefault();
    navigate(tombol.dataset.page);
  });
});

$$("[data-goto]").forEach(tombol => {
  tombol.addEventListener("click", () => {
    navigate(tombol.dataset.goto);
  });
});

// ======================================
// MENU MOBILE
// ======================================

$("#mobileMenu").addEventListener("click", () => {
  $("#sidebar").classList.toggle("open");
});

// ======================================
// DARK MODE
// ======================================

$("#themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("dark");

  $("#themeToggle").textContent =
    document.body.classList.contains("dark")
      ? "☾"
      : "☼";
});

// ======================================
// GRAFIK DAN STATISTIK
// ======================================

function renderChart() {
  const jumlahJenjang = ["SMA", "SMK", "MA"].map(jenjang => ({
    jenjang,
    jumlah: DATA_SEKOLAH.filter(
      sekolah => sekolah.jenjang === jenjang
    ).length
  }));

  $("#levelChart").innerHTML = jumlahJenjang.map(item => `
    <div class="hbar-row">
      <span>${item.jenjang}</span>
      <div class="hbar-track">
        <i style="width:${item.jumlah / DATA_SEKOLAH.length * 100}%"></i>
      </div>
      <b>${item.jumlah}</b>
    </div>
  `).join("");

  const persenLaki = totalLaki / totalSiswa * 100;

  $("#genderDonut").style.background = `
    conic-gradient(
      #247d6c 0 ${persenLaki}%,
      #e7bb58 ${persenLaki}% 100%
    )
  `;
}

// ======================================
// TABEL DATA SEKOLAH
// ======================================

function renderSchools() {
  const kataKunci = $("#schoolSearch").value
    .toLowerCase()
    .trim();

  const jenjang = $("#levelFilter").value;
  const akreditasi = $("#accreditationFilter").value;

  const rows = DATA_SEKOLAH
    .map((sekolah, index) => ({
      ...sekolah,
      index,
      total: sekolah.laki + sekolah.perempuan
    }))
    .filter(sekolah => {
      const cocokKataKunci =
        !kataKunci ||
        [
          sekolah.nama,
          sekolah.npsn,
          sekolah.desa,
          sekolah.alamat
        ].some(nilai =>
          String(nilai).toLowerCase().includes(kataKunci)
        );

      const cocokJenjang =
        !jenjang || sekolah.jenjang === jenjang;

      const cocokAkreditasi =
        !akreditasi || sekolah.akreditasi === akreditasi;

      return (
        cocokKataKunci &&
        cocokJenjang &&
        cocokAkreditasi
      );
    });

  $("#resultCount").textContent =
    `Menampilkan ${rows.length} dari ${DATA_SEKOLAH.length} sekolah`;

  $("#emptyState").hidden = rows.length !== 0;

  $("#schoolTable").innerHTML = rows.map(sekolah => `
    <tr>
      <td>
        <strong>${sekolah.nama}</strong>
        <small>NPSN: ${sekolah.npsn}</small>
      </td>
      <td><span class="level-tag">${sekolah.jenjang}</span></td>
      <td><span class="status-tag">${sekolah.status}</span></td>
      <td>${sekolah.desa}</td>
      <td>
        <span class="accreditation-badge acc-tag">
          ${sekolah.akreditasi}
        </span>
      </td>
      <td><b>${fmt(sekolah.total)}</b></td>
      <td>
        <button class="detail-button" data-detail="${sekolah.index}">
          Detail ↗
        </button>
      </td>
    </tr>
  `).join("");

  $$("#schoolTable [data-detail]").forEach(tombol => {
    tombol.addEventListener("click", () => {
      showDetail(Number(tombol.dataset.detail));
    });
  });
}

// ======================================
// PENCARIAN DAN FILTER
// ======================================

$("#schoolSearch").addEventListener(
  "input",
  renderSchools
);

$("#levelFilter").addEventListener(
  "change",
  renderSchools
);

$("#accreditationFilter").addEventListener(
  "change",
  renderSchools
);

$("#resetFilters").addEventListener("click", () => {
  $("#schoolSearch").value = "";
  $("#levelFilter").value = "";
  $("#accreditationFilter").value = "";

  renderSchools();
});

// ======================================
// DETAIL SEKOLAH
// ======================================

function showDetail(index) {
  const sekolah = DATA_SEKOLAH[index];

  const total =
    sekolah.laki + sekolah.perempuan;

  $("#modalTitle").textContent = sekolah.nama;

  $("#modalSubtitle").textContent =
    `${sekolah.jenjang} · ${sekolah.status} · NPSN ${sekolah.npsn}`;

  $("#modalAcc").textContent =
    `Akreditasi ${sekolah.akreditasi}`;

  $("#modalStudents").textContent = fmt(total);
  $("#modalTeachers").textContent = fmt(sekolah.guru);

  const detail = [
    ["Alamat", sekolah.alamat],
    ["Desa/Kelurahan", sekolah.desa],
    ["Jenjang", sekolah.jenjang],
    ["Status sekolah", sekolah.status],
    ["Akreditasi", sekolah.akreditasi],
    ["Siswa laki-laki", fmt(sekolah.laki)],
    ["Siswa perempuan", fmt(sekolah.perempuan)],
    ["Program/jurusan", sekolah.jurusan],
    ["Jalur penerimaan", sekolah.jalur]
  ];

  $("#modalDetails").innerHTML = detail.map(item => `
    <div class="detail-row">
      <span>${item[0]}</span>
      <b>${item[1]}</b>
    </div>
  `).join("");

  $("#detailModal").hidden = false;
}

function closeModal() {
  $("#detailModal").hidden = true;
}

$("#closeModal").addEventListener("click", closeModal);

$("#closeModalBottom").addEventListener(
  "click",
  closeModal
);

$("#detailModal").addEventListener("click", event => {
  if (event.target.id === "detailModal") {
    closeModal();
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeModal();
  }
});

// ======================================
// EKSPOR DATA KE CSV
// ======================================

function csvEscape(nilai) {
  return `"${String(nilai ?? "").replace(/"/g, '""')}"`;
}

function downloadCSV(namaFile, header, rows) {
  const isi = "\uFEFF" + [
    header,
    ...rows
  ].map(baris =>
    baris.map(csvEscape).join(";")
  ).join("\r\n");

  const blob = new Blob(
    [isi],
    { type: "text/csv;charset=utf-8;" }
  );

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");

  link.href = url;
  link.download = namaFile;

  document.body.appendChild(link);
  link.click();
  link.remove();

  URL.revokeObjectURL(url);
}

// ======================================
// EKSPOR DATA SEKOLAH
// ======================================

const schoolHeaders = [
  "Nama Sekolah",
  "NPSN",
  "Jenjang",
  "Status",
  "Alamat",
  "Desa",
  "Akreditasi",
  "Siswa Laki-laki",
  "Siswa Perempuan",
  "Total Siswa",
  "Jumlah Guru",
  "Program/Jurusan",
  "Jalur Penerimaan"
];

function exportSchools() {
  const rows = DATA_SEKOLAH.map(sekolah => [
    sekolah.nama,
    sekolah.npsn,
    sekolah.jenjang,
    sekolah.status,
    sekolah.alamat,
    sekolah.desa,
    sekolah.akreditasi,
    sekolah.laki,
    sekolah.perempuan,
    sekolah.laki + sekolah.perempuan,
    sekolah.guru,
    sekolah.jurusan,
    sekolah.jalur
  ]);

  downloadCSV(
    "data-sekolah-edudata.csv",
    schoolHeaders,
    rows
  );
}

// ======================================
// EKSPOR RINGKASAN STATISTIK
// ======================================

function exportSummary() {
  const jumlahSMA = DATA_SEKOLAH.filter(
    sekolah => sekolah.jenjang === "SMA"
  ).length;

  const jumlahSMK = DATA_SEKOLAH.filter(
    sekolah => sekolah.jenjang === "SMK"
  ).length;

  const jumlahMA = DATA_SEKOLAH.filter(
    sekolah => sekolah.jenjang === "MA"
  ).length;

  const jumlahA = DATA_SEKOLAH.filter(
    sekolah => sekolah.akreditasi === "A"
  ).length;

  const jumlahB = DATA_SEKOLAH.filter(
    sekolah => sekolah.akreditasi === "B"
  ).length;

  const jumlahC = DATA_SEKOLAH.filter(
    sekolah => sekolah.akreditasi === "C"
  ).length;

  const rows = [
    ["Total sekolah", DATA_SEKOLAH.length],
    ["Total siswa", totalSiswa],
    ["Siswa laki-laki", totalLaki],
    ["Siswa perempuan", totalPerempuan],
    ["Total guru", totalGuru],
    ["Sekolah SMA", jumlahSMA],
    ["Sekolah SMK", jumlahSMK],
    ["Sekolah MA", jumlahMA],
    ["Akreditasi A", jumlahA],
    ["Akreditasi B", jumlahB],
    ["Akreditasi C", jumlahC]
  ];

  downloadCSV(
    "ringkasan-statistik-edudata.csv",
    ["Indikator", "Jumlah"],
    rows
  );
}

// ======================================
// TOMBOL UNDUHAN
// ======================================

$("#exportSchools").addEventListener(
  "click",
  exportSchools
);

$("#reportSchools").addEventListener(
  "click",
  exportSchools
);

$("#downloadSummary").addEventListener(
  "click",
  exportSummary
);

$("#reportSummary").addEventListener(
  "click",
  exportSummary
);

// ======================================
// FORMULIR KONTAK
// ======================================

$("#contactForm").addEventListener("submit", event => {
  event.preventDefault();

  const nama = $("#contactName").value;

  $("#formFeedback").textContent =
    `Terima kasih, ${nama}. Pesan simulasi berhasil dicatat di halaman ini.`;

  event.target.reset();
});

// ======================================
// TANGGAL OTOMATIS
// ======================================

$("#todayText").textContent =
  new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(new Date());

// ======================================
// JALANKAN APLIKASI
// ======================================

renderPenyusun();
renderChart();
renderSchools();
```[cite: 1]

---

### `index.html`
```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>EduData Sumberrejo | Portal Data Pendidikan</title>

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet">

  <link rel="stylesheet" href="style.css">
</head>
<body>

<div class="app-shell">

  <aside class="sidebar" id="sidebar">
    <a class="brand" href="#" data-page="beranda">
      <span class="brand-mark">E<span>D</span></span>
      <span class="brand-copy">
        <strong>EduData</strong>
        <small>SUMBERREJO</small>
      </span>
    </a>

    <div class="side-label">MENU UTAMA</div>

    <nav class="navigation">
      <button class="nav-link active" data-page="beranda">
        <span class="nav-icon">⌂</span>Beranda
      </button>
      <button class="nav-link" data-page="profil">
        <span class="nav-icon">▤</span>Profil Platform
      </button>
      <button class="nav-link" data-page="dashboard">
        <span class="nav-icon">▦</span>Dashboard Statistik
      </button>
      <button class="nav-link" data-page="sekolah">
        <span class="nav-icon">⌂</span>Data Sekolah
      </button>
      <button class="nav-link" data-page="laporan">
        <span class="nav-icon">▥</span>Laporan & Unduhan
      </button>
    </nav>

    <div class="side-label side-label-lower">LAINNYA</div>

    <nav class="navigation">
      <button class="nav-link" data-page="kontak">
        <span class="nav-icon">✉</span>Kontak & Bantuan
      </button>
    </nav>

    <div class="sidebar-bottom">
      <div class="sidebar-note">
        <span class="note-spark">✦</span>
        <strong>Data pendidikan lebih mudah dipahami.</strong>
        <p>Informasi sekolah dalam satu tampilan.</p>
      </div>

      <div class="user-mini" data-goto="profil" style="cursor: pointer;" title="Lihat Profil Penyusun">
        <div class="avatar">KF</div>
        <div>
          <strong id="sidebarAuthorName">Kasih Fitri Almaghfiroh</strong>
          <small id="sidebarAuthorInfo">26101008 · Informatika</small>
        </div>
        <span class="user-dots">•••</span>
      </div>
    </div>
  </aside>

  <main class="main-area">

    <header class="topbar">
      <div class="topbar-left">
        <button class="icon-button mobile-menu" id="mobileMenu">☰</button>
        <div>
          <div class="breadcrumb">
            Portal Pendidikan <span>/</span> <b id="crumb">Beranda</b>
          </div>
          <div class="top-date" id="todayText">Ringkasan data pendidikan</div>
        </div>
      </div>

      <div class="topbar-actions">
        <div class="data-status"><i></i> Dataset lokal aktif</div>
        <button class="icon-button" id="themeToggle">☼</button>
        <div class="top-avatar">KF</div>
      </div>
    </header>

    <!-- BERANDA -->
    <section class="page active" id="page-beranda">

      <div class="welcome-row">
        <div>
          <div class="eyebrow">
            <span></span> PORTAL INFORMASI PENDIDIKAN
          </div>
          <h1>Selamat datang di <em>EduData.</em></h1>
          <p class="lead">
            Kenali data sekolah, lihat perkembangan statistik, dan temukan
            informasi pendidikan di wilayah Sumberrejo.
          </p>
        </div>

        <div class="welcome-art">
          <div class="art-circle circle-one"></div>
          <div class="art-circle circle-two"></div>
          <div class="art-book">▤</div>
          <span class="art-star star-a">✦</span>
          <span class="art-star star-b">✧</span>
          <div class="art-caption">EDUCATION<br><b>INSIGHTS</b></div>
        </div>
      </div>

      <div class="quick-stats">
        <article class="stat-card">
          <div class="stat-top">
            <span>Total Sekolah</span>
            <span class="stat-icon mint">⌂</span>
          </div>
          <strong class="counter">14</strong>
          <small><b>14 sekolah</b> terdata</small>
        </article>

        <article class="stat-card">
          <div class="stat-top">
            <span>Total Peserta Didik</span>
            <span class="stat-icon blue">♙</span>
          </div>
          <strong class="counter">5.268</strong>
          <small><b>2.600 laki-laki</b> · 2.668 perempuan</small>
        </article>

        <article class="stat-card">
          <div class="stat-top">
            <span>Total Tenaga Pendidik</span>
            <span class="stat-icon gold">♧</span>
          </div>
          <strong class="counter">397</strong>
          <small>Jumlah guru dari seluruh sekolah</small>
        </article>

        <article class="stat-card">
          <div class="stat-top">
            <span>Akreditasi A</span>
            <span class="stat-icon violet">✧</span>
          </div>
          <strong class="counter">5</strong>
          <small>Sekolah dengan akreditasi A</small>
        </article>
      </div>

      <div class="content-grid home-grid">
        <article class="panel chart-panel">
          <div class="panel-heading">
            <div>
              <span class="eyebrow">GAMBARAN UMUM</span>
              <h2>Komposisi peserta didik</h2>
              <p>Perbandingan jumlah siswa berdasarkan jenis kelamin.</p>
            </div>
            <span class="pill">Data tersedia</span>
          </div>

          <div class="gender-chart-wrap">
            <div class="donut" id="genderDonut">
              <div class="donut-center">
                <strong>5.268</strong>
                <small>Peserta didik</small>
              </div>
            </div>

            <div class="legend">
              <div>
                <i class="legend-dot male"></i>
                <span>Laki-laki</span>
                <b>2.600</b>
                <small>49,4%</small>
              </div>
              <div>
                <i class="legend-dot female"></i>
                <span>Perempuan</span>
                <b>2.668</b>
                <small>50,6%</small>
              </div>
            </div>
          </div>
        </article>

        <article class="panel level-panel">
          <div class="panel-heading">
            <div>
              <span class="eyebrow">JENJANG PENDIDIKAN</span>
              <h2>Sebaran sekolah</h2>
              <p>Jumlah sekolah menurut jenjang.</p>
            </div>
          </div>

          <div class="level-bars">
            <div class="level-row">
              <div><span>SMA</span><b>3 sekolah</b></div>
              <div class="bar-track"><i style="width:21.4%"></i></div>
            </div>
            <div class="level-row">
              <div><span>SMK</span><b>4 sekolah</b></div>
              <div class="bar-track"><i style="width:28.6%"></i></div>
            </div>
            <div class="level-row">
              <div><span>MA</span><b>7 sekolah</b></div>
              <div class="bar-track"><i style="width:50%"></i></div>
            </div>
          </div>

          <button class="text-link" data-goto="dashboard">
            Lihat analisis lengkap →
          </button>
        </article>
      </div>

      <div class="section-heading">
        <div>
          <span class="eyebrow">JELAJAHI DATA</span>
          <h2>Informasi dalam satu tempat</h2>
        </div>
        <button class="text-link" data-goto="sekolah">Lihat semua sekolah →</button>
      </div>

      <div class="feature-grid">
        <button class="feature-card" data-goto="sekolah">
          <span class="feature-icon mint">⌂</span>
          <strong>Direktori Sekolah</strong>
          <p>Temukan sekolah berdasarkan nama, jenjang, desa, atau akreditasi.</p>
          <span class="feature-arrow">↗</span>
        </button>

        <button class="feature-card" data-goto="dashboard">
          <span class="feature-icon blue">▥</span>
          <strong>Statistik Pendidikan</strong>
          <p>Pahami ringkasan jumlah peserta didik dan tenaga pendidik.</p>
          <span class="feature-arrow">↗</span>
        </button>

        <button class="feature-card" data-goto="laporan">
          <span class="feature-icon gold">⇩</span>
          <strong>Unduh Laporan</strong>
          <p>Ekspor daftar sekolah dan rekap data untuk kebutuhan tugas.</p>
          <span class="feature-arrow">↗</span>
        </button>
      </div>

      <div class="footnote">
        EduData Sumberrejo merupakan proyek pengolahan dan penyajian data
        pendidikan, bukan situs resmi instansi pemerintah.
      </div>
    </section>

    <!-- COMPANY PROFILE -->
    <section class="page" id="page-profil">

      <div class="company-cover">
        <div class="company-cover-content">
          <span class="company-label">COMPANY PROFILE</span>
          <h1>Mengenal <em>EduData Sumberrejo</em></h1>
          <p>
            Platform informasi pendidikan yang menghadirkan data sekolah
            secara terstruktur, informatif, dan mudah diakses.
          </p>
          <div class="company-cover-buttons">
            <button class="company-btn" data-goto="sekolah">
              Jelajahi Data Sekolah →
            </button>
            <button class="company-btn-outline" data-goto="kontak">
              Hubungi Kami
            </button>
          </div>
        </div>

        <div class="company-cover-logo">
          <div class="company-logo-circle">
            <strong>ED</strong><span>+</span>
          </div>
          <small>EDUCATION DATA PLATFORM</small>
        </div>

        <div class="company-decoration decoration-one"></div>
        <div class="company-decoration decoration-two"></div>
      </div>

      <div class="company-identity">
        <div>
          <span class="eyebrow">IDENTITAS PLATFORM</span>
          <h2>Profil Singkat</h2>
          <p>
            EduData Sumberrejo adalah platform digital berbasis web yang
            dikembangkan sebagai media pengelolaan dan penyajian informasi
            pendidikan di wilayah Sumberrejo.
          </p>
        </div>

        <div class="identity-list">
          <div><span>Nama Platform</span><strong>EduData Sumberrejo</strong></div>
          <div><span>Bidang</span><strong>Teknologi Informasi Pendidikan</strong></div>
          <div><span>Jenis Platform</span><strong>Portal Informasi Berbasis Web</strong></div>
          <div><span>Wilayah Data</span><strong>Sumberrejo</strong></div>
          <div><span>Fokus Utama</span><strong>Data Sekolah dan Statistik Pendidikan</strong></div>
        </div>
      </div>

      <div class="company-identity">
        <div>
          <span class="eyebrow">IDENTITAS PENYUSUN</span>
          <h2>Profil Pengembang</h2>
          <p>
            Aplikasi web EduData Sumberrejo ini disusun dan dikembangkan sebagai
            bagian dari tugas akademik pada program studi Informatika.
          </p>
        </div>

        <div class="identity-list" id="authorProfileList"></div>
      </div>

      <div class="company-about">
        <div class="company-about-visual">
          <div class="about-visual-card">
            <span class="about-icon">▤</span>
            <strong>Education</strong>
            <strong>Information</strong>
            <small>DATA • TECHNOLOGY • INSIGHT</small>
          </div>
          <div class="about-floating">EDU DATA</div>
        </div>

        <div class="company-about-text">
          <span class="eyebrow">ABOUT US</span>
          <h2>Informasi pendidikan dalam satu platform.</h2>
          <p>
            Perkembangan teknologi memberikan peluang untuk mengelola
            informasi secara lebih efektif. EduData Sumberrejo hadir sebagai
            proyek pengembangan website yang membantu menyusun data sekolah
            ke dalam tampilan digital.
          </p>
          <p>
            Melalui platform ini, pengguna dapat melihat profil sekolah,
            mengetahui jumlah peserta didik, melihat data tenaga pendidik,
            serta memahami ringkasan statistik pendidikan.
          </p>
          <p>
            Kami berupaya menghadirkan informasi yang lebih rapi, mudah
            dipahami, dan bermanfaat untuk kebutuhan pembelajaran maupun
            pengenalan data pendidikan.
          </p>
        </div>
      </div>

      <div class="company-section-heading">
        <span class="eyebrow">OUR DIRECTION</span>
        <h2>Visi dan Misi</h2>
        <p>Landasan tujuan dalam pengembangan EduData Sumberrejo.</p>
      </div>

      <div class="company-vision-grid">
        <article class="company-vision-card vision-main">
          <span class="vision-number">01 / VISI</span>
          <div class="vision-symbol">◎</div>
          <h3>Menjadi platform informasi pendidikan yang informatif dan mudah diakses.</h3>
          <p>
            Menghadirkan penyajian data pendidikan yang terstruktur,
            transparan, dan mudah dipahami melalui pemanfaatan teknologi digital.
          </p>
        </article>

        <article class="company-vision-card">
          <span class="vision-number">02 / MISI</span>
          <div class="vision-symbol">✦</div>
          <h3>Mengembangkan pengelolaan informasi pendidikan.</h3>
          <ul>
            <li>Menyusun informasi sekolah dalam satu platform.</li>
            <li>Mempermudah pencarian profil sekolah.</li>
            <li>Menyajikan statistik peserta didik dan guru.</li>
            <li>Mendukung pemanfaatan teknologi informasi.</li>
            <li>Menyediakan ringkasan data untuk kebutuhan analisis.</li>
          </ul>
        </article>
      </div>

      <div class="company-section-heading">
        <span class="eyebrow">WHAT WE PROVIDE</span>
        <h2>Layanan Platform</h2>
        <p>Fitur informasi yang tersedia di dalam EduData Sumberrejo.</p>
      </div>

      <div class="company-service-grid">
        <article class="company-service-card">
          <div class="service-icon">⌂</div>
          <h3>Direktori Sekolah</h3>
          <p>Informasi nama sekolah, jenjang, status, NPSN, desa, dan akreditasi.</p>
        </article>

        <article class="company-service-card">
          <div class="service-icon">▦</div>
          <h3>Dashboard Statistik</h3>
          <p>Ringkasan jumlah sekolah, peserta didik, dan tenaga pendidik.</p>
        </article>

        <article class="company-service-card">
          <div class="service-icon">◉</div>
          <h3>Analisis Data</h3>
          <p>Informasi jumlah peserta didik berdasarkan jenis kelamin dan jenjang.</p>
        </article>

        <article class="company-service-card">
          <div class="service-icon">⇩</div>
          <h3>Laporan Data</h3>
          <p>Fasilitas ekspor data sekolah dan ringkasan statistik dalam format CSV.</p>
        </article>
      </div>

      <div class="company-section-heading">
        <span class="eyebrow">OUR VALUES</span>
        <h2>Nilai dan Keunggulan</h2>
        <p>Prinsip yang menjadi dasar pengembangan platform.</p>
      </div>

      <div class="company-values">
        <div><span>01</span><strong>Terstruktur</strong><p>Data disusun berdasarkan kategori yang jelas.</p></div>
        <div><span>02</span><strong>Informatif</strong><p>Informasi disajikan secara ringkas dan mudah dibaca.</p></div>
        <div><span>03</span><strong>Praktis</strong><p>Pengguna dapat mencari informasi melalui satu platform.</p></div>
        <div><span>04</span><strong>Digital</strong><p>Memanfaatkan teknologi web untuk penyajian data.</p></div>
      </div>

      <div class="company-data-banner">
        <div>
          <span class="eyebrow">EDUDATA IN NUMBERS</span>
          <h2>Gambaran data pendidikan</h2>
          <p>Ringkasan dataset yang saat ini ditampilkan pada platform.</p>
        </div>
        <div class="company-data-numbers">
          <div><strong>14</strong><span>Sekolah</span></div>
          <div><strong>5.268</strong><span>Peserta Didik</span></div>
          <div><strong>397</strong><span>Tenaga Pendidik</span></div>
        </div>
      </div>

      <div class="company-closing">
        <span class="eyebrow">LET'S EXPLORE EDUCATION DATA</span>
        <h2>Data yang tertata, informasi yang lebih bermakna.</h2>
        <p>
          EduData Sumberrejo menjadi langkah pemanfaatan teknologi digital
          untuk mengenal dan memahami informasi pendidikan dengan lebih mudah.
        </p>
        <button class="company-btn" data-goto="sekolah">
          Mulai Jelajahi Platform →
        </button>
      </div>

      <div class="company-disclaimer">
        EduData Sumberrejo merupakan proyek pengembangan platform informasi
        pendidikan. Platform ini bukan lembaga pemerintah dan bukan situs
        resmi sekolah atau instansi pendidikan.
      </div>
    </section>

    <!-- DASHBOARD -->
    <section class="page" id="page-dashboard">
      <div class="page-heading">
        <div>
          <span class="eyebrow">DATA AT A GLANCE</span>
          <h1>Dashboard <em>Statistik</em></h1>
          <p class="lead">Ringkasan dan perbandingan data pendidikan dari 14 sekolah.</p>
        </div>
        <button class="primary-button" id="downloadSummary">⇩ Unduh ringkasan</button>
      </div>

      <div class="quick-stats compact-stats">
        <article class="stat-card">
          <div class="stat-top"><span>Sekolah</span><span class="stat-icon mint">⌂</span></div>
          <strong>14</strong><small>Seluruh jenjang</small>
        </article>
        <article class="stat-card">
          <div class="stat-top"><span>Peserta didik</span><span class="stat-icon blue">♙</span></div>
          <strong>5.268</strong><small>Total siswa</small>
        </article>
        <article class="stat-card">
          <div class="stat-top"><span>Guru</span><span class="stat-icon gold">♧</span></div>
          <strong>397</strong><small>Total tenaga pendidik</small>
        </article>
        <article class="stat-card">
          <div class="stat-top"><span>Rata-rata siswa</span><span class="stat-icon violet">⌁</span></div>
          <strong>376</strong><small>Siswa per sekolah</small>
        </article>
      </div>

      <div class="content-grid dashboard-grid">
        <article class="panel">
          <div class="panel-heading">
            <div>
              <span class="eyebrow">JENJANG</span>
              <h2>Jumlah sekolah per jenjang</h2>
              <p>Distribusi SMA, SMK, dan MA.</p>
            </div>
          </div>
          <div id="levelChart" class="horizontal-chart"></div>
        </article>

        <article class="panel">
          <div class="panel-heading">
            <div>
              <span class="eyebrow">AKREDITASI</span>
              <h2>Status akreditasi</h2>
              <p>Komposisi berdasarkan data yang tersedia.</p>
            </div>
          </div>
          <div class="accreditation-summary">
            <div class="accreditation-number"><strong>14</strong><span>Sekolah</span></div>
            <div class="accreditation-list">
              <div><i class="acc-a"></i><span>Akreditasi A</span><b>5</b></div>
              <div><i class="acc-b"></i><span>Akreditasi B</span><b>8</b></div>
              <div><i class="acc-c"></i><span>Akreditasi C</span><b>1</b></div>
            </div>
          </div>
        </article>

        <article class="panel wide-panel">
          <div class="panel-heading">
            <div>
              <span class="eyebrow">KOMPOSISI PESERTA DIDIK</span>
              <h2>Jumlah siswa laki-laki dan perempuan</h2>
              <p>Perbandingan keseluruhan peserta didik.</p>
            </div>
          </div>
          <div class="comparison">
            <div class="comparison-item">
              <div class="comparison-label"><span>Laki-laki</span><b>2.600</b></div>
              <div class="bar-track tall"><i class="male-fill" style="width:49.4%"></i></div>
            </div>
            <div class="comparison-item">
              <div class="comparison-label"><span>Perempuan</span><b>2.668</b></div>
              <div class="bar-track tall"><i class="female-fill" style="width:50.6%"></i></div>
            </div>
          </div>
        </article>
      </div>

      <div class="footnote">
        Statistik dihitung dari dataset yang dimasukkan ke dalam aplikasi.
        Periksa kembali dengan file sumber sebelum digunakan sebagai laporan resmi.
      </div>
    </section>

    <!-- DATA SEKOLAH -->
    <section class="page" id="page-sekolah">
      <div class="page-heading">
        <div>
          <span class="eyebrow">SCHOOL DIRECTORY</span>
          <h1>Data <em>Sekolah</em></h1>
          <p class="lead">Cari dan telusuri profil sekolah yang tersedia dalam dataset.</p>
        </div>
        <button class="primary-button" id="exportSchools">⇩ Ekspor CSV</button>
      </div>

      <div class="panel directory-panel">
        <div class="directory-toolbar">
          <div class="search-box">
            <span>⌕</span>
            <input id="schoolSearch" type="search" placeholder="Cari nama sekolah, NPSN, atau desa...">
          </div>

          <div class="filter-group">
            <select id="levelFilter">
              <option value="">Semua jenjang</option>
              <option>SMA</option>
              <option>SMK</option>
              <option>MA</option>
            </select>
            <select id="accreditationFilter">
              <option value="">Semua akreditasi</option>
              <option>A</option>
              <option>B</option>
              <option>C</option>
            </select>
          </div>
        </div>

        <div class="table-meta">
          <span id="resultCount">Menampilkan 14 sekolah</span>
          <button class="clear-filter" id="resetFilters">Atur ulang filter</button>
        </div>

        <div class="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Nama sekolah</th>
                <th>Jenjang</th>
                <th>Status</th>
                <th>Desa</th>
                <th>Akreditasi</th>
                <th>Peserta didik</th>
                <th></th>
              </tr>
            </thead>
            <tbody id="schoolTable"></tbody>
          </table>
        </div>

        <div class="empty-state" id="emptyState" hidden>
          <span>⌕</span>
          <b>Data tidak ditemukan</b>
          <p>Coba ubah kata kunci atau filter pencarian.</p>
        </div>
      </div>

      <div class="footnote">
        Pilih tombol Detail pada baris sekolah untuk melihat informasi lebih lengkap.
      </div>
    </section>

    <!-- LAPORAN -->
    <section class="page" id="page-laporan">
      <div class="page-heading">
        <div>
          <span class="eyebrow">DATA EXPORT CENTER</span>
          <h1>Laporan & <em>Unduhan</em></h1>
          <p class="lead">Simpan data dalam format CSV agar dapat dibuka dan diolah kembali di Excel.</p>
        </div>
        <div class="heading-mark">⇩</div>
      </div>

      <div class="report-grid">
        <article class="report-card panel">
          <div class="report-icon mint">▤</div>
          <span class="eyebrow">FILE DATA</span>
          <h2>Data lengkap sekolah</h2>
          <p>
            Berisi nama sekolah, NPSN, jenjang, status, alamat, desa,
            akreditasi, jumlah siswa, dan jumlah guru.
          </p>
          <button class="primary-button full-button" id="reportSchools">
            Unduh data sekolah →
          </button>
        </article>

        <article class="report-card panel">
          <div class="report-icon blue">▥</div>
          <span class="eyebrow">FILE RINGKASAN</span>
          <h2>Ringkasan statistik</h2>
          <p>
            Berisi total sekolah, peserta didik, guru, komposisi jenis
            kelamin, jenjang, dan akreditasi.
          </p>
          <button class="secondary-button full-button" id="reportSummary">
            Unduh ringkasan →
          </button>
        </article>
      </div>

      <div class="panel guide-panel">
        <span class="eyebrow">PETUNJUK PENGGUNAAN</span>
        <h2>Cara membuka file CSV di Excel</h2>
        <ol>
          <li>Klik tombol unduh pada salah satu kartu laporan.</li>
          <li>Buka folder Downloads pada laptop.</li>
          <li>Klik dua kali file CSV atau buka melalui Microsoft Excel.</li>
          <li>Jika kolom belum terbaca rapi, gunakan menu Data → From Text/CSV di Excel.</li>
        </ol>
      </div>

      <div class="notice">
        <b>Informasi penting</b>
        <p>
          File yang diunduh berasal dari data lokal yang tertanam pada website ini.
          Jika data Excel sumber berubah, data di website juga perlu diperbarui.
        </p>
      </div>
    </section>

    <!-- KONTAK -->
    <section class="page" id="page-kontak">
      <div class="page-heading">
        <div>
          <span class="eyebrow">WE ARE HERE TO HELP</span>
          <h1>Kontak & <em>Bantuan</em></h1>
          <p class="lead">Kirim catatan atau pertanyaan terkait penggunaan portal EduData.</p>
        </div>
      </div>

      <div class="content-grid contact-grid">
        <article class="panel contact-info">
          <span class="eyebrow">PUSAT INFORMASI</span>
          <h2>Ada yang ingin ditanyakan?</h2>
          <p>
            Gunakan formulir di samping untuk menulis masukan, koreksi data,
            atau pertanyaan seputar penggunaan website.
          </p>

          <div class="contact-point">
            <span>✉</span>
            <div><b>Formulir pesan</b><small>Pesan akan ditampilkan sebagai konfirmasi lokal.</small></div>
          </div>

          <div class="contact-point">
            <span>⌂</span>
            <div><b>Wilayah data</b><small>Sumberrejo, Kabupaten Bojonegoro</small></div>
          </div>

          <div class="notice small-notice">
            <b>Catatan</b>
            <p>Formulir ini masih berupa simulasi front-end dan belum mengirim pesan ke email atau server.</p>
          </div>
        </article>

        <form class="panel contact-form" id="contactForm">
          <label>Nama
            <input required id="contactName" placeholder="Masukkan nama">
          </label>
          <label>Email
            <input required type="email" id="contactEmail" placeholder="nama@email.com">
          </label>
          <label>Topik
            <select id="contactTopic">
              <option>Pertanyaan umum</option>
              <option>Koreksi data</option>
              <option>Saran pengembangan</option>
            </select>
          </label>
          <label>Pesan
            <textarea required id="contactMessage" rows="5" placeholder="Tuliskan pesan Anda..."></textarea>
          </label>
          <button class="primary-button full-button" type="submit">Kirim pesan →</button>
          <p class="form-feedback" id="formFeedback" aria-live="polite"></p>
        </form>
      </div>
    </section>

    <footer class="main-footer">
      <span>© 2026 EduData Sumberrejo</span>
      <span id="footerAuthor">Portal informasi pendidikan · Proyek pembelajaran</span>
    </footer>

  </main>
</div>

<!-- MODAL DETAIL SEKOLAH -->
<div class="modal-backdrop" id="detailModal" hidden>
  <div class="detail-modal" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
    <button class="modal-close" id="closeModal" aria-label="Tutup">×</button>

    <div class="modal-top">
      <span class="eyebrow">PROFIL SEKOLAH</span>
      <span class="accreditation-badge" id="modalAcc">A</span>
    </div>

    <h2 id="modalTitle">Nama Sekolah</h2>
    <p class="modal-subtitle" id="modalSubtitle"></p>

    <div class="modal-stats">
      <div><small>Peserta didik</small><b id="modalStudents">0</b></div>
      <div><small>Tenaga pendidik</small><b id="modalTeachers">0</b></div>
    </div>

    <div class="detail-list" id="modalDetails"></div>
    <button class="secondary-button full-button" id="closeModalBottom">Tutup detail</button>
  </div>
</div>

<script src="script.js"></script>
</body>
</html>
```[cite: 3]