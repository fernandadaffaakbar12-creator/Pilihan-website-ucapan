/* =========================================================================
   Konfigurasi cepat:
   Isi WHATSAPP_NUMBER dengan nomor WA aktif (format internasional tanpa +,
   contoh "6281234567890") agar tombol "Kirim ke WhatsApp" muncul otomatis.
   ========================================================================= */
const WHATSAPP_NUMBER = "628139307031";

const PRICELIST_PACKAGES = {
  "1w": {
    id: "1w",
    price: "25K",
    label: "untuk masa aktif 1 minggu",
    short: "1 minggu",
  },
  forever: {
    id: "forever",
    price: "45K",
    label: "untuk masa aktif selamanya",
    short: "selamanya",
  },
};

const THEMES = [
  {
    id: "basic",
    num: "01",
    name: "TEMA BASIC",
    codeType: "PIN",
    code: "2612",
    url: "https://birthdaygiftformybeautifulgirl-fitr.vercel.app/",
    cssClass: "theme-basic",
    bgImg: null,
    mascot: "assets/bouquet.png",
    mascotClass: "mockup-mascot-bouquet",
    mascotAlt: "Ilustrasi kucing membawa buket bunga",
    badge: "",
    headline: "Happy Birthday",
    desc: "Langit malam berbintang dengan aksen pink lembut, lengkap dengan surat ucapan, galeri kenangan, dan halaman tiup lilin.",
    tags: ["gelap"],
    swatches: ["#020111", "#20124d", "#ffb6c1", "#ffe49e"],
    features: [
      "Layar kunci PIN",
      "Langit malam berbintang",
      "Musik latar otomatis",
      "Buket & doa spesial",
      "Surat lipat (letter paper)",
      "Kartu hal favorit",
      "Galeri slider kenangan",
      "Halaman tiup lilin",
    ],
  },
  {
    id: "stich",
    num: "02",
    name: "TEMA STICH",
    codeType: "PIN",
    code: "2012",
    url: "https://birthdaygiftformylovelygirl-zestire.vercel.app/",
    cssClass: "theme-stich",
    bgImg: "assets/stich-bg.jpg",
    mascot: "assets/stich-mascot.png",
    mascotClass: "mockup-mascot-stich",
    mascotAlt: "Ilustrasi Stitch mengintip",
    badge: "Mini Game",
    headline: "Tangkap Buket!",
    desc: "Nuansa langit pastel dan aksen pink cerah dengan mini game Stitch menangkap 5 buket bunga sebelum membuka halaman PIN.",
    tags: ["ceria", "game", "biru"],
    swatches: ["#d2d8e4", "#ff69b4", "#ff1493", "#5a0022"],
    features: [
      "Mini game Tangkap Buket!",
      "Layar kunci PIN",
      "Musik latar otomatis",
      "Buket & doa spesial",
      "Kartu hal favorit",
      "Galeri slider kenangan",
      "Surat & kartu astronaut",
      "Halaman tiup lilin",
    ],
  },
  {
    id: "nailong-baby-pink",
    num: "03",
    name: "TEMA NAILONG BABY PINK",
    codeType: "PIN",
    code: "0706",
    url: "https://birthdaygiftformylove-zahrageistyap.vercel.app/",
    cssClass: "theme-nailong-pink",
    bgImg: "assets/nailong-pink-bg.jpg",
    mascot: "assets/nailong-mascot.png",
    mascotClass: "mockup-mascot-nailong",
    mascotAlt: "Ilustrasi karakter Nailong kuning",
    badge: "Mini Game",
    headline: "Happy Birthday",
    desc: "Perpaduan Nailong dan latar baby pink lembut, dibuka dengan mini game mengantar buket bunga di jalur rel menuju Nailong.",
    tags: ["ceria", "game"],
    swatches: ["#ff85c2", "#ff69b4", "#ffd54f", "#5a0022"],
    features: [
      "Mini game antar buket",
      "Layar kunci PIN",
      "Musik latar otomatis",
      "Wallpaper Nailong pink",
      "Kartu hal favorit",
      "Galeri slider kenangan",
      "Surat & doa spesial",
      "Halaman tiup lilin",
    ],
  },
  {
    id: "nailong",
    num: "04",
    name: "TEMA NAILONG",
    codeType: "PIN",
    code: "0404",
    url: "https://birthdaygiftfor-nikenaulia.vercel.app/",
    cssClass: "theme-nailong",
    bgImg: "assets/nailong-bg.jpg",
    mascot: "assets/nailong-mascot.png",
    mascotClass: "mockup-mascot-nailong",
    mascotAlt: "Ilustrasi karakter Nailong kuning",
    badge: "",
    headline: "Happy Birthday",
    desc: "Versi ceria berwarna kuning mentega khas Nailong dengan alur ringan langsung ke PIN, musik latar, galeri foto, dan tiup lilin.",
    tags: ["ceria"],
    swatches: ["#fff9c4", "#ffee58", "#fdd835", "#5a4500"],
    features: [
      "Layar kunci PIN",
      "Tema kuning cerah Nailong",
      "Musik latar otomatis",
      "Buket & doa spesial",
      "Kartu hal favorit",
      "Galeri slider kenangan",
      "Surat ucapan personal",
      "Halaman tiup lilin",
    ],
  },
  {
    id: "nailong-v2",
    num: "05",
    name: "TEMA NAILONG V2",
    codeType: "PW",
    code: "0000",
    url: "https://birthdayvirtualgift.vercel.app/",
    cssClass: "theme-nailong-v2",
    bgImg: "assets/nailong-bg.jpg",
    mascot: "assets/nailong-mascot.png",
    mascotClass: "mockup-mascot-nailong",
    mascotAlt: "Ilustrasi karakter Nailong kuning versi V2",
    badge: "V2 · Mini Game",
    headline: "Happy Birthday",
    desc: "Pengembangan tema Nailong kuning dengan tambahan mini game mengantar buket dan akses pembuka menggunakan kata sandi (PW).",
    tags: ["ceria", "game"],
    swatches: ["#fff9c4", "#fdd835", "#e6a800", "#5a4500"],
    features: [
      "Mini game antar buket",
      "Layar kunci password (PW)",
      "Musik latar otomatis",
      "Buket & ilustrasi Nailong",
      "Kartu hal favorit",
      "Galeri slider kenangan",
      "Surat & doa spesial",
      "Halaman tiup lilin",
    ],
  },
  {
    id: "hijau-botol",
    num: "06",
    name: "TEMA HIJAU BOTOL",
    codeType: "PIN",
    code: "2708",
    url: "https://birthdaygift-1mingguhijaubotol.vercel.app/",
    cssClass: "theme-hijau-botol",
    bgImg: null,
    mascot: "assets/bouquet.png",
    mascotClass: "mockup-mascot-bouquet",
    mascotAlt: "Ilustrasi kucing membawa buket bunga",
    badge: "",
    headline: "Happy Birthday",
    desc: "Atmosfer malam hijau botol dan zamrud yang tenang dengan kilau bintang mint-emas, cocok untuk nuansa elegan dan hangat.",
    tags: ["gelap"],
    swatches: ["#010d08", "#0a2e1a", "#7fc8a9", "#ffd700"],
    features: [
      "Layar kunci PIN",
      "Langit malam hijau botol",
      "Musik latar otomatis",
      "Buket & doa spesial",
      "Kartu hal favorit",
      "Galeri slider kenangan",
      "Surat ucapan personal",
      "Halaman tiup lilin",
    ],
  },
  {
    id: "biru-air",
    num: "07",
    name: "TEMA BIRU AIR",
    codeType: "PIN",
    code: "2505",
    url: "https://birthdaygiftfor-myloveazril.vercel.app/",
    cssClass: "theme-biru-air",
    bgImg: "assets/water-bg.jpg",
    mascot: null,
    mascotClass: "",
    mascotAlt: "",
    badge: "",
    headline: "Happy Birthday",
    desc: "Tekstur riak air biru jernih dengan efek visual segar, berpadu aksen navy serta sentuhan merah muda pada kartu ucapan.",
    tags: ["biru"],
    swatches: ["#3ebcd9", "#0c2d47", "#ffb6c1", "#8c1b44"],
    features: [
      "Layar kunci PIN",
      "Efek latar riak air",
      "Musik latar otomatis",
      "Buket & doa spesial",
      "Kartu hal favorit",
      "Galeri candid & kenangan",
      "Surat ucapan personal",
      "Halaman tiup lilin",
    ],
  },
];

