/* ===== STATE APLIKASI ===== */
const STORAGE_KEY = "rentalroom_active_user";

const state = {
  user: null,
  activeRoomName: "Studio Horizon Deluxe",

  // AC
  acOn: true,
  acTargetTemp: 22,
  speed: "medium", // low | medium | turbo
  swing: true,

  // Lampu & Waktu
  mainLampOn: true,
  bedLampOn: true,
  lampBrightness: 85, // 15 - 100
  lampColor: "white", // white | warm | neon
  timeMode: "siang", // siang | cozy | malam

  // Sensor Suhu & Kelembapan
  actualTemp: 24.0,
  humidity: 55.0,
  targetHumidity: 55,
  humidifierOn: false,
  dehumidifierOn: false
};

const speedProfiles = {
  low: {
    label: "Low",
    ribbonCount: 12,
    particleCount: 40,
    velocity: 1.5,
    coolRate: 0.14,
    swayDuration: "3.2s",
    swayAngle: "3.5deg",
    plantAngle: "2.5deg"
  },
  medium: {
    label: "Medium",
    ribbonCount: 18,
    particleCount: 72,
    velocity: 2.8,
    coolRate: 0.28,
    swayDuration: "2.0s",
    swayAngle: "7deg",
    plantAngle: "5deg"
  },
  turbo: {
    label: "Turbo",
    ribbonCount: 28,
    particleCount: 120,
    velocity: 4.6,
    coolRate: 0.48,
    swayDuration: "1.1s",
    swayAngle: "13deg",
    plantAngle: "10deg"
  }
};

const lampColorRGB = {
  white: "248, 250, 252",
  warm: "253, 186, 116",
  neon: "192, 132, 252"
};

/* ===== DATA UNIT KAMAR (TANPA WI-FI & TANPA PEMBAYARAN) ===== */
const rooms = [
  {
    id: 1,
    name: "Studio Horizon Deluxe",
    tag: "Preset Sejuk",
    size: "24 m² • Lantai 2",
    desc: "Sirkulasi udara maksimal dengan AC Inverter, sensor kelembapan stabil, dan pencahayaan terang.",
    gradient: "linear-gradient(135deg, #0ea5e9, #1e3a8a)",
    filters: ["ac-inverter", "smart-lamp", "balkon", "km-dalam"],
    facilities: ["AC Inverter", "Smart Lamp", "Sensor Suhu", "Balkon Pribadi", "KM Dalam"],
    preset: { acTargetTemp: 22, speed: "medium", lampColor: "white", timeMode: "siang", targetHumidity: 55, humidifierOn: false }
  },
  {
    id: 2,
    name: "Suite Executive Cozy",
    tag: "Preset Hangat",
    size: "28 m² • Lantai 3",
    desc: "Nuansa senja yang tenang dengan lampu tidur warm-glow, kelembapan seimbang, dan kasur luas.",
    gradient: "linear-gradient(135deg, #f59e0b, #7c2d12)",
    filters: ["ac-inverter", "smart-lamp", "km-dalam"],
    facilities: ["AC Inverter", "Smart Lamp Warm", "Humidifier", "KM Dalam", "Water Heater"],
    preset: { acTargetTemp: 23, speed: "low", lampColor: "warm", timeMode: "cozy", targetHumidity: 58, humidifierOn: true }
  },
  {
    id: 3,
    name: "Neon Loft Modern",
    tag: "Preset Malam",
    size: "22 m² • Lantai 4",
    desc: "Atmosfer malam modern dilengkapi lampu strip LED neon, pendinginan cepat Turbo, dan Smart Lock.",
    gradient: "linear-gradient(135deg, #8b5cf6, #1e1b4b)",
    filters: ["ac-inverter", "smart-lamp", "km-dalam"],
    facilities: ["AC Inverter", "Lampu LED Neon", "Sensor Iklim", "KM Dalam", "Smart Lock"],
    preset: { acTargetTemp: 19, speed: "turbo", lampColor: "neon", timeMode: "malam", targetHumidity: 50, humidifierOn: false }
  },
  {
    id: 4,
    name: "Garden Balcony Room",
    tag: "View Taman",
    size: "25 m² • Lantai 2",
    desc: "Balkon menghadap taman hijau dengan udara segar, humidifier aktif, dan pencahayaan alami.",
    gradient: "linear-gradient(135deg, #10b981, #064e3b)",
    filters: ["ac-inverter", "balkon", "km-dalam"],
    facilities: ["AC Inverter", "Balkon Luas", "Humidifier", "KM Dalam", "Lemari Besar"],
    preset: { acTargetTemp: 24, speed: "low", lampColor: "white", timeMode: "siang", targetHumidity: 60, humidifierOn: true }
  },
  {
    id: 5,
    name: "Minimalist Frost Room",
    tag: "Super Dingin",
    size: "18 m² • Lantai 1",
    desc: "Ruang ringkas dengan pendinginan optimal hingga 17°C dan mode dehumidifier agar tetap kering segar.",
    gradient: "linear-gradient(135deg, #64748b, #0f172a)",
    filters: ["ac-inverter", "km-dalam"],
    facilities: ["AC Inverter", "Dehumidifier", "Sensor Suhu", "KM Dalam"],
    preset: { acTargetTemp: 17, speed: "turbo", lampColor: "white", timeMode: "malam", targetHumidity: 45, humidifierOn: false }
  },
  {
    id: 6,
    name: "Skyline Penthouse Studio",
    tag: "Preset Lengkap",
    size: "34 m² • Lantai 5",
    desc: "Unit paling lega dengan panorama kota, kontrol lampu ganda, AC pintar, serta pengatur iklim penuh.",
    gradient: "linear-gradient(135deg, #ec4899, #4c1d95)",
    filters: ["ac-inverter", "smart-lamp", "balkon", "km-dalam"],
    facilities: ["AC Inverter", "Smart Lamp RGB", "Humidifier", "Balkon Panorama", "KM Dalam"],
    preset: { acTargetTemp: 20, speed: "medium", lampColor: "neon", timeMode: "cozy", targetHumidity: 52, humidifierOn: true }
  }
];

