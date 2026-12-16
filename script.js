// =========================================================================
// 1. BASIS PENGETAHUAN ARSITEKTUR MBARU NIANG (GENERATIVE UI & PERSONA)
// =========================================================================
const KNOWLEDGE_BASE = {
  overview: {
    tag: "STRUKTUR KESELURUHAN",
    title: "Arsitektur Mbaru Niang",
    wisatawan:
      "Rumah adat berbentuk kerucut setinggi ±15 meter di Desa Wae Rebo, Manggarai, Flores. Bentuk kerucutnya melambangkan persatuan dan perlindungan bagi seluruh keluarga besar yang tinggal di dalamnya.",
    arsitek:
      "Struktur kerucut hiperbolik/konikal dengan rasio tinggi terhadap diameter dasar ~1.2:1. Menggunakan sistem rangka kayu-bambu fleksibel (ductile) tanpa paku logam untuk meredam gaya lateral gempa dan angin pegunungan.",
    specs: [
      { label: "Tinggi Total", val: "± 15 Meter" },
      { label: "Jumlah Lantai", val: "5 Tingkat" },
      { label: "Sambungan", val: "Pasak & Rotan" },
      { label: "Material Atap", val: "Ijuk Aren" }
    ],
    camera: { pos: [16, 11, 18], target: [0, 6, 0], label: "Panorama Keseluruhan" }
  },
  tiang: {
    tag: "FONDASI & KOLOM UTAMA",
    title: "Siri Bongkok & Batu Umpak",
    wisatawan:
      "Tiang utama dari kayu worok kokoh berdiri di atas batu umpak agar kayu tidak cepat lapuk oleh kelembapan tanah pegunungan Wae Rebo.",
    arsitek:
      "Kolom utama kayu Worok (Dysoxylum) berdiameter ±35 cm bertumpu pada umpak batu alam (sendi/pin support) untuk memutus kapilaritas air tanah dan mencegah tekuk (buckling) pada beban aksial puncak.",
    specs: [
      { label: "Material Tiang", val: "Kayu Worok" },
      { label: "Tumpuan", val: "Batu Umpak" },
      { label: "Diameter Kolom", val: "± 35 - 40 cm" },
      { label: "Sistem Gaya", val: "Aksial & Sendi" }
    ],
    camera: { pos: [7, 3.5, 8], target: [0, 2, 0], label: "Fokus Fondasi & Tiang" }
  },
  lutur: {
    tag: "TINGKAT 1 • ZONA HUNIAN",
    title: "Lantai 1: Lutur (Ruang Keluarga)",
    wisatawan:
      "Lantai dasar tempat berkumpulnya keluarga, menerima tamu, memasak di tungku pusat, dan tidur di bilik-bilik melingkar.",
    arsitek:
      "Pelat lantai panggung berjarak ±1.2 m dari permukaan tanah dengan gelagar kayu melingkar. Memiliki perapian pusat (rapu) yang asapnya berfungsi mengawetkan struktur kayu dan ijuk di atasnya.",
    specs: [
      { label: "Fungsi Utama", val: "Hunian & Dapur" },
      { label: "Elevasi", val: "+1.20 Meter" },
      { label: "Konfigurasi", val: "Radial Melingkar" },
      { label: "Sirkulasi Udara", val: "Asap Pengawet" }
    ],
    camera: { pos: [9, 4.5, 9], target: [0, 2.5, 0], label: "Fokus Lantai 1 (Lutur)" }
  },
  lobo: {
    tag: "TINGKAT 2 • LOTENG PENYIMPANAN",
    title: "Lantai 2: Lobo (Loteng Bahan Makanan)",
    wisatawan:
      "Loteng tepat di atas ruang hunian yang digunakan warga untuk menyimpan hasil panen sehari-hari seperti jagung, kopi, dan umbi-umbian.",
    arsitek:
      "Diafragma lantai kedua yang mengikat ring balok keliling pada ketinggian ±4.8 m, mendistribusikan beban gravitasi dari rangka atap miring menuju kolom perimeter.",
    specs: [
      { label: "Fungsi Utama", val: "Gudang Pangan" },
      { label: "Elevasi", val: "+4.80 Meter" },
      { label: "Beban Desain", val: "Logistik Harian" },
      { label: "Akses", val: "Tangga Kayu" }
    ],
    camera: { pos: [8.5, 6.5, 8.5], target: [0, 5, 0], label: "Fokus Lantai 2 (Lobo)" }
  },
  lentar: {
    tag: "TINGKAT 3 • PENYIMPANAN BENIH",
    title: "Lantai 3: Lentar (Lumbung Benih)",
    wisatawan:
      "Tingkat ketiga khusus menyimpan benih-benih tanaman unggul untuk musim tanam berikutnya agar tetap kering dan bebas hama.",
    arsitek:
      "Tingkat ketiga dengan diameter menyempit mengikuti kemiringan kasau kerucut (±65°). Terpapar sirkulasi udara hangat dan kering dari bawah sehingga kelembapan relatif terjaga rendah.",
    specs: [
      { label: "Fungsi Utama", val: "Lumbung Benih" },
      { label: "Elevasi", val: "+7.60 Meter" },
      { label: "Mikroklimat", val: "Hangat & Kering" },
      { label: "Kemiringan Atap", val: "± 65 Derajat" }
    ],
    camera: { pos: [7.5, 8.8, 7.5], target: [0, 7.6, 0], label: "Fokus Lantai 3 (Lentar)" }
  },
  lempa: {
    tag: "TINGKAT 4 • CADANGAN DARURAT",
    title: "Lantai 4: Lempa Rae (Cadangan Paceklik)",
    wisatawan:
      "Lumbung cadangan bahan makanan apabila terjadi musim kering panjang atau gagal panen di desa.",
    arsitek:
      "Struktur cincin pengaku atas (upper compression ring) yang menahan gaya tekan lateral dari kasau-kasau bambu sebelum bertemu di puncak kerucut.",
    specs: [
      { label: "Fungsi Utama", val: "Cadangan Pangan" },
      { label: "Elevasi", val: "+10.20 Meter" },
      { label: "Peran Struktur", val: "Cincin Pengaku" },
      { label: "Ketahanan", val: "Anti Lembap" }
    ],
    camera: { pos: [6.5, 11, 6.5], target: [0, 10.2, 0], label: "Fokus Lantai 4 (Lempa Rae)" }
  },
  hekang: {
    tag: "TINGKAT 5 • PUNCAK SAKRAL",
    title: "Lantai 5: Hekang Kode (Ruang Sesajian)",
    wisatawan:
      "Tingkat paling atas dan paling sakral yang dikhususkan untuk meletakkan sesajian persembahan bagi leluhur Wae Rebo.",
    arsitek:
      "Simpul puncak (apex node) tempat bertemunya seluruh kasau bambu dan tiang utama. Mengunci stabilitas geometri kerucut secara tiga dimensi.",
    specs: [
      { label: "Fungsi Utama", val: "Sakral / Leluhur" },
      { label: "Elevasi", val: "+12.50 Meter" },
      { label: "Geometri", val: "Simpul Puncak" },
      { label: "Akses", val: "Terbatas / Adat" }
    ],
    camera: { pos: [6, 13.5, 6], target: [0, 12.5, 0], label: "Fokus Lantai 5 (Hekang Kode)" }
  },
  atap: {
    tag: "SELUBUNG & PENUTUP ATAP",
    title: "Atap Kerucut Ijuk & Ikatan Rotan",
    wisatawan:
      "Atap ijuk tebal hampir menyentuh tanah untuk menahan angin kencang serta menjaga suhu di dalam rumah tetap hangat di malam hari yang dingin.",
    arsitek:
      "Penutup ijuk aren berlapis di atas reng dan kasau bambu petung dengan ikatan tali rotan (Calamus). Kemiringan curam mempercepat aliran air hujan dan mengurangi koefisien tekanan angin.",
    specs: [
      { label: "Penutup", val: "Ijuk Aren Berlapis" },
      { label: "Rangka Atap", val: "Bambu & Kasau" },
      { label: "Pengikat", val: "Tali Rotan Alami" },
      { label: "Isolasi Termal", val: "Tinggi (Suhu ±18°C)" }
    ],
    camera: { pos: [14, 9, 15], target: [0, 7, 0], label: "Fokus Atap Kerucut Ijuk" }
  }
};