/* Exact verbatim order format from user prompt (1 minggu default, adjusts nominal for selamanya) */
function buildOrderFormat(pkgId) {
  const nominalLine =
    pkgId === "1w"
      ? "📌 Nominal Transfer: Rp. 25K (akses web 1 minggu) "
      : "📌 Nominal Transfer: Rp. 45K (akses web selamanya) ";

  return [
    "Halo kaa,",
    "Berikut detail pembayaranya:",
    "📌 Website ucapan ",
    "",
    nominalLine,
    "",
    "📌 Pembayaran : DANA, BCA, SEABANK, QR.",
    " ",
    "📌 Kirim ke: ",
    "0895388539119 (DANA / AN FERNANDA DAFFA ) 0301318391 ( BCA / AN FERNANDA DAFFA ) 901247594147 ( SEA BANK / AN FERNANDA DAFFA )",
    "",
    "📌 *HAL YANG PERLU DIKIRIM:*",
    "- Bukti Transfer. ",
    "- 5 foto pacar. ",
    "- 6 foto bersama (bisa diganti foto pacar nya semua kalau tidak ada). ",
    "- 1 foto kaka sendiri (buat bagian favorite person).",
    "- Video max 2 (jika mau dilampirkan).",
    "",
    "📌 *MINTA TOLONG DI ISI YA KAKA:*",
    "- Minuman favorit: ",
    "- Makanan favorit: ",
    "- Channel yt favorit: ",
    "- Lagu favorit: ",
    "- Nama pacar: ",
    "- Nama kaka sendiri: ",
    "- Usia yang ultah: ",
    "- Request lagu website nya:  ",
    "- Request PIN website: ",
    "",
    "*NOTE: Bagian favorite bisa diubah sesuai kemauan/sepengatahuan kakanya yaa.*",
    "",
    "",
    "📌 ANTRIAN SESUAI URUTAN TRANSFER ",
    "( PEMBAYARAN DI AWAL YA KAKA😍 )",
  ].join("\n");
}