/* ===== ELEMEN DOM ===== */
const authView = document.getElementById("authView");
const appView = document.getElementById("appView");
const loginForm = document.getElementById("loginForm");
const loginUsername = document.getElementById("loginUsername");
const loginPassword = document.getElementById("loginPassword");
const togglePasswordBtn = document.getElementById("togglePasswordBtn");
const fillDemoBtn = document.getElementById("fillDemoBtn");
const loginError = document.getElementById("loginError");
const navUserName = document.getElementById("navUserName");
const navUserAvatar = document.getElementById("navUserAvatar");
const btnLogout = document.getElementById("btnLogout");
const activeRoomBadge = document.getElementById("activeRoomBadge");

const roomStage = document.getElementById("roomStage");
const frostOverlay = document.getElementById("frostOverlay");
const ceilingLamp = document.getElementById("ceilingLamp");
const bedsideLamp = document.getElementById("bedsideLamp");
const wallTempVal = document.getElementById("wallTempVal");
const wallHumVal = document.getElementById("wallHumVal");
const humidifierUnit = document.getElementById("humidifierUnit");
const acUnit = document.getElementById("acUnit");
const acVent = document.getElementById("acVent");
const acLcdTemp = document.getElementById("acLcdTemp");

const hudPower = document.getElementById("hudPower");
const hudActualTemp = document.getElementById("hudActualTemp");
const hudHumidity = document.getElementById("hudHumidity");
const hudLamp = document.getElementById("hudLamp");
const hudTime = document.getElementById("hudTime");

const tabButtons = document.querySelectorAll(".tab-btn");
const tabPanes = document.querySelectorAll(".tab-pane");

// AC Controls
const acStatusBadge = document.getElementById("acStatusBadge");
const btnPower = document.getElementById("btnPower");
const powerBtnText = document.getElementById("powerBtnText");
const btnTempDown = document.getElementById("btnTempDown");
const btnTempUp = document.getElementById("btnTempUp");
const remoteTempDisplay = document.getElementById("remoteTempDisplay");
const tempFeelLabel = document.getElementById("tempFeelLabel");
const speedButtons = document.querySelectorAll(".speed-btn");
const btnSwing = document.getElementById("btnSwing");
const swingStateText = document.getElementById("swingStateText");

// Lamp Controls
const btnMainLamp = document.getElementById("btnMainLamp");
const mainLampState = document.getElementById("mainLampState");
const btnBedLamp = document.getElementById("btnBedLamp");
const bedLampState = document.getElementById("bedLampState");
const lampBrightness = document.getElementById("lampBrightness");
const brightnessValue = document.getElementById("brightnessValue");
const lampColorButtons = document.querySelectorAll(".lamp-color-btn");
const modeButtons = document.querySelectorAll(".mode-btn");