// State Global
let currentPersona = "wisatawan";
let currentPartKey = "overview";
let is2DMode = false;
let isXRay = false;
let keyframeProgress = 100;
let isPlayingKeyframe = false;

// =========================================================================
// 2. INISIALISASI THREE.JS (MODEL PROSEDURAL MBARU NIANG 3D)
// =========================================================================
const container = document.getElementById("canvas-3d-container");
const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x0f1613, 0.018);

const camera = new THREE.PerspectiveCamera(
  45,
  container.clientWidth / container.clientHeight,
  0.1,
  100
);
camera.position.set(16, 11, 18);

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setSize(container.clientWidth, container.clientHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
container.appendChild(renderer.domElement);

const controls = new THREE.OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.autoRotate = true;
controls.autoRotateSpeed = 0.8;
controls.target.set(0, 6, 0);

// Pencahayaan
const ambientLight = new THREE.AmbientLight(0xfff5e4, 0.65);
scene.add(ambientLight);

const dirLight = new THREE.DirectionalLight(0xffdfba, 1.1);
dirLight.position.set(15, 25, 15);
dirLight.castShadow = true;
scene.add(dirLight);

const rimLight = new THREE.PointLight(0x40916c, 0.7, 40);
rimLight.position.set(-12, 8, -12);
scene.add(rimLight);

// Tanah & Pelataran Desa Wae Rebo
const groundGeo = new THREE.CircleGeometry(18, 48);
const groundMat = new THREE.MeshStandardMaterial({ color: 0x1c2b23, roughness: 0.9 });
const ground = new THREE.Mesh(groundGeo, groundMat);
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);

