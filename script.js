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
// FUNGSI SELECTOR AMAN & UTILITAS
// ======================================

function $(selector, root = document) {
  if (!selector || !root) return null;
  try {
    return root.querySelector(selector);
  } catch (err) {
    return null;
  }
}

function $$(selector, root = document) {
  if (!selector || !root) return [];
  try {
    return Array.from(root.querySelectorAll(selector));
  } catch (err) {
    return [];
  }
}

function setText(target, value) {
  const el = typeof target === "string" ? $(target) : target;
  if (el) el.textContent = value ?? "";
}

function setHtml(target, value) {
  const el = typeof target === "string" ? $(target) : target;
  if (el) el.innerHTML = value ?? "";
}

const toNum = val => {
  const n = Number(val);
  return Number.isFinite(n) ? n : 0;
};

const fmt = angka => toNum(angka).toLocaleString("id-ID");

function getStatistik() {
  const list = Array.isArray(DATA_SEKOLAH) ? DATA_SEKOLAH : [];
  const totalSekolah = list.length;
  const totalLaki = list.reduce((sum, s) => sum + toNum(s && s.laki), 0);
  const totalPerempuan = list.reduce((sum, s) => sum + toNum(s && s.perempuan), 0);
  const totalSiswa = totalLaki + totalPerempuan;
  const totalGuru = list.reduce((sum, s) => sum + toNum(s && s.guru), 0);
  const rataSiswa = totalSekolah > 0 ? Math.round(totalSiswa / totalSekolah) : 0;

  const jenjangCounts = ["SMA", "SMK", "MA"].map(jenjang => ({
    jenjang,
    jumlah: list.filter(s => s.jenjang === jenjang).length
  }));

  const accCounts = {
    A: list.filter(s => s.akreditasi === "A").length,
    B: list.filter(s => s.akreditasi === "B").length,
    C: list.filter(s => s.akreditasi === "C").length
  };

  const persenLaki = totalSiswa > 0 ? (totalLaki / totalSiswa) * 100 : 50;
  const persenPerempuan = totalSiswa > 0 ? (totalPerempuan / totalSiswa) * 100 : 50;

  return {
    list,
    totalSekolah,
    totalLaki,
    totalPerempuan,
    totalSiswa,
    totalGuru,
    rataSiswa,
    jenjangCounts,
    accCounts,
    persenLaki,
    persenPerempuan
  };
}

// ======================================
// IDENTITAS PENYUSUN & RINGKASAN ANGKA
// ======================================

function renderPenyusun() {
  setText(
    "#footerAuthor",
    `Disusun oleh: ${IDENTITAS_PENYUSUN.nama} (${IDENTITAS_PENYUSUN.nim}) · Prodi ${IDENTITAS_PENYUSUN.prodi} - ${IDENTITAS_PENYUSUN.instansi}`
  );
  setText("#sidebarAuthorName", IDENTITAS_PENYUSUN.nama);
  setText(
    "#sidebarAuthorInfo",
    `${IDENTITAS_PENYUSUN.nim} · ${IDENTITAS_PENYUSUN.prodi}`
  );
  setHtml(
    "#authorProfileList",
    `
      <div><span>Nama Penyusun</span><strong>${IDENTITAS_PENYUSUN.nama}</strong></div>
      <div><span>NIM</span><strong>${IDENTITAS_PENYUSUN.nim}</strong></div>
      <div><span>Program Studi</span><strong>${IDENTITAS_PENYUSUN.prodi}</strong></div>
      <div><span>Instansi</span><strong>${IDENTITAS_PENYUSUN.instansi}</strong></div>
    `
  );
}