// Climate Controls
const liveTempBig = document.getElementById("liveTempBig");
const liveTempTrend = document.getElementById("liveTempTrend");
const tempGaugeFill = document.getElementById("tempGaugeFill");
const liveHumBig = document.getElementById("liveHumBig");
const liveHumStatus = document.getElementById("liveHumStatus");
const humGaugeFill = document.getElementById("humGaugeFill");
const btnHumidifier = document.getElementById("btnHumidifier");
const humidifierState = document.getElementById("humidifierState");
const btnDehumidifier = document.getElementById("btnDehumidifier");
const dehumidifierState = document.getElementById("dehumidifierState");
const targetHumSlider = document.getElementById("targetHumSlider");
const targetHumValue = document.getElementById("targetHumValue");

// Sensor Stat Cards
const statTemp = document.getElementById("statTemp");
const statTempSub = document.getElementById("statTempSub");
const statHum = document.getElementById("statHum");
const statHumSub = document.getElementById("statHumSub");
const statLamp = document.getElementById("statLamp");
const statLampSub = document.getElementById("statLampSub");
const statAc = document.getElementById("statAc");
const statAcSub = document.getElementById("statAcSub");

const roomGrid = document.getElementById("roomGrid");
const filterButtons = document.querySelectorAll(".filter-btn");
const toastContainer = document.getElementById("toastContainer");

/* ===== TOAST NOTIFIKASI ===== */
function showToast(title, message) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `<strong>${title}</strong><span>${message}</span>`;
  toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(12px)";
    toast.style.transition = "all 0.3s ease";
    setTimeout(() => toast.remove(), 320);
  }, 3600);
}

/* ===== SISTEM LOG IN & LOG OUT ===== */
function setLoggedInUI(username) {
  state.user = username;
  navUserName.textContent = username;
  navUserAvatar.textContent = username.charAt(0).toUpperCase();

  authView.classList.add("hidden");
  appView.classList.remove("hidden");

  requestAnimationFrame(() => {
    resizeCanvas();
    updateAllUI();
  });
}

function setLoggedOutUI() {
  state.user = null;
  appView.classList.add("hidden");
  authView.classList.remove("hidden");
  loginPassword.value = "";
  loginError.textContent = "";
}

togglePasswordBtn.addEventListener("click", () => {
  const isPassword = loginPassword.type === "password";
  loginPassword.type = isPassword ? "text" : "password";
});

fillDemoBtn.addEventListener("click", () => {
  loginUsername.value = "admin";
  loginPassword.value = "123456";
  loginError.textContent = "";
});

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const username = loginUsername.value.trim();
  const password = loginPassword.value.trim();

  if (username.length < 3) {
    loginError.textContent = "Username minimal harus 3 karakter.";
    return;
  }
  if (password.length < 4) {
    loginError.textContent = "Password minimal harus 4 karakter.";
    return;
  }

  loginError.textContent = "";
  localStorage.setItem(STORAGE_KEY, username);
  setLoggedInUI(username);
  showToast("Berhasil Log In", `Selamat datang, ${username}! Panel kontrol kamar siap digunakan.`);
});

btnLogout.addEventListener("click", () => {
  const previousUser = state.user || "Pengguna";
  localStorage.removeItem(STORAGE_KEY);
  setLoggedOutUI();
  showToast("Anda Telah Log Out", `Sesi ${previousUser} berhasil diakhiri dengan aman.`);
});

/* ===== NAVIGASI TAB PANEL ===== */
tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabButtons.forEach((b) => b.classList.remove("active"));
    tabPanes.forEach((p) => p.classList.remove("active"));

    btn.classList.add("active");
    const targetPane = document.getElementById(`tab-${btn.dataset.tab}`);
    if (targetPane) targetPane.classList.add("active");
  });
});

/* ===== SINKRONISASI UI: AC, LAMPU, SUHU & KELEMBAPAN ===== */
function getTempDescription(temp) {
  if (temp <= 18) return "Super Dingin (Frost Aktif)";
  if (temp <= 20) return "Dingin Segar (Frost Ringan)";
  if (temp <= 24) return "Sejuk Nyaman";
  if (temp <= 27) return "Hemat Energi";
  return "Sirkulasi Lembut";
}

function getHumidityStatus(hum) {
  if (hum < 40) return "Udara Kering — Disarankan nyalakan Humidifier";
  if (hum <= 60) return "Kondisi Ideal & Nyaman (40%–60%)";
  return "Udara Lembap — Disarankan nyalakan Dehumidifier / AC";
}

function getHumidityShort(hum) {
  if (hum < 40) return "Terlalu Kering";
  if (hum <= 60) return "Ideal & Nyaman";
  return "Terlalu Lembap";
}