// Grup Komponen Konstruksi (Untuk Animasi Keyframe)
const groupFoundation = new THREE.Group(); // Tahap 1 (0 - 25%)
const groupFloors = new THREE.Group();     // Tahap 2 (25 - 50%)
const groupRafters = new THREE.Group();    // Tahap 3 (50 - 75%)
const groupRoof = new THREE.Group();       // Tahap 4 (75 - 100%)
scene.add(groupFoundation, groupFloors, groupRafters, groupRoof);

// --- TAHAP 1: Batu Umpak & Tiang Utama (Siri Bongkok) ---
const stoneMat = new THREE.MeshStandardMaterial({ color: 0x7d858c, roughness: 0.85 });
const woodMat = new THREE.MeshStandardMaterial({ color: 0x8b5a2b, roughness: 0.7 });

// Tiang Utama Pusat
const centerStone = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.55, 0.5, 12), stoneMat);
centerStone.position.y = 0.25;
groupFoundation.add(centerStone);

const mainPillar = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 13.5, 16), woodMat);
mainPillar.position.y = 7.25;
groupFoundation.add(mainPillar);

// 8 Tiang Keliling & Batu Umpak
const numPillars = 8;
const baseRadius = 4.6;
for (let i = 0; i < numPillars; i++) {
  const angle = (i / numPillars) * Math.PI * 2;
  const x = Math.cos(angle) * baseRadius;
  const z = Math.sin(angle) * baseRadius;

  const stone = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.4, 0.45, 10), stoneMat);
  stone.position.set(x, 0.225, z);
  groupFoundation.add(stone);

  const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 4.6, 12), woodMat);
  pillar.position.set(x, 2.75, z);
  groupFoundation.add(pillar);
}

// --- TAHAP 2: 5 Tingkatan Lantai (Lutur, Lobo, Lentar, Lempa Rae, Hekang Kode) ---
const floorLevels = [
  { name: "lutur", y: 1.4, r: 5.2, color: 0xd4a373 },
  { name: "lobo", y: 4.8, r: 3.9, color: 0xc9935b },
  { name: "lentar", y: 7.6, r: 2.8, color: 0xbd8346 },
  { name: "lempa", y: 10.2, r: 1.8, color: 0xb07233 },
  { name: "hekang", y: 12.5, r: 0.95, color: 0xe9c46a }
];

const floorMeshes = [];
floorLevels.forEach((lvl) => {
  const floorGeo = new THREE.CylinderGeometry(lvl.r, lvl.r, 0.22, 32);
  const floorMat = new THREE.MeshStandardMaterial({ color: lvl.color, roughness: 0.65 });
  const floorMesh = new THREE.Mesh(floorGeo, floorMat);
  floorMesh.position.y = lvl.y;
  floorMesh.userData = { partKey: lvl.name };
  groupFloors.add(floorMesh);
  floorMeshes.push(floorMesh);

  // Ring Balok Pengikat
  const ringGeo = new THREE.TorusGeometry(lvl.r, 0.08, 8, 32);
  const ringMesh = new THREE.Mesh(ringGeo, woodMat);
  ringMesh.rotation.x = Math.PI / 2;
  ringMesh.position.y = lvl.y - 0.1;
  groupFloors.add(ringMesh);
});