function renderRingkasanAngka() {
  const st = getStatistik();
  const fmtID = num => num.toLocaleString("id-ID", { maximumFractionDigits: 1 });

  setText("#statTotalSchools", fmt(st.totalSekolah));
  setText("#statTotalSchoolsSub", `${fmt(st.totalSekolah)} sekolah`);
  setText("#statTotalStudents", fmt(st.totalSiswa));
  setText("#statMaleSub", `${fmt(st.totalLaki)} laki-laki`);
  setText("#statFemaleSub", `${fmt(st.totalPerempuan)} perempuan`);
  setText("#statTotalTeachers", fmt(st.totalGuru));
  setText("#statAccA", fmt(st.accCounts.A));

  setText("#donutTotalText", fmt(st.totalSiswa));
  setText("#legendMaleVal", fmt(st.totalLaki));
  setText("#legendMalePct", `${fmtID(st.persenLaki)}%`);
  setText("#legendFemaleVal", fmt(st.totalPerempuan));
  setText("#legendFemalePct", `${fmtID(st.persenPerempuan)}%`);

  setHtml(
    "#homeLevelBars",
    st.jenjangCounts
      .map(item => {
        const pct = st.totalSekolah > 0 ? (item.jumlah / st.totalSekolah) * 100 : 0;
        return `
          <div class="level-row">
            <div><span>${item.jenjang}</span><b>${item.jumlah} sekolah</b></div>
            <div class="bar-track"><i style="width:${pct}%"></i></div>
          </div>
        `;
      })
      .join("")
  );

  setText("#bannerSchools", fmt(st.totalSekolah));
  setText("#bannerStudents", fmt(st.totalSiswa));
  setText("#bannerTeachers", fmt(st.totalGuru));

  setText("#dashSchools", fmt(st.totalSekolah));
  setText("#dashStudents", fmt(st.totalSiswa));
  setText("#dashTeachers", fmt(st.totalGuru));
  setText("#dashAvg", fmt(st.rataSiswa));
  setText("#accTotalNum", fmt(st.totalSekolah));

  setHtml(
    "#accBreakdown",
    `
      <div><i class="acc-a"></i><span>Akreditasi A</span><b>${st.accCounts.A}</b></div>
      <div><i class="acc-b"></i><span>Akreditasi B</span><b>${st.accCounts.B}</b></div>
      <div><i class="acc-c"></i><span>Akreditasi C</span><b>${st.accCounts.C}</b></div>
    `
  );

  setHtml(
    "#genderComparison",
    `
      <div class="comparison-item">
        <div class="comparison-label"><span>Laki-laki</span><b>${fmt(st.totalLaki)}</b></div>
        <div class="bar-track tall"><i class="male-fill" style="width:${st.persenLaki}%"></i></div>
      </div>
      <div class="comparison-item">
        <div class="comparison-label"><span>Perempuan</span><b>${fmt(st.totalPerempuan)}</b></div>
        <div class="bar-track tall"><i class="female-fill" style="width:${st.persenPerempuan}%"></i></div>
      </div>
    `
  );
}

// ======================================
// NAVIGASI HALAMAN & SIDEBAR RESPONSIF
// ======================================

function toggleSidebar(forceState) {
  const sidebar = $("#sidebar");
  const backdrop = $("#sidebarBackdrop");
  if (!sidebar) return;

  const isOpen =
    typeof forceState === "boolean"
      ? forceState
      : !sidebar.classList.contains("open");

  sidebar.classList.toggle("open", isOpen);
  if (backdrop) backdrop.classList.toggle("active", isOpen);
  document.body.style.overflow =
    isOpen && window.innerWidth <= 850 ? "hidden" : "";
}