function updateLightingVisuals() {
  const rgb = lampColorRGB[state.lampColor] || lampColorRGB.white;
  const brightRatio = state.lampBrightness / 100;

  roomStage.style.setProperty("--lamp-rgb", rgb);
  roomStage.style.setProperty("--main-lamp-alpha", (brightRatio * 0.72).toFixed(2));
  roomStage.style.setProperty("--bed-lamp-alpha", (brightRatio * 0.85).toFixed(2));

  ceilingLamp.classList.toggle("is-on", state.mainLampOn);
  bedsideLamp.classList.toggle("is-on", state.bedLampOn);
  roomStage.classList.toggle("main-lamp-on", state.mainLampOn);
  roomStage.classList.toggle("lamp-color-neon", state.lampColor === "neon");

  // Hitung tingkat gelap ruangan berdasarkan waktu + lampu
  let baseDarkness = 0;
  if (state.timeMode === "cozy") baseDarkness = 0.42;
  if (state.timeMode === "malam") baseDarkness = 0.68;

  let lightLift = 0;
  if (state.mainLampOn) lightLift += 0.48 * brightRatio;
  if (state.bedLampOn) lightLift += 0.22 * brightRatio;

  const finalDarkness = Math.max(0, baseDarkness - lightLift);
  roomStage.style.setProperty("--darkness-alpha", finalDarkness.toFixed(2));

  // Tombol kontrol lampu
  btnMainLamp.classList.toggle("active", state.mainLampOn);
  mainLampState.textContent = state.mainLampOn ? "ON" : "OFF";

  btnBedLamp.classList.toggle("active", state.bedLampOn);
  bedLampState.textContent = state.bedLampOn ? "ON" : "OFF";

  lampBrightness.value = state.lampBrightness;
  brightnessValue.textContent = `${state.lampBrightness}%`;

  lampColorButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.color === state.lampColor);
  });

  // Ringkasan status lampu
  let lampSummary = "Semua Mati";
  if (state.mainLampOn && state.bedLampOn) lampSummary = "Utama + Tidur";
  else if (state.mainLampOn) lampSummary = "Lampu Utama";
  else if (state.bedLampOn) lampSummary = "Lampu Tidur";

  hudLamp.textContent = lampSummary;
  statLamp.textContent = state.mainLampOn || state.bedLampOn ? `${state.lampBrightness}%` : "OFF";
  statLampSub.textContent = `${lampSummary} • ${state.lampColor.toUpperCase()}`;
}

function updateClimateUI() {
  const tempStr = `${state.actualTemp.toFixed(1)}°C`;
  const humInt = Math.round(state.humidity);
  const humStr = `${humInt}%`;

  wallTempVal.textContent = tempStr;
  wallHumVal.textContent = humStr;
  hudActualTemp.textContent = tempStr;
  hudHumidity.textContent = humStr;

  liveTempBig.textContent = tempStr;
  liveHumBig.textContent = humStr;
  liveHumStatus.textContent = getHumidityStatus(humInt);

  // Persentase bar suhu (skala 15°C - 35°C)
  const tempPercent = Math.min(100, Math.max(0, ((state.actualTemp - 15) / 20) * 100));
  tempGaugeFill.style.width = `${tempPercent.toFixed(1)}%`;

  // Persentase bar kelembapan (skala 20% - 90%)
  const humPercent = Math.min(100, Math.max(0, ((humInt - 20) / 70) * 100));
  humGaugeFill.style.width = `${humPercent.toFixed(1)}%`;

  // Tren suhu
  if (state.acOn) {
    const diff = state.actualTemp - state.acTargetTemp;
    if (Math.abs(diff) < 0.25) {
      liveTempTrend.textContent = `Stabil di target AC ${state.acTargetTemp}°C`;
    } else if (diff > 0) {
      liveTempTrend.textContent = `Mendinginkan menuju ${state.acTargetTemp}°C...`;
    } else {
      liveTempTrend.textContent = `Menyesuaikan naik ke ${state.acTargetTemp}°C...`;
    }
  } else {
    liveTempTrend.textContent = "AC mati • mengikuti suhu lingkungan";
  }

  // Status tombol humidifier & dehumidifier
  humidifierUnit.classList.toggle("is-on", state.humidifierOn);
  btnHumidifier.classList.toggle("active", state.humidifierOn);
  humidifierState.textContent = state.humidifierOn ? "ON" : "OFF";

  btnDehumidifier.classList.toggle("active", state.dehumidifierOn);
  dehumidifierState.textContent = state.dehumidifierOn ? "ON" : "OFF";

  targetHumSlider.value = state.targetHumidity;
  targetHumValue.textContent = `${state.targetHumidity}%`;

  // Frost Glow muncul saat AC nyala dan suhu target/aktual dingin (<= 20°C)
  const coldMetric = Math.min(state.acTargetTemp, state.actualTemp);
  if (state.acOn && coldMetric <= 20.5) {
    const frostIntensity = (21 - coldMetric) / 5;
    frostOverlay.style.opacity = Math.min(1, Math.max(0.18, frostIntensity)).toFixed(2);
  } else {
    frostOverlay.style.opacity = "0";
  }

  // Kartu Monitoring Sensor
  statTemp.textContent = tempStr;
  statTempSub.textContent = state.acOn ? `Target AC: ${state.acTargetTemp}°C` : "AC sedang mati";
  statHum.textContent = humStr;
  statHumSub.textContent = `${getHumidityShort(humInt)} • Target ${state.targetHumidity}%`;
}