// --- TAHAP 3: Kasau Bambu Kerucut & Ikatan Rotan ---
const bambooMat = new THREE.MeshStandardMaterial({ color: 0xc2b280, roughness: 0.6 });
const numRafters = 24;
for (let i = 0; i < numRafters; i++) {
  const angle = (i / numRafters) * Math.PI * 2;
  const rBottom = 5.7;
  const yBottom = 0.9;
  const yTop = 14.3;

  const start = new THREE.Vector3(Math.cos(angle) * rBottom, yBottom, Math.sin(angle) * rBottom);
  const end = new THREE.Vector3(0, yTop, 0);
  const dist = start.distanceTo(end);

  const rafterGeo = new THREE.CylinderGeometry(0.04, 0.06, dist, 8);
  const rafter = new THREE.Mesh(rafterGeo, bambooMat);
  rafter.position.copy(start).lerp(end, 0.5);
  rafter.quaternion.setFromUnitVectors(
    new THREE.Vector3(0, 1, 0),
    end.clone().sub(start).normalize()
  );
  groupRafters.add(rafter);
}

// --- TAHAP 4: Selubung Atap Kerucut Ijuk & Ornamen Puncak ---
const thatchMat = new THREE.MeshStandardMaterial({
  color: 0x3b332b,
  roughness: 0.95,
  side: THREE.DoubleSide,
  transparent: true,
  opacity: 1.0
});

const coneGeo = new THREE.ConeGeometry(5.9, 13.8, 36, 1, true);
const roofCone = new THREE.Mesh(coneGeo, thatchMat);
roofCone.position.y = 7.7;
groupRoof.add(roofCone);

// Ornamen Puncak Niang (Tanduk / Mahkota)
const finialMat = new THREE.MeshStandardMaterial({ color: 0xe9c46a, metalness: 0.3, roughness: 0.4 });
const finial = new THREE.Mesh(new THREE.ConeGeometry(0.32, 1.1, 12), finialMat);
finial.position.y = 14.9;
groupRoof.add(finial);

// Animasi Transisi Kamera (Generative UI Camera Rig)
let targetCamPos = new THREE.Vector3(16, 11, 18);
let targetLookAt = new THREE.Vector3(0, 6, 0);
let isTransitioningCam = false;

function focusCameraOnPart(partKey) {
  const data = KNOWLEDGE_BASE[partKey] || KNOWLEDGE_BASE.overview;
  targetCamPos.set(...data.camera.pos);
  targetLookAt.set(...data.camera.target);
  isTransitioningCam = true;
  document.getElementById("camera-status").textContent = `Kamera: ${data.camera.label}`;

  // Aktifkan X-Ray otomatis jika melihat lantai bagian dalam
  if (["lutur", "lobo", "lentar", "lempa", "hekang", "tiang"].includes(partKey) && !isXRay) {
    setXRayMode(true);
  }
}

// =========================================================================
// 3. SISTEM ANIMASI KEYFRAME KONSTRUKSI (0% - 100%)
// =========================================================================
const slider = document.getElementById("keyframe-slider");
const kfTitle = document.getElementById("keyframe-title");
const kfSteps = document.querySelectorAll(".kf-step");