function navigate(page) {
  if (!page) return;

  const cleanPage = String(page).replace(/^page-/, "").trim();
  const targetSection = $(`#page-${cleanPage}`);

  if (!targetSection) {
    console.warn(`Halaman #page-${cleanPage} tidak ditemukan.`);
    return;
  }

  $$(".page").forEach(halaman => {
    halaman.classList.toggle("active", halaman.id === `page-${cleanPage}`);
  });

  $$(".nav-link").forEach(tombol => {
    tombol.classList.toggle("active", tombol.dataset.page === cleanPage);
  });

  const activeLink = $(`.nav-link[data-page="${cleanPage}"]`);
  const labelEl = activeLink ? $("span:last-child", activeLink) : null;
  const crumbText = labelEl
    ? labelEl.textContent.trim()
    : activeLink
    ? activeLink.textContent.trim()
    : "Beranda";

  setText("#crumb", crumbText);
  toggleSidebar(false);

  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ======================================
// MODE GUEST KONTAK & BANTUAN
// ======================================

let isGuestMode = false;

function setGuestMode(active) {
  isGuestMode = Boolean(active);

  const identityBox = $("#guestIdentityFields");
  const nameInput = $("#contactName");
  const emailInput = $("#contactEmail");
  const toggleBtn = $("#guestModeToggle");
  const statusText = $("#guestStatusText");
  const submitBtn = $("#contactSubmitBtn");

  if (identityBox) {
    identityBox.classList.toggle("is-guest", isGuestMode);
  }

  if (nameInput) {
    nameInput.required = !isGuestMode;
    if (isGuestMode) {
      nameInput.value = "Guest (Tamu)";
    } else if (nameInput.value === "Guest (Tamu)") {
      nameInput.value = "";
    }
  }

  if (emailInput) {
    emailInput.required = !isGuestMode;
    if (isGuestMode) {
      emailInput.value = "guest@edudata.local";
    } else if (emailInput.value === "guest@edudata.local") {
      emailInput.value = "";
    }
  }

  setText(
    statusText,
    isGuestMode
      ? "Mode Guest aktif — mengirim sebagai Guest (Tamu) tanpa isi identitas."
      : "Mode Lengkap aktif — isi nama & email Anda."
  );

  setText(
    toggleBtn,
    isGuestMode ? "Keluar Mode Guest" : "Masuk Mode Guest"
  );

  setText(
    submitBtn,
    isGuestMode ? "Kirim sebagai Guest →" : "Kirim pesan →"
  );
}

// ======================================
// GRAFIK DAN STATISTIK
// ======================================

function renderChart() {
  const st = getStatistik();
  const totalData = st.totalSekolah || 1;

  setHtml(
    "#levelChart",
    st.jenjangCounts
      .map(
        item => `
      <div class="hbar-row">
        <span>${item.jenjang}</span>
        <div class="hbar-track">
          <i style="width:${(item.jumlah / totalData) * 100}%"></i>
        </div>
        <b>${item.jumlah}</b>
      </div>
    `
      )
      .join("")
  );

  const donut = $("#genderDonut");
  if (donut && st.totalSiswa > 0) {
    donut.style.background = `
      conic-gradient(
        #247d6c 0 ${st.persenLaki}%,
        #e7bb58 ${st.persenLaki}% 100%
      )
    `;
  }
}

// ======================================
// TABEL DATA SEKOLAH
// ======================================

function renderSchools() {
  const searchInput = $("#schoolSearch");
  const levelSelect = $("#levelFilter");
  const accSelect = $("#accreditationFilter");

  const kataKunci = searchInput ? searchInput.value.toLowerCase().trim() : "";
  const jenjang = levelSelect ? levelSelect.value : "";
  const akreditasi = accSelect ? accSelect.value : "";

  const rows = DATA_SEKOLAH
    .map((sekolah, index) => ({
      ...sekolah,
      index,
      total: toNum(sekolah.laki) + toNum(sekolah.perempuan)
    }))
    .filter(sekolah => {
      const cocokKataKunci =
        !kataKunci ||
        [sekolah.nama, sekolah.npsn, sekolah.desa, sekolah.alamat].some(nilai =>
          String(nilai ?? "").toLowerCase().includes(kataKunci)
        );

      const cocokJenjang = !jenjang || sekolah.jenjang === jenjang;
      const cocokAkreditasi =
        !akreditasi || sekolah.akreditasi === akreditasi;

      return cocokKataKunci && cocokJenjang && cocokAkreditasi;
    });

  setText(
    "#resultCount",
    `Menampilkan ${rows.length} dari ${DATA_SEKOLAH.length} sekolah`
  );

  const emptyState = $("#emptyState");
  if (emptyState) emptyState.hidden = rows.length !== 0;

  setHtml(
    "#schoolTable",
    rows
      .map(
        sekolah => `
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
          <button type="button" class="detail-button" data-detail="${sekolah.index}">
            Detail ↗
          </button>
        </td>
      </tr>
    `
      )
      .join("")
  );
}

// ======================================
// DETAIL SEKOLAH
// ======================================

function showDetail(index) {
  const sekolah = DATA_SEKOLAH[index];
  if (!sekolah) return;

  const total = toNum(sekolah.laki) + toNum(sekolah.perempuan);

  setText("#modalTitle", sekolah.nama);
  setText(
    "#modalSubtitle",
    `${sekolah.jenjang} · ${sekolah.status} · NPSN ${sekolah.npsn}`
  );
  setText("#modalAcc", `Akreditasi ${sekolah.akreditasi}`);
  setText("#modalStudents", fmt(total));
  setText("#modalTeachers", fmt(sekolah.guru));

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

  setHtml(
    "#modalDetails",
    detail
      .map(
        item => `
      <div class="detail-row">
        <span>${item[0]}</span>
        <b>${item[1]}</b>
      </div>
    `
      )
      .join("")
  );

  const modal = $("#detailModal");
  if (modal) {
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }
}

function closeModal() {
  const modal = $("#detailModal");
  if (modal) modal.hidden = true;
  const sidebar = $("#sidebar");
  if (!sidebar || !sidebar.classList.contains("open")) {
    document.body.style.overflow = "";
  }
}

// ======================================
// EKSPOR DATA KE CSV
// ======================================

function csvEscape(nilai) {
  return `"${String(nilai ?? "").replace(/"/g, '""')}"`;
}

function downloadCSV(namaFile, header, rows) {
  const isi =
    "\uFEFF" +
    [header, ...rows]
      .map(baris => baris.map(csvEscape).join(";"))
      .join("\r\n");

  const blob = new Blob([isi], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = namaFile;

  document.body.appendChild(link);
  link.click();
  link.remove();

  URL.revokeObjectURL(url);
}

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
    toNum(sekolah.laki),
    toNum(sekolah.perempuan),
    toNum(sekolah.laki) + toNum(sekolah.perempuan),
    toNum(sekolah.guru),
    sekolah.jurusan,
    sekolah.jalur
  ]);

  downloadCSV("data-sekolah-edudata.csv", schoolHeaders, rows);
}

