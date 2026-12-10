/**
 * Main Application Controller for Safety Sign Matters
 * Upgraded with:
 * - High-Engagement Interactive Animations & Micro-Interactions
 * - Confetti Celebration Particle Engine
 * - Rich Illustrated SVG Scene Environments (Gate, Warehouse Cutaway, Evacuation Blueprint)
 * - Interactive Body-Callouts on Pak Bima (APD)
 * - Hands-on Interactive APAR TATS Execution
 * - Dramatic Incident Camera Shake & Celebratory Chimes
 */

// =========================================================================
// CONFETTI CELEBRATION ENGINE
// =========================================================================
const ConfettiEngine = {
  canvas: null,
  ctx: null,
  particles: [],
  animFrame: null,

  init() {
    if (!this.canvas) {
      this.canvas = document.createElement("canvas");
      this.canvas.id = "confetti-canvas";
      document.body.appendChild(this.canvas);
      this.ctx = this.canvas.getContext("2d");
      this.resize();
      window.addEventListener("resize", () => this.resize());
    }
  },

  resize() {
    if (this.canvas) {
      this.canvas.width = window.innerWidth;
      this.canvas.height = window.innerHeight;
    }
  },

  burst(originX = window.innerWidth / 2, originY = window.innerHeight * 0.45, count = 60) {
    this.init();
    const colors = ["#dc2626", "#f59e0b", "#2563eb", "#16a34a", "#9333ea", "#ea580c", "#facc15", "#38bdf8", "#ec4899"];
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 9 + 4;
      this.particles.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 5,
        size: Math.random() * 8 + 5,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360,
        rotSpeed: Math.random() * 12 - 6,
        opacity: 1,
        life: 0,
        maxLife: Math.random() * 45 + 55
      });
    }

    if (!this.animFrame) {
      this.loop();
    }
  },

  loop() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.24; // gravity
      p.rotation += p.rotSpeed;
      p.life++;
      p.opacity = 1 - (p.life / p.maxLife);

      if (p.life >= p.maxLife) {
        this.particles.splice(i, 1);
        continue;
      }

      this.ctx.save();
      this.ctx.translate(p.x, p.y);
      this.ctx.rotate((p.rotation * Math.PI) / 180);
      this.ctx.globalAlpha = Math.max(0, p.opacity);
      this.ctx.fillStyle = p.color;
      this.ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
      this.ctx.restore();
    }

    if (this.particles.length > 0) {
      this.animFrame = requestAnimationFrame(() => this.loop());
    } else {
      this.animFrame = null;
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }
  }
};