function applyKeyframeProgress(val) {
  keyframeProgress = Number(val);
  slider.value = keyframeProgress;

  // Tahap 1: Fondasi & Tiang (0 - 25)
  const p1 = Math.min(Math.max(keyframeProgress / 25, 0), 1);
  groupFoundation.visible = p1 > 0;
  groupFoundation.scale.y = Math.max(0.01, p1);

  // Tahap 2: Rangka 5 Lantai (25 - 50)
  const p2 = Math.min(Math.max((keyframeProgress - 25) / 25, 0), 1);
  groupFloors.visible = p2 > 0;
  groupFloors.position.y = (1 - p2) * 3;
  groupFloors.scale.setScalar(Math.max(0.01, p2));

  // Tahap 3: Kasau Bambu (50 - 75)
  const p3 = Math.min(Math.max((keyframeProgress - 50) / 25, 0), 1);
  groupRafters.visible = p3 > 0;
  groupRafters.scale.setScalar(Math.max(0.01, p3));

  // Tahap 4: Atap Ijuk (75 - 100)
  const p4 = Math.min(Math.max((keyframeProgress - 75) / 25, 0), 1);
  groupRoof.visible = p4 > 0;
  groupRoof.position.y = (1 - p4) * 4;

  // Sinkronisasi Fallback 2D SVG
  document.getElementById("svg-stage-1").style.opacity = p1 > 0.1 ? 1 : 0.15;
  document.getElementById("svg-stage-2").style.opacity = p2 > 0.1 ? 1 : 0.15;
  document.getElementById("svg-stage-4").style.opacity = p4 > 0.1 ? 1 : 0.15;

  // Update Label Tahapan
  kfSteps.forEach((btn) => btn.classList.remove("active"));
  if (keyframeProgress <= 25) {
    kfTitle.textContent = `Keyframe 01: Fondasi Batu Umpak & Tiang Worok (${keyframeProgress}%)`;
    kfSteps[0].classList.add("active");
  } else if (keyframeProgress <= 50) {
    kfTitle.textContent = `Keyframe 02: Pemasangan 5 Tingkatan Lantai (${keyframeProgress}%)`;
    kfSteps[1].classList.add("active");
  } else if (keyframeProgress <= 75) {
    kfTitle.textContent = `Keyframe 03: Perakitan Kasau Bambu & Ikatan Rotan (${keyframeProgress}%)`;
    kfSteps[2].classList.add("active");
  } else {
    kfTitle.textContent = `Keyframe 04: Penutup Atap Ijuk & Puncak Niang (${keyframeProgress}%)`;
    kfSteps[3].classList.add("active");
  }
}

slider.addEventListener("input", (e) => {
  isPlayingKeyframe = false;
  document.getElementById("btn-play-keyframe").textContent = "▶ Putar Konstruksi";
  applyKeyframeProgress(e.target.value);
});

kfSteps.forEach((btn) => {
  btn.addEventListener("click", () => {
    isPlayingKeyframe = false;
    document.getElementById("btn-play-keyframe").textContent = "▶ Putar Konstruksi";
    applyKeyframeProgress(btn.dataset.val);
  });
});

document.getElementById("btn-play-keyframe").addEventListener("click", (e) => {
  isPlayingKeyframe = !isPlayingKeyframe;
  if (isPlayingKeyframe && keyframeProgress >= 100) {
    keyframeProgress = 0;
  }
  e.target.textContent = isPlayingKeyframe ? "⏸ Jeda Animasi" : "▶ Putar Konstruksi";
});

// =========================================================================
// 4. GENERATIVE UI PANEL & PERSONA TOGGLE
// =========================================================================
function updateGenerativeUIPanel(partKey) {
  currentPartKey = partKey;
  const data = KNOWLEDGE_BASE[partKey] || KNOWLEDGE_BASE.overview;

  document.getElementById("info-tag").textContent = data.tag;
  document.getElementById("info-title").textContent = data.title;
  document.getElementById("info-desc").textContent =
    currentPersona === "arsitek" ? data.arsitek : data.wisatawan;

  const specGrid = document.getElementById("info-specs");
  specGrid.innerHTML = data.specs
    .map(
      (s) => `
      <div class="spec-item">
        <span>${s.label}</span>
        <strong>${s.val}</strong>
      </div>`
    )
    .join("");
}

// Persona Switch (Wisatawan vs Arsitek)
document.querySelectorAll(".seg-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".seg-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentPersona = btn.dataset.persona;
    updateGenerativeUIPanel(currentPartKey);
  });
});

// =========================================================================
// 5. KONTROL VIEWPORT (X-RAY, AUTO ROTATE, FALLBACK 2D)
// =========================================================================
function setXRayMode(state) {
  isXRay = state;
  const btn = document.getElementById("btn-xray");
  btn.classList.toggle("active", isXRay);
  thatchMat.opacity = isXRay ? 0.22 : 1.0;
  thatchMat.depthWrite = !isXRay;
}

document.getElementById("btn-xray").addEventListener("click", () => setXRayMode(!isXRay));

document.getElementById("btn-autorotate").addEventListener("click", (e) => {
  controls.autoRotate = !controls.autoRotate;
  e.target.classList.toggle("active", controls.autoRotate);
});

document.getElementById("btn-reset-cam").addEventListener("click", () => {
  setXRayMode(false);
  updateGenerativeUIPanel("overview");
  focusCameraOnPart("overview");
});

// Toggle 3D vs Fallback 2D
document.getElementById("btn-toggle-2d").addEventListener("click", () => {
  is2DMode = !is2DMode;
  document.getElementById("canvas-3d-container").classList.toggle("hidden", is2DMode);
  document.getElementById("fallback-2d-container").classList.toggle("hidden", !is2DMode);
  document.getElementById("view-mode-label").textContent = is2DMode ? "Kembali ke 3D" : "Fallback 2D";
});