function exportSummary() {
  const st = getStatistik();

  const rows = [
    ["Total sekolah", st.totalSekolah],
    ["Total siswa", st.totalSiswa],
    ["Siswa laki-laki", st.totalLaki],
    ["Siswa perempuan", st.totalPerempuan],
    ["Total guru", st.totalGuru],
    ["Sekolah SMA", st.jenjangCounts[0]?.jumlah ?? 0],
    ["Sekolah SMK", st.jenjangCounts[1]?.jumlah ?? 0],
    ["Sekolah MA", st.jenjangCounts[2]?.jumlah ?? 0],
    ["Akreditasi A", st.accCounts.A],
    ["Akreditasi B", st.accCounts.B],
    ["Akreditasi C", st.accCounts.C]
  ];

  downloadCSV("ringkasan-statistik-edudata.csv", ["Indikator", "Jumlah"], rows);
}

// ======================================
// EVENT LISTENERS GLOBAL
// ======================================

document.addEventListener("click", event => {
  const target = event.target;
  if (!target || typeof target.closest !== "function") return;

  const sidebar = $("#sidebar");
  const mobileBtn = $("#mobileMenu");

  const pageTrigger = target.closest("[data-page]");
  if (pageTrigger) {
    event.preventDefault();
    navigate(pageTrigger.dataset.page);
    return;
  }

  const gotoTrigger = target.closest("[data-goto]");
  if (gotoTrigger) {
    event.preventDefault();
    navigate(gotoTrigger.dataset.goto);
    return;
  }

  if (target.closest("#guestModeToggle")) {
    setGuestMode(!isGuestMode);
    return;
  }

  if (target.closest("#mobileMenu")) {
    event.stopPropagation();
    toggleSidebar();
    return;
  }

  if (target.id === "sidebarBackdrop") {
    toggleSidebar(false);
    return;
  }

  if (target.closest("#themeToggle")) {
    document.body.classList.toggle("dark");
    setText(
      "#themeToggle",
      document.body.classList.contains("dark") ? "☾" : "☼"
    );
    return;
  }

  const detailTrigger = target.closest("[data-detail]");
  if (detailTrigger) {
    showDetail(Number(detailTrigger.dataset.detail));
    return;
  }

  if (
    target.closest("#closeModal") ||
    target.closest("#closeModalBottom") ||
    target.id === "detailModal"
  ) {
    closeModal();
    return;
  }

  if (target.closest("#resetFilters")) {
    const searchInput = $("#schoolSearch");
    const levelSelect = $("#levelFilter");
    const accSelect = $("#accreditationFilter");

    if (searchInput) searchInput.value = "";
    if (levelSelect) levelSelect.value = "";
    if (accSelect) accSelect.value = "";

    renderSchools();
    return;
  }

  if (
    target.closest("#exportSchools") ||
    target.closest("#reportSchools")
  ) {
    exportSchools();
    return;
  }

  if (
    target.closest("#downloadSummary") ||
    target.closest("#reportSummary")
  ) {
    exportSummary();
    return;
  }

  if (
    sidebar &&
    sidebar.classList.contains("open") &&
    !sidebar.contains(target) &&
    (!mobileBtn || !mobileBtn.contains(target))
  ) {
    toggleSidebar(false);
  }
});