function updateAllUI() {
  const profile = speedProfiles[state.speed];

  // AC UI
  acUnit.classList.toggle("is-on", state.acOn);
  acUnit.classList.toggle("is-swing", state.acOn && state.swing);
  roomStage.classList.toggle("ac-off", !state.acOn);

  btnPower.classList.toggle("is-on", state.acOn);
  powerBtnText.textContent = state.acOn ? "Matikan AC" : "Nyalakan AC";
  acStatusBadge.textContent = state.acOn ? "AKTIF" : "MATI";
  acStatusBadge.classList.toggle("active", state.acOn);

  const targetText = `${state.acTargetTemp}°C`;
  acLcdTemp.textContent = state.acOn ? targetText : "--";
  remoteTempDisplay.textContent = targetText;
  tempFeelLabel.textContent = state.acOn ? getTempDescription(state.acTargetTemp) : "AC dalam kondisi mati";

  btnTempDown.disabled = !state.acOn || state.acTargetTemp <= 16;
  btnTempUp.disabled = !state.acOn || state.acTargetTemp >= 30;

  speedButtons.forEach((btn) => {
    btn.disabled = !state.acOn;
    btn.classList.toggle("active", btn.dataset.speed === state.speed);
  });

  btnSwing.disabled = !state.acOn;
  btnSwing.classList.toggle("active", state.acOn && state.swing);
  swingStateText.textContent = state.swing ? "ON" : "OFF";

  // Variabel CSS animasi gorden & tanaman
  roomStage.style.setProperty("--sway-duration", profile.swayDuration);
  roomStage.style.setProperty("--sway-angle", profile.swayAngle);
  roomStage.style.setProperty("--plant-angle", profile.plantAngle);

  // Mode Waktu
  roomStage.classList.remove("mode-siang", "mode-cozy", "mode-malam");
  roomStage.classList.add(`mode-${state.timeMode}`);
  modeButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.mode === state.timeMode);
  });

  // Badge & HUD
  activeRoomBadge.textContent = `Unit Aktif: ${state.activeRoomName}`;
  hudPower.textContent = state.acOn ? `ON (${targetText})` : "OFF";
  hudTime.textContent = state.timeMode === "cozy" ? "Sore" : state.timeMode.charAt(0).toUpperCase() + state.timeMode.slice(1);

  statAc.textContent = state.acOn ? profile.label : "OFF";
  statAcSub.textContent = state.acOn
    ? `Swing ${state.swing ? "Aktif" : "Diam"} • Target ${targetText}`
    : "Sirkulasi AC dimatikan";

  updateLightingVisuals();
  updateClimateUI();
  rebuildWindParticles();
}

/* ===== SIMULASI REAL-TIME SUHU & KELEMBAPAN ===== */
setInterval(() => {
  if (!state.user) return;

  const ambientTemp = state.timeMode === "siang" ? 30.0 : state.timeMode === "cozy" ? 26.5 : 24.5;
  const profile = speedProfiles[state.speed];

  // Perubahan suhu aktual bertahap
  if (state.acOn) {
    const delta = state.acTargetTemp - state.actualTemp;
    if (Math.abs(delta) > 0.08) {
      state.actualTemp += Math.sign(delta) * Math.min(Math.abs(delta), profile.coolRate);
    }
  } else {
    const delta = ambientTemp - state.actualTemp;
    if (Math.abs(delta) > 0.08) {
      state.actualTemp += Math.sign(delta) * Math.min(Math.abs(delta), 0.14);
    }
  }

  // Perubahan kelembapan bertahap
  let humDelta = 0;
  if (state.humidifierOn) {
    humDelta += 0.9;
  }
  if (state.dehumidifierOn) {
    humDelta -= 1.0;
  }
  if (state.acOn && !state.humidifierOn) {
    // AC sedikit menurunkan kelembapan ke arah sejuk kering
    if (state.humidity > 42) humDelta -= 0.25;
  }
  if (!state.humidifierOn && !state.dehumidifierOn && !state.acOn) {
    // Kembali perlahan menuju target kelembapan / lingkungan (62%)
    const envHum = 62;
    humDelta += Math.sign(envHum - state.humidity) * 0.2;
  }

  // Auto-berhenti mendekati target jika humidifier/dehumidifier aktif
  if (state.humidifierOn && state.humidity >= state.targetHumidity + 8) {
    humDelta = 0;
  }
  if (state.dehumidifierOn && state.humidity <= state.targetHumidity - 8) {
    humDelta = 0;
  }

  state.humidity = Math.min(85, Math.max(28, state.humidity + humDelta));
  updateClimateUI();
}, 1200);