// Klik Hotspot pada Fallback 2D
document.querySelectorAll(".svg-hotspot").forEach((el) => {
  el.addEventListener("click", () => {
    const part = el.dataset.part;
    updateGenerativeUIPanel(part);
  });
});

// =========================================================================
// 6. ASISTEN WAE REBO (CONVERSATIONAL AI + GENERATIVE UI ROUTER)
// =========================================================================
const chatMessages = document.getElementById("chat-messages");
const chatForm = document.getElementById("chat-form");
const chatInput = document.getElementById("chat-input");

function detectIntentPart(query) {
  const q = query.toLowerCase();
  if (q.includes("tiang") || q.includes("fondasi") || q.includes("umpak") || q.includes("worok")) return "tiang";
  if (q.includes("lutur") || q.includes("lantai 1") || q.includes("tingkat 1") || q.includes("hunian")) return "lutur";
  if (q.includes("lobo") || q.includes("lantai 2") || q.includes("tingkat 2") || q.includes("loteng")) return "lobo";
  if (q.includes("lentar") || q.includes("lantai 3") || q.includes("tingkat 3") || q.includes("benih")) return "lentar";
  if (q.includes("lempa") || q.includes("lantai 4") || q.includes("tingkat 4") || q.includes("paceklik")) return "lempa";
  if (q.includes("hekang") || q.includes("lantai 5") || q.includes("tingkat 5") || q.includes("sesajian") || q.includes("puncak")) return "hekang";
  if (q.includes("atap") || q.includes("ijuk") || q.includes("kerucut") || q.includes("rotan") || q.includes("paku")) return "atap";
  return "overview";
}

function appendChatMessage(sender, text) {
  const div = document.createElement("div");
  div.className = `msg ${sender}`;
  div.innerHTML = text;
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function handleAssistantQuery(query) {
  appendChatMessage("user", query);

  const detectedPart = detectIntentPart(query);
  const info = KNOWLEDGE_BASE[detectedPart];

  // Generative UI: Perbarui panel informasi & arahkan kamera 3D
  updateGenerativeUIPanel(detectedPart);
  focusCameraOnPart(detectedPart);

  // Pastikan keyframe penuh agar bagian yang ditanyakan terlihat jelas
  if (keyframeProgress < 100 && detectedPart !== "tiang") {
    applyKeyframeProgress(100);
  }

  const replyText =
    currentPersona === "arsitek"
      ? `<strong>[${info.title}]</strong> ${info.arsitek} <em>(Kamera 3D diarahkan ke komponen terkait)</em>.`
      : `<strong>[${info.title}]</strong> ${info.wisatawan} <em>(Kamera 3D diarahkan ke bagian ini)</em>.`;

  setTimeout(() => {
    appendChatMessage("ai", replyText);
  }, 320);
}

chatForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const q = chatInput.value.trim();
  if (!q) return;
  chatInput.value = "";
  handleAssistantQuery(q);
});

document.querySelectorAll(".prompt-chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    handleAssistantQuery(chip.dataset.q);
  });
});

// =========================================================================
// 7. VIDEO EDUKASI & SIMULASI KONSTRUKSI SINEMATIK (HTML5 CANVAS + VOICE)
// =========================================================================
const videoModal = document.getElementById("video-modal");
const vidCanvas = document.getElementById("video-canvas");
const vCtx = vidCanvas.getContext("2d");
const vidSubtitle = document.getElementById("video-subtitle");
const vidTimeline = document.getElementById("vid-timeline");
const vidTimer = document.getElementById("vid-timer");

let vidPlaying = false;
let vidProgress = 0; // 0 - 100 (Durasi total 24 detik)
let vidVoiceEnabled = true;
let lastSpokenChapter = -1;

const VIDEO_CHAPTERS = [
  {
    max: 25,
    text: "Babak 1: Pemasangan Batu Umpak & Pendirian Tiang Utama Kayu Worok (Siri Bongkok)"
  },
  {
    max: 50,
    text: "Babak 2: Penyusunan Struktur 5 Tingkat Lantai (Lutur, Lobo, Lentar, Lempa Rae, Hekang Kode)"
  },
  {
    max: 75,
    text: "Babak 3: Perakitan Kasau Bambu Kerucut & Pengikatan Tali Rotan Tanpa Paku Logam"
  },
  {
    max: 100,
    text: "Babak 4: Pemasangan Lapisan Atap Ijuk Aren & Upacara Puncak Niang Wae Rebo"
  }
];