document.addEventListener("input", event => {
  if (event.target && event.target.id === "schoolSearch") {
    renderSchools();
  }
});

document.addEventListener("change", event => {
  if (
    event.target &&
    (event.target.id === "levelFilter" ||
      event.target.id === "accreditationFilter")
  ) {
    renderSchools();
  }
});

document.addEventListener("submit", event => {
  if (event.target && event.target.id === "contactForm") {
    event.preventDefault();
    const nameInput = $("#contactName");
    const emailInput = $("#contactEmail");
    const topicSelect = $("#contactTopic");

    const nama = isGuestMode
      ? "Guest (Tamu)"
      : (nameInput && nameInput.value.trim()) || "Pengguna";
    const email = isGuestMode
      ? "guest@edudata.local"
      : (emailInput && emailInput.value.trim()) || "-";
    const topik = (topicSelect && topicSelect.value) || "Pertanyaan umum";

    setText(
      "#formFeedback",
      `Terima kasih, ${nama} (${email}). Pesan topik "${topik}" berhasil dicatat di halaman ini.`
    );

    if (typeof event.target.reset === "function") {
      event.target.reset();
    }

    if (isGuestMode) {
      setGuestMode(true);
    }
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeModal();
    toggleSidebar(false);
  }
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 850) {
    toggleSidebar(false);
  }
});

// ======================================
// INISIALISASI APLIKASI
// ======================================

function initApp() {
  setText(
    "#todayText",
    new Intl.DateTimeFormat("id-ID", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric"
    }).format(new Date())
  );

  renderPenyusun();
  renderRingkasanAngka();
  setGuestMode(false);
  renderChart();
  renderSchools();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApp);
} else {
  initApp();
}