/* ===== EVENT LISTENER KONTROL ===== */
btnPower.addEventListener("click", () => {
  state.acOn = !state.acOn;
  updateAllUI();
});

btnTempDown.addEventListener("click", () => {
  if (state.acTargetTemp > 16) {
    state.acTargetTemp--;
    updateAllUI();
  }
});

btnTempUp.addEventListener("click", () => {
  if (state.acTargetTemp < 30) {
    state.acTargetTemp++;
    updateAllUI();
  }
});

speedButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    state.speed = btn.dataset.speed;
    updateAllUI();
  });
});

btnSwing.addEventListener("click", () => {
  state.swing = !state.swing;
  updateAllUI();
});

// Lampu
btnMainLamp.addEventListener("click", () => {
  state.mainLampOn = !state.mainLampOn;
  updateAllUI();
});

btnBedLamp.addEventListener("click", () => {
  state.bedLampOn = !state.bedLampOn;
  updateAllUI();
});

lampBrightness.addEventListener("input", (e) => {
  state.lampBrightness = Number(e.target.value);
  updateLightingVisuals();
});

lampColorButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    state.lampColor = btn.dataset.color;
    updateAllUI();
  });
});

modeButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    state.timeMode = btn.dataset.mode;
    updateAllUI();
  });
});

// Kelembapan
btnHumidifier.addEventListener("click", () => {
  state.humidifierOn = !state.humidifierOn;
  if (state.humidifierOn) state.dehumidifierOn = false;
  updateClimateUI();
});

btnDehumidifier.addEventListener("click", () => {
  state.dehumidifierOn = !state.dehumidifierOn;
  if (state.dehumidifierOn) state.humidifierOn = false;
  updateClimateUI();
});

targetHumSlider.addEventListener("input", (e) => {
  state.targetHumidity = Number(e.target.value);
  updateClimateUI();
});

/* ===== CANVAS ENGINE: ANGIN AC & KABUT HUMIDIFIER ===== */
const canvas = document.getElementById("windCanvas");
const ctx = canvas.getContext("2d");

let canvasWidth = 0;
let canvasHeight = 0;
let windRibbons = [];
let mistParticles = [];
let humidifierSteam = [];
let animTime = 0;

function getVentOrigin() {
  const stageRect = roomStage.getBoundingClientRect();
  const ventRect = acVent.getBoundingClientRect();
  return {
    x: ventRect.left - stageRect.left + ventRect.width * 0.5,
    y: ventRect.top - stageRect.top + ventRect.height * 0.75,
    width: Math.max(ventRect.width * 0.84, 80)
  };
}

function getHumidifierOrigin() {
  const stageRect = roomStage.getBoundingClientRect();
  const humRect = humidifierUnit.getBoundingClientRect();
  return {
    x: humRect.left - stageRect.left + humRect.width * 0.5,
    y: humRect.top - stageRect.top + 4
  };
}