function speakSubtitle(text) {
  if (!vidVoiceEnabled || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "id-ID";
  utter.rate = 1.02;
  window.speechSynthesis.speak(utter);
}

function renderVideoFrame(progress) {
  const w = vidCanvas.width;
  const h = vidCanvas.height;
  vCtx.clearRect(0, 0, w, h);

  // Latar Langit Pegunungan Flores
  const skyGrad = vCtx.createLinearGradient(0, 0, 0, h);
  skyGrad.addColorStop(0, "#0e1714");
  skyGrad.addColorStop(1, "#1e332b");
  vCtx.fillStyle = skyGrad;
  vCtx.fillRect(0, 0, w, h);

  // Siluet Bukit Wae Rebo
  vCtx.fillStyle = "#14241e";
  vCtx.beginPath();
  vCtx.moveTo(0, 320);
  vCtx.quadraticCurveTo(220, 210, 440, 290);
  vCtx.quadraticCurveTo(640, 220, w, 280);
  vCtx.lineTo(w, h);
  vCtx.lineTo(0, h);
  vCtx.fill();

  // Tanah Pelataran
  vCtx.fillStyle = "#3b2f26";
  vCtx.fillRect(0, 355, w, 65);

  const cx = w / 2;
  const baseY = 355;

  // Tahap 1: Batu Umpak & Tiang Utama (0 - 25%)
  const p1 = Math.min(progress / 25, 1);
  if (p1 > 0) {
    vCtx.fillStyle = "#8d99ae";
    vCtx.fillRect(cx - 110, baseY - 16, 24, 16);
    vCtx.fillRect(cx - 14, baseY - 16, 28, 16);
    vCtx.fillRect(cx + 86, baseY - 16, 24, 16);

    vCtx.fillStyle = "#9c6644";
    const mainH = 265 * p1;
    vCtx.fillRect(cx - 8, baseY - 16 - mainH, 16, mainH);

    const sideH = 85 * p1;
    vCtx.fillRect(cx - 104, baseY - 16 - sideH, 12, sideH);
    vCtx.fillRect(cx + 92, baseY - 16 - sideH, 12, sideH);
  }

  // Tahap 2: 5 Tingkatan Lantai (25 - 50%)
  const p2 = Math.min(Math.max((progress - 25) / 25, 0), 1);
  if (p2 > 0) {
    const levels = [
      { y: 325, w: 280 },
      { y: 265, w: 220 },
      { y: 210, w: 165 },
      { y: 160, w: 115 },
      { y: 115, w: 65 }
    ];
    vCtx.strokeStyle = "#e9c46a";
    vCtx.lineWidth = 5;
    levels.forEach((lvl) => {
      const curW = lvl.w * p2;
      vCtx.beginPath();
      vCtx.moveTo(cx - curW / 2, lvl.y);
      vCtx.lineTo(cx + curW / 2, lvl.y);
      vCtx.stroke();
    });
  }

  // Tahap 3: Kasau Bambu Kerucut (50 - 75%)
  const p3 = Math.min(Math.max((progress - 50) / 25, 0), 1);
  if (p3 > 0) {
    vCtx.strokeStyle = "#d4a373";
    vCtx.lineWidth = 2.5;
    for (let i = -4; i <= 4; i++) {
      const bx = cx + i * 42;
      const tx = cx;
      const ty = 60;
      vCtx.beginPath();
      vCtx.moveTo(bx, baseY - 15);
      vCtx.lineTo(bx + (tx - bx) * p3, baseY - 15 + (ty - (baseY - 15)) * p3);
      vCtx.stroke();
    }
  }

  // Tahap 4: Penutup Atap Ijuk (75 - 100%)
  const p4 = Math.min(Math.max((progress - 75) / 25, 0), 1);
  if (p4 > 0) {
    vCtx.fillStyle = `rgba(54, 46, 39, ${0.88 * p4})`;
    vCtx.beginPath();
    vCtx.moveTo(cx, 52);
    vCtx.lineTo(cx - 185, baseY - 10);
    vCtx.lineTo(cx + 185, baseY - 10);
    vCtx.closePath();
    vCtx.fill();

    // Puncak Niang
    vCtx.fillStyle = "#e9c46a";
    vCtx.beginPath();
    vCtx.arc(cx, 48, 7 * p4, 0, Math.PI * 2);
    vCtx.fill();
  }

  // Watermark & Info Babak di Canvas Video
  vCtx.fillStyle = "rgba(233, 196, 106, 0.9)";
  vCtx.font = "bold 13px sans-serif";
  vCtx.fillText("SIMULASI KONSTRUKSI MBARU NIANG • WAE REBO", 22, 30);

  // Update Subtitle & Timer
  const chapterIdx = VIDEO_CHAPTERS.findIndex((c) => progress <= c.max);
  if (chapterIdx !== -1) {
    vidSubtitle.textContent = VIDEO_CHAPTERS[chapterIdx].text;
    if (vidPlaying && chapterIdx !== lastSpokenChapter) {
      lastSpokenChapter = chapterIdx;
      speakSubtitle(VIDEO_CHAPTERS[chapterIdx].text);
    }
  }

  const sec = Math.floor((progress / 100) * 24);
  vidTimer.textContent = `00:${String(sec).padStart(2, "0")} / 00:24`;
  vidTimeline.value = progress;
}

// Event Modal Video
document.getElementById("btn-open-video").addEventListener("click", () => {
  videoModal.classList.remove("hidden");
  vidProgress = 0;
  lastSpokenChapter = -1;
  vidPlaying = true;
  document.getElementById("btn-vid-play").textContent = "⏸ Jeda";
});

document.getElementById("btn-close-video").addEventListener("click", () => {
  videoModal.classList.add("hidden");
  vidPlaying = false;
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
});

document.getElementById("btn-vid-play").addEventListener("click", (e) => {
  vidPlaying = !vidPlaying;
  if (vidPlaying && vidProgress >= 100) {
    vidProgress = 0;
    lastSpokenChapter = -1;
  }
  e.target.textContent = vidPlaying ? "⏸ Jeda" : "▶ Putar";
});

vidTimeline.addEventListener("input", (e) => {
  vidProgress = Number(e.target.value);
  renderVideoFrame(vidProgress);
});

document.getElementById("btn-vid-voice").addEventListener("click", (e) => {
  vidVoiceEnabled = !vidVoiceEnabled;
  e.target.textContent = vidVoiceEnabled ? "🔊 Suara: ON" : "🔇 Suara: OFF";
  if (!vidVoiceEnabled && "speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
});

// Tab Switcher di dalam Modal Video
document.querySelectorAll(".vtab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".vtab").forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    const isSim = tab.dataset.tab === "simulasi";
    document.getElementById("tab-simulasi").classList.toggle("hidden", !isSim);
    document.getElementById("tab-dokumenter").classList.toggle("hidden", isSim);
    if (!isSim) {
      vidPlaying = false;
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    }
  });
});