const state = {
  filter: "all",
  heroIndex: 0,
  studioThemeId: THEMES[0].id,
  studioLiveActive: false,
  orderThemeId: THEMES[0].id,
  orderPkgId: "1w",
};

let heroTimer = null;
let toastTimer = null;

function getThemeById(id) {
  return THEMES.find((t) => t.id === id) || THEMES[0];
}

function getFilteredThemes() {
  if (state.filter === "all") return THEMES;
  return THEMES.filter((t) => t.tags.includes(state.filter));
}

function formatDomain(url) {
  try {
    return new URL(url).hostname;
  } catch {
    return url;
  }
}

function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildMockupHTML(theme, { showBadge = false, compact = false } = {}) {
  const dots = "<span></span><span></span><span></span><span></span>";
  const keys = Array.from({ length: 9 }, () => "<i></i>").join("");
  const bg = theme.bgImg
    ? `<img class="mockup-bg-img" src="${theme.bgImg}" alt="" loading="eager" decoding="sync">`
    : "";
  const ripple =
    theme.id === "biru-air" ? `<div class="mockup-ripple" aria-hidden="true"></div>` : "";
  const mascot = theme.mascot
    ? `<img class="mockup-mascot ${theme.mascotClass}" src="${theme.mascot}" alt="${escapeHtml(theme.mascotAlt)}" loading="eager" decoding="sync">`
    : `<div class="mockup-top-note"><p class="mockup-hand">${escapeHtml(theme.headline)}</p></div>`;
  const badge =
    showBadge && theme.badge
      ? `<span class="specimen-badge">${escapeHtml(theme.badge)}</span>`
      : "";
  const titleText = theme.codeType === "PW" ? "Enter PW" : "Enter PIN";
  const subnote =
    theme.id === "stich"
      ? `<span class="mockup-subnote">Mini game · tangkap 5 buket</span>`
      : theme.id === "nailong-baby-pink" || theme.id === "nailong-v2"
        ? `<span class="mockup-subnote">Mini game · antar buket</span>`
        : "";

  return `
    <div class="mockup-scene ${theme.cssClass}">
      ${bg}
      ${ripple}
      ${badge}
      ${mascot}
      <div class="mockup-pin-card" ${compact ? 'style="max-width:210px"' : ""}>
        <p class="mockup-pin-title">${titleText}</p>
        <div class="mockup-dots" aria-hidden="true">${dots}</div>
        <div class="mockup-keypad" aria-hidden="true">${keys}</div>
        <span class="mockup-chip">${theme.codeType}: ${theme.code}</span>
        ${subnote}
      </div>
    </div>
  `;
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2200);
}