function resizeCanvas() {
  const rect = roomStage.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) return;
  const dpr = window.devicePixelRatio || 1;
  canvasWidth = rect.width;
  canvasHeight = rect.height;
  canvas.width = Math.floor(rect.width * dpr);
  canvas.height = Math.floor(rect.height * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function createRibbon(randomProgress = false) {
  const vent = getVentOrigin();
  return {
    offsetX: (Math.random() - 0.5) * vent.width,
    progress: randomProgress ? Math.random() : 0,
    speedFactor: 0.75 + Math.random() * 0.55,
    spread: (Math.random() - 0.5) * 0.46,
    waveAmp: 8 + Math.random() * 14,
    waveFreq: 0.015 + Math.random() * 0.015,
    length: 95 + Math.random() * 115,
    thickness: 1.4 + Math.random() * 2.2,
    phase: Math.random() * Math.PI * 2
  };
}

function createParticle(randomLife = false) {
  const vent = getVentOrigin();
  return {
    x: vent.x + (Math.random() - 0.5) * vent.width,
    y: vent.y + Math.random() * 8,
    age: randomLife ? Math.random() * 110 : 0,
    maxAge: 75 + Math.random() * 85,
    radius: 1.6 + Math.random() * 3.6,
    driftAngle: (Math.random() - 0.5) * 0.55,
    speedMult: 0.7 + Math.random() * 0.7,
    sparkle: Math.random() > 0.6
  };
}

function createSteamPuff(randomLife = false) {
  const origin = getHumidifierOrigin();
  return {
    x: origin.x + (Math.random() - 0.5) * 8,
    y: origin.y,
    vx: (Math.random() - 0.5) * 0.45,
    vy: -0.9 - Math.random() * 0.8,
    radius: 5 + Math.random() * 8,
    age: randomLife ? Math.random() * 70 : 0,
    maxAge: 65 + Math.random() * 45
  };
}

function rebuildWindParticles() {
  const profile = speedProfiles[state.speed];

  while (windRibbons.length < profile.ribbonCount) {
    windRibbons.push(createRibbon(true));
  }
  if (windRibbons.length > profile.ribbonCount) {
    windRibbons.length = profile.ribbonCount;
  }

  while (mistParticles.length < profile.particleCount) {
    mistParticles.push(createParticle(true));
  }
  if (mistParticles.length > profile.particleCount) {
    mistParticles.length = profile.particleCount;
  }

  while (humidifierSteam.length < 24) {
    humidifierSteam.push(createSteamPuff(true));
  }
}

function getWindColor(alpha) {
  if (state.acTargetTemp <= 20) return `rgba(186, 230, 253, ${alpha})`;
  if (state.acTargetTemp <= 25) return `rgba(125, 211, 252, ${alpha})`;
  return `rgba(226, 232, 240, ${alpha})`;
}

function drawWindAnimation() {
  if (canvasWidth > 0 && canvasHeight > 0) {
    ctx.clearRect(0, 0, canvasWidth, canvasHeight);
    animTime += 0.025;

    // 1. Animasi Angin AC
    if (state.acOn) {
      const profile = speedProfiles[state.speed];
      const vent = getVentOrigin();
      const swingOffset = state.swing ? Math.sin(animTime * 1.45) * 0.28 : 0;
      const baseAngle = 2.38 + swingOffset;

      for (let i = 0; i < windRibbons.length; i++) {
        const r = windRibbons[i];
        r.progress += 0.0045 * profile.velocity * r.speedFactor;

        if (r.progress > 1) {
          windRibbons[i] = createRibbon(false);
          continue;
        }

        const maxDist = Math.max(canvasWidth * 0.78, 460);
        const headDist = r.progress * maxDist;
        const tailDist = Math.max(0, headDist - r.length);
        const angle = baseAngle + r.spread;

        const fade = Math.sin(r.progress * Math.PI);
        const alpha = fade * (state.speed === "turbo" ? 0.62 : 0.45);

        const startX = vent.x + r.offsetX;
        const startY = vent.y;
        const dirX = Math.cos(angle);
        const dirY = Math.sin(angle);
        const perpX = -dirY;
        const perpY = dirX;

        ctx.beginPath();
        const segments = 14;
        for (let s = 0; s <= segments; s++) {
          const d = tailDist + ((headDist - tailDist) * s) / segments;
          const wave = Math.sin(d * r.waveFreq - animTime * 3.5 + r.phase) * r.waveAmp * (d / maxDist + 0.25);
          const px = startX + dirX * d + perpX * wave;
          const py = startY + dirY * d + perpY * wave;
          if (s === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }

        const grad = ctx.createLinearGradient(
          startX + dirX * tailDist,
          startY + dirY * tailDist,
          startX + dirX * headDist,
          startY + dirY * headDist
        );
        grad.addColorStop(0, getWindColor(0));
        grad.addColorStop(0.55, getWindColor(alpha));
        grad.addColorStop(1, getWindColor(0));

        ctx.strokeStyle = grad;
        ctx.lineWidth = r.thickness;
        ctx.lineCap = "round";
        ctx.stroke();
      }

      for (let i = 0; i < mistParticles.length; i++) {
        const p = mistParticles[i];
        p.age += 1;

        if (p.age >= p.maxAge || p.x < -20 || p.y > canvasHeight + 20) {
          mistParticles[i] = createParticle(false);
          continue;
        }

        const angle = baseAngle + p.driftAngle;
        const step = profile.velocity * 1.45 * p.speedMult;
        p.x += Math.cos(angle) * step + Math.sin(animTime * 2 + i) * 0.35;
        p.y += Math.sin(angle) * step + Math.cos(animTime * 2 + i) * 0.25;

        const lifeRatio = p.age / p.maxAge;
        const alpha = Math.sin(lifeRatio * Math.PI) * (state.acTargetTemp <= 20 ? 0.72 : 0.45);

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = getWindColor(alpha);
        ctx.fill();

        if (state.acTargetTemp <= 20 && p.sparkle) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(255, 255, 255, ${alpha * 0.9})`;
          ctx.lineWidth = 1;
          const size = p.radius * 1.9;
          ctx.moveTo(p.x - size, p.y);
          ctx.lineTo(p.x + size, p.y);
          ctx.moveTo(p.x, p.y - size);
          ctx.lineTo(p.x, p.y + size);
          ctx.stroke();
        }
      }
    }

    // 2. Animasi Kabut Uap Humidifier (Kelembapan)
    if (state.humidifierOn) {
      for (let i = 0; i < humidifierSteam.length; i++) {
        const s = humidifierSteam[i];
        s.age += 1;
        if (s.age >= s.maxAge) {
          humidifierSteam[i] = createSteamPuff(false);
          continue;
        }

        const windPush = state.acOn ? -0.45 * speedProfiles[state.speed].velocity * 0.25 : 0;
        s.x += s.vx + windPush + Math.sin(animTime * 3 + i) * 0.25;
        s.y += s.vy;
        s.radius += 0.14;

        const ratio = s.age / s.maxAge;
        const alpha = Math.sin(ratio * Math.PI) * 0.32;

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(224, 242, 254, ${alpha})`;
        ctx.fill();
      }
    }
  }

  requestAnimationFrame(drawWindAnimation);
}

/* ===== RENDER DAFTAR UNIT KAMAR (TANPA PEMBAYARAN) ===== */
function renderRooms(filterKey = "all") {
  const filtered =
    filterKey === "all"
      ? rooms
      : rooms.filter((room) => room.filters.includes(filterKey));

  roomGrid.innerHTML = filtered
    .map(
      (room) => `
      <article class="room-card">
        <div class="room-banner" style="background: ${room.gradient};">
          <div class="banner-top">
            <span class="room-tag">${room.tag}</span>
            <span class="room-status">Tersedia</span>
          </div>
          <div class="banner-bottom">
            <span class="room-size">${room.size}</span>
          </div>
        </div>

        <div class="room-content">
          <h3 class="room-title">${room.name}</h3>
          <p class="room-desc">${room.desc}</p>

          <div class="facility-list">
            ${room.facilities.map((fac) => `<span class="facility-chip">${fac}</span>`).join("")}
          </div>

          <div class="room-footer">
            <span class="preset-info">AC ${room.preset.acTargetTemp}°C • RH ${room.preset.targetHumidity}%</span>
            <button class="btn btn-primary apply-room-btn" data-id="${room.id}" type="button">
              Coba Simulasi
            </button>
          </div>
        </div>
      </article>
    `
    )
    .join("");

  attachCardEffects();
}

function attachCardEffects() {
  document.querySelectorAll(".room-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * -6;
      const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 6;
      card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)";
    });
  });

  document.querySelectorAll(".apply-room-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const room = rooms.find((r) => r.id === Number(btn.dataset.id));
      if (!room) return;

      state.activeRoomName = room.name;
      state.acOn = true;
      state.acTargetTemp = room.preset.acTargetTemp;
      state.speed = room.preset.speed;
      state.lampColor = room.preset.lampColor;
      state.timeMode = room.preset.timeMode;
      state.targetHumidity = room.preset.targetHumidity;
      state.humidifierOn = room.preset.humidifierOn;
      state.dehumidifierOn = false;
      state.mainLampOn = true;
      state.bedLampOn = true;

      updateAllUI();
      document.getElementById("simulasi").scrollIntoView({ behavior: "smooth" });
      showToast("Preset Unit Diterapkan", `Simulasi berpindah ke ${room.name} (AC ${room.preset.acTargetTemp}°C, Lampu ${room.preset.lampColor.toUpperCase()}).`);
    });
  });
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderRooms(btn.dataset.filter);
  });
});

/* ===== INISIALISASI ===== */
window.addEventListener("resize", resizeCanvas);

renderRooms("all");
requestAnimationFrame(drawWindAnimation);

// Cek sesi login tersimpan di localStorage
const savedUser = localStorage.getItem(STORAGE_KEY);
if (savedUser) {
  setLoggedInUI(savedUser);
} else {
  setLoggedOutUI();
}