// =========================================================================
// 8. LOOP RENDER UTAMA & RESPONSIVE RESIZE
// =========================================================================
function animate() {
  requestAnimationFrame(animate);

  // Animasi Keyframe Otomatis
  if (isPlayingKeyframe) {
    keyframeProgress += 0.35;
    if (keyframeProgress >= 100) {
      keyframeProgress = 100;
      isPlayingKeyframe = false;
      document.getElementById("btn-play-keyframe").textContent = "▶ Putar Konstruksi";
    }
    applyKeyframeProgress(Math.round(keyframeProgress));
  }

  // Transisi Kamera 3D Halus (Generative UI)
  if (isTransitioningCam) {
    camera.position.lerp(targetCamPos, 0.06);
    controls.target.lerp(targetLookAt, 0.06);
    if (camera.position.distanceTo(targetCamPos) < 0.08) {
      isTransitioningCam = false;
    }
  }

  // Update Pemutar Video Simulasi Canvas
  if (vidPlaying) {
    vidProgress += 0.14;
    if (vidProgress >= 100) {
      vidProgress = 100;
      vidPlaying = false;
      document.getElementById("btn-vid-play").textContent = "▶ Putar Ulang";
    }
    renderVideoFrame(vidProgress);
  }

  controls.update();
  renderer.render(scene, camera);
}

window.addEventListener("resize", () => {
  if (!container.clientWidth || !container.clientHeight) return;
  camera.aspect = container.clientWidth / container.clientHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(container.clientWidth, container.clientHeight);
});

// Inisialisasi Awal
updateGenerativeUIPanel("overview");
applyKeyframeProgress(100);
renderVideoFrame(0);
animate();