async function copyText(text, successMsg) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(successMsg);
    return true;
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand("copy");
      showToast(successMsg);
      return true;
    } catch {
      showToast("Gagal menyalin otomatis. Silakan salin manual.");
      return false;
    } finally {
      area.remove();
    }
  }
}

/* Hero Preview Rotator */
function renderHero() {
  const screen = document.getElementById("hero-screen");
  const idxEl = document.getElementById("hero-index");
  const nameEl = document.getElementById("hero-theme-name");
  const dotsWrap = document.getElementById("hero-dots");
  const theme = THEMES[state.heroIndex];

  screen.innerHTML = buildMockupHTML(theme, { showBadge: true, compact: true });
  idxEl.textContent = `${theme.num} / 0${THEMES.length}`;
  nameEl.textContent = `${theme.name} · ${theme.codeType} ${theme.code}`;

  if (!dotsWrap.children.length) {
    dotsWrap.innerHTML = THEMES.map(
      (t, i) =>
        `<button type="button" class="dot-btn" role="tab" data-hero-idx="${i}" aria-label="Tampilkan ${escapeHtml(t.name)}" aria-selected="${i === state.heroIndex}"></button>`
    ).join("");
    dotsWrap.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-hero-idx]");
      if (!btn) return;
      state.heroIndex = Number(btn.dataset.heroIdx);
      renderHero();
      restartHeroTimer();
    });
  } else {
    Array.from(dotsWrap.children).forEach((btn, i) => {
      btn.setAttribute("aria-selected", String(i === state.heroIndex));
    });
  }
}

function restartHeroTimer() {
  clearInterval(heroTimer);
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  heroTimer = setInterval(() => {
    state.heroIndex = (state.heroIndex + 1) % THEMES.length;
    renderHero();
  }, 4200);
}