document.addEventListener("DOMContentLoaded", () => {
  // Application State
  const state = {
    currentScene: "S00",
    previousScene: "S00",
    isMuted: false,
    userName: "",
    trainingCompletedAt: "",
    completedZones: new Set(),
    scenarioStatus: { A: false, B: false, C: false, rekap: false },
    activeRefleksi: "",
    userCommitments: new Set(),
    checklistSelections: new Set(),
    memoryGame: { matchedPairIds: [], moves: 0 },
    warningQuizAnswers: {},
    warningQuizIndex: 0,
    dragDropPlacements: {},
    dragWordsPlacements: {},
    quizAnswers: {},
    quizResponses: {},
    quizIndex: 0,
    quizResultShown: false,
    quizScore: 0,
    wrongZones: new Set()
  };
  let mapWalkerZoneId = 1;
  let mapWalkerMoving = false;

  const mapRouteByZone = {
    1: [{ x: 19.5, y: 65 }, { x: 19.5, y: 57 }, { x: 34, y: 57 }],
    2: [{ x: 19.5, y: 48 }, { x: 19.5, y: 57 }, { x: 34, y: 57 }],
    3: [{ x: 45.5, y: 48 }, { x: 45.5, y: 57 }, { x: 34, y: 57 }],
    4: [{ x: 76.5, y: 39 }, { x: 76.5, y: 57 }, { x: 70, y: 57 }],
    5: [{ x: 61, y: 70 }, { x: 70, y: 70 }, { x: 70, y: 57 }],
    6: [{ x: 61, y: 89 }, { x: 70, y: 89 }, { x: 70, y: 57 }],
    7: [{ x: 45.5, y: 65 }, { x: 45.5, y: 57 }, { x: 34, y: 57 }]
  };

  // Restore state from localStorage if available
  try {
    const saved = localStorage.getItem("safety_sign_matters_state");
    if (saved) {
      const parsed = JSON.parse(saved);
      if (typeof parsed.userName === "string") {
        state.userName = parsed.userName.trim().slice(0, 40);
      }
      if (typeof parsed.trainingCompletedAt === "string" && Number.isFinite(Date.parse(parsed.trainingCompletedAt))) {
        state.trainingCompletedAt = parsed.trainingCompletedAt;
      }
      if (Array.isArray(parsed.completedZones)) {
        const savedZoneIds = new Set(parsed.completedZones
          .map(Number)
          .filter(z => Number.isInteger(z) && z >= 1 && z <= 7));
        for (let zoneId = 1; zoneId <= 7; zoneId++) {
          if (!savedZoneIds.has(zoneId)) break;
          if (zoneId === 6 && !["A", "B", "C", "rekap"].every(key => parsed.scenarioStatus && parsed.scenarioStatus[key] === true)) break;
          state.completedZones.add(zoneId);
        }
      }
      if (parsed.scenarioStatus) {
        Object.keys(state.scenarioStatus).forEach(key => {
          if (typeof parsed.scenarioStatus[key] === "boolean") {
            state.scenarioStatus[key] = parsed.scenarioStatus[key];
          }
        });
      }
      if (Array.isArray(parsed.userCommitments)) {
        parsed.userCommitments.forEach(id => {
          if (APP_DATA.commitments.some(item => item.id === Number(id))) {
            state.userCommitments.add(Number(id));
          }
        });
      }
      if (Array.isArray(parsed.checklistSelections)) {
        parsed.checklistSelections.forEach(id => {
          if (APP_DATA.checklistItems.some(item => item.id === Number(id))) {
            state.checklistSelections.add(Number(id));
          }
        });
      }
      if (typeof parsed.activeRefleksi === "string") {
        state.activeRefleksi = parsed.activeRefleksi.slice(0, 500);
      }
      if (parsed.memoryGame && Array.isArray(parsed.memoryGame.matchedPairIds)) {
        const validMatchIds = new Set(APP_DATA.memoryPairs.map(card => card.matchId));
        state.memoryGame = {
          matchedPairIds: [...new Set(parsed.memoryGame.matchedPairIds.filter(id => validMatchIds.has(id)))],
          moves: Number.isInteger(parsed.memoryGame.moves) && parsed.memoryGame.moves >= 0
            ? parsed.memoryGame.moves
            : 0
        };
      }
      if (parsed.warningQuizAnswers && typeof parsed.warningQuizAnswers === "object") {
        Object.keys(parsed.warningQuizAnswers).forEach(indexText => {
          const index = Number(indexText);
          const optionIndex = parsed.warningQuizAnswers[indexText];
          const question = APP_DATA.warningQuiz[index];
          if (question && Number.isInteger(optionIndex) && question.options[optionIndex]) {
            state.warningQuizAnswers[index] = optionIndex;
          }
        });
      }
      if (Number.isInteger(parsed.warningQuizIndex) && parsed.warningQuizIndex >= 0 && parsed.warningQuizIndex < APP_DATA.warningQuiz.length) {
        state.warningQuizIndex = parsed.warningQuizIndex;
      }
      if (parsed.dragDropPlacements && typeof parsed.dragDropPlacements === "object") {
        const usedSigns = new Set();
        APP_DATA.dragDropLocations.forEach(location => {
          const signId = parsed.dragDropPlacements[location.id];
          if (APP_DATA.dragDropLocations.some(item => item.signId === signId) && !usedSigns.has(signId)) {
            state.dragDropPlacements[location.id] = signId;
            usedSigns.add(signId);
          }
        });
      }
      if (parsed.dragWordsPlacements && typeof parsed.dragWordsPlacements === "object") {
        APP_DATA.dragWordsExercise.sentences.forEach(sentence => {
          const word = parsed.dragWordsPlacements[sentence.id];
          if (APP_DATA.dragWordsExercise.wordBank.includes(word)) {
            state.dragWordsPlacements[sentence.id] = word;
          }
        });
      }
      if (parsed.quizAnswers && typeof parsed.quizAnswers === "object") {
        Object.keys(parsed.quizAnswers).forEach(indexText => {
          const index = Number(indexText);
          if (APP_DATA.finalQuiz[index] && typeof parsed.quizAnswers[indexText] === "boolean") {
            state.quizAnswers[index] = parsed.quizAnswers[indexText];
            if (!parsed.quizAnswers[indexText]) state.wrongZones.add(APP_DATA.finalQuiz[index].relatedZone);
          }
        });
      }
      if (parsed.quizResponses && typeof parsed.quizResponses === "object") {
        Object.keys(parsed.quizResponses).forEach(indexText => {
          const index = Number(indexText);
          const optionIndex = parsed.quizResponses[indexText];
          const question = APP_DATA.finalQuiz[index];
          if (question && Number.isInteger(optionIndex) && question.options[optionIndex]) {
            const isCorrect = question.options[optionIndex].correct;
            state.quizResponses[index] = optionIndex;
            state.quizAnswers[index] = isCorrect;
            if (!isCorrect) state.wrongZones.add(question.relatedZone);
            else state.wrongZones.delete(question.relatedZone);
          }
        });
      }
      if (Number.isInteger(parsed.quizIndex) && parsed.quizIndex >= 0 && parsed.quizIndex < APP_DATA.finalQuiz.length) {
        state.quizIndex = parsed.quizIndex;
      }
      if (typeof parsed.quizResultShown === "boolean") {
        state.quizResultShown = parsed.quizResultShown;
      }
      if (Number.isFinite(parsed.quizScore) && parsed.quizScore >= 0 && parsed.quizScore <= 100) {
        state.quizScore = parsed.quizScore;
      }
      state.wrongZones.clear();
      Object.keys(state.quizAnswers).forEach(indexText => {
        const index = Number(indexText);
        if (state.quizAnswers[index] === false && APP_DATA.finalQuiz[index]) {
          state.wrongZones.add(APP_DATA.finalQuiz[index].relatedZone);
        }
      });
    }
  } catch (e) {
    console.warn("Could not load from localStorage:", e);
  }

  function saveState() {
    try {
      localStorage.setItem("safety_sign_matters_state", JSON.stringify({
        userName: state.userName,
        trainingCompletedAt: state.trainingCompletedAt,
        completedZones: Array.from(state.completedZones),
        scenarioStatus: state.scenarioStatus,
        activeRefleksi: state.activeRefleksi,
        userCommitments: Array.from(state.userCommitments),
        checklistSelections: Array.from(state.checklistSelections),
        memoryGame: state.memoryGame,
        warningQuizAnswers: state.warningQuizAnswers,
        warningQuizIndex: state.warningQuizIndex,
        dragDropPlacements: state.dragDropPlacements,
        dragWordsPlacements: state.dragWordsPlacements,
        quizAnswers: state.quizAnswers,
        quizResponses: state.quizResponses,
        quizIndex: state.quizIndex,
        quizResultShown: state.quizResultShown,
        quizScore: state.quizScore
      }));
    } catch (e) {
      console.warn("Could not save to localStorage:", e);
    }
  }

  function enableKeyboardActivation(element, label) {
    if (!element) return;
    element.setAttribute("role", "button");
    element.setAttribute("tabindex", "0");
    if (label && !element.hasAttribute("aria-label")) {
      element.setAttribute("aria-label", label);
    }
    element.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        element.click();
      }
    });
  }

  // DOM Elements Cache
  const els = {
    topNav: document.getElementById("top-nav"),
    stage: document.getElementById("scene-stage"),
    bimaBar: document.getElementById("bima-bar"),
    bimaAvatar: document.getElementById("bima-avatar-container"),
    bimaSpeech: document.getElementById("bima-speech-text"),
    btnReadVO: document.getElementById("btn-read-vo"),
    btnToggleBgm: document.getElementById("btn-toggle-bgm"),
    btnToggleSound: document.getElementById("btn-toggle-sound"),
    btnToggleFullscreen: document.getElementById("btn-toggle-fullscreen"),
    hotspotModal: document.getElementById("hotspot-modal"),
    softlockModal: document.getElementById("softlock-modal"),
    checkpointModal: document.getElementById("checkpoint-modal")
  };

  // Set Pak Bima helper (updates avatar & speech)
  function setBima(poseCode, text, autoSpeak = false) {
    if (els.bimaAvatar) {
      els.bimaAvatar.innerHTML = `<img src="assets/pak_bima_avatar.png" alt="Pak Bima" class="bima-avatar-image" data-pose="${poseCode}">`;
    }
    if (els.bimaSpeech) {
      els.bimaSpeech.textContent = text;
      // Trigger subtle speech bubble pop animation
      const bubble = document.getElementById("bima-speech-bubble");
      if (bubble) {
        bubble.style.animation = "none";
        void bubble.offsetWidth; // trigger reflow
        bubble.style.animation = "bubblePop 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)";
      }
    }
    if (getZoneForScene(state.currentScene) === 6) {
      window.audioEngine.stopVoice();
    } else if (autoSpeak && !state.isMuted) {
      window.audioEngine.speak(text);
    }
  }

  // Trigger camera shake effect on stage
  function triggerCameraShake() {
    els.stage.classList.remove("camera-shake");
    void els.stage.offsetWidth;
    els.stage.classList.add("camera-shake");
    setTimeout(() => {
      els.stage.classList.remove("camera-shake");
    }, 600);
  }

  function getNextZoneId() {
    for (let zoneId = 1; zoneId <= 6; zoneId++) {
      if (!state.completedZones.has(zoneId)) return zoneId;
    }
    return 7;
  }

  function hasCompletedAllZones() {
    return state.quizScore >= 70 && Array.from({ length: 7 }, (_, index) => index + 1)
      .every(zoneId => state.completedZones.has(zoneId));
  }

  function getZoneForScene(sceneId) {
    const sceneNumber = Number(sceneId.replace(/^S/, ""));
    if (sceneNumber >= 4 && sceneNumber <= 6) return 1;
    if (sceneNumber >= 7 && sceneNumber <= 8) return 2;
    if (sceneNumber >= 9 && sceneNumber <= 10) return 3;
    if (sceneNumber >= 11 && sceneNumber <= 12) return 4;
    if (sceneNumber >= 13 && sceneNumber <= 15) return 5;
    if (sceneNumber >= 16 && sceneNumber <= 20) return 6;
    if ((sceneNumber >= 21 && sceneNumber <= 25) || sceneNumber === 28) return 7;
    return null;
  }

  function updateUserName() {
    const navUserName = document.getElementById("nav-user-name");
    const walkerName = document.querySelector(".s02-walker-name");
    if (navUserName) navUserName.textContent = state.userName || "Inspektur";
    if (walkerName) walkerName.textContent = state.userName || "Inspektur";
  }

  // Scene Router
  function navigateTo(sceneId, options = {}) {
    if (sceneId === "S01") {
      window.location.href = "index.html";
      return;
    }

    if (sceneId === "S28" && !hasCompletedAllZones()) {
      setBima("PB-05", "Selesaikan seluruh zona pembelajaran dan capai nilai kuis akhir minimal 70 untuk membuka sertifikat.");
      return;
    }

    if (!["S17", "S18", "S19"].includes(sceneId)) {
      const branchingVideo = document.getElementById("branching-video");
      if (branchingVideo) {
        branchingVideo.pause();
        branchingVideo.currentTime = 0;
      }
    }

    const targetZoneId = getZoneForScene(sceneId);
    if (targetZoneId && targetZoneId > getNextZoneId()) {
      showSoftLockModal(targetZoneId);
      return;
    }

    if (getZoneForScene(state.currentScene) === 6 || getZoneForScene(sceneId) === 6) {
      window.audioEngine.stopVoice();
    }

    state.previousScene = state.currentScene;
    state.currentScene = sceneId;

    // Play slide transition sound
    window.audioEngine.playSlide();

    // Hide all scenes
    document.querySelectorAll(".scene-view").forEach(view => {
      view.classList.remove("active");
    });

    // Show target scene
    let targetEl = document.getElementById(`scene-${sceneId.toLowerCase()}`);
    if (!targetEl && (sceneId.startsWith("S17") || sceneId.startsWith("S18") || sceneId.startsWith("S19"))) {
      targetEl = document.getElementById("scene-branching-scenario");
    }

    if (targetEl) {
      targetEl.classList.add("active");
      els.stage.scrollTop = 0;
    }

    // Keep the briefing screen focused on the name entry.
    if (sceneId === "S00") {
      els.topNav.style.display = "none";
      els.bimaBar.style.display = "none";
    } else {
      els.topNav.style.display = "flex";
      els.bimaBar.style.display = sceneId === "S02" ? "none" : "flex";
    }

    // Scene-specific initializations
    initScene(sceneId, options);
    saveState();
  }

  // Mark Zone as Completed
  function completeZone(zoneId) {
    if (state.completedZones.has(zoneId)) return;
    if (zoneId > 1 && !Array.from({ length: zoneId - 1 }, (_, index) => index + 1).every(id => state.completedZones.has(id))) {
      console.warn(`Zona ${zoneId} tidak dapat diselesaikan sebelum zona sebelumnya.`);
      return;
    }
    if (zoneId === 6 && !["A", "B", "C", "rekap"].every(key => state.scenarioStatus[key])) {
      console.warn("Zona 6 belum dapat diselesaikan sebelum seluruh simulasi kasus tuntas.");
      return;
    }
    if (zoneId === 7 && state.quizScore < 70) {
      console.warn("Misi akhir belum tuntas karena nilai kuis belum mencapai 70.");
      return;
    }
    if (zoneId === 7 && !state.trainingCompletedAt) {
      state.trainingCompletedAt = new Date().toISOString();
    }
    state.completedZones.add(zoneId);
    window.audioEngine.playSuccess();
    ConfettiEngine.burst();
    saveState();
  }

  // =========================================================================
  // SCENE DISPATCHER & CONTROLLERS
  // =========================================================================
  function initScene(sceneId, options = {}) {
    switch (sceneId) {
      case "S00":
        document.getElementById("input-user-name").value = state.userName;
        break;

      case "S01":
        setBima("PB-02", "Selamat datang di Safety Sign Matters! Saya Bima, pemandu Anda. Mari mulai inspeksi.");
        break;

      case "S02": // Main Denah Hub
        setBima("PB-03", state.userName
          ? `Selamat datang, ${state.userName}! Mulai dari Zona 1 di Gerbang dan ikuti urutannya sampai misi akhir.`
          : "Selamat datang di area pabrik! Mulai dari Zona 1 di Gerbang, lalu ikuti urutannya sampai misi akhir.");
        renderDenahGrid();
        updateUserName();
        break;

      case "S03": // Petunjuk & Tujuan
        initS03();
        break;

      case "S04": // Mengapa Rambu Penting
        initS04();
        break;

      case "S05": // Warna & Bentuk (Hotspots)
        initS05();
        break;

      case "S06": // Latihan 1 (Memory Game)
        initS06();
        break;

      case "S07": // Rambu Larangan (Flashcards)
        initS07();
        break;

      case "S08": // Latihan 2 (Drag & Drop)
        initS08();
        break;

      case "S09": // Rambu Peringatan (Hotspots Gudang)
        initS09();
        break;

      case "S10": // Latihan 3 (Single Choice Set)
        initS10();
        break;

      case "S11": // Rambu Wajib & APD
        initS11();
        break;

      case "S12": // Latihan 4 (Drag the Words)
        initS12();
        break;

      case "S13": // Rambu Info & Darurat (Hotspots Evakuasi)
        initS13();
        break;

      case "S14": // Latihan 5 (Sort Evacuation Steps)
        initS14();
        break;

      case "S15": // Video Animasi Interaktif APAR
        initS15();
        break;

      case "S16": // Zona 6 Hub Skenario
        initS16();
        break;

      case "S17":
        setupBranchingScenario("A");
        break;

      case "S18":
        setupBranchingScenario("B");
        break;

      case "S19":
        setupBranchingScenario("C");
        break;

      case "S20": // Latihan 6 (Mark the Words)
        initS20();
        break;

      case "S21": // Pengantar Misi Akhir
        setBima("PB-03", "Satu misi lagi. Jawab 10 soal kuis akhir. Nilai 70 ke atas berarti tuntas!");
        document.getElementById("s21-bima-greeting").innerHTML = GraphicAssets.getPakBimaSVG("PB-03", 160);
        break;

      case "S22": // Kuis Akhir 10 Soal
        initS22();
        break;

      case "S23": // Rangkuman 7 Zona
        initS23();
        break;

      case "S24": // Komitmen & Checklist
        initS24();
        break;

      case "S25": // Layar Penutup Closing
        initS25();
        break;

      case "S26": // Rujukan APA 7
        initS26();
        break;

      case "S27": // Tim Pengembang
        initS27();
        break;

      case "S28": // Sertifikat Penyelesaian
        initS28();
        break;
    }
  }

  // =========================================================================
  // SCENE 01: OPENING (3D Industrial Safety Training)
  // =========================================================================
  const s01Larangan = document.getElementById("s01-icon-larangan");
  const s01Peringatan = document.getElementById("s01-icon-peringatan");
  const s01Wajib = document.getElementById("s01-icon-wajib");
  const s01Darurat = document.getElementById("s01-icon-darurat");
  const s01Apar = document.getElementById("s01-icon-apar");
  const s01CharSpot = document.getElementById("s01-character-spot");
  const btnStartInspection = document.getElementById("btn-start-inspection");

  if (s01Larangan) s01Larangan.innerHTML = GraphicAssets.getSignSVG("no-smoking", 36);
  if (s01Peringatan) s01Peringatan.innerHTML = GraphicAssets.getSignSVG("warning", 36);
  if (s01Wajib) s01Wajib.innerHTML = GraphicAssets.getSignSVG("mandatory", 36);
  if (s01Darurat) s01Darurat.innerHTML = GraphicAssets.getSignSVG("exit", 36);
  if (s01Apar) s01Apar.innerHTML = GraphicAssets.getSignSVG("extinguisher", 36);

  if (s01CharSpot && !s01CharSpot.querySelector(".s01-mascot-3d-img")) {
    s01CharSpot.innerHTML = `<img src="assets/character_3d.png" alt="Safety Inspector 3D Mascot" class="s01-mascot-3d-img" />`;
  }

  if (btnStartInspection) {
    btnStartInspection.addEventListener("click", () => {
      window.audioEngine.playClick();
      navigateTo("S00");
    });
  }

  document.getElementById("form-user-start").addEventListener("submit", event => {
    event.preventDefault();
    const nameInput = document.getElementById("input-user-name");
    const userName = nameInput.value.trim();
    if (!userName) {
      nameInput.setCustomValidity("Masukkan nama sebelum melanjutkan.");
      nameInput.reportValidity();
      nameInput.addEventListener("input", () => nameInput.setCustomValidity(""), { once: true });
      return;
    }

    state.userName = userName.slice(0, 40);
    updateUserName();
    window.audioEngine.playClick();
    navigateTo("S02");
  });

  // =========================================================================
  // SCENE 02: DENAH INSPEKSI (Industrial Plant Floorplan Hub)
  // =========================================================================
  function getCustomZoneIconSVG(zoneId) {
    if (zoneId === 1) {
      // Industrial Factory Gate Arch
      return `
        <svg viewBox="0 0 84 64" width="66" height="52" xmlns="http://www.w3.org/2000/svg">
          <rect x="10" y="14" width="8" height="46" rx="2" fill="#7c2d12" stroke="#1e293b" stroke-width="2"/>
          <rect x="66" y="14" width="8" height="46" rx="2" fill="#7c2d12" stroke="#1e293b" stroke-width="2"/>
          <path d="M 6,16 Q 42,2 78,16 L 76,25 Q 42,12 8,25 Z" fill="#1e293b" stroke="#0f172a" stroke-width="2"/>
          <rect x="18" y="34" width="48" height="7" rx="2" fill="#facc15" stroke="#1e293b" stroke-width="1.5"/>
          <path d="M 24,34 L 29,41 M 36,34 L 41,41 M 48,34 L 53,41 M 60,34 L 65,41" stroke="#1e293b" stroke-width="3"/>
          <line x1="4" y1="60" x2="80" y2="60" stroke="#7c2d12" stroke-width="3" stroke-linecap="round"/>
        </svg>
      `;
    }
    if (zoneId === 2) return GraphicAssets.getSignSVG("prohibition", 54);
    if (zoneId === 3) return GraphicAssets.getSignSVG("warning", 54);
    if (zoneId === 4) return GraphicAssets.getSignSVG("mandatory", 54);
    if (zoneId === 5) return GraphicAssets.getSignSVG("exit", 50);
    if (zoneId === 6) {
      // Decision / Case Question Circle
      return `
        <svg viewBox="0 0 64 64" width="48" height="48" xmlns="http://www.w3.org/2000/svg">
          <circle cx="32" cy="32" r="26" fill="#ffffff" stroke="#7e22ce" stroke-width="4.5"/>
          <text x="32" y="42" text-anchor="middle" font-family="'Poppins', sans-serif" font-weight="900" font-size="30" fill="#581c87">?</text>
        </svg>
      `;
    }
    // Zone 7: Glowing Safety Lightbulb / Final Mission
    return `
      <svg viewBox="0 0 72 72" width="58" height="58" xmlns="http://www.w3.org/2000/svg">
        <line x1="12" y1="26" x2="19" y2="29" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
        <line x1="10" y1="38" x2="17" y2="37" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
        <line x1="15" y1="48" x2="21" y2="44" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
        <line x1="60" y1="26" x2="53" y2="29" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
        <line x1="62" y1="38" x2="55" y2="37" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
        <line x1="57" y1="48" x2="51" y2="44" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
        <path d="M 36,12 C 25,12 18,20 18,30 C 18,37 22,42 26,46 L 26,52 L 46,52 L 46,46 C 50,42 54,37 54,30 C 54,20 47,12 36,12 Z" fill="#fde047" stroke="#ca8a04" stroke-width="2.5"/>
        <rect x="27" y="52" width="18" height="5" rx="2" fill="#94a3b8"/>
        <rect x="29" y="58" width="14" height="4" rx="2" fill="#64748b"/>
        <text x="36" y="39" text-anchor="middle" font-family="'Poppins', sans-serif" font-weight="900" font-size="22" fill="#ffffff" stroke="#b45309" stroke-width="0.8">?</text>
      </svg>
    `;
  }

  function renderDenahGrid() {
    const grid = document.getElementById("s02-zones-grid");
    if (!grid) return;
    grid.innerHTML = "";

    const recommendedZoneId = getNextZoneId();

    const completedCount = state.completedZones.size;
    const progressPercent = Math.round((completedCount / 7) * 100);

    const recZoneData = APP_DATA.zones.find(z => z.id === recommendedZoneId);
    const recZoneTitle = recZoneData ? recZoneData.title : "Semua Pos Selesai!";
    const progressSummary = document.getElementById("s02-progress-summary");
    if (progressSummary) {
      progressSummary.textContent = `${completedCount} dari 7 pos selesai · ${progressPercent}%`;
    }
    document.querySelectorAll(".s02-progress-dot").forEach(dot => {
      const zoneId = Number(dot.getAttribute("data-zone"));
      dot.classList.toggle("is-completed", state.completedZones.has(zoneId));
      dot.setAttribute("aria-label", `Zona ${zoneId}${state.completedZones.has(zoneId) ? ", selesai" : ""}`);
    });

    const tipTextEl = document.getElementById("s02-worker-tip-text");
    if (tipTextEl && recZoneData) {
      tipTextEl.innerHTML = `<strong>Pos berikutnya: ${recZoneTitle}.</strong> ${recZoneData.fieldTip}`;
    }

    // Keep station positions fixed on the map; the road routes terminate at each station entrance.
    APP_DATA.zones.forEach(zone => {
      const isDone = state.completedZones.has(zone.id);
      const isRecommended = zone.id === recommendedZoneId;
      const isLocked = zone.id > recommendedZoneId;
      const isHorizontalLayout = (zone.id === 4 || zone.id === 5 || zone.id === 6);

      const card = document.createElement("button");
      card.type = "button";
      card.className = `zone-map-card zone-${zone.id} ${isHorizontalLayout ? 'is-horizontal' : ''} ${isDone ? 'is-completed' : ''} ${isRecommended ? 'is-recommended' : ''} ${isLocked ? 'is-locked' : ''}`;
      card.title = zone.tooltip;
      card.setAttribute("aria-label", `${zone.title}. ${isLocked ? "Terkunci; selesaikan zona sebelumnya. " : ""}${zone.tooltip}`);
      card.style.setProperty("--zone-color", zone.color);
      card.style.setProperty("--zone-bg", zone.bgTint);

      const previewIcon = getCustomZoneIconSVG(zone.id);
      const statusBadge = isDone
        ? `<span class="zone-pill-status done"><i class="fa-solid fa-circle-check"></i> Selesai</span>`
        : (isRecommended
            ? `<span class="zone-pill-status rec"><i class="fa-solid fa-play"></i> Mulai</span>`
            : `<span class="zone-pill-status lock"><i class="fa-solid fa-lock"></i> Terkunci</span>`);

      const zoneTitle = zone.title.replace(/^\d+\.\s*/, "");
      card.innerHTML = `
        <span class="zone-location-tag">POS ${String(zone.id).padStart(2, "0")}</span>
        <span class="zone-title">${zoneTitle}</span>
        <span class="zone-subtitle">${zone.sub.split("·")[0].trim()}</span>
        <span class="zone-preview-icon">${previewIcon}</span>
        <span class="zone-card-status">${statusBadge}</span>
        <span class="zone-entrance-marker" aria-hidden="true"><i class="fa-solid fa-location-dot"></i></span>
      `;

      card.addEventListener("mouseenter", () => {
        if (tipTextEl) {
          tipTextEl.innerHTML = `<strong>${zone.title} (${zone.areaTag}):</strong> ${zone.fieldTip}`;
        }
      });

      card.addEventListener("click", () => {
        if (mapWalkerMoving) return;
        window.audioEngine.playClick();
        if (zone.id > getNextZoneId()) {
          showSoftLockModal(zone.id);
          return;
        }
        moveMapWalkerTo(zone.id, () => navigateTo(zone.startScene));
      });

      grid.appendChild(card);
    });

    positionMapWalker(mapRouteByZone[mapWalkerZoneId][0], mapWalkerZoneId);
  }

  function positionMapWalker(point, zoneId = mapWalkerZoneId) {
    const walker = document.getElementById("s02-map-walker");
    if (!walker || !point) return;
    for (let id = 1; id <= 7; id++) {
      walker.classList.remove(`at-zone-${id}`);
    }
    walker.classList.add(`at-zone-${zoneId}`);
    walker.style.left = `${point.x}%`;
    walker.style.top = `${point.y}%`;
  }

  function moveMapWalkerTo(zoneId, onArrive) {
    const walker = document.getElementById("s02-map-walker");
    const map = document.querySelector(".s02-plant-floorplan");
    const currentRoute = mapRouteByZone[mapWalkerZoneId];
    const targetRoute = mapRouteByZone[zoneId];
    if (!walker || !map || !currentRoute || !targetRoute || mapWalkerMoving) return;

    if (zoneId === mapWalkerZoneId) {
      if (typeof onArrive === "function") onArrive();
      return;
    }

    const journey = currentRoute.slice();
    const currentJunction = currentRoute[currentRoute.length - 1];
    const targetJunction = targetRoute[targetRoute.length - 1];
    if (currentJunction.x !== targetJunction.x) {
      journey.push({ x: targetJunction.x, y: currentJunction.y });
    }
    journey.push(...targetRoute.slice().reverse());

    const points = journey.filter((point, index) =>
      index === 0 || point.x !== journey[index - 1].x || point.y !== journey[index - 1].y
    );
    mapWalkerMoving = true;
    walker.classList.add("is-walking");
    document.querySelectorAll(".zone-map-card").forEach(card => { card.disabled = true; });

    const travel = async () => {
      let previousPoint = points[0];
      for (const point of points.slice(1)) {
        const distanceX = ((point.x - previousPoint.x) / 100) * map.clientWidth;
        const distanceY = ((point.y - previousPoint.y) / 100) * map.clientHeight;
        const distance = Math.hypot(distanceX, distanceY);
        const animation = walker.animate(
          [
            { left: `${previousPoint.x}%`, top: `${previousPoint.y}%` },
            { left: `${point.x}%`, top: `${point.y}%` }
          ],
          { duration: Math.max(180, Math.min(650, distance * 1.6)), easing: "ease-in-out", fill: "forwards" }
        );
        await new Promise(resolve => {
          animation.onfinish = resolve;
          animation.oncancel = resolve;
        });
        walker.style.left = `${point.x}%`;
        walker.style.top = `${point.y}%`;
        animation.cancel();
        previousPoint = point;
      }

      mapWalkerZoneId = zoneId;
      positionMapWalker(targetRoute[0], zoneId);
      mapWalkerMoving = false;
      walker.classList.remove("is-walking");
      if (typeof onArrive === "function") onArrive();
    };

    travel().catch(error => {
      console.error("Karakter gagal bergerak ke lokasi inspeksi:", error);
      mapWalkerMoving = false;
      walker.classList.remove("is-walking");
      document.querySelectorAll(".zone-map-card").forEach(card => { card.disabled = false; });
    });
  }

  // Soft-Lock Modal for Zone 6
  function showSoftLockModal(zoneId) {
    const nextZone = APP_DATA.zones.find(zone => zone.id === getNextZoneId());
    const requestedZone = APP_DATA.zones.find(zone => zone.id === zoneId);
    const title = document.querySelector("#softlock-modal .modal-header h3");
    const messages = document.querySelectorAll("#softlock-modal .modal-body p");
    if (title) title.innerHTML = '<i class="fa-solid fa-lock"></i> Zona belum terbuka';
    if (messages[0]) {
      messages[0].textContent = requestedZone && nextZone
        ? `${requestedZone.title} masih terkunci. Selesaikan ${nextZone.title} terlebih dahulu agar materi dipelajari dengan urut.`
        : "Selesaikan zona yang sedang terbuka sebelum melanjutkan.";
    }
    if (messages[1]) messages[1].textContent = "Kembali ke denah untuk melanjutkan inspeksi sesuai urutan.";
    const avatar = document.getElementById("softlock-bima-avatar");
    if (avatar) avatar.innerHTML = GraphicAssets.getPakBimaSVG("PB-06", 110);
    els.softlockModal.classList.add("active");
  }

  document.getElementById("btn-close-softlock").addEventListener("click", () => {
    els.softlockModal.classList.remove("active");
  });
  document.getElementById("btn-softlock-cancel").addEventListener("click", () => {
    els.softlockModal.classList.remove("active");
  });
  // =========================================================================
  // SCENE 03: PETUNJUK & TUJUAN SLIDES
  // =========================================================================
  let s03SlideIdx = 1;
  function initS03() {
    s03SlideIdx = 1;
    const instructions = document.getElementById("s03-slide-1");
    if (instructions && !document.getElementById("s03-keyboard-help")) {
      const keyboardHelp = document.createElement("p");
      keyboardHelp.id = "s03-keyboard-help";
      keyboardHelp.style.cssText = "background:#eff6ff;color:#1e3a8a;padding:10px 14px;border-radius:8px;font-size:13px;line-height:1.5;margin:0 0 16px;";
      keyboardHelp.textContent = "Navigasi keyboard: tekan Tab untuk berpindah kontrol, lalu Enter atau Spasi untuk memilih. Pada latihan mencocokkan, pilih kartu atau kata lalu kotak tujuan dengan Enter/Spasi. Aktivitas juga dapat digunakan dengan klik atau sentuhan.";
      const intro = instructions.querySelector("p");
      if (intro) intro.insertAdjacentElement("afterend", keyboardHelp);
    }
    updateS03Slide();
    setBima("PB-03", "Estimasi waktu ±70–75 menit. Anda boleh berhenti dan kembali lewat tombol Denah kapan saja.");
  }

  function updateS03Slide() {
    document.getElementById("s03-slide-1").style.display = s03SlideIdx === 1 ? "block" : "none";
    document.getElementById("s03-slide-2").style.display = s03SlideIdx === 2 ? "block" : "none";
    document.getElementById("btn-s03-prev").disabled = s03SlideIdx === 1;
    document.getElementById("s03-slide-indicator").textContent = `Slide ${s03SlideIdx} / 2`;
    document.getElementById("btn-s03-next").innerHTML = s03SlideIdx === 2 ? 'Kembali ke Denah <i class="fa-solid fa-house"></i>' : 'Lanjut <i class="fa-solid fa-arrow-right"></i>';
  }

  document.getElementById("btn-s03-prev").addEventListener("click", () => {
    if (s03SlideIdx > 1) {
      s03SlideIdx--;
      updateS03Slide();
      window.audioEngine.playClick();
    }
  });

  document.getElementById("btn-s03-next").addEventListener("click", () => {
    if (s03SlideIdx < 2) {
      s03SlideIdx++;
      updateS03Slide();
      window.audioEngine.playClick();
    } else {
      navigateTo("S02");
    }
  });

  // =========================================================================
  // SCENE 04: ZONA 1 · MENGAPA RAMBU PENTING
  // =========================================================================
  let s04SlideIdx = 1;
  function initS04() {
    s04SlideIdx = 1;
    updateS04Slide();
    document.getElementById("input-refleksi").value = state.activeRefleksi;
    document.getElementById("feedback-refleksi").style.display = state.activeRefleksi ? "block" : "none";
    document.getElementById("s04-forklift-icon").innerHTML = GraphicAssets.getSignSVG("forklift", 100);
    document.getElementById("s04-f-larang").innerHTML = GraphicAssets.getSignSVG("no-smoking", 44);
    document.getElementById("s04-f-peringat").innerHTML = GraphicAssets.getSignSVG("warning", 44);
    document.getElementById("s04-f-wajib").innerHTML = GraphicAssets.getSignSVG("mandatory", 44);
    document.getElementById("s04-f-darurat").innerHTML = GraphicAssets.getSignSVG("exit", 44);
  }

  function updateS04Slide() {
    document.getElementById("s04-slide-1").style.display = s04SlideIdx === 1 ? "block" : "none";
    document.getElementById("s04-slide-2").style.display = s04SlideIdx === 2 ? "block" : "none";
    document.getElementById("s04-slide-3").style.display = s04SlideIdx === 3 ? "block" : "none";
    document.getElementById("btn-s04-prev").disabled = s04SlideIdx === 1;
    document.getElementById("s04-slide-indicator").textContent = `Slide ${s04SlideIdx} / 3`;

    if (s04SlideIdx === 1) {
      setBima("PB-07", "Rudi sering lewat lorong ini tanpa menoleh. 'Sudah biasa', katanya. Padahal bahaya selalu ada!");
    } else if (s04SlideIdx === 2) {
      setBima("PB-03", "Rambu memberi pesan lewat warna, bentuk, dan gambar. Pesannya cepat dipahami tanpa membaca banyak tulisan.");
    } else {
      setBima("PB-06", "Rambu apa yang sering Anda lewati tanpa dibaca? Tuliskan satu, kita bahas bersama.");
    }

    document.getElementById("btn-s04-next").innerHTML = s04SlideIdx === 3 ? 'Lanjut ke Warna & Bentuk <i class="fa-solid fa-arrow-right"></i>' : 'Lanjut <i class="fa-solid fa-arrow-right"></i>';
  }

  document.getElementById("btn-s04-prev").addEventListener("click", () => {
    if (s04SlideIdx > 1) {
      s04SlideIdx--;
      updateS04Slide();
      window.audioEngine.playClick();
    }
  });

  document.getElementById("btn-s04-next").addEventListener("click", () => {
    if (s04SlideIdx < 3) {
      s04SlideIdx++;
      updateS04Slide();
      window.audioEngine.playClick();
    } else {
      navigateTo("S05");
    }
  });

  document.getElementById("btn-submit-refleksi").addEventListener("click", () => {
    const val = document.getElementById("input-refleksi").value.trim();
    if (val) {
      state.activeRefleksi = val;
      document.getElementById("feedback-refleksi").style.display = "block";
      window.audioEngine.playCorrect();
      saveState();
    }
  });

  // =========================================================================
  // SCENE 05: ZONA 1 · WARNA & BENTUK (Rich Factory Gate Scene)
  // =========================================================================
  function initS05() {
    setBima("PB-03", "Baca rambu dari tiga hal: warna, bentuk, lalu gambar. Ketuk 5 titik sonar bernomor pada papan rambu gerbang.");
    const container = document.getElementById("s05-gate-visual");
    if (!container) return;

    container.innerHTML = `
      <div style="position: relative; width: 100%; max-width: 900px; height: 420px; border-radius: 12px; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.3);">
        ${GraphicAssets.getFactoryGateSceneSVG()}
        
        <!-- 5 Sonar Radar Hotspots positioned directly on the 5 standing boards -->
        <div class="hotspot-point red-point" style="top: 36%; left: 26.5%;" data-hs="1" title="1. Rambu Larangan">1</div>
        <div class="hotspot-point" style="top: 36%; left: 39.8%;" data-hs="2" title="2. Rambu Peringatan">2</div>
        <div class="hotspot-point" style="top: 36%; left: 53.2%;" data-hs="3" title="3. Rambu Wajib">3</div>
        <div class="hotspot-point green-point" style="top: 36%; left: 66.5%;" data-hs="4" title="4. Rambu Informasi/Darurat">4</div>
        <div class="hotspot-point red-point" style="top: 36%; left: 79.8%;" data-hs="5" title="5. Rambu Pemadam Api">5</div>
      </div>
    `;

    // Hotspot click events
    container.querySelectorAll(".hotspot-point").forEach(pt => {
      enableKeyboardActivation(pt, pt.getAttribute("title"));
      pt.addEventListener("click", () => {
        const id = pt.getAttribute("data-hs");
        window.audioEngine.playClick();
        showSignCategoryModal(id);
      });
    });
  }

  function showSignCategoryModal(id) {
    const cats = {
      "1": {
        title: "Kategori: Rambu Larangan (Merah)",
        body: `
          <div style="text-align: center; margin-bottom: 12px;">${GraphicAssets.getSignSVG("no-smoking", 85)}</div>
          <p><strong>Ciri Bentuk & Warna:</strong> Lingkaran merah dengan garis diagonal coret, latar putih, simbol hitam di tengah.</p>
          <p style="margin-top: 6px;"><strong>Arti Pokok:</strong> Melarang perbuatan yang membahayakan. <em>Jangan dilakukan!</em></p>
          <p style="margin-top: 6px;"><strong>Kata Kunci:</strong> <span class="kw-badge kw-red">Merah = Jangan</span></p>
          <p style="margin-top: 6px;"><strong>Contoh:</strong> Dilarang merokok, dilarang menyalakan api, dilarang masuk tanpa izin.</p>
        `
      },
      "2": {
        title: "Kategori: Rambu Peringatan (Kuning)",
        body: `
          <div style="text-align: center; margin-bottom: 12px;">${GraphicAssets.getSignSVG("warning", 85)}</div>
          <p><strong>Ciri Bentuk & Warna:</strong> Segitiga kuning dengan tepi garis hitam dan simbol piktogram hitam.</p>
          <p style="margin-top: 6px;"><strong>Arti Pokok:</strong> Memberi tahu adanya potensi bahaya di lingkungan kerja. <em>Hati-hati dan waspada!</em></p>
          <p style="margin-top: 6px;"><strong>Kata Kunci:</strong> <span class="kw-badge kw-yellow">Kuning = Hati-hati</span></p>
          <p style="margin-top: 6px;"><strong>Contoh:</strong> Awas listrik tegangan tinggi, awas lantai licin, awas forklift.</p>
        `
      },
      "3": {
        title: "Kategori: Rambu Wajib (Biru)",
        body: `
          <div style="text-align: center; margin-bottom: 12px;">${GraphicAssets.getSignSVG("mandatory", 85)}</div>
          <p><strong>Ciri Bentuk & Warna:</strong> Lingkaran biru tua dengan piktogram simbol putih di tengah.</p>
          <p style="margin-top: 6px;"><strong>Arti Pokok:</strong> Mewajibkan tindakan atau kewajiban memakai Alat Pelindung Diri (APD). <em>Harus ditaati!</em></p>
          <p style="margin-top: 6px;"><strong>Kata Kunci:</strong> <span class="kw-badge kw-blue">Biru = Wajib</span></p>
          <p style="margin-top: 6px;"><strong>Contoh:</strong> Wajib memakai helm, kacamata pelindung, sarung tangan, sepatu keselamatan.</p>
        `
      },
      "4": {
        title: "Kategori: Rambu Informasi & Darurat (Hijau)",
        body: `
          <div style="text-align: center; margin-bottom: 12px;">${GraphicAssets.getSignSVG("exit", 85)}</div>
          <p><strong>Ciri Bentuk & Warna:</strong> Persegi atau persegi panjang hijau dengan simbol piktogram putih.</p>
          <p style="margin-top: 6px;"><strong>Arti Pokok:</strong> Menunjukkan kondisi aman, jalur penyelamatan darurat, dan fasilitas medis. <em>Menuju tempat selamat!</em></p>
          <p style="margin-top: 6px;"><strong>Kata Kunci:</strong> <span class="kw-badge kw-green">Hijau = Selamat</span></p>
          <p style="margin-top: 6px;"><strong>Contoh:</strong> Jalur evakuasi panah hijau, pintu keluar darurat, titik kumpul, kotak P3K.</p>
        `
      },
      "5": {
        title: "Kategori: Peralatan Pemadam Kebakaran (Merah Persegi)",
        body: `
          <div style="text-align: center; margin-bottom: 12px;">${GraphicAssets.getSignSVG("extinguisher", 85)}</div>
          <p><strong>Ciri Bentuk & Warna:</strong> Persegi merah dengan simbol putih (berbeda dengan larangan yang berbentuk lingkaran coret).</p>
          <p style="margin-top: 6px;"><strong>Arti Pokok:</strong> Menunjukkan letak peralatan penanggulangan kebakaran. <em>Gunakan saat kebakaran mula!</em></p>
          <p style="margin-top: 6px;"><strong>Contoh:</strong> Tabung APAR, hidran pemadam, tombol alarm manual pecah kaca.</p>
        `
      }
    };

    const c = cats[id];
    if (c) {
      document.getElementById("modal-hotspot-title").textContent = c.title;
      document.getElementById("modal-hotspot-body").innerHTML = c.body;
      els.hotspotModal.classList.add("active");
    }
  }

  document.getElementById("btn-close-hotspot-modal").addEventListener("click", () => {
    els.hotspotModal.classList.remove("active");
  });
  document.getElementById("btn-modal-hotspot-ok").addEventListener("click", () => {
    els.hotspotModal.classList.remove("active");
  });

  document.getElementById("btn-s05-back-s04").addEventListener("click", () => navigateTo("S04"));
  document.getElementById("btn-s05-to-latihan").addEventListener("click", () => navigateTo("S06"));

  // =========================================================================
  // SCENE 06: ZONA 1 · LATIHAN 1 (MEMORY MATCHING GAME)
  // =========================================================================
  let memoryCards = [];
  let memoryFlipped = [];
  let memoryMatchedCount = 0;
  let memoryMoves = 0;
  let memoryLocked = false;
  const memoryPairCount = APP_DATA.memoryPairs.length / 2;

  function initS06() {
    setBima("PB-03", "Balik dua kartu. Pasangkan gambar rambu dengan artinya.");
    resetMemoryGame(true);
  }

  function resetMemoryGame(restoreSaved = false) {
    if (!restoreSaved) {
      state.memoryGame = { matchedPairIds: [], moves: 0 };
    }
    memoryFlipped = [];
    memoryMatchedCount = restoreSaved ? state.memoryGame.matchedPairIds.length : 0;
    memoryMoves = restoreSaved ? state.memoryGame.moves : 0;
    memoryLocked = false;
    document.getElementById("btn-s06-finish-zone").disabled = memoryMatchedCount !== memoryPairCount;
    document.getElementById("memory-moves").textContent = String(memoryMoves);
    document.getElementById("memory-matched-count").textContent = `${memoryMatchedCount} / ${memoryPairCount}`;

    // Shuffle cards
    memoryCards = [...APP_DATA.memoryPairs].sort(() => Math.random() - 0.5);

    const grid = document.getElementById("memory-cards-grid");
    grid.innerHTML = "";

    memoryCards.forEach((cardData, idx) => {
      const cardEl = document.createElement("div");
      cardEl.className = "memory-card";
      cardEl.setAttribute("data-card-id", idx);
      cardEl.setAttribute("aria-pressed", "false");

      let frontContent = "";
      if (cardData.type === "sign") {
        frontContent = GraphicAssets.getSignSVG(cardData.iconType, 56);
      } else {
        frontContent = `<div class="card-front-text">${cardData.label}</div>`;
      }

      cardEl.innerHTML = `
        <div class="card-face card-back">
          <i class="fa-solid fa-shield-halved" style="font-size: 28px;"></i>
          <span style="font-size: 10px; font-weight: 800; margin-top: 5px;">K3</span>
        </div>
        <div class="card-face card-front">
          ${frontContent}
        </div>
      `;

      const cardLabel = cardData.label.replace(/\n/g, ": ");
      enableKeyboardActivation(cardEl, `Kartu ${cardData.type === "sign" ? "rambu" : "arti"}: ${cardLabel}`);
      if (restoreSaved && state.memoryGame.matchedPairIds.includes(cardData.matchId)) {
        cardEl.classList.add("flipped", "matched");
        cardEl.setAttribute("aria-pressed", "true");
      }
      cardEl.addEventListener("click", () => onMemoryCardClick(cardEl, cardData, idx));
      grid.appendChild(cardEl);
    });

    if (restoreSaved && memoryMatchedCount === memoryPairCount) {
      setBima("PB-04", "Latihan memori Anda sudah tuntas. Anda dapat menyelesaikan Zona 1 atau mengacak ulang permainan.");
    }
  }

  function onMemoryCardClick(cardEl, cardData, idx) {
    if (memoryLocked || cardEl.classList.contains("flipped") || cardEl.classList.contains("matched")) {
      return;
    }

    window.audioEngine.playClick();
    cardEl.classList.add("flipped");
    cardEl.setAttribute("aria-pressed", "true");
    memoryFlipped.push({ el: cardEl, data: cardData, idx: idx });

    if (memoryFlipped.length === 2) {
      memoryMoves++;
      document.getElementById("memory-moves").textContent = memoryMoves;
      state.memoryGame.moves = memoryMoves;
      saveState();
      checkMemoryMatch();
    }
  }

  function checkMemoryMatch() {
    memoryLocked = true;
    const [c1, c2] = memoryFlipped;

    if (c1.data.matchId === c2.data.matchId) {
      // MATCHED!
      window.audioEngine.playCorrect();
      setTimeout(() => {
        c1.el.classList.add("matched");
        c2.el.classList.add("matched");
        if (!state.memoryGame.matchedPairIds.includes(c1.data.matchId)) {
          state.memoryGame.matchedPairIds.push(c1.data.matchId);
        }
        memoryMatchedCount++;
        document.getElementById("memory-matched-count").textContent = `${memoryMatchedCount} / ${memoryPairCount}`;
        memoryFlipped = [];
        memoryLocked = false;

        setBima("PB-04", "Tepat! Pasangan cocok.");
        saveState();

        if (memoryMatchedCount === memoryPairCount) {
          window.audioEngine.playSuccess();
          ConfettiEngine.burst();
          document.getElementById("btn-s06-finish-zone").disabled = false;
          setBima("PB-04", "Bagus sekali! Zona 1 selesai. Tekan tombol hijau di bawah untuk kembali ke Denah.");
        }
      }, 400);
    } else {
      // MISMATCH
      window.audioEngine.playWrong();
      setBima("PB-05", "Belum cocok, coba ingat kembali posisinya.");
      setTimeout(() => {
        c1.el.classList.remove("flipped");
        c2.el.classList.remove("flipped");
        c1.el.setAttribute("aria-pressed", "false");
        c2.el.setAttribute("aria-pressed", "false");
        memoryFlipped = [];
        memoryLocked = false;
      }, 900);
    }
  }

  document.getElementById("btn-memory-reset").addEventListener("click", () => {
    window.audioEngine.playClick();
    resetMemoryGame();
    saveState();
  });

  document.getElementById("btn-s06-back-s05").addEventListener("click", () => navigateTo("S05"));
  document.getElementById("btn-s06-finish-zone").addEventListener("click", () => {
    if (memoryMatchedCount !== memoryPairCount) return;
    completeZone(1);
    navigateTo("S02");
  });

  // =========================================================================
  // SCENE 07: ZONA 2 · RAMBU LARANGAN FLASHCARDS
  // =========================================================================
  let fcIndex = 0;
  function initS07() {
    fcIndex = 0;
    renderFlashcard(fcIndex);
    setBima("PB-07", "Rambu merah berbentuk lingkaran coret artinya jangan lakukan. Balik kartu untuk tahu alasannya.");
  }

  function renderFlashcard(idx) {
    const cardData = APP_DATA.prohibitionCards[idx];
    const cardInner = document.getElementById("prohibition-flashcard");
    cardInner.classList.remove("is-flipped");

    document.getElementById("fc-badge").textContent = `KARTU ${idx + 1} / ${APP_DATA.prohibitionCards.length}`;
    document.getElementById("fc-sign-container").innerHTML = GraphicAssets.getSignSVG(cardData.icon, 130);
    document.getElementById("fc-title").textContent = cardData.backTitle;
    document.getElementById("fc-iso").textContent = cardData.isoCode;
    document.getElementById("fc-location").textContent = cardData.location;
    document.getElementById("fc-action").textContent = cardData.correctAction;
    document.getElementById("fc-hazard").textContent = cardData.hazardNote;

    document.getElementById("fc-card-counter").textContent = `${idx + 1} / ${APP_DATA.prohibitionCards.length}`;
    document.getElementById("btn-fc-prev").disabled = idx === 0;

    const nextBtn = document.getElementById("btn-fc-next");
    if (idx === APP_DATA.prohibitionCards.length - 1) {
      nextBtn.innerHTML = 'Lanjut ke Latihan 2 <i class="fa-solid fa-arrow-right"></i>';
    } else {
      nextBtn.innerHTML = 'Kartu Berikutnya <i class="fa-solid fa-arrow-right"></i>';
    }
  }

  // Flip Action
  document.getElementById("btn-flip-action").addEventListener("click", (e) => {
    e.stopPropagation();
    window.audioEngine.playClick();
    document.getElementById("prohibition-flashcard").classList.toggle("is-flipped");
  });

  document.getElementById("prohibition-flashcard").addEventListener("click", () => {
    window.audioEngine.playClick();
    document.getElementById("prohibition-flashcard").classList.toggle("is-flipped");
  });

  document.getElementById("btn-fc-prev").addEventListener("click", () => {
    if (fcIndex > 0) {
      fcIndex--;
      renderFlashcard(fcIndex);
      window.audioEngine.playClick();
    }
  });

  document.getElementById("btn-fc-next").addEventListener("click", () => {
    if (fcIndex < APP_DATA.prohibitionCards.length - 1) {
      fcIndex++;
      renderFlashcard(fcIndex);
      window.audioEngine.playClick();
    } else {
      navigateTo("S08");
    }
  });

  // =========================================================================
  // SCENE 08: ZONA 2 · LATIHAN 2 (DRAG & DROP TO LOCATIONS)
  // =========================================================================
  let selectedDragSign = null;
  let s08TargetStepIndex = 0;

  function initS08() {
    setBima("PB-06", "Pasangkan 5 rambu larangan di Bank Rambu ke 5 kotak lokasi kerja di bawah sesuai risiko bahayanya.");
    setupDragDropGame();
  }

  function updateS08BankCounter() {
    const sourceWrap = document.getElementById("drag-source-container");
    const counterEl = document.getElementById("s08-remaining-counter");
    if (!sourceWrap || !counterEl) return;
    const remaining = sourceWrap.querySelectorAll(".draggable-sign-card:not([style*='display: none'])").length;
    if (remaining === 0) {
      counterEl.textContent = "Semua Rambu Telah Terpasang";
      counterEl.style.background = "#dcfce7";
      counterEl.style.color = "#15803d";
      counterEl.style.borderColor = "#bbf7d0";
    } else {
      counterEl.textContent = `${remaining} Rambu Tersedia`;
      counterEl.style.background = "#fef2f2";
      counterEl.style.color = "#dc2626";
      counterEl.style.borderColor = "#fecaca";
    }
  }

  function updateS08TargetStep() {
    const targetsWrap = document.getElementById("drop-targets-container");
    const nav = document.getElementById("s08-target-step-nav");
    const cards = targetsWrap ? Array.from(targetsWrap.children) : [];
    if (!nav || cards.length === 0) return;

    const useSteps = window.matchMedia("(max-width: 760px), (max-height: 520px)").matches;
    s08TargetStepIndex = Math.min(s08TargetStepIndex, cards.length - 1);
    nav.style.display = useSteps ? "grid" : "none";
    cards.forEach((card, index) => {
      card.style.display = !useSteps || index === s08TargetStepIndex ? "" : "none";
    });

    if (useSteps) {
      document.getElementById("s08-target-step-indicator").textContent =
        `Lokasi ${s08TargetStepIndex + 1} dari ${cards.length}`;
      document.getElementById("btn-s08-target-prev").disabled = s08TargetStepIndex === 0;
      document.getElementById("btn-s08-target-next").disabled = s08TargetStepIndex === cards.length - 1;
    }
  }

  document.getElementById("btn-s08-target-prev").addEventListener("click", () => {
    if (s08TargetStepIndex > 0) {
      s08TargetStepIndex--;
      updateS08TargetStep();
    }
  });

  document.getElementById("btn-s08-target-next").addEventListener("click", () => {
    s08TargetStepIndex++;
    updateS08TargetStep();
  });

  window.addEventListener("resize", updateS08TargetStep);

  function setupDragDropGame() {
    const sourceWrap = document.getElementById("drag-source-container");
    const targetsWrap = document.getElementById("drop-targets-container");
    if (!sourceWrap || !targetsWrap) return;

    sourceWrap.innerHTML = "";
    targetsWrap.innerHTML = "";
    selectedDragSign = null;
    s08TargetStepIndex = 0;
    document.getElementById("btn-s08-finish-zone").style.display = "none";
    document.getElementById("btn-drag-check").style.display = "inline-flex";

    // Shuffle signs for the Bank
    const signs = [...APP_DATA.dragDropLocations].sort(() => Math.random() - 0.5);

    signs.forEach(loc => {
      const card = document.createElement("div");
      card.className = "draggable-sign-card";
      card.setAttribute("draggable", "true");
      card.setAttribute("aria-pressed", "false");
      card.setAttribute("data-sign-id", loc.signId);
      card.title = `${loc.signLabel || loc.expectedSign} (${loc.isoCode || "ISO 7010"})`;
      enableKeyboardActivation(card, `Pilih rambu ${loc.signLabel || loc.expectedSign}`);

      card.innerHTML = `
        <span class="s08-sign-code-badge">${loc.isoCode || "ISO 7010"}</span>
        <div class="s08-sign-svg-wrap">
          ${GraphicAssets.getSignSVG(loc.icon, 60)}
        </div>
        <div class="s08-sign-label">${loc.signLabel || loc.expectedSign}</div>
        <div class="s08-card-action-hint">
          <i class="fa-solid fa-arrows-up-down-left-right"></i> Tarik / Ketuk
        </div>
      `;

      card.addEventListener("dragstart", (e) => {
        e.dataTransfer.setData("text/plain", loc.signId);
        card.classList.add("dragging");
      });

      card.addEventListener("dragend", () => {
        card.classList.remove("dragging");
      });

      card.addEventListener("click", () => {
        if (selectedDragSign === loc.signId) {
          // Deselect
          selectedDragSign = null;
          card.classList.remove("selected");
          card.setAttribute("aria-pressed", "false");
        } else {
          sourceWrap.querySelectorAll(".draggable-sign-card").forEach(c => {
            c.classList.remove("selected");
            c.setAttribute("aria-pressed", "false");
          });
          selectedDragSign = loc.signId;
          card.classList.add("selected");
          card.setAttribute("aria-pressed", "true");
          window.audioEngine.playClick();
        }
      });

      sourceWrap.appendChild(card);
    });

    // Render the 5 Distinct Location Cards (Kotak-Kotak Jelas)
    APP_DATA.dragDropLocations.forEach((loc, idx) => {
      const targetCard = document.createElement("div");
      targetCard.className = "drop-target-card";
      targetCard.id = `target-card-${loc.id}`;
      targetCard.setAttribute("data-target-id", loc.signId);
      targetCard.setAttribute("data-loc-id", loc.id);

      targetCard.innerHTML = `
        <div class="target-card-top-bar">
          <span class="target-loc-num">KOTAK #${loc.locNumber || (idx + 1)}</span>
          <span class="target-loc-badge" title="${loc.locBadge}">
            <i class="fa-solid ${loc.locIcon || 'fa-triangle-exclamation'}"></i> ${loc.locBadge}
          </span>
        </div>
        <div class="target-card-title">
          <i class="fa-solid ${loc.locIcon || 'fa-industry'}"></i>
          <span>${loc.name}</span>
        </div>
        <div class="target-hazard-desc">
          ${loc.desc}
        </div>
        <div class="drop-slot-box" data-loc-id="${loc.id}" data-target-sign="${loc.signId}">
          <div class="slot-empty-prompt">
            <i class="fa-solid fa-arrow-down"></i>
            <span class="slot-empty-text">Taruh Rambu di Sini</span>
            <span class="slot-empty-sub">(Seret atau Ketuk)</span>
          </div>
        </div>
        <div class="target-feedback-slot" id="feedback-slot-${loc.id}" style="display: none;"></div>
      `;

      const slotBox = targetCard.querySelector(".drop-slot-box");
      enableKeyboardActivation(slotBox, `Kotak rambu untuk ${loc.name}. Pilih kartu rambu lalu tekan Enter atau Spasi.`);

      // Drag and drop event listeners
      slotBox.addEventListener("dragover", (e) => {
        e.preventDefault();
        slotBox.classList.add("drag-over");
      });

      slotBox.addEventListener("dragleave", () => {
        slotBox.classList.remove("drag-over");
      });

      slotBox.addEventListener("drop", (e) => {
        e.preventDefault();
        slotBox.classList.remove("drag-over");
        const signId = e.dataTransfer.getData("text/plain");
        if (signId) {
          placeSignIntoTarget(signId, loc.id);
        }
      });

      // Click to place listener
      slotBox.addEventListener("click", () => {
        if (selectedDragSign) {
          placeSignIntoTarget(selectedDragSign, loc.id);
          selectedDragSign = null;
          sourceWrap.querySelectorAll(".draggable-sign-card").forEach(c => c.classList.remove("selected"));
        }
      });

      targetsWrap.appendChild(targetCard);
    });

    APP_DATA.dragDropLocations.forEach(loc => {
      const signId = state.dragDropPlacements[loc.id];
      if (signId) placeSignIntoTarget(signId, loc.id);
    });
    updateS08BankCounter();
    updateS08TargetStep();
  }

  function placeSignIntoTarget(signId, locId) {
    const targetCard = document.querySelector(`.drop-target-card[data-loc-id="${locId}"]`);
    if (!targetCard) return;
    const slotBox = targetCard.querySelector(".drop-slot-box");
    const sourceCard = document.querySelector(`.draggable-sign-card[data-sign-id="${signId}"]`);
    const signData = APP_DATA.dragDropLocations.find(l => l.signId === signId);
    if (!slotBox || !sourceCard || !signData) return;

    const previousLocationId = Object.keys(state.dragDropPlacements)
      .find(id => state.dragDropPlacements[id] === signId && id !== String(locId));
    if (previousLocationId) removeSignFromTarget(previousLocationId);

    window.audioEngine.playClick();

    // If slot already has another sign, return that previous sign to the bank first
    const existingPlaced = slotBox.getAttribute("data-placed-sign");
    if (existingPlaced && existingPlaced !== signId) {
      const prevSourceCard = document.querySelector(`.draggable-sign-card[data-sign-id="${existingPlaced}"]`);
      if (prevSourceCard) prevSourceCard.style.display = "flex";
      delete state.dragDropPlacements[locId];
    }

    // Set placed sign attribute
    slotBox.setAttribute("data-placed-sign", signId);
    state.dragDropPlacements[locId] = signId;
    slotBox.classList.add("has-sign");

    // Populate slot view
    slotBox.innerHTML = `
      <div class="slotted-sign-view">
        <span class="s08-sign-code-badge" style="font-size: 8.5px;">${signData.isoCode || "ISO 7010"}</span>
        <div class="s08-sign-svg-wrap">
          ${GraphicAssets.getSignSVG(signData.icon, 52)}
        </div>
        <div class="s08-sign-label" style="font-size: 11px;">${signData.signLabel || signData.expectedSign}</div>
        <button type="button" class="btn-remove-slotted" title="Lepas rambu ini">
          <i class="fa-solid fa-rotate-left"></i> Lepas / Ganti
        </button>
      </div>
    `;

    // Hook remove button
    slotBox.querySelector(".btn-remove-slotted").addEventListener("click", (e) => {
      e.stopPropagation();
      removeSignFromTarget(locId);
    });

    // Hide source card in bank
    sourceCard.style.display = "none";
    sourceCard.classList.remove("selected");
    sourceCard.setAttribute("aria-pressed", "false");

    // Clear feedback state on edit
    targetCard.classList.remove("correct", "wrong");
    const fb = targetCard.querySelector(".target-feedback-slot");
    if (fb) fb.style.display = "none";

    updateS08BankCounter();
    saveState();
  }

  function removeSignFromTarget(locId) {
    const targetCard = document.querySelector(`.drop-target-card[data-loc-id="${locId}"]`);
    if (!targetCard) return;
    const slotBox = targetCard.querySelector(".drop-slot-box");
    if (!slotBox) return;

    const placedSign = slotBox.getAttribute("data-placed-sign");
    if (placedSign) {
      const sourceCard = document.querySelector(`.draggable-sign-card[data-sign-id="${placedSign}"]`);
      if (sourceCard) {
        sourceCard.style.display = "flex";
      }
    }
    delete state.dragDropPlacements[locId];

    slotBox.removeAttribute("data-placed-sign");
    slotBox.classList.remove("has-sign");
    slotBox.innerHTML = `
      <div class="slot-empty-prompt">
        <i class="fa-solid fa-arrow-down"></i>
        <span class="slot-empty-text">Taruh Rambu di Sini</span>
        <span class="slot-empty-sub">(Seret atau Ketuk)</span>
      </div>
    `;

    targetCard.classList.remove("correct", "wrong");
    const fb = targetCard.querySelector(".target-feedback-slot");
    if (fb) fb.style.display = "none";

    window.audioEngine.playClick();
    updateS08BankCounter();
    saveState();
  }

  document.getElementById("btn-drag-reset").addEventListener("click", () => {
    window.audioEngine.playClick();
    state.dragDropPlacements = {};
    setupDragDropGame();
    saveState();
  });

  document.getElementById("btn-drag-check").addEventListener("click", () => {
    const targetCards = document.querySelectorAll(".drop-target-card");
    let allPlaced = true;
    let correctCount = 0;

    targetCards.forEach(card => {
      const slotBox = card.querySelector(".drop-slot-box");
      const placedSign = slotBox ? slotBox.getAttribute("data-placed-sign") : null;
      if (!placedSign) {
        allPlaced = false;
      }
    });

    if (!allPlaced) {
      window.audioEngine.playWrong();
      alert("Harap pasangkan seluruh 5 rambu ke dalam 5 kotak lokasi kerja terlebih dahulu sebelum memeriksa!");
      return;
    }

    targetCards.forEach(card => {
      const targetId = card.getAttribute("data-target-id");
      const locId = card.getAttribute("data-loc-id");
      const slotBox = card.querySelector(".drop-slot-box");
      const placedSign = slotBox.getAttribute("data-placed-sign");
      const fbSlot = card.querySelector(".target-feedback-slot");
      const locData = APP_DATA.dragDropLocations.find(l => l.id === locId);

      if (placedSign === targetId) {
        card.classList.remove("wrong");
        card.classList.add("correct");
        if (fbSlot && locData) {
          fbSlot.innerHTML = `<div class="target-feedback-badge correct"><i class="fa-solid fa-circle-check"></i> Tepat! ${locData.explanation}</div>`;
          fbSlot.style.display = "block";
        }
        correctCount++;
      } else {
        card.classList.remove("correct");
        card.classList.add("wrong");
        if (fbSlot && locData) {
          fbSlot.innerHTML = `<div class="target-feedback-badge wrong"><i class="fa-solid fa-circle-xmark"></i> Kurang Tepat. ${locData.explanation}</div>`;
          fbSlot.style.display = "block";
        }
      }
    });

    if (correctCount === 5) {
      window.audioEngine.playCorrect();
      ConfettiEngine.burst();
      setBima("PB-04", "Tepat sekali! Seluruh 5 rambu larangan terpasang sempurna sesuai risiko bahaya di tiap lokasi kerja.");
      document.getElementById("btn-s08-finish-zone").style.display = "inline-flex";
      document.getElementById("btn-drag-check").style.display = "none";
    } else {
      window.audioEngine.playWrong();
      setBima("PB-05", `Baru ${correctCount} dari 5 rambu yang tepat. Perhatikan kembali kotak lokasi yang bertanda merah dan baca penjelasannya.`);
    }
  });

  document.getElementById("btn-s08-finish-zone").addEventListener("click", () => {
    completeZone(2);
    navigateTo("S02");
  });

  // =========================================================================
  // SCENE 09: ZONA 3 · RAMBU PERINGATAN (Rich Illustrated Warehouse Cutaway)
  // =========================================================================
  function initS09() {
    setBima("PB-07", "Rambu kuning tidak melarang. Ia mengingatkan: ada bahaya di sini! Ketuk 6 titik sonar kuning pada penampang gudang.");
    const container = document.getElementById("s09-warehouse-visual");
    if (!container) return;

    container.innerHTML = `
      <div style="position: relative; width: 100%; max-width: 920px; height: 440px; border-radius: 12px; overflow: hidden; box-shadow: 0 12px 32px rgba(0,0,0,0.4);">
        ${GraphicAssets.getWarehouseCutawaySVG()}
        
        <svg class="s09-hotspot-overlay" viewBox="0 0 960 460" preserveAspectRatio="xMidYMid meet" aria-label="Titik bahaya pada ilustrasi gudang">
          <g class="s09-hotspot-marker" data-warning-id="1" role="button" tabindex="0" aria-label="1. Awas Listrik">
            <circle class="s09-hotspot-sonar" cx="110" cy="235" r="32" />
            <circle class="s09-hotspot-disc" cx="110" cy="235" r="22" />
            <text class="s09-hotspot-number" x="110" y="235">1</text>
          </g>
          <g class="s09-hotspot-marker" data-warning-id="2" role="button" tabindex="0" aria-label="2. Awas Lantai Licin">
            <circle class="s09-hotspot-sonar" cx="510" cy="385" r="32" />
            <circle class="s09-hotspot-disc" cx="510" cy="385" r="22" />
            <text class="s09-hotspot-number" x="510" y="385">2</text>
          </g>
          <g class="s09-hotspot-marker" data-warning-id="3" role="button" tabindex="0" aria-label="3. Awas Forklift">
            <circle class="s09-hotspot-sonar" cx="265" cy="295" r="32" />
            <circle class="s09-hotspot-disc" cx="265" cy="295" r="22" />
            <text class="s09-hotspot-number" x="265" y="295">3</text>
          </g>
          <g class="s09-hotspot-marker" data-warning-id="4" role="button" tabindex="0" aria-label="4. Awas Benda Jatuh">
            <circle class="s09-hotspot-sonar" cx="456" cy="120" r="32" />
            <circle class="s09-hotspot-disc" cx="456" cy="120" r="22" />
            <text class="s09-hotspot-number" x="456" y="120">4</text>
          </g>
          <g class="s09-hotspot-marker" data-warning-id="5" role="button" tabindex="0" aria-label="5. Awas Permukaan Panas">
            <circle class="s09-hotspot-sonar" cx="682" cy="225" r="32" />
            <circle class="s09-hotspot-disc" cx="682" cy="225" r="22" />
            <text class="s09-hotspot-number" x="682" y="225">5</text>
          </g>
          <g class="s09-hotspot-marker" data-warning-id="6" role="button" tabindex="0" aria-label="6. Awas Bahan Mudah Terbakar">
            <circle class="s09-hotspot-sonar" cx="835" cy="270" r="32" />
            <circle class="s09-hotspot-disc" cx="835" cy="270" r="22" />
            <text class="s09-hotspot-number" x="835" y="270">6</text>
          </g>
        </svg>
      </div>
    `;

    container.querySelectorAll(".s09-hotspot-marker").forEach(pt => {
      const showWarning = () => {
        const id = parseInt(pt.getAttribute("data-warning-id"), 10);
        const data = APP_DATA.warningHotspots.find(h => h.id === id);
        if (data) {
          window.audioEngine.playClick();
          document.getElementById("modal-hotspot-title").textContent = `Rambu: ${data.title}`;
          document.getElementById("modal-hotspot-body").innerHTML = `
            <div style="text-align: center; margin-bottom: 12px;">${GraphicAssets.getSignSVG(data.icon, 85)}</div>
            <p><strong><i class="fa-solid fa-triangle-exclamation" style="color: #d97706;"></i> Bahaya:</strong> ${data.hazard}</p>
            <p style="margin-top: 8px;"><strong><i class="fa-solid fa-shield-halved" style="color: #16a34a;"></i> Sikap Aman:</strong> ${data.safeAction}</p>
          `;
          els.hotspotModal.classList.add("active");
        }
      };

      pt.addEventListener("click", showWarning);
      pt.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          showWarning();
        }
      });
    });
  }

  document.getElementById("btn-s09-to-latihan").addEventListener("click", () => navigateTo("S10"));

  // =========================================================================
  // SCENE 10: ZONA 3 · LATIHAN 3 (SINGLE CHOICE SET 5 SOAL)
  // =========================================================================
  let s10QuestionIdx = 0;
  let s10AnsweredQuestions = new Set();
  function initS10() {
    s10QuestionIdx = state.warningQuizIndex;
    s10AnsweredQuestions = new Set(Object.keys(state.warningQuizAnswers).map(Number));
    renderS10Question(s10QuestionIdx);
  }

  function renderS10Question(idx) {
    const qData = APP_DATA.warningQuiz[idx];
    document.getElementById("s10-q-step").textContent = `Soal ${idx + 1} dari ${APP_DATA.warningQuiz.length}`;
    document.getElementById("s10-q-icon").innerHTML = GraphicAssets.getSignSVG(qData.icon, 90);
    document.getElementById("s10-q-text").textContent = qData.question;

    const optWrap = document.getElementById("s10-q-options");
    const feedbackBox = document.getElementById("s10-q-feedback");
    feedbackBox.style.display = "none";
    optWrap.innerHTML = "";

    qData.options.forEach((opt, optIdx) => {
      const btn = document.createElement("button");
      btn.className = "quiz-option-btn";
      btn.innerHTML = `<span style="font-weight: 800; color: #b45309;">${String.fromCharCode(65 + optIdx)}.</span> <span>${opt.text}</span>`;

      const savedAnswer = state.warningQuizAnswers[idx];
      if (Number.isInteger(savedAnswer)) {
        btn.disabled = true;
        if (savedAnswer === optIdx) {
          btn.classList.add(opt.correct ? "selected-correct" : "selected-wrong");
        }
      }

      btn.addEventListener("click", () => {
        optWrap.querySelectorAll(".quiz-option-btn").forEach(b => b.disabled = true);
        s10AnsweredQuestions.add(idx);
        state.warningQuizAnswers[idx] = optIdx;
        state.warningQuizIndex = idx;

        if (opt.correct) {
          btn.classList.add("selected-correct");
          window.audioEngine.playCorrect();
          setBima("PB-04", "Tepat sekali!");
          feedbackBox.className = "quiz-feedback-box correct";
          feedbackBox.innerHTML = `<strong><i class="fa-solid fa-check"></i> Benar:</strong> ${qData.explanation}`;
        } else {
          btn.classList.add("selected-wrong");
          window.audioEngine.playWrong();
          setBima("PB-05", "Kurang tepat. Perhatikan penjelasan berikut.");
          feedbackBox.className = "quiz-feedback-box wrong";
          feedbackBox.innerHTML = `<strong><i class="fa-solid fa-xmark"></i> Salah:</strong> ${qData.explanation}`;
        }
        feedbackBox.style.display = "block";
        saveState();
      });

      optWrap.appendChild(btn);
    });

    const savedAnswer = state.warningQuizAnswers[idx];
    if (Number.isInteger(savedAnswer)) {
      const selectedOption = qData.options[savedAnswer];
      feedbackBox.className = `quiz-feedback-box ${selectedOption.correct ? "correct" : "wrong"}`;
      feedbackBox.innerHTML = `<strong>${selectedOption.correct ? '<i class="fa-solid fa-check"></i> Benar:' : '<i class="fa-solid fa-xmark"></i> Salah:'}</strong> ${qData.explanation}`;
      feedbackBox.style.display = "block";
    }

    document.getElementById("btn-s10-prev").disabled = idx === 0;

    const nextBtn = document.getElementById("btn-s10-next");
    const finishBtn = document.getElementById("btn-s10-finish-zone");

    if (idx === APP_DATA.warningQuiz.length - 1) {
      nextBtn.style.display = "none";
      finishBtn.style.display = "inline-flex";
    } else {
      nextBtn.style.display = "inline-flex";
      finishBtn.style.display = "none";
    }
  }

  document.getElementById("btn-s10-prev").addEventListener("click", () => {
    if (s10QuestionIdx > 0) {
      s10QuestionIdx--;
      state.warningQuizIndex = s10QuestionIdx;
      renderS10Question(s10QuestionIdx);
      window.audioEngine.playClick();
      saveState();
    }
  });

  document.getElementById("btn-s10-next").addEventListener("click", () => {
    if (!s10AnsweredQuestions.has(s10QuestionIdx)) {
      alert("Pilih jawaban sebelum melanjutkan ke soal berikutnya.");
      return;
    }
    if (s10QuestionIdx < APP_DATA.warningQuiz.length - 1) {
      s10QuestionIdx++;
      state.warningQuizIndex = s10QuestionIdx;
      renderS10Question(s10QuestionIdx);
      window.audioEngine.playClick();
      saveState();
    }
  });

  document.getElementById("btn-s10-finish-zone").addEventListener("click", () => {
    if (s10AnsweredQuestions.size !== APP_DATA.warningQuiz.length) {
      alert("Jawab seluruh soal Zona 3 sebelum menyelesaikan zona.");
      return;
    }
    completeZone(3);
    navigateTo("S02");
  });

  // =========================================================================
  // SCENE 11: ZONA 4 · RAMBU WAJIB & APD (Interactive Body Callouts)
  // =========================================================================
  function initS11() {
    setBima("PB-03", "Rambu biru bulat artinya wajib. Ketuk pin APD langsung pada tubuh Pak Bima untuk membuka detail perlengkapannya!");
    
    // Render interactive Pak Bima model with 6 clickable pins
    document.getElementById("s11-bima-model").innerHTML = GraphicAssets.getPakBimaBodyCalloutsSVG(340);

    const list = document.getElementById("s11-accordion-list");
    list.innerHTML = "";
    let activeItemIndex = 0;
    let updateStepNavigation = () => {};

    APP_DATA.ppeItems.forEach((ppe, idx) => {
      const item = document.createElement("div");
      item.className = `accordion-item ${idx === 0 ? 'open' : ''}`;
      item.setAttribute("data-ppe-index", idx + 1);
      item.innerHTML = `
        <div class="accordion-header">
          <div style="display: flex; align-items: center; gap: 10px;">
            <div style="width: 28px; height: 28px;">${GraphicAssets.getSignSVG(ppe.icon, 28)}</div>
            <span>${ppe.name}</span>
          </div>
          <i class="fa-solid fa-chevron-down chevron"></i>
        </div>
        <div class="accordion-body">
          <p><strong><i class="fa-solid fa-circle-check" style="color: #2563eb;"></i> Fungsi:</strong> ${ppe.function}</p>
          <p style="margin-top: 6px;"><strong><i class="fa-solid fa-clock" style="color: #64748b;"></i> Kapan Dipakai:</strong> ${ppe.usage}</p>
          <p style="margin-top: 6px; font-size: 12px; color: #1e40af;"><em>Catatan Pak Bima:</em> ${ppe.pakBimaNote}</p>
        </div>
      `;

      const accordionHeader = item.querySelector(".accordion-header");
      enableKeyboardActivation(accordionHeader, ppe.name);
      accordionHeader.setAttribute("aria-expanded", idx === 0 ? "true" : "false");
      accordionHeader.addEventListener("click", () => {
        window.audioEngine.playClick();
        const shouldOpen = !item.classList.contains("open");
        list.querySelectorAll(".accordion-item").forEach(panel => {
          panel.classList.remove("open", "active-callout");
        });
        if (shouldOpen) item.classList.add("open");
        activeItemIndex = idx;
        updateStepNavigation();
      });

      list.appendChild(item);
    });

    const stepNavigation = document.createElement("div");
    stepNavigation.className = "s11-step-navigation";
    stepNavigation.innerHTML = `
      <button type="button" class="btn-secondary" id="s11-step-prev">Sebelumnya</button>
      <span id="s11-step-counter" aria-live="polite"></span>
      <button type="button" class="btn-primary" id="s11-step-next">Berikutnya</button>
    `;
    list.appendChild(stepNavigation);

    const items = Array.from(list.querySelectorAll(".accordion-item"));
    const stepCounter = stepNavigation.querySelector("#s11-step-counter");
    updateStepNavigation = () => {
      items.forEach((item, index) => {
        item.classList.toggle("step-active", index === activeItemIndex);
        const header = item.querySelector(".accordion-header");
        if (header) header.setAttribute("aria-expanded", item.classList.contains("open") ? "true" : "false");
      });
      stepCounter.textContent = `${activeItemIndex + 1} / ${items.length}`;
      stepNavigation.querySelector("#s11-step-prev").disabled = activeItemIndex === 0;
      stepNavigation.querySelector("#s11-step-next").disabled = activeItemIndex === items.length - 1;
    };

    const showPpeItem = index => {
      activeItemIndex = index;
      items.forEach((item, itemIndex) => {
        item.classList.toggle("open", itemIndex === index);
        item.classList.remove("active-callout");
      });
      updateStepNavigation();
    };

    stepNavigation.querySelector("#s11-step-prev").addEventListener("click", () => {
      window.audioEngine.playClick();
      if (activeItemIndex > 0) showPpeItem(activeItemIndex - 1);
    });

    stepNavigation.querySelector("#s11-step-next").addEventListener("click", () => {
      window.audioEngine.playClick();
      if (activeItemIndex < items.length - 1) showPpeItem(activeItemIndex + 1);
    });

    updateStepNavigation();

    // Add click listeners to Pak Bima body pins
    document.querySelectorAll(".bima-body-pin").forEach(pin => {
      pin.addEventListener("click", () => {
        const pinId = parseInt(pin.getAttribute("data-pin"), 10);
        window.audioEngine.playClick();
        activeItemIndex = pinId - 1;
        updateStepNavigation();

        items.forEach((item, idx) => {
          if (idx === pinId - 1) {
            item.classList.add("open");
            item.classList.add("active-callout");
            item.scrollIntoView({ behavior: "smooth", block: "nearest" });
            setTimeout(() => item.classList.remove("active-callout"), 1800);
          } else {
            item.classList.remove("open");
            item.classList.remove("active-callout");
          }
        });
      });
    });
  }

  document.getElementById("btn-s11-to-latihan").addEventListener("click", () => navigateTo("S12"));

  // =========================================================================
  // SCENE 12: ZONA 4 · LATIHAN 4 (DRAG THE WORDS)
  // =========================================================================
  let selectedWordPill = null;
  let s12SentenceStepIndex = 0;

  function updateS12SentenceStep() {
    const sentencesWrap = document.getElementById("drag-words-sentences-wrap");
    const nav = document.getElementById("s12-sentence-step-nav");
    const rows = sentencesWrap ? Array.from(sentencesWrap.children) : [];
    if (!nav || rows.length === 0) return;

    const useSteps = window.matchMedia("(max-width: 760px), (max-height: 520px)").matches;
    const stepCount = Math.ceil(rows.length / 2);
    s12SentenceStepIndex = Math.min(s12SentenceStepIndex, stepCount - 1);
    nav.style.display = useSteps ? "grid" : "none";
    rows.forEach((row, index) => {
      row.style.display = !useSteps || Math.floor(index / 2) === s12SentenceStepIndex ? "flex" : "none";
    });

    if (useSteps) {
      const firstSentence = s12SentenceStepIndex * 2 + 1;
      const lastSentence = Math.min(firstSentence + 1, rows.length);
      document.getElementById("s12-sentence-step-indicator").textContent =
        `Kalimat ${firstSentence}–${lastSentence} dari ${rows.length}`;
      document.getElementById("btn-s12-sentence-prev").disabled = s12SentenceStepIndex === 0;
      document.getElementById("btn-s12-sentence-next").disabled = s12SentenceStepIndex === stepCount - 1;
    }
  }

  document.getElementById("btn-s12-sentence-prev").addEventListener("click", () => {
    if (s12SentenceStepIndex > 0) {
      s12SentenceStepIndex--;
      updateS12SentenceStep();
    }
  });

  document.getElementById("btn-s12-sentence-next").addEventListener("click", () => {
    s12SentenceStepIndex++;
    updateS12SentenceStep();
  });

  window.addEventListener("resize", updateS12SentenceStep);

  function initS12() {
    setBima("PB-06", "Seret kata ke kalimat, atau pilih kata lalu kotak tujuan dengan klik, sentuhan, atau Enter/Spasi.");
    setupDragWords();
  }

  function setupDragWords() {
    const sWrap = document.getElementById("drag-words-sentences-wrap");
    const bWrap = document.getElementById("drag-words-bank");
    sWrap.innerHTML = "";
    bWrap.innerHTML = "";
    selectedWordPill = null;
    s12SentenceStepIndex = 0;
    document.getElementById("btn-s12-finish-zone").style.display = "none";
    document.getElementById("btn-dragwords-check").style.display = "inline-flex";

    APP_DATA.dragWordsExercise.sentences.forEach(s => {
      const row = document.createElement("div");
      row.style.cssText = "background: #fff; padding: 12px 18px; border-radius: 8px; border: 1px solid #cbd5e1; display: flex; align-items: center; justify-content: space-between; font-size: 14px;";
      row.innerHTML = `
        <span><strong>${s.id}.</strong> ${s.text}</span>
        <div class="sentence-blank-slot" data-sentence-id="${s.id}" data-correct="${s.blank}" style="min-width: 170px; height: 38px; border: 2px dashed #94a3b8; border-radius: 6px; display: flex; align-items: center; justify-content: center; font-weight: 700; color: #1e3a8a; background: #f8fafc; cursor: pointer;">
          <span style="font-size: 11px; color: #94a3b8;">[Taruh APD]</span>
        </div>
      `;

      const slot = row.querySelector(".sentence-blank-slot");
      enableKeyboardActivation(slot, `Kotak jawaban untuk kalimat ${s.id}. Pilih kata lalu tekan Enter atau Spasi.`);
      slot.addEventListener("dragover", (e) => e.preventDefault());
      slot.addEventListener("drop", (e) => {
        e.preventDefault();
        const word = e.dataTransfer.getData("text/plain");
        placeWordInBlank(word, slot);
      });
      slot.addEventListener("click", () => {
        if (selectedWordPill) {
          placeWordInBlank(selectedWordPill, slot);
          selectedWordPill = null;
          bWrap.querySelectorAll(".word-bank-pill").forEach(pill => {
            pill.style.opacity = "1";
            pill.setAttribute("aria-pressed", "false");
          });
        }
      });

      sWrap.appendChild(row);
    });

    const bank = [...APP_DATA.dragWordsExercise.wordBank].sort(() => Math.random() - 0.5);
    bank.forEach(w => {
      const pill = document.createElement("div");
      pill.className = "word-bank-pill";
      pill.setAttribute("draggable", "true");
      pill.style.cssText = "background: #2563eb; color: #fff; padding: 8px 16px; border-radius: 20px; font-size: 13px; font-weight: 700; cursor: grab; user-select: none;";
      pill.textContent = w;
      pill.setAttribute("aria-pressed", "false");
      enableKeyboardActivation(pill, `Pilih kata ${w}`);
      pill.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
          const nextEmptySlot = Array.from(sWrap.querySelectorAll(".sentence-blank-slot"))
            .find(slot => !slot.hasAttribute("data-filled-word"));
          if (nextEmptySlot) {
            const rowIndex = Array.from(sWrap.children).findIndex(row => row.contains(nextEmptySlot));
            if (window.matchMedia("(max-width: 760px), (max-height: 520px)").matches) {
              s12SentenceStepIndex = Math.floor(rowIndex / 2);
              updateS12SentenceStep();
            }
            setTimeout(() => nextEmptySlot.focus(), 0);
          }
        }
      });

      pill.addEventListener("dragstart", (e) => {
        e.dataTransfer.setData("text/plain", w);
      });

      pill.addEventListener("click", () => {
        bWrap.querySelectorAll(".word-bank-pill").forEach(p => {
          p.style.opacity = "1";
          p.setAttribute("aria-pressed", "false");
        });
        selectedWordPill = w;
        pill.style.opacity = "0.6";
        pill.setAttribute("aria-pressed", "true");
        window.audioEngine.playClick();
      });

      bWrap.appendChild(pill);
    });

    APP_DATA.dragWordsExercise.sentences.forEach(sentence => {
      const savedWord = state.dragWordsPlacements[sentence.id];
      const slot = sWrap.querySelector(`[data-sentence-id="${sentence.id}"]`);
      if (savedWord && slot) placeWordInBlank(savedWord, slot, false);
    });
    updateS12SentenceStep();
  }

  function placeWordInBlank(word, slot, shouldSave = true) {
    if (shouldSave) window.audioEngine.playClick();
    slot.textContent = word;
    slot.setAttribute("data-filled-word", word);
    state.dragWordsPlacements[slot.dataset.sentenceId] = word;
    slot.style.border = "2px solid #2563eb";
    slot.style.background = "#dbeafe";
    if (shouldSave) saveState();
  }

  document.getElementById("btn-dragwords-reset").addEventListener("click", () => {
    window.audioEngine.playClick();
    state.dragWordsPlacements = {};
    saveState();
    setupDragWords();
  });

  document.getElementById("btn-dragwords-check").addEventListener("click", () => {
    const slots = document.querySelectorAll(".sentence-blank-slot");
    let correctCount = 0;

    slots.forEach(slot => {
      const correctWord = slot.getAttribute("data-correct");
      const filledWord = slot.getAttribute("data-filled-word");

      if (filledWord === correctWord) {
        slot.style.border = "2px solid #16a34a";
        slot.style.background = "#dcfce7";
        slot.style.color = "#14532d";
        correctCount++;
      } else {
        slot.style.border = "2px solid #dc2626";
        slot.style.background = "#fee2e2";
        slot.style.color = "#7f1d1d";
      }
    });

    if (correctCount === 6) {
      window.audioEngine.playCorrect();
      ConfettiEngine.burst();
      setBima("PB-04", "Luar biasa! APD-nya sesuai dengan potensi bahayanya. Zona 4 selesai!");
      document.getElementById("btn-s12-finish-zone").style.display = "inline-flex";
      document.getElementById("btn-dragwords-check").style.display = "none";
    } else {
      window.audioEngine.playWrong();
      setBima("PB-05", `Cocokkan dengan bahaya yang disebut. Benar ${correctCount} dari 6.`);
    }
  });

  document.getElementById("btn-s12-finish-zone").addEventListener("click", () => {
    completeZone(4);
    navigateTo("S02");
  });

  // =========================================================================
  // SCENE 13: ZONA 5 · INFORMASI & DARURAT (Rich Blueprint Floorplan)
  // =========================================================================
  function initS13() {
    setBima("PB-03", "Kenali rambu ini sebelum darurat. Saat masuk area baru, cari tiga hal: pintu keluar, titik kumpul, dan APAR.");
    const container = document.getElementById("s13-evac-visual");
    if (!container) return;

    container.innerHTML = `
      <div style="position: relative; width: 100%; max-width: 920px; height: 420px; border-radius: 12px; overflow: hidden; box-shadow: 0 12px 32px rgba(0,0,0,0.5);">
        ${GraphicAssets.getEvacuationFloorplanSVG()}
        
        <!-- 6 Emergency Hotspots positioned on blueprint stations -->
        <div class="hotspot-point green-point" style="top: 53%; left: 69%;" data-em-id="1" title="1. Jalur & Pintu Keluar">1</div>
        <div class="hotspot-point green-point" style="top: 28%; left: 86%;" data-em-id="2" title="2. Titik Kumpul">2</div>
        <div class="hotspot-point green-point" style="top: 32%; left: 26%;" data-em-id="3" title="3. Kotak P3K">3</div>
        <div class="hotspot-point red-point" style="top: 52%; left: 42%;" data-em-id="4" title="4. APAR">4</div>
        <div class="hotspot-point red-point" style="top: 38%; left: 42%;" data-em-id="5" title="5. Alarm Kebakaran Manual">5</div>
        <div class="hotspot-point green-point" style="top: 74%; left: 20%;" data-em-id="6" title="6. Pencuci Mata Darurat">6</div>
      </div>
    `;

    container.querySelectorAll(".hotspot-point").forEach(pt => {
      enableKeyboardActivation(pt, pt.getAttribute("title"));
      pt.addEventListener("click", () => {
        const id = parseInt(pt.getAttribute("data-em-id"), 10);
        const data = APP_DATA.emergencyHotspots.find(h => h.id === id);
        if (data) {
          window.audioEngine.playClick();
          document.getElementById("modal-hotspot-title").textContent = data.title;
          document.getElementById("modal-hotspot-body").innerHTML = `
            <div style="text-align: center; margin-bottom: 12px;">${GraphicAssets.getSignSVG(data.icon, 85)}</div>
            <p style="font-size: 14px; line-height: 1.6; color: #334155;">${data.desc}</p>
          `;
          els.hotspotModal.classList.add("active");
        }
      });
    });
  }

  document.getElementById("btn-s13-to-latihan").addEventListener("click", () => navigateTo("S14"));

  // =========================================================================
  // SCENE 14: ZONA 5 · LATIHAN 5 (SORT EVACUATION STEPS)
  // =========================================================================
  let currentSortSteps = [];

  function initS14() {
    window.audioEngine.playAlarm(2);
    setBima("PB-06", "Bayangkan Anda mendengar alarm sekarang. Urutkan kartu hingga langkah evakuasinya benar.");
    setupSortGame();
  }

  function setupSortGame() {
    currentSortSteps = [...APP_DATA.evacuationSteps].sort(() => Math.random() - 0.5);
    renderSortList();
    document.getElementById("btn-s14-to-video").style.display = "none";
    document.getElementById("btn-sort-check").style.display = "inline-flex";
  }

  function renderSortList() {
    const list = document.getElementById("sort-evac-list");
    list.innerHTML = "";

    currentSortSteps.forEach((step, idx) => {
      const card = document.createElement("div");
      card.className = "sort-step-card";
      card.style.cssText = "background: #ffffff; padding: 12px 18px; border-radius: 8px; border: 1px solid #cbd5e1; display: flex; align-items: center; justify-content: space-between; box-shadow: var(--shadow-sm);";
      card.innerHTML = `
        <div style="display: flex; align-items: center; gap: 12px;">
          <span style="width: 26px; height: 26px; border-radius: 50%; background: #f1f5f9; display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 12px; color: #475569;">${idx + 1}</span>
          <span style="font-size: 14px; color: #1e293b;">${step.text}</span>
        </div>
        <div style="display: flex; gap: 6px;">
          <button class="icon-btn btn-move-up" style="background: #f1f5f9; color: #0f172a; width: 30px; height: 30px; font-size: 12px;" ${idx === 0 ? 'disabled' : ''}><i class="fa-solid fa-arrow-up"></i></button>
          <button class="icon-btn btn-move-down" style="background: #f1f5f9; color: #0f172a; width: 30px; height: 30px; font-size: 12px;" ${idx === currentSortSteps.length - 1 ? 'disabled' : ''}><i class="fa-solid fa-arrow-down"></i></button>
        </div>
      `;

      card.querySelector(".btn-move-up").addEventListener("click", () => {
        if (idx > 0) {
          window.audioEngine.playClick();
          const temp = currentSortSteps[idx];
          currentSortSteps[idx] = currentSortSteps[idx - 1];
          currentSortSteps[idx - 1] = temp;
          renderSortList();
        }
      });

      card.querySelector(".btn-move-down").addEventListener("click", () => {
        if (idx < currentSortSteps.length - 1) {
          window.audioEngine.playClick();
          const temp = currentSortSteps[idx];
          currentSortSteps[idx] = currentSortSteps[idx + 1];
          currentSortSteps[idx + 1] = temp;
          renderSortList();
        }
      });

      list.appendChild(card);
    });
  }

  document.getElementById("btn-sort-reset").addEventListener("click", () => {
    window.audioEngine.playClick();
    setupSortGame();
  });

  document.getElementById("btn-sort-check").addEventListener("click", () => {
    let isCorrect = true;
    const cards = document.querySelectorAll("#sort-evac-list > div");

    for (let i = 0; i < currentSortSteps.length; i++) {
      const card = cards[i];
      if (currentSortSteps[i].order === i + 1) {
        if (card) {
          card.style.borderColor = "#22c55e";
          card.style.background = "#f0fdf4";
        }
      } else {
        isCorrect = false;
        if (card) {
          card.style.borderColor = "#ef4444";
          card.style.background = "#fef2f2";
        }
      }
    }

    if (isCorrect) {
      window.audioEngine.playCorrect();
      ConfettiEngine.burst();
      setBima("PB-04", "Urutan yang aman! Mematikan alat, ikuti jalur hijau, dan jangan kembali.");
      document.getElementById("btn-s14-to-video").style.display = "inline-flex";
      document.getElementById("btn-sort-check").style.display = "none";
    } else {
      window.audioEngine.playWrong();
      setBima("PB-05", "Urutan belum tepat. Kartu hijau sudah di posisi benar, kartu merah masih tertukar. Ingat: Lapor kehadiran adalah langkah terakhir di luar gedung!");
    }
  });

  document.getElementById("btn-s14-to-video").addEventListener("click", () => navigateTo("S15"));

  // =========================================================================
  // SCENE 15: ZONA 5 · APAR SIMULASI INTERAKTIF (Hands-On TATS Execution)
  // =========================================================================
  const aparQuizResults = { cp1: null, cp2: null, cp3: null, cp4: null };
  let completedTatsSteps = 0;
  let awaitingQuizStep = null;
  let aparSimulationCompleted = false;
  let currentTatsStep = 1;

  function initS15() {
    setBima("PB-07", "Pakai APAR hanya jika api masih kecil, jalur keluar di belakang Anda, dan terlatih. Coba 4 langkah TATS di bawah!");
    resetAparSimulation();
    setupAparInteractiveButtons();
  }

  function setupAparInteractiveButtons() {
    for (let i = 1; i <= 4; i++) {
      const b = document.getElementById(`tats-step-${i}`);
      if (b) {
        b.onclick = () => {
          if (aparSimulationCompleted || awaitingQuizStep !== null) return;
          if (i !== completedTatsSteps + 1) {
            setBima("PB-03", "Ikuti langkah TATS secara berurutan dan jawab kuis di setiap langkah untuk membuka langkah berikutnya.");
            return;
          }
          awaitingQuizStep = i;
          executeAparStep(i);
          showCheckpointModal(`cp${i}`);
        };
      }
    }
  }

  function executeAparStep(step) {
    currentTatsStep = step;
    renderAparCanvasState(step);

    if (step === 1) {
      window.audioEngine.playClick();
      setBima("PB-03", "Langkah 1: Pin pengaman ditarik! Tabung APAR kini siap digunakan.");
    } else if (step === 2) {
      window.audioEngine.playClick();
      setBima("PB-03", "Langkah 2: Corong/nozzle diarahkan tepat ke dasar/pangkal lidah api!");
    } else if (step === 3) {
      window.audioEngine.playClick();
      window.audioEngine.playExtinguisherSpray(1.5);
      setBima("PB-03", "Langkah 3: Tuas ditekan! Agen pemadam mulai menyembur keluar.");
    } else if (step === 4) {
      window.audioEngine.playClick();
      window.audioEngine.playExtinguisherSpray(2.5);
      window.audioEngine.playSuccess();
      ConfettiEngine.burst();
      setBima("PB-04", "Langkah 4: Sapukan dari sisi ke sisi hingga api padam tuntas! Luar biasa!");
    }
  }

  function resetAparSimulation() {
    Object.keys(aparQuizResults).forEach(key => {
      aparQuizResults[key] = null;
    });
    completedTatsSteps = 0;
    awaitingQuizStep = null;
    aparSimulationCompleted = false;
    currentTatsStep = 1;
    els.checkpointModal.classList.remove("active");
    document.getElementById("checkpoint-options-container").innerHTML = "";
    document.getElementById("checkpoint-feedback-box").style.display = "none";
    document.getElementById("btn-checkpoint-continue").style.display = "none";
    updateAparStepButtons();
    updateAparCompletionStatus();
    renderAparCanvasState(1);
  }

  function updateAparStepButtons() {
    for (let i = 1; i <= 4; i++) {
      const button = document.getElementById(`tats-step-${i}`);
      if (!button) continue;

      button.classList.toggle("is-complete", i <= completedTatsSteps);
      button.classList.toggle("is-locked", i > completedTatsSteps + 1);
      button.classList.toggle("active", !aparSimulationCompleted && i === (awaitingQuizStep || currentTatsStep));
    }
  }

  function renderAparCanvasState(step) {
    const canvas = document.getElementById("apar-animation-canvas");
    if (!canvas) return;

    updateAparStepButtons();

    let sprayCloud = "";
    if (step >= 3) {
      sprayCloud = `
        <ellipse cx="440" cy="225" rx="75" ry="32" fill="#ffffff" opacity="0.85" filter="drop-shadow(0 0 10px #ffffff)" />
        <ellipse cx="485" cy="220" rx="45" ry="22" fill="#f1f5f9" opacity="0.9" />
      `;
    }

    let fireGraphic = "";
    if (step < 4) {
      fireGraphic = `
        <g transform="translate(470, 150)">
          <!-- Dynamic Animated Fire Flames -->
          <path d="M 40 80 Q 15 25 50 0 Q 75 35 60 80 Z" fill="#ea580c">
            <animate attributeName="d" dur="0.6s" repeatCount="indefinite" values="M 40 80 Q 15 25 50 0 Q 75 35 60 80 Z; M 40 80 Q 25 15 48 -5 Q 70 30 60 80 Z; M 40 80 Q 15 25 50 0 Q 75 35 60 80 Z" />
          </path>
          <path d="M 45 80 Q 30 35 50 15 Q 65 40 55 80 Z" fill="#facc15">
            <animate attributeName="d" dur="0.5s" repeatCount="indefinite" values="M 45 80 Q 30 35 50 15 Q 65 40 55 80 Z; M 45 80 Q 38 25 50 10 Q 60 35 55 80 Z; M 45 80 Q 30 35 50 15 Q 65 40 55 80 Z" />
          </path>
        </g>
      `;
    } else {
      // White smoke puff when extinguished
      fireGraphic = `
        <g transform="translate(490, 180)">
          <circle cx="20" cy="20" r="16" fill="#cbd5e1" opacity="0.7" />
          <circle cx="35" cy="15" r="12" fill="#94a3b8" opacity="0.5" />
          <text x="25" y="48" font-size="11" font-weight="bold" fill="#22c55e" text-anchor="middle">API PADAM!</text>
        </g>
      `;
    }

    canvas.innerHTML = `
      <svg viewBox="0 0 720 320" width="100%" height="100%">
        <!-- Background Warehouse Interior -->
        <rect x="0" y="0" width="720" height="320" fill="#0f172a" />
        <line x1="0" y1="240" x2="720" y2="240" stroke="#334155" stroke-width="4" />
        <rect x="0" y="240" width="720" height="80" fill="#1e293b" />

        <!-- Wall Mount APAR Sign -->
        <g transform="translate(80, 50)">
          <rect x="0" y="0" width="46" height="46" rx="4" fill="#dc2626" />
          <foreignObject x="5" y="5" width="36" height="36">${GraphicAssets.getSignSVG("extinguisher", 36)}</foreignObject>
        </g>

        <!-- Rudi Operating APAR -->
        <g transform="translate(180, 95)">
          <circle cx="40" cy="30" r="14" fill="#fcd34d" />
          <path d="M 24 20 C 24 5 56 5 56 20 Z" fill="#facc15" />
          <rect x="25" y="48" width="30" height="50" fill="#1e40af" />
          <rect x="25" y="50" width="30" height="24" fill="#ea580c" />
          <rect x="26" y="110" width="12" height="45" fill="#1e3a8a" />
          <rect x="42" y="110" width="12" height="45" fill="#1e3a8a" />

          <!-- APAR Cylinder & Hose -->
          <rect x="62" y="55" width="20" height="46" rx="4" fill="#dc2626" stroke="#991b1b" stroke-width="2" />
          <!-- Pin -->
          <circle cx="72" cy="46" r="3" fill="${step === 1 ? '#cbd5e1' : '#f59e0b'}" />
          <!-- Pressure Gauge -->
          <circle cx="68" cy="52" r="4" fill="#ffffff" />
          <line x1="68" y1="52" x2="68" y2="49" stroke="#16a34a" stroke-width="1.5" />
          <!-- Hose & Nozzle -->
          <path d="${step >= 2 ? 'M 72 50 Q 110 55 140 95' : 'M 72 50 Q 95 65 110 65'}" stroke="#0f172a" stroke-width="5" fill="none" stroke-linecap="round" />
        </g>

        <!-- Foam Cloud -->
        ${sprayCloud}

        <!-- Fire or Extinguished Smoke -->
        ${fireGraphic}
      </svg>
    `;
  }

  function updateAparCompletionStatus() {
    const status = document.getElementById("apar-completion-status");
    const finishButton = document.getElementById("btn-s15-finish-zone");
    const replayButton = document.getElementById("btn-s15-replay");
    if (!status || !finishButton) return;

    const ready = aparSimulationCompleted && Object.values(aparQuizResults).every(result => result === true);
    const checkpointStatus = result => result === true ? "benar" : result === false ? "ulang" : "belum";

    status.textContent = ready
      ? "Simulasi selesai! Semua langkah TATS dan kuis sudah benar."
      : `Syarat selesai: 4 langkah TATS dan 4 kuis benar. Kuis: ${Object.values(aparQuizResults).map((result, index) => `${index + 1} ${checkpointStatus(result)}`).join("; ")}.`;
    status.classList.toggle("is-ready", ready);
    finishButton.disabled = !ready;
    if (replayButton) replayButton.hidden = !ready;
  }

  function showCheckpointModal(cpKey) {
    const cp = APP_DATA.aparCheckpoints[cpKey];
    const step = Number(cpKey.slice(2));
    document.getElementById("checkpoint-modal-title").textContent = `Kuis Langkah ${step} · TATS`;
    document.getElementById("checkpoint-question-text").textContent = cp.question;
    const optWrap = document.getElementById("checkpoint-options-container");
    const fbBox = document.getElementById("checkpoint-feedback-box");
    const contBtn = document.getElementById("btn-checkpoint-continue");
    fbBox.style.display = "none";
    contBtn.style.display = "none";
    contBtn.textContent = "Lanjutkan";
    optWrap.innerHTML = "";

    cp.options.forEach(opt => {
      const btn = document.createElement("button");
      btn.className = "quiz-option-btn";
      btn.textContent = opt.text;

      btn.addEventListener("click", () => {
        optWrap.querySelectorAll(".quiz-option-btn").forEach(b => b.disabled = true);
        aparQuizResults[cpKey] = opt.correct;
        updateAparCompletionStatus();
        if (opt.correct) {
          btn.classList.add("selected-correct");
          window.audioEngine.playCorrect();
          ConfettiEngine.burst();
          fbBox.className = "quiz-feedback-box correct";
          fbBox.innerHTML = `<strong><i class="fa-solid fa-check"></i> Tepat!</strong> ${cp.explanation}`;
        } else {
          btn.classList.add("selected-wrong");
          window.audioEngine.playWrong();
          fbBox.className = "quiz-feedback-box wrong";
          fbBox.innerHTML = `<strong><i class="fa-solid fa-xmark"></i> Kurang tepat.</strong> ${cp.explanation}`;
        }
        contBtn.textContent = opt.correct
          ? (step === 4 ? "Selesaikan Simulasi" : "Lanjut ke Langkah Berikutnya")
          : "Ulangi Langkah";
        fbBox.style.display = "block";
        contBtn.style.display = "inline-flex";
      });

      optWrap.appendChild(btn);
    });

    els.checkpointModal.classList.add("active");
  }

  document.getElementById("btn-checkpoint-continue").addEventListener("click", () => {
    els.checkpointModal.classList.remove("active");
    if (awaitingQuizStep === null) return;

    if (aparQuizResults[`cp${awaitingQuizStep}`] === true) {
      completedTatsSteps = awaitingQuizStep;
      if (completedTatsSteps === 4) {
        aparSimulationCompleted = true;
        setBima("PB-04", "Simulasi APAR selesai! Jika api tidak padam atau membesar, segera evakuasi ke titik kumpul.");
      } else {
        currentTatsStep = completedTatsSteps + 1;
        setBima("PB-03", `Bagus! Lanjutkan ke langkah TATS ${currentTatsStep}.`);
      }
    } else {
      currentTatsStep = awaitingQuizStep;
      setBima("PB-05", "Jawaban belum tepat. Ulangi langkah ini dan jawab kuisnya dengan benar untuk melanjutkan.");
    }

    awaitingQuizStep = null;
    updateAparStepButtons();
    updateAparCompletionStatus();
  });

  document.getElementById("btn-s15-back-s14").addEventListener("click", () => navigateTo("S14"));
  document.getElementById("btn-s15-replay").addEventListener("click", () => {
    if (!aparSimulationCompleted || !Object.values(aparQuizResults).every(result => result === true)) return;
    resetAparSimulation();
    setBima("PB-07", "Simulasi dimulai ulang! Ikuti kembali 4 langkah TATS secara berurutan.");
  });
  document.getElementById("btn-s15-finish-zone").addEventListener("click", () => {
    if (!aparSimulationCompleted || !Object.values(aparQuizResults).every(result => result === true)) {
      updateAparCompletionStatus();
      setBima("PB-05", "Selesaikan 4 langkah TATS dan jawab benar kuis di setiap langkah untuk membuka tombol selesai.");
      return;
    }
    completeZone(5);
    navigateTo("S02");
  });

  // =========================================================================
  // SCENE 16: ZONA 6 · PENGANTAR & HUB SKENARIO (REVISI DESAIN INTERAKTIF)
  // =========================================================================
  let s16SlideIdx = 1;
  let z6Slide1Initialized = false;
  let z6Slide2Initialized = false;
  let z6Slide3Initialized = false;

  function initS16() {
    s16SlideIdx = 1;
    setupZ6Slide1Interactions();
    setupZ6Slide2Interactions();
    setupZ6Slide3Interactions();
    updateS16Slide();
    updateScenarioStatusTags();
  }

  function setupZ6Slide1Interactions() {
    if (z6Slide1Initialized) return;
    z6Slide1Initialized = true;

    const cards = document.querySelectorAll(".z6-anomaly-card");
    const ANOMALY_DATA = {
      1: {
        title: "1. Rambu Rusak / Pudar",
        severity: "Tingkat Risiko: Sedang - Tinggi",
        severityClass: "severity-warning",
        hazard: "Simbol piktogram atau warna keselamatan yang memudar membuat pekerja gagal mengenali instruksi penting dalam sepersekian detik, terutama saat situasi darurat atau pencahayaan temaram.",
        action: "Jangan pernah berspekulasi menebak artinya. Segera pasang penanda peringatan sementara dan laporkan ke divisi K3 agar rambu segera diganti sesuai standar ISO 7010.",
        pakBimaPose: "PB-06",
        pakBimaQuote: "Warna rambu yang pudar menghilangkan fungsi peringatan visualnya. Jangan ditebak-tebak, laporkan segera!"
      },
      2: {
        title: "2. Rambu Hilang",
        severity: "Tingkat Risiko: Sangat Tinggi (Kritis)",
        severityClass: "severity-danger",
        hazard: "Area bahaya maut (seperti galian tanah basah, tegangan listrik, atau lantai amblas) menjadi tidak berpembatas sama sekali. Pekerja baru atau tamu dapat langsung terperosok ke dalam bahaya.",
        action: "Berhenti dan menjauh dari bibir bahaya! Pasang barikade darurat bila memungkinkan, dan segera hubungi mandor K3 agar barikade dan rambu baru dipasang sebelum pekerjaan dilanjutkan.",
        pakBimaPose: "PB-07",
        pakBimaQuote: "Ingat prinsip K3 kita: Tidak adanya rambu bukan berarti aman! Selalu waspada bahaya tak bertanda."
      },
      3: {
        title: "3. Rambu Tertutup",
        severity: "Tingkat Risiko: Tinggi",
        severityClass: "severity-danger",
        hazard: "Rambu keselamatan yang tertutup tumpukan dus barang atau palet kayu membuat area persimpangan lalu lintas forklift menjadi titik buta (blind spot) yang mematikan bagi pejalan kaki.",
        action: "Jangan melangkah ke tengah persimpangan! Berhenti di jarak aman, tunggu sampai lalu lintas forklift benar-benar aman, lalu minta pengawas gudang untuk merapikan tumpukan barang yang menghalangi.",
        pakBimaPose: "PB-05",
        pakBimaQuote: "Rambu tertutup tumpukan barang adalah pelanggaran 5R/5S serius di pergudangan. Utamakan berhenti dan amati!"
      },
      4: {
        title: "4. Rambu Bertentangan",
        severity: "Tingkat Risiko: Ekstrem (Darurat Maut)",
        severityClass: "severity-critical",
        hazard: "Rambu evakuasi yang mengarahkan ke pintu darurat yang ternyata terkunci mati dapat menjebak puluhan pekerja dalam kepulan asap tebal saat kebakaran pabrik berlangsung.",
        action: "Jangan buang waktu mencoba mendobrak pintu yang terkunci! Segera alihkan evakuasi ke rute alternatif yang terbuka bebas, pandu rekan lain, dan laporkan pintu terkunci setelah tiba di Titik Kumpul.",
        pakBimaPose: "PB-07",
        pakBimaQuote: "Saat evakuasi, realitas jalur yang terbuka lebih utama daripada satu panah yang mengarah ke pintu terkunci!"
      }
    };

    cards.forEach(card => {
      enableKeyboardActivation(card, card.querySelector("h4")?.textContent || "Detail kondisi rambu");
      card.addEventListener("click", () => {
        window.audioEngine.playClick();
        cards.forEach(c => {
          c.classList.remove("active");
          c.setAttribute("aria-pressed", "false");
        });
        card.classList.add("active");
        card.setAttribute("aria-pressed", "true");

        const condId = parseInt(card.getAttribute("data-condition"), 10);
        const data = ANOMALY_DATA[condId];
        if (!data) return;

        const titleEl = document.getElementById("z6-diag-title");
        const sevEl = document.getElementById("z6-diag-severity");
        const hazEl = document.getElementById("z6-diag-hazard");
        const actEl = document.getElementById("z6-diag-action");
        const previewEl = document.getElementById("z6-diag-preview-img");
        const thumb = card.querySelector(".z6-card-thumb");

        if (titleEl) titleEl.textContent = data.title;
        if (sevEl) {
          sevEl.textContent = data.severity;
          sevEl.className = `z6-severity-badge ${data.severityClass}`;
        }
        if (hazEl) hazEl.textContent = data.hazard;
        if (actEl) actEl.textContent = data.action;
        if (previewEl && thumb) {
          previewEl.innerHTML = thumb.innerHTML;
        }

        setBima("PB-06", data.title, true);
      });
    });
  }

  function setupZ6Slide2Interactions() {
    if (z6Slide2Initialized) return;
    z6Slide2Initialized = true;

    const steps = document.querySelectorAll(".z6-path-step");
    const PATHWAY_DATA = {
      1: {
        badge: "PANDUAN LANGKAH 1 · BERHENTI",
        heading: "Tindakan Praktis di Lapangan: Menahan Diri Sebelum Melintas",
        doText: "Segera hentikan langkah kaki Anda seketika saat melihat penandaan yang janggal. Tarik napas sejenak untuk menenangkan diri dan hilangkan ketergesa-gesaan. Jangan sekali-kali melangkahi batas area yang mencurigakan.",
        dontText: "Merasa terburu-buru mengejar target waktu kerja atau berasumsi 'biasanya tidak ada apa-apa kok', lalu nekat menerobos lorong tanpa jeda.",
        tipText: "'Menunda melangkah 5 detik demi memastikan keselamatan jauh lebih mulia daripada menghabiskan waktu berminggu-minggu di rumah sakit.'",
        pakBimaPose: "PB-07",
        pakBimaQuote: "Langkah pertama selalu BERHENTI! Jangan pernah melangkah saat Anda melihat ada yang tidak beres dengan rambu."
      },
      2: {
        badge: "PANDUAN LANGKAH 2 · AMATI",
        heading: "Tindakan Praktis di Lapangan: Memindai Bahaya 360 Derajat",
        doText: "Pindai seluruh lingkungan kerja: amati lalu lintas forklift atau truk, dengarkan deru mesin, perhatikan retakan struktur tanah atau lantai licin, serta cium adanya bau gas/asap kimia yang tidak wajar.",
        dontText: "Hanya terpaku pada layar ponsel atau hanya melihat satu arah pandangan tanpa mengecek titik buta (blind spot) di tikungan lorong.",
        tipText: "'Gunakan seluruh indra Anda: mata untuk melihat pergerakan alat berat, telinga untuk mendengar klakson, hidung untuk mendeteksi kebocoran.'",
        pakBimaPose: "PB-06",
        pakBimaQuote: "Setelah berhenti, AMATI sekeliling Anda. Apakah ada forklift mendekat? Apakah tanah basah labil?"
      },
      3: {
        badge: "PANDUAN LANGKAH 3 · LAPOR / TANYA",
        heading: "Tindakan Praktis di Lapangan: Komunikasi Resmi dengan Pengawas K3",
        doText: "Gunakan radio komunikasi (HT) atau hubungi mandor/petugas K3 terdekat. Sampaikan lokasi pasti dan anomali rambu yang Anda temukan secara jelas dan faktual.",
        dontText: "Mencoba menebak sendiri arti rambu yang hilang/rusak atau bertanya pada rekan kerja yang sama-sama tidak tahu dan hanya berspekulasi.",
        tipText: "'Melapor bukan berarti mengeluh atau merepotkan, melainkan langkah kepatuhan profesional demi menyelamatkan nyawa rekan sekerja.'",
        pakBimaPose: "PB-03",
        pakBimaQuote: "Segera LAPOR ke pengawas atau petugas K3. Jangan berasumsi atau menduga-duga sendiri!"
      },
      4: {
        badge: "PANDUAN LANGKAH 4 · PILIH PALING AMAN",
        heading: "Tindakan Praktis di Lapangan: Memilih Rute & Tindakan Paling Berhati-hati",
        doText: "Pilih jalur alternatif yang memiliki penandaan lengkap dan bebas rintangan, kenakan APD tambahan bila diperlukan, atau tunggu hingga barikade resmi dipasang oleh tim K3.",
        dontText: "Mengambil jalan pintas (shortcut) berbahaya hanya karena jarak tempuh yang lebih dekat beberapa meter.",
        tipText: "'Tindakan paling aman adalah tindakan yang menjamin Anda kembali pulang ke rumah dalam keadaan utuh dan selamat setiap hari.'",
        pakBimaPose: "PB-04",
        pakBimaQuote: "PILIH yang paling aman! Utamakan tindakan yang menjamin keselamatan, bukan yang paling cepat."
      }
    };

    steps.forEach(step => {
      enableKeyboardActivation(step, step.querySelector(".z6-step-title")?.textContent || "Detail langkah keselamatan");
      step.addEventListener("click", () => {
        window.audioEngine.playClick();
        steps.forEach(s => {
          s.classList.remove("active");
          s.setAttribute("aria-pressed", "false");
        });
        step.classList.add("active");
        step.setAttribute("aria-pressed", "true");

        const stepNum = parseInt(step.getAttribute("data-step"), 10);
        const data = PATHWAY_DATA[stepNum];
        if (!data) return;
        if (stepNum === 3) {
          window.audioEngine.playExtinguisherSpray(0.35);
        }

        const badgeEl = document.getElementById("z6-detail-step-badge");
        const headEl = document.getElementById("z6-detail-step-heading");
        const doEl = document.getElementById("z6-detail-do");
        const dontEl = document.getElementById("z6-detail-dont");
        const tipEl = document.getElementById("z6-detail-tip");

        if (badgeEl) badgeEl.textContent = data.badge;
        if (headEl) headEl.textContent = data.heading;
        if (doEl) doEl.textContent = data.doText;
        if (dontEl) dontEl.textContent = data.dontText;
        if (tipEl) tipEl.textContent = data.tipText;

        const stepTitle = step.querySelector(".z6-step-title").textContent;
        const stepSummary = step.querySelector(".z6-step-summary").textContent;
        setBima("PB-03", `${stepTitle}. ${stepSummary}`, true);
      });
    });
  }

  function setupZ6Slide3Interactions() {
    if (z6Slide3Initialized) return;
    z6Slide3Initialized = true;

    const cards = document.querySelectorAll(".z6-prohibit-card");
    const PROHIBITION_QUOTES = {
      1: {
        pose: "PB-07",
        quote: "Jangan pernah menebak-nebak! Piktogram yang tergores bisa berarti bahaya tegangan tinggi 20.000 Volt."
      },
      2: {
        pose: "PB-05",
        quote: "Jangan terbuai kalimat 'biasanya aman'. Satu detik kelalaian cukup untuk mengubah near-miss menjadi kecelakaan fatal."
      },
      3: {
        pose: "PB-07",
        quote: "Mencopot rambu membahayakan nyawa orang lain. Pelanggaran berat terhadap UU No. 1 Tahun 1970!"
      }
    };

    cards.forEach(card => {
      enableKeyboardActivation(card, card.querySelector(".z6-prohibit-title")?.textContent || "Detail larangan");
      card.addEventListener("click", () => {
        window.audioEngine.playClick();
        cards.forEach(c => {
          c.classList.remove("active");
          c.setAttribute("aria-pressed", "false");
        });
        card.classList.add("active");
        card.setAttribute("aria-pressed", "true");

        const prohibitId = parseInt(card.getAttribute("data-prohibit"), 10);
        const quoteData = PROHIBITION_QUOTES[prohibitId];
        if (quoteData) {
          setBima(quoteData.pose, quoteData.quote);
        }
      });
    });
  }

  function updateS16Slide() {
    for (let i = 1; i <= 4; i++) {
      const p = document.getElementById(`s16-slide-${i}`);
      if (p) p.style.display = i === s16SlideIdx ? "block" : "none";
    }
    document.getElementById("btn-s16-prev").disabled = false;
    document.getElementById("s16-slide-indicator").textContent = `Slide ${s16SlideIdx} / 4`;
    document.getElementById("btn-s16-next").innerHTML = s16SlideIdx === 4 ? 'Pilih Skenario Di Atas <i class="fa-solid fa-hand-pointer"></i>' : 'Lanjut <i class="fa-solid fa-arrow-right"></i>';

    if (s16SlideIdx === 1) {
      setBima("PB-06", "Di lapangan, rambu bisa rusak, hilang, tertutup, atau tidak cocok dengan keadaan. Apa yang Anda lakukan?", true);
    } else if (s16SlideIdx === 2) {
      setBima("PB-03", "Empat langkah aman: Berhenti, Amati, Lapor atau Tanya, lalu Pilih Paling Aman.", true);
    } else if (s16SlideIdx === 3) {
      setBima("PB-07", "Tidak ada rambu bukan berarti aman. Jangan menebak. Jangan melepas atau memindahkan rambu tanpa wewenang.", true);
    } else {
      setBima("PB-03", "Pilih skenario. Anda boleh mengerjakan urutan mana pun.", true);
    }
  }

  function updateScenarioStatusTags() {
    const tagA = document.getElementById("tag-sc-a");
    const tagB = document.getElementById("tag-sc-b");
    const tagC = document.getElementById("tag-sc-c");
    const tagR = document.getElementById("tag-sc-rekap");

    const cardA = document.getElementById("btn-pick-scenario-a");
    const cardB = document.getElementById("btn-pick-scenario-b");
    const cardC = document.getElementById("btn-pick-scenario-c");
    const cardR = document.getElementById("btn-pick-scenario-rekap");

    if (tagA) {
      tagA.textContent = state.scenarioStatus.A ? "✓ Selesai" : "Belum Diperiksa";
      tagA.style.color = state.scenarioStatus.A ? "#16a34a" : "#64748b";
    }
    if (cardA) {
      if (state.scenarioStatus.A) {
        cardA.classList.add("completed");
        const btn = cardA.querySelector(".z6-btn-launch");
        if (btn) btn.innerHTML = '<i class="fa-solid fa-check"></i> Selesai (Tinjau)';
      } else {
        cardA.classList.remove("completed");
      }
    }

    if (tagB) {
      tagB.textContent = state.scenarioStatus.B ? "✓ Selesai" : "Belum Diperiksa";
      tagB.style.color = state.scenarioStatus.B ? "#16a34a" : "#64748b";
    }
    if (cardB) {
      if (state.scenarioStatus.B) {
        cardB.classList.add("completed");
        const btn = cardB.querySelector(".z6-btn-launch");
        if (btn) btn.innerHTML = '<i class="fa-solid fa-check"></i> Selesai (Tinjau)';
      } else {
        cardB.classList.remove("completed");
      }
    }

    if (tagC) {
      tagC.textContent = state.scenarioStatus.C ? "✓ Selesai" : "Belum Diperiksa";
      tagC.style.color = state.scenarioStatus.C ? "#16a34a" : "#64748b";
    }
    if (cardC) {
      if (state.scenarioStatus.C) {
        cardC.classList.add("completed");
        const btn = cardC.querySelector(".z6-btn-launch");
        if (btn) btn.innerHTML = '<i class="fa-solid fa-check"></i> Selesai (Tinjau)';
      } else {
        cardC.classList.remove("completed");
      }
    }

    if (tagR) {
      tagR.textContent = state.scenarioStatus.rekap ? "✓ Selesai" : "Tandai Kata";
      tagR.style.color = state.scenarioStatus.rekap ? "#16a34a" : "#7e22ce";
    }
    if (cardR) {
      if (state.scenarioStatus.rekap) {
        cardR.classList.add("completed");
        const btn = cardR.querySelector(".z6-btn-launch");
        if (btn) btn.innerHTML = '<i class="fa-solid fa-check"></i> Selesai (Tinjau)';
      } else {
        cardR.classList.remove("completed");
      }
    }

    // Real-time Zone 6 Progress Count
    const completedCount = (state.scenarioStatus.A ? 1 : 0) +
                           (state.scenarioStatus.B ? 1 : 0) +
                           (state.scenarioStatus.C ? 1 : 0) +
                           (state.scenarioStatus.rekap ? 1 : 0);
    const counterEl = document.getElementById("z6-hub-progress-text");
    if (counterEl) {
      if (completedCount === 4) {
        counterEl.textContent = "4 / 4 Selesai (Zona 6 Tuntas!)";
        counterEl.style.color = "#16a34a";
      } else {
        counterEl.textContent = `${completedCount} / 4 Selesai`;
        counterEl.style.color = completedCount > 0 ? "#9333ea" : "#0f172a";
      }
    }

    if (state.scenarioStatus.A && state.scenarioStatus.B && state.scenarioStatus.C && state.scenarioStatus.rekap) {
      completeZone(6);
    }
  }

  document.getElementById("btn-s16-prev").addEventListener("click", () => {
    if (s16SlideIdx > 1) {
      s16SlideIdx--;
      updateS16Slide();
      window.audioEngine.playClick();
    } else {
      navigateTo("S14");
    }
  });

  document.getElementById("btn-s16-next").addEventListener("click", () => {
    if (s16SlideIdx < 4) {
      s16SlideIdx++;
      updateS16Slide();
      window.audioEngine.playClick();
    }
  });

  document.getElementById("btn-pick-scenario-a").addEventListener("click", () => navigateTo("S17"));
  document.getElementById("btn-pick-scenario-b").addEventListener("click", () => navigateTo("S18"));
  document.getElementById("btn-pick-scenario-c").addEventListener("click", () => navigateTo("S19"));
  document.getElementById("btn-pick-scenario-rekap").addEventListener("click", () => navigateTo("S20"));

  // =========================================================================
  // SCENE 17, 18, 19: BRANCHING SCENARIOS A, B, C (Dramatic Camera Shake)
  // =========================================================================
  let currentScenarioKey = "A";

  function setupBranchingScenario(scKey) {
    currentScenarioKey = scKey;
    const scData = APP_DATA.scenarios.find(s => s.id === scKey);
    if (!scData) return;

    const branchingVideo = document.getElementById("branching-video");
    const videoCaption = document.getElementById("branching-video-caption");
    if (branchingVideo) {
      branchingVideo.pause();
      branchingVideo.src = scData.video;
      branchingVideo.querySelectorAll("track").forEach(track => track.remove());
      const captionsTrack = document.createElement("track");
      captionsTrack.kind = "captions";
      captionsTrack.srclang = "id";
      captionsTrack.label = "Deskripsi visual";
      captionsTrack.src = scData.videoCaptions;
      captionsTrack.default = true;
      branchingVideo.appendChild(captionsTrack);
      branchingVideo.load();
    }
    if (videoCaption) videoCaption.textContent = scData.videoCaption;

    document.getElementById("branching-title").innerHTML = `<i class="fa-solid fa-code-fork"></i> ${scData.title}`;
    document.getElementById("branching-badge").textContent = `SKENARIO ${scKey}`;
    document.getElementById("branching-context-text").textContent = scData.context;
    document.getElementById("branching-question-text").textContent = scData.question;

    setBima("PB-06", scData.question, true);

    const optWrap = document.getElementById("branching-options-container");
    const outcomeCard = document.getElementById("branching-outcome-card");
    outcomeCard.style.display = "none";
    optWrap.innerHTML = "";

    scData.choices.forEach(ch => {
      const btn = document.createElement("button");
      btn.className = "quiz-option-btn";
      btn.innerHTML = `<span style="font-weight: 700;">${ch.label}</span>`;

      btn.addEventListener("click", () => {
        window.audioEngine.playClick();
        if (branchingVideo) branchingVideo.pause();
        optWrap.querySelectorAll(".quiz-option-btn").forEach(b => {
          b.disabled = true;
          if (b !== btn) b.style.display = "none";
        });

        outcomeCard.style.display = "block";
        document.getElementById("branching-outcome-text").textContent = ch.outcome;

        if (ch.isCorrect) {
          window.audioEngine.playCorrect();
          ConfettiEngine.burst();
          setBima(ch.pakBimaReaction, ch.feedback, true);
          outcomeCard.style.background = "#f0fdf4";
          outcomeCard.style.border = "2px solid #16a34a";
          document.getElementById("branching-outcome-title").innerHTML = '<i class="fa-solid fa-circle-check" style="color: #16a34a;"></i> Keputusan Aman & Tepat!';
          document.getElementById("btn-branching-retry").style.display = "inline-flex";
          document.getElementById("btn-branching-finish").style.display = "inline-flex";
          state.scenarioStatus[scKey] = true;
          saveState();
        } else {
          // Dangerous decision -> trigger camera shake and dramatic sound
          triggerCameraShake();
          if (scKey === "A" && ch.id === "A1") {
            window.audioEngine.playBrake();
          } else {
            window.audioEngine.playWrong();
          }

          setBima(ch.pakBimaReaction, ch.feedback, true);
          outcomeCard.style.background = "#fef2f2";
          outcomeCard.style.border = "2px solid #dc2626";
          document.getElementById("branching-outcome-title").innerHTML = '<i class="fa-solid fa-triangle-exclamation" style="color: #dc2626;"></i> Bahaya / Keputusan Kurang Aman!';
          document.getElementById("btn-branching-retry").style.display = "inline-flex";
          document.getElementById("btn-branching-finish").style.display = "none";
        }
      });

      optWrap.appendChild(btn);
    });
  }

  document.getElementById("btn-branching-retry").addEventListener("click", () => {
    window.audioEngine.playClick();
    setupBranchingScenario(currentScenarioKey);
  });

  document.getElementById("branching-video").addEventListener("error", () => {
    const videoCaption = document.getElementById("branching-video-caption");
    if (videoCaption) videoCaption.textContent = "Video gagal dimuat. Muat ulang halaman atau periksa file video di folder assets.";
    console.error(`Video skenario gagal dimuat: ${document.getElementById("branching-video").currentSrc}`);
  });

  document.getElementById("btn-branching-finish").addEventListener("click", () => {
    window.audioEngine.playClick();
    navigateTo("S16");
    s16SlideIdx = 4;
    updateS16Slide();
    updateScenarioStatusTags();
  });

  document.getElementById("btn-branching-to-s16").addEventListener("click", () => {
    navigateTo("S16");
    s16SlideIdx = 4;
    updateS16Slide();
  });

  // =========================================================================
  // SCENE 20: ZONA 6 · LATIHAN 6 (MARK THE WORDS)
  // =========================================================================
  let markedWords = new Set();
  let markableSentenceButtons = [];
  const incidentReportErrorCount = APP_DATA.incidentReport.sentences.filter(sentence => sentence.isError).length;

  function initS20() {
    document.getElementById("mark-words-error-count").textContent = incidentReportErrorCount;
    setBima("PB-06", `Temukan ${incidentReportErrorCount} tindakan yang keliru dalam laporan.`, true);
    document.getElementById("s20-character-illustration").innerHTML =
      GraphicAssets.getPakBimaSVG("PB-03", 360);
    setupMarkWords();
  }

  function setupMarkWords() {
    markedWords.clear();
    const container = document.getElementById("mark-words-container");
    const fb = document.getElementById("mark-words-feedback");
    fb.style.display = "none";
    fb.className = "";
    fb.textContent = "";
    document.getElementById("btn-s20-finish-zone").style.display = "none";
    document.getElementById("btn-mark-check").style.display = "inline-flex";
    container.innerHTML = "";

    markableSentenceButtons = [];
    APP_DATA.incidentReport.sentences.forEach((sentence, idx) => {
      const span = document.createElement("button");
      span.type = "button";
      span.className = "markable-word";
      span.textContent = sentence.text;
      span.setAttribute("aria-pressed", "false");
      markableSentenceButtons[idx] = span;

      span.addEventListener("click", () => {
        window.audioEngine.playClick();
        markableSentenceButtons.forEach(button => button.classList.remove("is-not-error"));
        fb.style.display = "none";
        if (markedWords.has(idx)) {
          markedWords.delete(idx);
          span.classList.remove("selected");
          span.setAttribute("aria-pressed", "false");
        } else {
          markedWords.add(idx);
          span.classList.add("selected");
          span.setAttribute("aria-pressed", "true");
        }
      });

      container.appendChild(span);
      if (idx < APP_DATA.incidentReport.sentences.length - 1) {
        container.appendChild(document.createTextNode(" "));
      }
    });
  }

  document.getElementById("btn-mark-reset").addEventListener("click", () => {
    window.audioEngine.playClick();
    setupMarkWords();
  });

  document.getElementById("btn-mark-check").addEventListener("click", () => {
    const sentences = APP_DATA.incidentReport.sentences;
    if (markedWords.size === 0) {
      const fb = document.getElementById("mark-words-feedback");
      fb.className = "quiz-feedback-box wrong";
      fb.textContent = `Pilih ${incidentReportErrorCount} tindakan yang keliru sebelum menekan Periksa.`;
      fb.style.display = "block";
      setBima("PB-06", fb.textContent, true);
      return;
    }

    const correctCount = sentences.reduce((count, sentence, idx) => (
      count + (sentence.isError && markedWords.has(idx) ? 1 : 0)
    ), 0);
    const falseSelections = Array.from(markedWords).filter(idx => !sentences[idx].isError);
    const falseAlarmCount = falseSelections.length;
    const isComplete = correctCount === incidentReportErrorCount
      && falseAlarmCount === 0
      && markedWords.size === incidentReportErrorCount;

    const fb = document.getElementById("mark-words-feedback");
    if (isComplete) {
      window.audioEngine.playCorrect();
      ConfettiEngine.burst();
      fb.className = "quiz-feedback-box correct";
      fb.replaceChildren();
      const summary = document.createElement("p");
      summary.textContent = `Tepat! Kamu menemukan semua ${incidentReportErrorCount} tindakan keliru. Berikut alasan tiap tindakan perlu diperbaiki:`;
      fb.appendChild(summary);
      const feedbackList = document.createElement("ul");
      sentences.forEach((sentence, idx) => {
        if (!sentence.isError) return;
        markableSentenceButtons[idx].classList.add("is-error-answer");
        const item = document.createElement("li");
        const action = document.createElement("strong");
        action.textContent = sentence.text;
        item.appendChild(action);
        item.appendChild(document.createTextNode(` — ${sentence.feedback}`));
        feedbackList.appendChild(item);
      });
      fb.appendChild(feedbackList);
      markableSentenceButtons.forEach(button => {
        button.disabled = true;
      });
      fb.style.display = "block";
      setBima("PB-04", `Tepat! Kamu menemukan semua ${incidentReportErrorCount} tindakan keliru. Baca umpan balik untuk memahami alasannya.`, true);
      document.getElementById("btn-s20-finish-zone").style.display = "inline-flex";
      document.getElementById("btn-mark-check").style.display = "none";
      state.scenarioStatus.rekap = true;
      saveState();
    } else {
      window.audioEngine.playWrong();
      fb.className = "quiz-feedback-box wrong";
      fb.replaceChildren();
      const summary = document.createElement("p");
      const missingCount = incidentReportErrorCount - correctCount;
      summary.textContent = `Kamu menemukan ${correctCount} dari ${incidentReportErrorCount} tindakan keliru.${missingCount > 0 ? ` Masih ada ${missingCount} yang perlu ditemukan.` : ""}${falseAlarmCount > 0 ? ` ${falseAlarmCount} pilihan yang ditandai bukan tindakan keliru; pilihan itu diberi warna merah.` : ""} Tinjau kembali setiap tindakan dan coba lagi.`;
      fb.appendChild(summary);
      if (falseSelections.length > 0) {
        const feedbackList = document.createElement("ul");
        falseSelections.forEach(idx => {
          markableSentenceButtons[idx].classList.add("is-not-error");
          const item = document.createElement("li");
          item.textContent = `${sentences[idx].text} — ${sentences[idx].feedback}`;
          feedbackList.appendChild(item);
        });
        fb.appendChild(feedbackList);
      }
      fb.style.display = "block";
      setBima("PB-05", summary.textContent, true);
    }
  });

  document.getElementById("btn-s20-finish-zone").addEventListener("click", () => {
    updateScenarioStatusTags();
    navigateTo("S02");
  });

  document.getElementById("btn-s20-to-s16").addEventListener("click", () => {
    navigateTo("S16");
    s16SlideIdx = 4;
    updateS16Slide();
  });

  // =========================================================================
  // SCENE 21 & 22: ZONA 7 · KUIS AKHIR 10 SOAL
  // =========================================================================
  document.getElementById("btn-start-final-quiz").addEventListener("click", () => navigateTo("S22"));

  let fqIndex = 0;

  function initS22(resetAttempt = false) {
    if (resetAttempt) {
      state.quizAnswers = {};
      state.quizResponses = {};
      state.quizIndex = 0;
      state.quizResultShown = false;
      state.quizScore = 0;
      state.wrongZones.clear();
      saveState();
    }

    const completeAttempt = APP_DATA.finalQuiz.every((_, index) => typeof state.quizAnswers[index] === "boolean");
    if (state.quizResultShown && completeAttempt) {
      showFinalQuizResults(true);
      return;
    }

    state.quizResultShown = false;
    fqIndex = Math.min(state.quizIndex, APP_DATA.finalQuiz.length - 1);
    document.getElementById("final-quiz-stage").classList.remove("showing-results");
    document.getElementById("fq-question-view").style.display = "block";
    document.getElementById("fq-result-view").style.display = "none";
    renderFinalQuizQuestion(fqIndex);
  }

  function renderFinalQuizQuestion(idx) {
    const qData = APP_DATA.finalQuiz[idx];
    document.getElementById("fq-counter-text").textContent = `Soal ${idx + 1} / ${APP_DATA.finalQuiz.length}`;
    document.getElementById("fq-tik-badge").textContent = qData.tik;
    document.getElementById("fq-question-text").textContent = qData.question;

    const optWrap = document.getElementById("fq-options-container");
    const fbBox = document.getElementById("fq-feedback-box");
    fbBox.style.display = "none";
    optWrap.innerHTML = "";

    qData.options.forEach((opt, optIdx) => {
      const btn = document.createElement("button");
      btn.className = "quiz-option-btn";
      btn.innerHTML = `<span style="font-weight: 800; color: #ea580c;">${String.fromCharCode(65 + optIdx)}.</span> <span>${opt.text}</span>`;

      btn.addEventListener("click", () => {
        if (typeof state.quizAnswers[idx] === "boolean") return;
        state.quizResponses[idx] = optIdx;
        state.quizAnswers[idx] = opt.correct;
        rebuildWrongZones();
        renderFinalQuizFeedback(idx, optIdx);
        window.audioEngine.playClick();
        if (opt.correct) {
          window.audioEngine.playCorrect();
          setBima("PB-04", "Tepat sekali!");
        } else {
          window.audioEngine.playWrong();
          setBima("PB-05", "Kurang tepat.");
        }
        saveState();
      });

      optWrap.appendChild(btn);
    });

    if (Number.isInteger(state.quizResponses[idx]) && qData.options[state.quizResponses[idx]]) {
      renderFinalQuizFeedback(idx, state.quizResponses[idx]);
    } else if (typeof state.quizAnswers[idx] === "boolean") {
      optWrap.querySelectorAll(".quiz-option-btn").forEach(btn => btn.disabled = true);
      fbBox.className = `quiz-feedback-box ${state.quizAnswers[idx] ? "correct" : "wrong"}`;
      fbBox.textContent = `Jawaban ${state.quizAnswers[idx] ? "benar" : "kurang tepat"} tersimpan. ${qData.explanation}`;
      fbBox.style.display = "block";
    }

    const nextBtn = document.getElementById("btn-fq-next");
    nextBtn.innerHTML = idx === APP_DATA.finalQuiz.length - 1 ? 'Lihat Hasil Evaluasi <i class="fa-solid fa-chart-simple"></i>' : 'Soal Berikutnya <i class="fa-solid fa-arrow-right"></i>';
  }

  function rebuildWrongZones() {
    state.wrongZones.clear();
    Object.keys(state.quizAnswers).forEach(indexText => {
      const index = Number(indexText);
      if (state.quizAnswers[index] === false && APP_DATA.finalQuiz[index]) {
        state.wrongZones.add(APP_DATA.finalQuiz[index].relatedZone);
      }
    });
  }

  function renderFinalQuizFeedback(idx, optionIndex) {
    const qData = APP_DATA.finalQuiz[idx];
    const option = qData.options[optionIndex];
    const optWrap = document.getElementById("fq-options-container");
    const fbBox = document.getElementById("fq-feedback-box");
    optWrap.querySelectorAll(".quiz-option-btn").forEach((btn, index) => {
      btn.disabled = true;
      if (index === optionIndex) {
        btn.classList.add(option.correct ? "selected-correct" : "selected-wrong");
      }
    });
    fbBox.className = `quiz-feedback-box ${option.correct ? "correct" : "wrong"}`;
    fbBox.innerHTML = `<strong><i class="fa-solid ${option.correct ? "fa-check" : "fa-xmark"}"></i> Jawaban ${option.correct ? "Benar" : "Kurang Tepat"}:</strong> ${qData.explanation}`;
    fbBox.style.display = "block";
  }

  document.getElementById("btn-fq-next").addEventListener("click", () => {
    if (state.quizAnswers[fqIndex] === undefined) {
      alert("Harap pilih salah satu jawaban terlebih dahulu!");
      return;
    }

    if (fqIndex < APP_DATA.finalQuiz.length - 1) {
      fqIndex++;
      state.quizIndex = fqIndex;
      saveState();
      renderFinalQuizQuestion(fqIndex);
      window.audioEngine.playClick();
    } else {
      state.quizIndex = fqIndex;
      showFinalQuizResults();
    }
  });

  function showFinalQuizResults(isRestoring = false) {
    document.getElementById("final-quiz-stage").classList.add("showing-results");
    document.getElementById("fq-question-view").style.display = "none";
    document.getElementById("fq-result-view").style.display = "block";

    let correctCount = 0;
    for (let i = 0; i < APP_DATA.finalQuiz.length; i++) {
      if (state.quizAnswers[i] === true) correctCount++;
    }
    const finalScore = correctCount * 10;
    const incorrectCount = APP_DATA.finalQuiz.length - correctCount;
    const percentage = Math.round((correctCount / APP_DATA.finalQuiz.length) * 100);
    state.quizScore = finalScore;
    state.quizResultShown = true;
    rebuildWrongZones();
    saveState();

    // Animated counting score from 0 up to finalScore
    const scoreEl = document.getElementById("fq-final-score");
    scoreEl.textContent = finalScore;
    let currentCount = 0;
    if (!isRestoring) {
      const interval = setInterval(() => {
        if (currentCount >= finalScore) {
          scoreEl.textContent = finalScore;
          clearInterval(interval);
        } else {
          currentCount = Math.min(currentCount + 5, finalScore);
          scoreEl.textContent = currentCount;
        }
      }, 40);
    }

    const passBadge = document.getElementById("fq-pass-badge");
    const summaryText = document.getElementById("fq-result-summary");
    const remedialBox = document.getElementById("fq-remedial-box");
    const remedialList = document.getElementById("fq-remedial-list");
    const scoreCircle = document.getElementById("fq-score-circle");
    let resultStats = document.getElementById("fq-result-stats");
    if (!resultStats) {
      resultStats = document.createElement("div");
      resultStats.id = "fq-result-stats";
      resultStats.style.cssText = "display:flex;justify-content:center;flex-wrap:wrap;gap:12px;margin:0 auto 18px;font-size:14px;color:#334155;";
      document.getElementById("fq-pass-badge").insertAdjacentElement("afterend", resultStats);
    }
    resultStats.innerHTML = `<span><strong>Benar:</strong> ${correctCount}</span><span><strong>Salah:</strong> ${incorrectCount}</span><span><strong>Pencapaian:</strong> ${percentage}%</span><span><strong>Ambang tuntas:</strong> 70%</span>`;
    scoreCircle.style.borderColor = finalScore >= 70 ? "#16a34a" : "#dc2626";

    if (finalScore >= 70) {
      if (!isRestoring) {
        window.audioEngine.playSuccess();
        ConfettiEngine.burst();
        completeZone(7);
      }
      passBadge.textContent = "TUNTAS (LULUS)";
      passBadge.style.background = "#dcfce7";
      passBadge.style.color = "#15803d";
      setBima("PB-04", "Selamat! Anda dinyatakan TUNTAS dalam pelatihan Safety Sign Matters!");
      summaryText.textContent = `Hebat! Anda memperoleh skor ${finalScore} dari 100. Anda telah menguasai kompetensi identifikasi dan keputusan keselamatan.`;
    } else {
      if (!isRestoring) window.audioEngine.playWrong();
      passBadge.textContent = "BELUM TUNTAS";
      passBadge.style.background = "#fee2e2";
      passBadge.style.color = "#b91c1c";
      setBima("PB-05", `Skor Anda ${finalScore}. Ambang tuntas adalah 70. Silakan review kembali zona materi yang disarankan.`);
      summaryText.textContent = `Skor Anda belum mencapai ambang kelulusan (70). Pelajari kembali materi pada zona yang direkomendasikan di bawah ini.`;
    }

    remedialList.innerHTML = "";
    if (state.wrongZones.size > 0) {
      remedialBox.style.display = "block";
      state.wrongZones.forEach(zId => {
        const zoneData = APP_DATA.zones.find(z => z.id === zId);
        if (zoneData) {
          const pill = document.createElement("span");
          pill.style.cssText = `background: ${zoneData.color}; color: #fff; padding: 6px 12px; border-radius: 6px; font-size: 11.5px; font-weight: 800; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; box-shadow: 0 2px 6px rgba(0,0,0,0.15);`;
          pill.innerHTML = `<i class="fa-solid fa-arrow-rotate-left"></i> Review Zona ${zoneData.id}: ${zoneData.title}`;
          pill.addEventListener("click", () => navigateTo(zoneData.startScene));
          remedialList.appendChild(pill);
        }
      });
    } else {
      remedialBox.style.display = "none";
    }
  }

  document.getElementById("btn-fq-retake").addEventListener("click", () => {
    window.audioEngine.playClick();
    initS22(true);
  });

  document.getElementById("btn-fq-to-summary").addEventListener("click", () => navigateTo("S23"));

  // =========================================================================
  // SCENE 23: ZONA 7 · RANGKUMAN (7 PANEL ACCORDION)
  // =========================================================================
  function initS23() {
    setBima("PB-08", "Hebat! Ini ringkasannya. Buka tiap panel untuk mengingat kembali materi keselamatan.");
    const list = document.getElementById("s23-summary-accordion");
    list.innerHTML = "";

    APP_DATA.summaryAccordion.forEach((sm, idx) => {
      const item = document.createElement("div");
      item.className = `accordion-item ${idx === 0 ? 'open' : ''}`;
      item.innerHTML = `
        <div class="accordion-header">
          <div style="display: flex; align-items: center; gap: 10px;">
            <span style="background: ${sm.color}; color: #fff; padding: 3px 9px; border-radius: 5px; font-size: 11px; font-weight: 800;">${sm.badge}</span>
            <span>${sm.zone}</span>
          </div>
          <i class="fa-solid fa-chevron-down chevron"></i>
        </div>
        <div class="accordion-body">
          <p style="font-size: 14px; color: #334155; line-height: 1.6;">${sm.content}</p>
        </div>
      `;

      const accordionHeader = item.querySelector(".accordion-header");
      enableKeyboardActivation(accordionHeader, `${sm.zone}: ${sm.badge}`);
      accordionHeader.setAttribute("aria-expanded", idx === 0 ? "true" : "false");
      accordionHeader.addEventListener("click", () => {
        window.audioEngine.playClick();
        item.classList.toggle("open");
        accordionHeader.setAttribute("aria-expanded", item.classList.contains("open") ? "true" : "false");
      });

      list.appendChild(item);
    });
  }

  document.getElementById("btn-s23-back-quiz").addEventListener("click", () => navigateTo("S22"));
  document.getElementById("btn-s23-to-commit").addEventListener("click", () => navigateTo("S24"));

  // =========================================================================
  // SCENE 24: ZONA 7 · KOMITMEN & CHECKLIST INSPEKSI
  // =========================================================================
  let s24SlideIdx = 1;

  function initS24() {
    s24SlideIdx = 1;
    updateS24Slide();
    setupCommitments();
    setupChecklist();
  }

  function updateS24Slide() {
    document.getElementById("s24-slide-1").style.display = s24SlideIdx === 1 ? "block" : "none";
    document.getElementById("s24-slide-2").style.display = s24SlideIdx === 2 ? "block" : "none";
    document.getElementById("btn-s24-prev").disabled = s24SlideIdx === 1;
    document.getElementById("s24-slide-indicator").textContent = `Slide ${s24SlideIdx} / 2`;

    if (s24SlideIdx === 1) {
      setBima("PB-03", "Pilih tiga komitmen yang paling mungkin Anda lakukan minggu ini di area kerja.");
      document.getElementById("btn-s24-next").style.display = "inline-flex";
      document.getElementById("btn-s24-finish").style.display = "none";
    } else {
      setBima("PB-03", "Ini adalah lembar checklist inspeksi saat praktik lapangan bersama fasilitator.");
      document.getElementById("btn-s24-next").style.display = "none";
      document.getElementById("btn-s24-finish").style.display = "inline-flex";
    }
  }

  function setupCommitments() {
    const wrap = document.getElementById("commitments-container");
    wrap.innerHTML = "";

    APP_DATA.commitments.forEach(com => {
      const card = document.createElement("div");
      card.className = "commitment-card";
      const isSelected = state.userCommitments.has(com.id);
      card.setAttribute("aria-pressed", isSelected ? "true" : "false");
      enableKeyboardActivation(card, com.text);
      card.style.cssText = `background: ${isSelected ? '#ffedd5' : '#ffffff'}; border: 2px solid ${isSelected ? '#ea580c' : '#cbd5e1'}; padding: 16px 20px; border-radius: 12px; cursor: pointer; display: flex; align-items: center; gap: 14px; transition: all 0.25s cubic-bezier(0.175, 0.885, 0.32, 1.275); box-shadow: ${isSelected ? '0 8px 18px rgba(234, 88, 12, 0.18)' : '0 2px 6px rgba(0,0,0,0.04)'};`;
      card.innerHTML = `
        <div style="width: 24px; height: 24px; border-radius: 6px; border: 2px solid ${isSelected ? '#ea580c' : '#94a3b8'}; background: ${isSelected ? '#ea580c' : '#fff'}; color: #fff; display: flex; align-items: center; justify-content: center; font-size: 13px;">
          ${isSelected ? '<i class="fa-solid fa-check"></i>' : ''}
        </div>
        <span style="font-size: 13.5px; color: #1e293b; line-height: 1.5; font-weight: ${isSelected ? '700' : '500'};">${com.text}</span>
      `;

      card.addEventListener("click", () => {
        window.audioEngine.playClick();
        if (state.userCommitments.has(com.id)) {
          state.userCommitments.delete(com.id);
        } else {
          if (state.userCommitments.size >= 3) {
            alert("Anda sudah memilih 3 komitmen utama. Hapus salah satu jika ingin mengganti.");
            return;
          }
          state.userCommitments.add(com.id);
        }
        saveState();
        setupCommitments();
      });

      wrap.appendChild(card);
    });
  }

  function setupChecklist() {
    const wrap = document.getElementById("checklist-items-container");
    wrap.innerHTML = "";

    APP_DATA.checklistItems.forEach(item => {
      const row = document.createElement("label");
      row.style.cssText = "background: #ffffff; padding: 14px 18px; border-radius: 10px; border: 1px solid #e2e8f0; display: flex; align-items: center; gap: 14px; cursor: pointer; font-size: 13.5px; color: #334155; box-shadow: 0 2px 5px rgba(0,0,0,0.03); transition: all 0.2s;";
      row.innerHTML = `
        <input type="checkbox" aria-label="${item.text}" style="width: 20px; height: 20px; accent-color: #16a34a; cursor: pointer;">
        <span>${item.text}</span>
      `;
      const checkbox = row.querySelector("input");
      checkbox.checked = state.checklistSelections.has(item.id);
      checkbox.addEventListener("change", () => {
        if (checkbox.checked) state.checklistSelections.add(item.id);
        else state.checklistSelections.delete(item.id);
        saveState();
      });
      wrap.appendChild(row);
    });
  }

  document.getElementById("btn-s24-prev").addEventListener("click", () => {
    if (s24SlideIdx > 1) {
      s24SlideIdx--;
      updateS24Slide();
      window.audioEngine.playClick();
    }
  });

  document.getElementById("btn-s24-next").addEventListener("click", () => {
    if (s24SlideIdx < 2) {
      if (state.userCommitments.size === 0) {
        alert("Pilih setidaknya 1 komitmen keselamatan terlebih dahulu!");
        return;
      }
      s24SlideIdx++;
      updateS24Slide();
      window.audioEngine.playClick();
    }
  });

  document.getElementById("btn-print-checklist").addEventListener("click", () => {
    window.print();
  });

  document.getElementById("btn-s24-finish").addEventListener("click", () => navigateTo("S25"));

  // =========================================================================
  // SCENE 25: CLOSING & RESTART
  // =========================================================================
  function initS25() {
    setBima("PB-08", "Terima kasih sudah ikut inspeksi keselamatan! Ingat: baca rambunya, ambil keputusan yang aman.");
    document.getElementById("s25-celebrate-avatar").innerHTML = GraphicAssets.getPakBimaSVG("PB-08", 160);
    document.getElementById("btn-s25-certificate").hidden = !hasCompletedAllZones();
    ConfettiEngine.burst();
  }

  document.getElementById("btn-s25-certificate").addEventListener("click", () => navigateTo("S28"));

  function initS28() {
    if (!state.trainingCompletedAt) {
      state.trainingCompletedAt = new Date().toISOString();
      saveState();
    }

    document.getElementById("certificate-participant-name").value = state.userName;
    document.getElementById("certificate-preview").hidden = true;
    document.getElementById("btn-certificate-print").hidden = true;
    setBima("PB-08", "Selamat atas penyelesaian seluruh pembelajaran! Masukkan nama yang ingin dicantumkan, lalu terbitkan sertifikat.");
  }

  document.getElementById("certificate-form").addEventListener("submit", event => {
    event.preventDefault();
    if (!hasCompletedAllZones()) {
      setBima("PB-05", "Selesaikan seluruh zona pembelajaran dan capai nilai kuis akhir minimal 70 untuk menerbitkan sertifikat.");
      return;
    }

    const nameInput = document.getElementById("certificate-participant-name");
    const participantName = nameInput.value.trim();
    if (!participantName) {
      nameInput.setCustomValidity("Masukkan nama peserta untuk sertifikat.");
      nameInput.reportValidity();
      nameInput.addEventListener("input", () => nameInput.setCustomValidity(""), { once: true });
      return;
    }

    state.userName = participantName.slice(0, 40);
    if (!state.trainingCompletedAt) state.trainingCompletedAt = new Date().toISOString();
    const completionDate = new Date(state.trainingCompletedAt);
    nameInput.value = state.userName;
    nameInput.setCustomValidity("");
    updateUserName();
    saveState();

    document.getElementById("certificate-participant-name-display").textContent = state.userName;
    const dateElement = document.getElementById("certificate-completion-date");
    dateElement.dateTime = completionDate.toISOString().slice(0, 10);
    dateElement.textContent = completionDate.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });
    document.getElementById("certificate-preview").hidden = false;
    document.getElementById("btn-certificate-print").hidden = false;
    setBima("PB-04", `Sertifikat atas nama ${state.userName} berhasil diterbitkan. Anda dapat mencetaknya atau menyimpannya sebagai PDF.`);
  });

  document.getElementById("btn-certificate-print").addEventListener("click", () => {
    if (!hasCompletedAllZones() || document.getElementById("certificate-preview").hidden) return;
    document.body.classList.add("printing-certificate");
    window.print();
  });

  window.addEventListener("afterprint", () => {
    document.body.classList.remove("printing-certificate");
  });

  document.getElementById("btn-s28-back").addEventListener("click", () => navigateTo("S25"));

  document.getElementById("btn-restart-app").addEventListener("click", () => {
    window.audioEngine.playClick();
    state.userName = "";
    state.trainingCompletedAt = "";
    state.completedZones.clear();
    state.scenarioStatus = { A: false, B: false, C: false, rekap: false };
    state.activeRefleksi = "";
    state.userCommitments.clear();
    state.checklistSelections.clear();
    state.memoryGame = { matchedPairIds: [], moves: 0 };
    state.warningQuizAnswers = {};
    state.warningQuizIndex = 0;
    state.dragDropPlacements = {};
    state.dragWordsPlacements = {};
    state.quizAnswers = {};
    state.quizResponses = {};
    state.quizIndex = 0;
    state.quizResultShown = false;
    state.quizScore = 0;
    state.wrongZones.clear();
    saveState();
    sessionStorage.removeItem("safety_sign_cover_started");
    window.location.href = "index.html";
  });

  // =========================================================================
  // SCENE 26: RUJUKAN (APA 7)
  // =========================================================================
  function initS26() {
    setBima("PB-03", "Daftar rujukan standar ISO, undang-undang K3, dan teori multimedia pembelajaran yang digunakan.");
    const wrap = document.getElementById("s26-references-accordion");
    wrap.innerHTML = "";

    APP_DATA.references.forEach((ref, idx) => {
      const item = document.createElement("div");
      item.className = `accordion-item ${idx === 0 ? 'open' : ''}`;
      item.innerHTML = `
        <div class="accordion-header">
          <span style="font-size: 15px; font-weight: 800; color: #1e293b;">${ref.category}</span>
          <i class="fa-solid fa-chevron-down chevron"></i>
        </div>
        <div class="accordion-body">
          <ul style="padding-left: 20px; font-size: 13px; color: #475569; display: flex; flex-direction: column; gap: 8px;">
            ${ref.items.map(it => `<li>${it}</li>`).join("")}
          </ul>
        </div>
      `;

      const accordionHeader = item.querySelector(".accordion-header");
      enableKeyboardActivation(accordionHeader, ref.category);
      accordionHeader.setAttribute("aria-expanded", idx === 0 ? "true" : "false");
      accordionHeader.addEventListener("click", () => {
        window.audioEngine.playClick();
        item.classList.toggle("open");
        accordionHeader.setAttribute("aria-expanded", item.classList.contains("open") ? "true" : "false");
      });

      wrap.appendChild(item);
    });
  }

  // =========================================================================
  // SCENE 27: IDENTITAS PENGEMBANG
  // =========================================================================
  function initS27() {
    setBima("PB-02", "Halo! Ini adalah tim pengembang multimedia interaktif Safety Sign Matters dari TP FIP UNJ.");
    const wrap = document.getElementById("s27-authors-list");
    wrap.innerHTML = "";

    APP_DATA.meta.authors.forEach(auth => {
      const card = document.createElement("div");
      card.style.cssText = "background: #f8fafc; border: 1px solid #e2e8f0; padding: 18px; border-radius: 12px; text-align: center; box-shadow: var(--shadow-sm);";
      card.innerHTML = `
        <div style="width: 48px; height: 48px; border-radius: 50%; background: #2563eb; color: #fff; margin: 0 auto 10px auto; display: flex; align-items: center; justify-content: center; font-size: 20px; box-shadow: 0 4px 12px rgba(37, 99, 235, 0.3);">
          <i class="fa-solid fa-user-graduate"></i>
        </div>
        <strong style="font-size: 14.5px; color: #0f172a; display: block;">${auth.name}</strong>
        <span style="font-size: 12px; color: #64748b; font-family: monospace;">NIM: ${auth.nim}</span>
        <div style="margin-top: 8px; font-size: 11px; font-weight: 800; color: #2563eb; background: #dbeafe; padding: 3px 10px; border-radius: 6px; display: inline-block;">${auth.role}</div>
      `;
      wrap.appendChild(card);
    });
  }

  // =========================================================================
  // GLOBAL LISTENERS & NAVIGATION SHORTCUTS
  // =========================================================================
  document.querySelectorAll(".btn-to-menu").forEach(btn => {
    btn.addEventListener("click", () => {
      window.audioEngine.playClick();
      navigateTo("S02");
    });
  });

  document.getElementById("btn-nav-petunjuk").addEventListener("click", () => {
    window.audioEngine.playClick();
    navigateTo("S03");
  });

  document.getElementById("btn-nav-rujukan").addEventListener("click", () => {
    window.audioEngine.playClick();
    navigateTo("S26");
  });

  document.getElementById("btn-nav-pengembang").addEventListener("click", () => {
    window.audioEngine.playClick();
    navigateTo("S27");
  });

  // Audio Toggle
  function updateBgmButton(isEnabled) {
    els.btnToggleBgm.innerHTML = isEnabled
      ? '<i class="fa-solid fa-music" aria-hidden="true"></i>'
      : '<i class="fa-solid fa-volume-xmark" aria-hidden="true"></i>';
    els.btnToggleBgm.setAttribute("aria-pressed", String(isEnabled));
    els.btnToggleBgm.setAttribute("aria-label", isEnabled ? "Matikan backsound" : "Nyalakan backsound");
    els.btnToggleBgm.title = isEnabled ? "Backsound aktif (matikan)" : "Backsound nonaktif (nyalakan)";
  }

  els.btnToggleBgm.addEventListener("click", () => {
    const isEnabled = window.audioEngine.toggleBackgroundMusic();
    updateBgmButton(isEnabled);
  });

  window.audioEngine.playBackgroundMusic();
  const startBgmAfterInteraction = event => {
    if (event.target instanceof Element && event.target.closest("#btn-toggle-bgm")) {
      return;
    }
    document.removeEventListener("pointerdown", startBgmAfterInteraction);
    document.removeEventListener("keydown", startBgmAfterInteraction);
    if (window.audioEngine.isBgmEnabled) {
      window.audioEngine.playBackgroundMusic();
    }
  };
  document.addEventListener("pointerdown", startBgmAfterInteraction);
  document.addEventListener("keydown", startBgmAfterInteraction);

  els.btnToggleSound.addEventListener("click", () => {
    const isMuted = window.audioEngine.toggleMute();
    state.isMuted = isMuted;
    els.btnToggleSound.innerHTML = isMuted ? '<i class="fa-solid fa-volume-xmark"></i>' : '<i class="fa-solid fa-volume-high"></i>';
    els.btnToggleSound.title = isMuted ? "Suara Dimatikan (Muted)" : "Suara Aktif";
  });

  // Read Voiceover (VO) Button
  els.btnReadVO.addEventListener("click", () => {
    const speechSynth = window.speechSynthesis;
    if (speechSynth && speechSynth.speaking) {
      if (speechSynth.paused) {
        speechSynth.resume();
        window.audioEngine.setBackgroundDucked(true);
      } else {
        speechSynth.pause();
        window.audioEngine.setBackgroundDucked(false);
      }
      return;
    }
    window.audioEngine.speak(els.bimaSpeech.textContent);
  });

  // Fullscreen Toggle
  els.btnToggleFullscreen.addEventListener("click", () => {
    const container = document.getElementById("app-container");
    if (!document.fullscreenElement) {
      container.requestFullscreen().catch(err => console.warn(err));
      els.btnToggleFullscreen.innerHTML = '<i class="fa-solid fa-compress"></i>';
    } else {
      document.exitFullscreen().catch(err => console.warn(err));
      els.btnToggleFullscreen.innerHTML = '<i class="fa-solid fa-expand"></i>';
    }
  });

  // Initial startup: Ask for an inspector name before showing the floorplan.
  navigateTo("S00");
});