/* Catalog Grid */
function renderCatalog() {
  const grid = document.getElementById("catalog-grid");
  const list = THEMES;
  const useTwoCols = list.length === 2 || list.length === 4;
  grid.classList.toggle("grid-cols-2", useTwoCols);

  grid.innerHTML = list
    .map((t, index) => {
      const isOrphanFeature = !useTwoCols && list.length > 3 && list.length % 3 === 1 && index === list.length - 1;
      const swatches = t.swatches
        .map(
          (hex) =>
            `<span class="swatch-dot" style="background:${hex}" title="${hex}" aria-hidden="true"></span>`
        )
        .join("");

      return `
        <article class="theme-card${isOrphanFeature ? " theme-card-feature" : ""}" data-theme-id="${t.id}">
          <div class="specimen-frame" data-open-live="${t.id}" role="button" tabindex="0" aria-label="Buka preview live ${escapeHtml(t.name)}">
            ${buildMockupHTML(t, { showBadge: true })}
          </div>
          <div class="card-body">
            <div class="card-meta-row">
              <span class="card-index">NO. ${t.num}${isOrphanFeature ? " &middot; EDISI AIR" : ""}</span>
              <div class="swatch-row" aria-label="Palet warna ${escapeHtml(t.name)}">${swatches}</div>
            </div>
            <h3 class="card-title">${escapeHtml(t.name)}</h3>
            <p class="card-desc">${escapeHtml(t.desc)}</p>
            <div class="card-code-row">
              <span class="code-label">${t.codeType}: ${t.code}</span>
              <button type="button" class="copy-inline" data-copy-code="${t.code}" data-copy-label="${t.codeType} ${t.code} (${t.name})">Salin ${t.codeType}</button>
            </div>
            <div class="card-actions">
              <button type="button" class="card-live-btn" data-open-live="${t.id}">Coba live</button>
              <a class="card-ext-link" href="${t.url}" target="_blank" rel="noopener noreferrer">Buka &nearr;</a>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  observeCards();
}

let cardObserver = null;
function observeCards() {
  if (!("IntersectionObserver" in window)) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  if (cardObserver) cardObserver.disconnect();
  cardObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.remove("reveal-pending");
          cardObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  document.querySelectorAll(".theme-card").forEach((card) => {
    const rect = card.getBoundingClientRect();
    if (rect.top > window.innerHeight * 0.96) {
      card.classList.add("reveal-pending");
      cardObserver.observe(card);
    }
  });
}

/* Interactive Live Studio (§ 02) */
function renderStudio() {
  const ledger = document.getElementById("theme-ledger");
  const detail = document.getElementById("studio-detail");
  const domainEl = document.getElementById("studio-domain");
  const reloadBtn = document.getElementById("studio-reload");
  const screen = document.getElementById("studio-screen");
  const bar = document.getElementById("studio-bar");
  const theme = getThemeById(state.studioThemeId);

  ledger.innerHTML = THEMES.map(
    (t) => `
      <li>
        <button type="button" class="ledger-btn" role="option" data-studio-theme="${t.id}" aria-selected="${t.id === theme.id}">
          <span class="ledger-num">${t.num}</span>
          <span class="ledger-name">
            <span>${escapeHtml(t.name)}</span>
            ${t.badge ? `<span class="ledger-mini-tag">${escapeHtml(t.badge)}</span>` : ""}
          </span>
          <span class="ledger-code">${t.codeType}: ${t.code}</span>
        </button>
      </li>
    `
  ).join("");

  detail.innerHTML = `
    <div class="detail-head">
      <div>
        <h3 class="detail-title">${escapeHtml(theme.name)}</h3>
        <div class="detail-palette">
          ${theme.swatches
      .map((hex) => `<span class="hex-chip"><i style="background:${hex}"></i>${hex}</span>`)
      .join("")}
        </div>
      </div>
    </div>
    <div class="detail-pin-box">
      <div>
        <span class="detail-pin-value">${theme.codeType}: ${theme.code}</span>
        <span class="detail-pin-note">Masukkan kode ini saat membuka demo</span>
      </div>
      <button type="button" class="btn btn-small btn-outline" data-copy-code="${theme.code}" data-copy-label="${theme.codeType} ${theme.code}">Salin kode</button>
    </div>
    <ul class="feature-list">
      ${theme.features.map((feat) => `<li>${escapeHtml(feat)}</li>`).join("")}
    </ul>
    <div class="detail-actions">
      <button type="button" class="btn btn-small btn-primary" data-choose-order="${theme.id}">Pilih tema ini</button>
      <a class="btn btn-small btn-outline" href="${theme.url}" target="_blank" rel="noopener noreferrer">Buka tab baru &nearr;</a>
    </div>
  `;

  domainEl.textContent = formatDomain(theme.url);
  reloadBtn.hidden = !state.studioLiveActive;

  if (state.studioLiveActive) {
    screen.innerHTML = `
      <div class="iframe-loading" id="iframe-loading">
        <div class="spinner" aria-hidden="true"></div>
        <span>Memuat ${escapeHtml(theme.name)}&hellip;</span>
      </div>
      <iframe
        id="live-iframe"
        src="${theme.url}"
        title="Preview live ${escapeHtml(theme.name)}"
        allow="autoplay; fullscreen"
        loading="eager"
      ></iframe>
    `;
    const iframe = document.getElementById("live-iframe");
    iframe.addEventListener("load", () => {
      const loader = document.getElementById("iframe-loading");
      if (loader) loader.remove();
    });
    bar.innerHTML = `
      <span>Aktif &middot; ${theme.codeType}: ${theme.code}</span>
      <div style="display:flex;gap:14px">
        <button type="button" id="close-live-btn">Tutup live</button>
        <a href="${theme.url}" target="_blank" rel="noopener noreferrer">Tab baru &nearr;</a>
      </div>
    `;
  } else {
    screen.innerHTML = `
      <div class="iframe-placeholder">
        ${buildMockupHTML(theme, { showBadge: false })}
        <div class="placeholder-overlay">
          <div class="placeholder-card">
            <span class="mono">${theme.num} &middot; ${theme.codeType}: ${theme.code}</span>
            <h3>${escapeHtml(theme.name)}</h3>
            <p>Muat tampilan website aslinya di dalam layar ini. Audio musik latar akan aktif saat demo dibuka.</p>
            <button type="button" class="btn btn-primary btn-cta-glow btn-small" id="start-live-btn">Muat preview live</button>
          </div>
        </div>
      </div>
    `;
    bar.innerHTML = `
      <span>Belum dimuat &middot; hemat kuota &amp; audio</span>
      <a href="${theme.url}" target="_blank" rel="noopener noreferrer">Buka langsung &nearr;</a>
    `;
  }
}

function openThemeInStudio(themeId, autoLoad = true) {
  state.studioThemeId = themeId;
  state.studioLiveActive = autoLoad;
  renderStudio();
  document.getElementById("preview").scrollIntoView({ behavior: "smooth", block: "start" });
}

/* Format Order & Draft Pesanan (§ 04) */
function renderFormatSection() {
  const select = document.getElementById("order-theme");
  select.innerHTML = THEMES.map(
    (t) => `<option value="${t.id}">${t.num} — ${escapeHtml(t.name)}</option>`
  ).join("");
  select.value = state.orderThemeId;

  updateOrderDraft();
}

function updateOrderDraft() {
  const theme = getThemeById(state.orderThemeId);
  const pkg = PRICELIST_PACKAGES[state.orderPkgId] || PRICELIST_PACKAGES["1w"];
  const select = document.getElementById("order-theme");
  if (select.value !== state.orderThemeId) select.value = state.orderThemeId;

  document.querySelectorAll('input[name="order-pkg"]').forEach((radio) => {
    radio.checked = radio.value === state.orderPkgId;
  });

  const orderFormat = buildOrderFormat(state.orderPkgId);
  const formatLabel = document.getElementById("order-format-label");
  if (formatLabel) {
    formatLabel.textContent = `FORMAT ORDER · ${pkg.short.toUpperCase()}`;
  }
  document.getElementById("full-format-text").textContent = orderFormat;

  const message = orderFormat;

  document.getElementById("order-message-text").textContent = message;

  const waLink = document.getElementById("wa-order-link");
  const cleanPhone = WHATSAPP_NUMBER.replace(/\D/g, "");
  if (cleanPhone) {
    waLink.href = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
    waLink.hidden = false;
  } else {
    waLink.hidden = true;
  }
}

/* Event Bindings */
function bindEvents() {
  const navToggle = document.getElementById("nav-toggle");
  const siteNav = document.getElementById("site-nav");
  if (navToggle && siteNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = siteNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navToggle.querySelector("span").textContent = isOpen ? "Tutup" : "Menu";
    });
    siteNav.addEventListener("click", (e) => {
      if (e.target.tagName === "A") {
        siteNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.querySelector("span").textContent = "Menu";
      }
    });
  }

  document.getElementById("hero-live-btn").addEventListener("click", () => {
    const currentTheme = THEMES[state.heroIndex];
    openThemeInStudio(currentTheme.id, true);
  });

  const heroPhone = document.getElementById("hero-phone");
  heroPhone.addEventListener("mouseenter", () => clearInterval(heroTimer));
  heroPhone.addEventListener("mouseleave", restartHeroTimer);

  document.addEventListener("click", (e) => {
    const copyBtn = e.target.closest("[data-copy-code]");
    if (copyBtn) {
      const code = copyBtn.dataset.copyCode;
      const label = copyBtn.dataset.copyLabel || code;
      copyText(code, `Tersalin: ${label}`);
      return;
    }

    const liveTrigger = e.target.closest("[data-open-live]");
    if (liveTrigger) {
      openThemeInStudio(liveTrigger.dataset.openLive, true);
      return;
    }

    const studioBtn = e.target.closest("[data-studio-theme]");
    if (studioBtn) {
      state.studioThemeId = studioBtn.dataset.studioTheme;
      renderStudio();
      return;
    }

    const chooseBtn = e.target.closest("[data-choose-order]");
    if (chooseBtn) {
      state.orderThemeId = chooseBtn.dataset.chooseOrder;
      updateOrderDraft();
      document.getElementById("format-chat").scrollIntoView({ behavior: "smooth", block: "start" });
      showToast(`${getThemeById(state.orderThemeId).name} masuk ke draft pesanan.`);
      return;
    }

    const pkgBtn = e.target.closest(".select-package-btn");
    if (pkgBtn) {
      state.orderPkgId = pkgBtn.dataset.pkgId;
      updateOrderDraft();
      document.getElementById("format-chat").scrollIntoView({ behavior: "smooth", block: "start" });
      showToast(`Paket ${PRICELIST_PACKAGES[state.orderPkgId].price} dipilih.`);
      return;
    }

    if (e.target.closest("#start-live-btn")) {
      state.studioLiveActive = true;
      renderStudio();
      return;
    }

    if (e.target.closest("#close-live-btn")) {
      state.studioLiveActive = false;
      renderStudio();
      return;
    }
  });

  document.getElementById("catalog-grid").addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const frame = e.target.closest(".specimen-frame[data-open-live]");
    if (!frame) return;
    e.preventDefault();
    openThemeInStudio(frame.dataset.openLive, true);
  });

  document.getElementById("studio-reload").addEventListener("click", () => {
    const iframe = document.getElementById("live-iframe");
    if (iframe) {
      const theme = getThemeById(state.studioThemeId);
      iframe.src = theme.url;
      showToast("Memuat ulang preview...");
    }
  });

  document.getElementById("copy-full-format").addEventListener("click", () => {
    const pkg = PRICELIST_PACKAGES[state.orderPkgId] || PRICELIST_PACKAGES["1w"];
    copyText(buildOrderFormat(state.orderPkgId), `Format order (${pkg.price}) tersalin.`);
  });

  document.getElementById("order-theme").addEventListener("change", (e) => {
    state.orderThemeId = e.target.value;
    updateOrderDraft();
  });

  document.querySelectorAll('input[name="order-pkg"]').forEach((radio) => {
    radio.addEventListener("change", (e) => {
      state.orderPkgId = e.target.value;
      updateOrderDraft();
    });
  });

  /* Keep active chip scrolled into view cleanly on mobile */
  document.getElementById("theme-ledger").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-studio-theme]");
    if (!btn) return;
    btn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  });

  /* Mobile bottom dock active section highlight */
  const dockLinks = Array.from(document.querySelectorAll(".mobile-dock a[data-dock-target]"));
  if (dockLinks.length && "IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          dockLinks.forEach((link) => {
            link.classList.toggle("is-active", link.dataset.dockTarget === entry.target.id);
          });
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );
    dockLinks.forEach((link) => {
      const target = document.getElementById(link.dataset.dockTarget);
      if (target) sectionObserver.observe(target);
    });
    window.addEventListener(
      "scroll",
      () => {
        const katalog = document.getElementById("katalog");
        if (katalog && window.scrollY < katalog.offsetTop - 220) {
          dockLinks.forEach((link) => link.classList.remove("is-active"));
        }
      },
      { passive: true }
    );
  }
}

/* Init */
renderHero();
renderCatalog();
renderStudio();
renderFormatSection();
bindEvents();
restartHeroTimer();
