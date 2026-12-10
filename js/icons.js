/**
 * SVG Graphics Generator for Pak Bima & ISO 7010 Safety Signs
 * Provides ultra-crisp vector illustrations for all 8 poses, safety signs,
 * and rich interactive scene illustrations (Factory Gate, Warehouse Cutaway, Evacuation Floorplan, Scenario Comics).
 */

const GraphicAssets = {
  // Pak Bima character renderer
  // Poses: PB-01 (Siaga), PB-02 (Menyapa), PB-03 (Menunjuk), PB-04 (Jempol),
  //        PB-05 (Prihatin), PB-06 (Berpikir), PB-07 (Peringatan), PB-08 (Tepuk/Selamat)
  getPakBimaSVG(poseCode = "PB-03", height = 240) {
    const width = height * 0.58; // natural character aspect ratio

    // Expression configs based on pose
    let mouthPath = "M 62 62 Q 70 70 78 62"; // smile
    let leftEyebrow = "M 52 45 Q 58 43 64 45";
    let rightEyebrow = "M 76 45 Q 82 43 88 45";
    let pupilOffsetY = 0;
    let pupilOffsetX = 0;

    if (poseCode === "PB-02" || poseCode === "PB-04" || poseCode === "PB-08") {
      mouthPath = "M 60 60 Q 70 74 80 60 Z";
      leftEyebrow = "M 52 42 Q 58 39 64 43";
      rightEyebrow = "M 76 43 Q 82 39 88 42";
    } else if (poseCode === "PB-05") {
      mouthPath = "M 62 66 Q 70 63 78 66";
      leftEyebrow = "M 52 47 Q 58 44 64 47";
      rightEyebrow = "M 76 47 Q 82 44 88 47";
    } else if (poseCode === "PB-06") {
      mouthPath = "M 63 63 Q 70 65 77 62";
      leftEyebrow = "M 52 42 Q 58 44 64 46";
      rightEyebrow = "M 76 42 Q 82 40 88 43";
      pupilOffsetY = -2;
      pupilOffsetX = 1;
    } else if (poseCode === "PB-07") {
      mouthPath = "M 63 64 Q 70 66 77 64";
      leftEyebrow = "M 53 45 L 64 46";
      rightEyebrow = "M 76 46 L 87 45";
    }

    // Arm gesture variations
    let rightArmSVG = "";
    let leftArmSVG = "";

    switch (poseCode) {
      case "PB-02": // Waving / Menyapa
        rightArmSVG = `
          <path d="M 98 95 Q 125 75 120 42" stroke="#1e293b" stroke-width="14" stroke-linecap="round" fill="none" />
          <path d="M 120 42 L 122 30" stroke="#fcd34d" stroke-width="12" stroke-linecap="round" />
          <circle cx="122" cy="28" r="8" fill="#fcd34d" />
          <path d="M 116 22 L 120 18 M 122 20 L 126 17 M 126 23 L 131 22" stroke="#fcd34d" stroke-width="3" stroke-linecap="round" />
        `;
        leftArmSVG = `
          <path d="M 42 95 Q 36 125 38 150" stroke="#1e293b" stroke-width="14" stroke-linecap="round" fill="none" />
          <circle cx="38" cy="154" r="7" fill="#fcd34d" />
        `;
        break;

      case "PB-03": // Pointing / Menunjuk
        rightArmSVG = `
          <path d="M 98 98 Q 125 105 145 98" stroke="#1e293b" stroke-width="14" stroke-linecap="round" fill="none" />
          <circle cx="148" cy="98" r="7" fill="#fcd34d" />
          <line x1="148" y1="98" x2="162" y2="95" stroke="#fcd34d" stroke-width="4" stroke-linecap="round" />
        `;
        leftArmSVG = `
          <path d="M 42 95 Q 36 125 40 148" stroke="#1e293b" stroke-width="14" stroke-linecap="round" fill="none" />
          <circle cx="40" cy="152" r="7" fill="#fcd34d" />
        `;
        break;

      case "PB-04": // Thumbs up / Jempol (Benar)
        rightArmSVG = `
          <path d="M 98 98 Q 120 102 118 78" stroke="#1e293b" stroke-width="14" stroke-linecap="round" fill="none" />
          <circle cx="118" cy="74" r="8" fill="#fcd34d" />
          <line x1="118" y1="74" x2="118" y2="60" stroke="#fcd34d" stroke-width="5" stroke-linecap="round" />
        `;
        leftArmSVG = `
          <path d="M 42 95 Q 36 125 39 150" stroke="#1e293b" stroke-width="14" stroke-linecap="round" fill="none" />
          <circle cx="39" cy="154" r="7" fill="#fcd34d" />
        `;
        break;

      case "PB-05": // Prihatin / Telapak tangan depan dada (Salah)
        rightArmSVG = `
          <path d="M 98 98 Q 115 118 85 110" stroke="#1e293b" stroke-width="14" stroke-linecap="round" fill="none" />
          <rect x="74" y="98" width="16" height="18" rx="5" fill="#fcd34d" transform="rotate(-15 82 107)" />
        `;
        leftArmSVG = `
          <path d="M 42 95 Q 36 125 40 148" stroke="#1e293b" stroke-width="14" stroke-linecap="round" fill="none" />
          <circle cx="40" cy="152" r="7" fill="#fcd34d" />
        `;
        break;

      case "PB-06": // Thinking / Tangan di dagu
        rightArmSVG = `
          <path d="M 98 98 Q 118 110 82 72" stroke="#1e293b" stroke-width="13" stroke-linecap="round" fill="none" />
          <circle cx="78" cy="70" r="7" fill="#fcd34d" />
        `;
        leftArmSVG = `
          <path d="M 42 98 Q 40 120 72 118" stroke="#1e293b" stroke-width="13" stroke-linecap="round" fill="none" />
        `;
        break;

      case "PB-07": // Peringatan / Telunjuk tegak
        rightArmSVG = `
          <path d="M 98 98 Q 120 110 112 75" stroke="#1e293b" stroke-width="14" stroke-linecap="round" fill="none" />
          <circle cx="112" cy="72" r="7" fill="#fcd34d" />
          <line x1="112" y1="72" x2="112" y2="52" stroke="#fcd34d" stroke-width="4.5" stroke-linecap="round" />
        `;
        leftArmSVG = `
          <path d="M 42 95 Q 38 125 40 148" stroke="#1e293b" stroke-width="14" stroke-linecap="round" fill="none" />
          <circle cx="40" cy="152" r="7" fill="#fcd34d" />
        `;
        break;

      case "PB-08": // Clapping / Selamat
        rightArmSVG = `
          <path d="M 98 98 Q 105 120 78 108" stroke="#1e293b" stroke-width="14" stroke-linecap="round" fill="none" />
          <circle cx="76" cy="106" r="8" fill="#fcd34d" />
        `;
        leftArmSVG = `
          <path d="M 42 98 Q 35 120 64 108" stroke="#1e293b" stroke-width="14" stroke-linecap="round" fill="none" />
          <circle cx="66" cy="106" r="8" fill="#fcd34d" />
        `;
        break;

      case "PB-01": // Crossed arms / Siaga
      default:
        rightArmSVG = `
          <path d="M 98 98 Q 95 125 55 115" stroke="#1e293b" stroke-width="14" stroke-linecap="round" fill="none" />
        `;
        leftArmSVG = `
          <path d="M 42 98 Q 45 125 85 115" stroke="#1e293b" stroke-width="14" stroke-linecap="round" fill="none" />
        `;
        break;
    }

    return `
      <svg viewBox="0 0 170 240" width="${width}" height="${height}" class="pak-bima-svg" data-pose="${poseCode}">
        <defs>
          <linearGradient id="vestGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#ff7a00" />
            <stop offset="100%" stop-color="#ea580c" />
          </linearGradient>
          <linearGradient id="helmetGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#fef08a" />
            <stop offset="40%" stop-color="#facc15" />
            <stop offset="100%" stop-color="#eab308" />
          </linearGradient>
          <filter id="bimaShadow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="4" stdDeviation="3" flood-opacity="0.15" />
          </filter>
        </defs>

        <!-- Shadow on ground -->
        <ellipse cx="70" cy="235" rx="36" ry="5" fill="#cbd5e1" opacity="0.6" />

        <!-- Legs & Boots -->
        <rect x="52" y="145" width="16" height="75" rx="4" fill="#1e3a8a" />
        <rect x="72" y="145" width="16" height="75" rx="4" fill="#1e3a8a" />
        <!-- Safety Work Boots -->
        <path d="M 48 218 L 68 218 L 68 232 L 44 232 Z" fill="#334155" />
        <rect x="44" y="228" width="24" height="4" fill="#0f172a" />
        <path d="M 72 218 L 92 218 L 96 232 L 72 232 Z" fill="#334155" />
        <rect x="72" y="228" width="24" height="4" fill="#0f172a" />

        <!-- Torso & Dark Blue Shirt -->
        <rect x="44" y="85" width="52" height="65" rx="8" fill="#0f172a" />

        <!-- High-Vis Orange Safety Vest -->
        <path d="M 45 88 L 60 88 L 62 148 L 44 148 Z" fill="url(#vestGradient)" />
        <path d="M 80 88 L 95 88 L 96 148 L 78 148 Z" fill="url(#vestGradient)" />
        <rect x="58" y="125" width="24" height="23" fill="url(#vestGradient)" />
        
        <!-- Reflective Silver Stripes -->
        <rect x="44" y="118" width="52" height="6" fill="#f1f5f9" opacity="0.9" />
        <rect x="44" y="136" width="52" height="6" fill="#f1f5f9" opacity="0.9" />
        <rect x="50" y="88" width="6" height="30" fill="#f1f5f9" opacity="0.9" />
        <rect x="84" y="88" width="6" height="30" fill="#f1f5f9" opacity="0.9" />

        <!-- Left & Right Arms -->
        ${leftArmSVG}
        ${rightArmSVG}

        <!-- Neck -->
        <rect x="63" y="70" width="14" height="18" fill="#fcd34d" rx="4" />

        <!-- Head / Face -->
        <ellipse cx="70" cy="54" rx="18" ry="20" fill="#fcd34d" />
        <circle cx="51" cy="54" r="4.5" fill="#fcd34d" />
        <circle cx="89" cy="54" r="4.5" fill="#fcd34d" />

        <!-- Eyes -->
        <circle cx="${61 + pupilOffsetX}" cy="${52 + pupilOffsetY}" r="2.8" fill="#0f172a" />
        <circle cx="${79 + pupilOffsetX}" cy="${52 + pupilOffsetY}" r="2.8" fill="#0f172a" />
        <circle cx="${62 + pupilOffsetX}" cy="${51 + pupilOffsetY}" r="0.8" fill="#ffffff" />
        <circle cx="${80 + pupilOffsetX}" cy="${51 + pupilOffsetY}" r="0.8" fill="#ffffff" />

        <!-- Eyebrows -->
        <path d="${leftEyebrow}" stroke="#78350f" stroke-width="2" stroke-linecap="round" fill="none" />
        <path d="${rightEyebrow}" stroke="#78350f" stroke-width="2" stroke-linecap="round" fill="none" />

        <!-- Nose -->
        <path d="M 70 54 L 68 59 L 72 59" stroke="#d97706" stroke-width="1.8" stroke-linecap="round" fill="none" />

        <!-- Mouth -->
        <path d="${mouthPath}" stroke="#9a3412" stroke-width="2.2" stroke-linecap="round" fill="${poseCode === 'PB-02' || poseCode === 'PB-04' || poseCode === 'PB-08' ? '#b91c1c' : 'none'}" />

        <!-- Yellow Safety Helmet -->
        <path d="M 46 38 C 46 16, 94 16, 94 38 Z" fill="url(#helmetGradient)" filter="url(#bimaShadow)" />
        <rect x="42" y="36" width="56" height="7" rx="3" fill="#eab308" />
        <path d="M 67 18 L 73 18 L 72 37 L 68 37 Z" fill="#ca8a04" opacity="0.6" />
        <!-- K3 Cross Crest -->
        <circle cx="70" cy="28" r="5" fill="#ffffff" />
        <path d="M 68 25 H 72 M 70 23 V 27" stroke="#16a34a" stroke-width="1.5" stroke-linecap="round" />
      </svg>
    `;
  },

  // Interactive Pak Bima Model with 6 direct clickable target hotspots for Scene 11 (APD)
  getPakBimaBodyCalloutsSVG(height = 360) {
    const width = height * 0.75;
    return `
      <div style="position: relative; width: ${width}px; height: ${height}px; margin: 0 auto;">
        ${this.getPakBimaSVG("PB-01", height)}
        
        <!-- Hotspot Pin 1: Helm Pengaman (Head) -->
        <button class="bima-body-pin" data-pin="1" style="top: 10%; left: 42%;" title="1. Helm Pengaman">
          <span class="pin-pulse"></span>
          <span class="pin-badge">1. Helm</span>
        </button>

        <!-- Hotspot Pin 2: Kacamata Pengaman (Eyes) -->
        <button class="bima-body-pin" data-pin="2" style="top: 22%; left: 45%;" title="2. Kacamata Pengaman">
          <span class="pin-pulse"></span>
          <span class="pin-badge">2. Kacamata</span>
        </button>

        <!-- Hotspot Pin 3: Pelindung Telinga (Ears) -->
        <button class="bima-body-pin" data-pin="3" style="top: 22%; left: 22%;" title="3. Pelindung Telinga">
          <span class="pin-pulse"></span>
          <span class="pin-badge">3. Telinga</span>
        </button>

        <!-- Hotspot Pin 6: Rompi Reflektif (Chest) -->
        <button class="bima-body-pin" data-pin="6" style="top: 48%; left: 42%;" title="6. Rompi Reflektif">
          <span class="pin-pulse"></span>
          <span class="pin-badge">6. Rompi</span>
        </button>

        <!-- Hotspot Pin 4: Sarung Tangan (Hands) -->
        <button class="bima-body-pin" data-pin="4" style="top: 56%; left: 16%;" title="4. Sarung Tangan">
          <span class="pin-pulse"></span>
          <span class="pin-badge">4. Sarung Tangan</span>
        </button>

        <!-- Hotspot Pin 5: Sepatu Keselamatan (Boots) -->
        <button class="bima-body-pin" data-pin="5" style="top: 90%; left: 42%;" title="5. Sepatu Keselamatan">
          <span class="pin-pulse"></span>
          <span class="pin-badge">5. Sepatu Safety</span>
        </button>
      </div>
    `;
  },

  // Rich Factory Gate Scene for S05
  getFactoryGateSceneSVG() {
    return `
      <svg viewBox="0 0 900 420" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" class="rich-scene-svg">
        <defs>
          <linearGradient id="skyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#bae6fd" />
            <stop offset="60%" stop-color="#e0f2fe" />
            <stop offset="100%" stop-color="#f8fafc" />
          </linearGradient>
          <linearGradient id="asphaltGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#475569" />
            <stop offset="100%" stop-color="#1e293b" />
          </linearGradient>
          <pattern id="brickPattern" width="20" height="10" patternUnits="userSpaceOnUse">
            <rect width="20" height="10" fill="#94a3b8" />
            <rect x="0" y="0" width="19" height="4.5" fill="#64748b" />
            <rect x="10" y="5" width="19" height="4.5" fill="#64748b" />
          </pattern>
        </defs>

        <!-- Sky Background -->
        <rect x="0" y="0" width="900" height="260" fill="url(#skyGrad)" />
        
        <!-- Factory silhouettes in distant background -->
        <path d="M0,230 L40,230 L60,190 L120,190 L140,230 L220,230 L240,170 L300,170 L320,230 L600,230 L630,180 L720,180 L750,230 L900,230 L900,260 L0,260 Z" fill="#cbd5e1" opacity="0.6" />
        <rect x="760" y="110" width="16" height="120" fill="#94a3b8" opacity="0.7" />
        <rect x="785" y="130" width="14" height="100" fill="#94a3b8" opacity="0.7" />

        <!-- Ground Asphalt & Road markings -->
        <rect x="0" y="240" width="900" height="180" fill="url(#asphaltGrad)" />
        <!-- Yellow Zebra Crossing Lines -->
        <g fill="#facc15" opacity="0.85">
          <polygon points="120,380 180,380 160,420 100,420" />
          <polygon points="220,380 280,380 260,420 200,420" />
          <polygon points="320,380 380,380 360,420 300,420" />
          <polygon points="420,380 480,380 460,420 400,420" />
          <polygon points="520,380 580,380 560,420 500,420" />
          <polygon points="620,380 680,380 660,420 600,420" />
          <polygon points="720,380 780,380 760,420 700,420" />
        </g>

        <!-- Security Guard Post (Pos Satpam) at Left -->
        <rect x="25" y="140" width="95" height="120" rx="4" fill="#334155" />
        <polygon points="15,140 130,140 120,120 25,120" fill="#0f172a" />
        <rect x="35" y="160" width="75" height="40" rx="3" fill="#38bdf8" opacity="0.8" />
        <text x="72" y="235" text-anchor="middle" font-size="10" font-weight="bold" fill="#facc15">POS K3 & SATPAM</text>

        <!-- Main Gate Portal Arch -->
        <rect x="130" y="80" width="30" height="180" fill="url(#brickPattern)" stroke="#334155" stroke-width="2" />
        <rect x="740" y="80" width="30" height="180" fill="url(#brickPattern)" stroke="#334155" stroke-width="2" />
        <rect x="120" y="70" width="660" height="24" rx="4" fill="#0f172a" />
        <rect x="130" y="74" width="640" height="16" fill="#f59e0b" />
        <text x="450" y="86" text-anchor="middle" font-family="'Poppins', sans-serif" font-weight="900" font-size="12" fill="#0f172a" letter-spacing="1.5">
          GERBANG MASUK AREA KERJA · UTAMAKAN KESELAMATAN & KESEHATAN KERJA (K3)
        </text>

        <!-- Boom Gate Arm with Red/White Caution Stripes -->
        <rect x="160" y="245" width="220" height="8" rx="2" fill="#ffffff" />
        <g fill="#dc2626">
          <polygon points="170,245 190,245 180,253 160,253" />
          <polygon points="210,245 230,245 220,253 200,253" />
          <polygon points="250,245 270,245 260,253 240,253" />
          <polygon points="290,245 310,245 300,253 280,253" />
          <polygon points="330,245 350,245 340,253 320,253" />
        </g>
        <circle cx="160" cy="249" r="8" fill="#475569" />

        <!-- 5 Standalone Heavy Duty Signboards with Posts & Shadows -->
        <!-- Post 1 (Larangan) -->
        <g transform="translate(195, 120)">
          <line x1="45" y1="90" x2="45" y2="210" stroke="#475569" stroke-width="6" />
          <rect x="0" y="0" width="90" height="90" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="2" filter="drop-shadow(0px 8px 12px rgba(0,0,0,0.25))" />
          <foreignObject x="9" y="9" width="72" height="72">${GraphicAssets.getSignSVG("no-smoking", 72)}</foreignObject>
        </g>

        <!-- Post 2 (Peringatan) -->
        <g transform="translate(315, 120)">
          <line x1="45" y1="90" x2="45" y2="210" stroke="#475569" stroke-width="6" />
          <rect x="0" y="0" width="90" height="90" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="2" filter="drop-shadow(0px 8px 12px rgba(0,0,0,0.25))" />
          <foreignObject x="9" y="9" width="72" height="72">${GraphicAssets.getSignSVG("warning", 72)}</foreignObject>
        </g>

        <!-- Post 3 (Wajib) -->
        <g transform="translate(435, 120)">
          <line x1="45" y1="90" x2="45" y2="210" stroke="#475569" stroke-width="6" />
          <rect x="0" y="0" width="90" height="90" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="2" filter="drop-shadow(0px 8px 12px rgba(0,0,0,0.25))" />
          <foreignObject x="9" y="9" width="72" height="72">${GraphicAssets.getSignSVG("mandatory", 72)}</foreignObject>
        </g>

        <!-- Post 4 (Darurat/Info) -->
        <g transform="translate(555, 120)">
          <line x1="45" y1="90" x2="45" y2="210" stroke="#475569" stroke-width="6" />
          <rect x="0" y="0" width="90" height="90" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="2" filter="drop-shadow(0px 8px 12px rgba(0,0,0,0.25))" />
          <foreignObject x="9" y="9" width="72" height="72">${GraphicAssets.getSignSVG("exit", 72)}</foreignObject>
        </g>

        <!-- Post 5 (Pemadam) -->
        <g transform="translate(675, 120)">
          <line x1="45" y1="90" x2="45" y2="210" stroke="#475569" stroke-width="6" />
          <rect x="0" y="0" width="90" height="90" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="2" filter="drop-shadow(0px 8px 12px rgba(0,0,0,0.25))" />
          <foreignObject x="9" y="9" width="72" height="72">${GraphicAssets.getSignSVG("extinguisher", 72)}</foreignObject>
        </g>
      </svg>
    `;
  },

  // Rich Illustrated Warehouse Cross-Section for S09 (Zona 3 Peringatan)
  getWarehouseCutawaySVG() {
    return `
      <svg viewBox="0 0 960 460" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" class="rich-scene-svg">
        <defs>
          <linearGradient id="warehouseWallGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#334155" />
            <stop offset="100%" stop-color="#1e293b" />
          </linearGradient>
          <linearGradient id="concreteFloorGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#64748b" />
            <stop offset="100%" stop-color="#334155" />
          </linearGradient>
          <linearGradient id="puddleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.7" />
            <stop offset="100%" stop-color="#0284c7" stop-opacity="0.4" />
          </linearGradient>
          <linearGradient id="lampCone" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#fef08a" stop-opacity="0.25" />
            <stop offset="100%" stop-color="#fef08a" stop-opacity="0" />
          </linearGradient>
        </defs>

        <!-- Wall Background -->
        <rect x="0" y="0" width="960" height="340" fill="url(#warehouseWallGrad)" />
        
        <!-- Floor -->
        <rect x="0" y="340" width="960" height="120" fill="url(#concreteFloorGrad)" />
        <line x1="0" y1="340" x2="960" y2="340" stroke="#f59e0b" stroke-width="4" stroke-dasharray="16 8" />

        <!-- Roof Steel Trusses & Skylight -->
        <g stroke="#475569" stroke-width="3" fill="none">
          <line x1="0" y1="30" x2="960" y2="30" />
          <line x1="0" y1="60" x2="960" y2="60" />
          <!-- Diagonal cross bracing -->
          <line x1="0" y1="30" x2="80" y2="60" /><line x1="80" y1="60" x2="160" y2="30" />
          <line x1="160" y1="30" x2="240" y2="60" /><line x1="240" y1="60" x2="320" y2="30" />
          <line x1="320" y1="30" x2="400" y2="60" /><line x1="400" y1="60" x2="480" y2="30" />
          <line x1="480" y1="30" x2="560" y2="60" /><line x1="560" y1="60" x2="640" y2="30" />
          <line x1="640" y1="30" x2="720" y2="60" /><line x1="720" y1="60" x2="800" y2="30" />
          <line x1="800" y1="30" x2="880" y2="60" /><line x1="880" y1="60" x2="960" y2="30" />
        </g>

        <!-- Hanging High-Bay Industrial Lamps with Glow Cones -->
        <g>
          <line x1="200" y1="60" x2="200" y2="100" stroke="#94a3b8" stroke-width="2" />
          <polygon points="180,110 220,110 210,100 190,100" fill="#facc15" />
          <polygon points="180,110 220,110 280,340 120,340" fill="url(#lampCone)" />

          <line x1="500" y1="60" x2="500" y2="100" stroke="#94a3b8" stroke-width="2" />
          <polygon points="480,110 520,110 510,100 490,100" fill="#facc15" />
          <polygon points="480,110 520,110 580,340 420,340" fill="url(#lampCone)" />

          <line x1="800" y1="60" x2="800" y2="100" stroke="#94a3b8" stroke-width="2" />
          <polygon points="780,110 820,110 810,100 790,100" fill="#facc15" />
          <polygon points="780,110 820,110 880,340 720,340" fill="url(#lampCone)" />
        </g>

        <!-- AREA 1: High Voltage Electrical Breaker Panel (Hotspot 1) -->
        <g id="visual-electric-area" transform="translate(60, 160)">
          <rect x="0" y="0" width="100" height="150" rx="6" fill="#475569" stroke="#0f172a" stroke-width="3" />
          <rect x="8" y="10" width="84" height="130" fill="#334155" />
          <!-- Dial meters & handle -->
          <circle cx="30" cy="35" r="12" fill="#0f172a" />
          <line x1="30" y1="35" x2="36" y2="28" stroke="#ef4444" stroke-width="2" />
          <circle cx="70" cy="35" r="12" fill="#0f172a" />
          <line x1="70" y1="35" x2="65" y2="28" stroke="#22c55e" stroke-width="2" />
          <rect x="42" y="65" width="16" height="40" rx="3" fill="#dc2626" />
          <!-- Animated Electric Spark -->
          <polygon points="45,115 55,122 48,126 58,138 42,128 48,124" fill="#facc15" class="spark-anim" />
          <text x="50" y="145" text-anchor="middle" font-size="8" font-weight="bold" fill="#facc15">PANEL 380V</text>
        </g>

        <!-- AREA 4: High Multi-Tier Racks with Boxes (Hotspot 4 - Falling Objects) -->
        <g id="visual-rack-area" transform="translate(360, 90)">
          <!-- Upright rack steel frames -->
          <rect x="0" y="0" width="12" height="250" fill="#0284c7" />
          <rect x="180" y="0" width="12" height="250" fill="#0284c7" />
          <!-- Beams -->
          <rect x="0" y="70" width="192" height="10" fill="#f97316" />
          <rect x="0" y="150" width="192" height="10" fill="#f97316" />
          <rect x="0" y="230" width="192" height="10" fill="#f97316" />
          <!-- Top unstable boxes leaning -->
          <rect x="30" y="20" width="45" height="48" fill="#d97706" stroke="#92400e" stroke-width="2" transform="rotate(-6 30 20)" />
          <rect x="80" y="16" width="50" height="52" fill="#b45309" stroke="#78350f" stroke-width="2" transform="rotate(8 80 16)" />
          <!-- Lower drums & pallets -->
          <rect x="25" y="100" width="40" height="48" fill="#059669" rx="3" />
          <rect x="75" y="100" width="40" height="48" fill="#059669" rx="3" />
          <rect x="125" y="100" width="40" height="48" fill="#059669" rx="3" />
          <rect x="25" y="180" width="60" height="48" fill="#94a3b8" rx="2" />
          <rect x="95" y="180" width="65" height="48" fill="#94a3b8" rx="2" />
        </g>

        <!-- AREA 3: Industrial Forklift (Hotspot 3) -->
        <g id="visual-forklift-area" transform="translate(190, 260)">
          <!-- Forklift Chassis -->
          <path d="M 30,55 L 95,55 L 105,25 L 85,0 L 50,0 L 30,30 Z" fill="#eab308" stroke="#ca8a04" stroke-width="2" />
          <rect x="52" y="5" width="28" height="22" fill="#0284c7" opacity="0.8" rx="2" />
          <!-- Safety Beacon Strobe -->
          <ellipse cx="65" cy="-2" rx="6" ry="3" fill="#f97316" class="beacon-anim" />
          <!-- Counterweight -->
          <rect x="20" y="32" width="22" height="28" rx="4" fill="#0f172a" />
          <!-- Mast & Forks -->
          <rect x="105" y="-30" width="8" height="90" fill="#334155" />
          <rect x="110" y="48" width="35" height="6" fill="#334155" />
          <!-- Pallet on forks -->
          <rect x="115" y="15" width="28" height="32" fill="#b45309" />
          <!-- Wheels -->
          <circle cx="45" cy="62" r="14" fill="#0f172a" stroke="#475569" stroke-width="4" />
          <circle cx="95" cy="62" r="14" fill="#0f172a" stroke="#475569" stroke-width="4" />
        </g>

        <!-- AREA 2: Wet Slippery Floor Puddle (Hotspot 2) -->
        <g id="visual-puddle-area" transform="translate(450, 365)">
          <ellipse cx="60" cy="20" rx="75" ry="16" fill="url(#puddleGrad)" />
          <ellipse cx="50" cy="18" rx="55" ry="10" fill="#e0f2fe" opacity="0.6" />
          <ellipse cx="145" cy="22" rx="16" ry="6" fill="url(#puddleGrad)" />
        </g>

        <!-- AREA 5: Insulated Hot Steam Pipe with Valve (Hotspot 5) -->
        <g id="visual-pipe-area" transform="translate(630, 150)">
          <!-- Main vertical high-temp pipe -->
          <rect x="40" y="0" width="24" height="200" fill="#dc2626" stroke="#991b1b" stroke-width="2" />
          <!-- Flanges -->
          <rect x="36" y="40" width="32" height="10" rx="2" fill="#7f1d1d" />
          <rect x="36" y="120" width="32" height="10" rx="2" fill="#7f1d1d" />
          <!-- Wheel valve -->
          <circle cx="52" cy="75" r="18" fill="none" stroke="#facc15" stroke-width="5" />
          <line x1="52" y1="57" x2="52" y2="93" stroke="#facc15" stroke-width="4" />
          <line x1="34" y1="75" x2="70" y2="75" stroke="#facc15" stroke-width="4" />
          <!-- Animated Steam Puffs -->
          <path d="M 65,35 Q 75,25 70,15 T 75,0" stroke="#f1f5f9" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.7" class="steam-anim" />
          <path d="M 72,40 Q 82,30 78,20 T 82,5" stroke="#f1f5f9" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.5" class="steam-anim-delayed" />
        </g>

        <!-- AREA 6: Flammable Chemical Cabinet (Hotspot 6) -->
        <g id="visual-chemical-area" transform="translate(770, 200)">
          <rect x="0" y="0" width="130" height="140" rx="4" fill="#eab308" stroke="#a16207" stroke-width="2" />
          <!-- Double doors line -->
          <line x1="65" y1="0" x2="65" y2="140" stroke="#a16207" stroke-width="2" />
          <!-- Red flammable barrels inside / beside -->
          <rect x="15" y="40" width="32" height="50" rx="4" fill="#dc2626" />
          <rect x="13" y="45" width="36" height="3" fill="#991b1b" />
          <rect x="13" y="80" width="36" height="3" fill="#991b1b" />
          <!-- Caution label -->
          <rect x="75" y="25" width="40" height="24" fill="#dc2626" rx="2" />
          <text x="95" y="38" text-anchor="middle" font-size="7" font-weight="bold" fill="#ffffff">FLAMMABLE</text>
          <text x="95" y="45" text-anchor="middle" font-size="6" fill="#ffffff">SOLVENT</text>
        </g>
      </svg>
    `;
  },

  // Rich Blueprint Evacuation Site Floorplan for S13 (Zona 5 Info & Darurat)
  getEvacuationFloorplanSVG() {
    return `
      <svg viewBox="0 0 960 440" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" class="rich-scene-svg">
        <defs>
          <pattern id="blueprintGrid" width="20" height="20" patternUnits="userSpaceOnUse">
            <rect width="20" height="20" fill="#0f2619" />
            <line x1="0" y1="0" x2="20" y2="0" stroke="#166534" stroke-width="0.6" opacity="0.3" />
            <line x1="0" y1="0" x2="0" y2="20" stroke="#166534" stroke-width="0.6" opacity="0.3" />
          </pattern>
        </defs>

        <!-- Blueprint Background Grid -->
        <rect x="0" y="0" width="960" height="440" fill="url(#blueprintGrid)" />

        <!-- Exterior Building Perimeter Wall (Thick green architectural lines) -->
        <rect x="40" y="30" width="620" height="380" fill="#052e16" stroke="#22c55e" stroke-width="5" rx="6" />

        <!-- Room Partitions -->
        <!-- Production Workshop -->
        <line x1="40" y1="230" x2="380" y2="230" stroke="#22c55e" stroke-width="4" />
        <line x1="380" y1="30" x2="380" y2="230" stroke="#22c55e" stroke-width="4" />
        <text x="180" y="70" font-family="'Poppins', sans-serif" font-size="13" font-weight="700" fill="#86efac">
          RUANG PRODUKSI & WORKSHOP
        </text>

        <!-- Machine tool outlines -->
        <g stroke="#15803d" stroke-width="2" fill="#064e3b" opacity="0.8">
          <rect x="70" y="100" width="60" height="45" rx="3" />
          <rect x="160" y="100" width="60" height="45" rx="3" />
          <rect x="250" y="100" width="60" height="45" rx="3" />
          <rect x="70" y="160" width="60" height="45" rx="3" />
          <rect x="160" y="160" width="60" height="45" rx="3" />
          <rect x="250" y="160" width="60" height="45" rx="3" />
        </g>

        <!-- Storage & Chemical Zone -->
        <text x="180" y="270" font-family="'Poppins', sans-serif" font-size="13" font-weight="700" fill="#86efac">
          GUDANG MATERIAL & BAHAN KIMIA
        </text>
        <rect x="70" y="290" width="240" height="90" stroke="#15803d" stroke-width="2" fill="#064e3b" stroke-dasharray="6 4" />

        <!-- Main Exit Hallway / Corridor -->
        <line x1="40" y1="230" x2="660" y2="230" stroke="#22c55e" stroke-width="4" stroke-dasharray="8 6" />
        <text x="510" y="180" font-family="'Poppins', sans-serif" font-size="12" font-weight="700" fill="#4ade80" text-anchor="middle">
          LORONG UTAMA EVAKUASI
        </text>

        <!-- Emergency Exit Doors -->
        <!-- Door 1 (East Side Main Exit) -->
        <rect x="655" y="195" width="10" height="70" fill="#16a34a" />
        <rect x="665" y="205" width="40" height="50" fill="none" stroke="#22c55e" stroke-width="2" stroke-dasharray="4 4" />
        <text x="645" y="240" font-size="11" font-weight="bold" fill="#22c55e" text-anchor="end">PINTU KELUAR 1</text>

        <!-- Animated Luminous Evacuation Route Path -->
        <g stroke="#22c55e" stroke-width="5" stroke-linecap="round" fill="none" class="evac-route-anim">
          <path d="M 120 180 L 120 230 L 480 230 L 660 230 L 760 230 L 760 140 L 820 140" stroke-dasharray="10 8" />
        </g>

        <!-- Outdoor Assembly Point (Titik Kumpul) -->
        <g transform="translate(730, 40)">
          <rect x="0" y="0" width="190" height="170" rx="12" fill="#14532d" stroke="#22c55e" stroke-width="4" filter="drop-shadow(0 0 15px rgba(34, 197, 94, 0.4))" />
          <circle cx="95" cy="70" r="42" fill="#16a34a" />
          <!-- 4 Inward converging arrows -->
          <path d="M 65 40 L 85 60 M 70 60 L 85 60 L 85 45" stroke="#ffffff" stroke-width="4" stroke-linecap="round" fill="none" />
          <path d="M 125 40 L 105 60 M 120 60 L 105 60 L 105 45" stroke="#ffffff" stroke-width="4" stroke-linecap="round" fill="none" />
          <path d="M 65 100 L 85 80 M 70 80 L 85 80 L 85 95" stroke="#ffffff" stroke-width="4" stroke-linecap="round" fill="none" />
          <path d="M 125 100 L 105 80 M 120 80 L 105 80 L 105 95" stroke="#ffffff" stroke-width="4" stroke-linecap="round" fill="none" />
          <!-- People in center -->
          <circle cx="95" cy="70" r="6" fill="#ffffff" />
          <text x="95" y="135" text-anchor="middle" font-family="'Poppins', sans-serif" font-weight="900" font-size="12" fill="#ffffff" letter-spacing="1">TITIK KUMPUL</text>
          <text x="95" y="152" text-anchor="middle" font-size="9" fill="#86efac">ASSEMBLY POINT</text>
        </g>
      </svg>
    `;
  },

  // Illustrated Dynamic Comic/Scene Panels for Decision Scenarios A, B, C
  getScenarioComicSVG(key = "A") {
    if (key === "A") {
      return `
        <svg viewBox="0 0 760 320" width="100%" height="100%">
          <defs>
            <linearGradient id="scAFloor" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#334155" />
              <stop offset="100%" stop-color="#1e293b" />
            </linearGradient>
            <linearGradient id="headlightBeam" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="rgba(254, 240, 138, 0.45)" />
              <stop offset="100%" stop-color="rgba(254, 240, 138, 0)" />
            </linearGradient>
          </defs>

          <!-- Warehouse Interior Backdrop -->
          <rect x="0" y="0" width="760" height="320" fill="#0f172a" />
          <rect x="0" y="190" width="760" height="130" fill="url(#scAFloor)" />
          <!-- Yellow Walkway Guidance Lines -->
          <line x1="0" y1="260" x2="520" y2="260" stroke="#facc15" stroke-width="4" stroke-dasharray="16,12" />
          <line x1="520" y1="190" x2="520" y2="320" stroke="#facc15" stroke-width="5" />

          <!-- High Storage Racks on Left & Back -->
          <g opacity="0.85">
            <rect x="30" y="30" width="16" height="170" fill="#475569" />
            <rect x="180" y="30" width="16" height="170" fill="#475569" />
            <rect x="30" y="50" width="166" height="10" fill="#f97316" />
            <rect x="30" y="105" width="166" height="10" fill="#f97316" />
            <rect x="30" y="160" width="166" height="10" fill="#f97316" />
            <!-- Stored Pallets & Crates -->
            <rect x="50" y="24" width="45" height="26" fill="#854d0e" rx="2" />
            <rect x="100" y="24" width="65" height="26" fill="#713f12" rx="2" />
            <rect x="50" y="72" width="60" height="33" fill="#a16207" rx="2" />
            <rect x="115" y="76" width="50" height="29" fill="#854d0e" rx="2" />
            <rect x="50" y="125" width="115" height="35" fill="#ca8a04" rx="2" />
          </g>

          <!-- Industrial Pillar with Covered Warning Sign -->
          <g transform="translate(320, 40)">
            <rect x="0" y="0" width="40" height="230" fill="#1e293b" stroke="#334155" stroke-width="3" />
            <rect x="4" y="15" width="32" height="12" fill="#facc15" />
            <rect x="4" y="32" width="32" height="12" fill="#000000" />
            
            <!-- Warning Sign (Partially Covered) -->
            <g transform="translate(-15, 60)">
              <polygon points="35,0 70,60 0,60" fill="#facc15" stroke="#000000" stroke-width="4" stroke-linejoin="round" />
              <polygon points="35,16 28,32 35,32 31,48 42,28 35,28" fill="#000000" />
            </g>

            <!-- Tumpukan Dus Kardus Penutup Rambu -->
            <g transform="translate(-30, 95)">
              <rect x="0" y="25" width="65" height="50" fill="#b45309" stroke="#78350f" stroke-width="2" rx="3" />
              <line x1="0" y1="50" x2="65" y2="50" stroke="#78350f" stroke-width="2" />
              <rect x="12" y="-15" width="55" height="45" fill="#d97706" stroke="#92400e" stroke-width="2" rx="3" />
              <line x1="12" y1="8" x2="67" y2="8" stroke="#92400e" stroke-width="2" />
              <rect x="-8" y="70" width="75" height="55" fill="#92400e" stroke="#78350f" stroke-width="2" rx="3" />
              <!-- Fragile Logo tape -->
              <rect x="15" y="85" width="30" height="14" fill="#fef08a" opacity="0.8" />
              <text x="30" y="95" font-size="7" font-weight="bold" fill="#000" text-anchor="middle">K3 LOG</text>
            </g>

            <!-- Danger Callout Pill -->
            <g transform="translate(-45, 10)">
              <rect x="0" y="0" width="130" height="24" rx="12" fill="#dc2626" />
              <text x="65" y="16" fill="#ffffff" font-family="'Poppins', sans-serif" font-weight="800" font-size="10" text-anchor="middle">⚠️ RAMBU TERTUTUP</text>
            </g>
          </g>

          <!-- Rudi Walking Carrying Boxes -->
          <g transform="translate(140, 115)">
            <!-- Head & Helmet -->
            <circle cx="50" cy="30" r="13" fill="#fcd34d" />
            <path d="M 35 20 C 35 6 65 6 65 20 Z" fill="#facc15" />
            <rect x="32" y="18" width="36" height="4" rx="2" fill="#eab308" />
            <!-- Face -->
            <circle cx="56" cy="30" r="2" fill="#0f172a" />
            <path d="M 52 36 Q 56 38 60 36" stroke="#0f172a" stroke-width="1.5" fill="none" />
            <!-- Body in Work Uniform -->
            <rect x="36" y="44" width="28" height="50" fill="#1e40af" />
            <rect x="36" y="44" width="28" height="24" fill="#ea580c" />
            <line x1="42" y1="44" x2="42" y2="68" stroke="#cbd5e1" stroke-width="2.5" />
            <line x1="58" y1="44" x2="58" y2="68" stroke="#cbd5e1" stroke-width="2.5" />
            <!-- Legs walking -->
            <path d="M 40 94 L 32 142 M 58 94 L 66 142" stroke="#1e3a8a" stroke-width="12" stroke-linecap="round" />
            <!-- Safety boots -->
            <rect x="24" y="140" width="16" height="10" rx="3" fill="#0f172a" />
            <rect x="62" y="140" width="16" height="10" rx="3" fill="#0f172a" />
            <!-- Arms carrying boxes in front -->
            <rect x="58" y="52" width="48" height="36" fill="#b45309" stroke="#78350f" stroke-width="2" rx="3" />
            <rect x="52" y="24" width="44" height="30" fill="#d97706" stroke="#92400e" stroke-width="2" rx="3" />
            <path d="M 46 60 Q 65 72 82 72" stroke="#1e40af" stroke-width="9" stroke-linecap="round" fill="none" />
          </g>

          <!-- Forklift Emerging from Cross Aisle -->
          <g transform="translate(480, 100)">
            <!-- Headlight Cone Effect -->
            <polygon points="40,95 -240,140 -240,60" fill="url(#headlightBeam)" />

            <!-- Forklift Body -->
            <rect x="70" y="50" width="130" height="60" rx="10" fill="#facc15" stroke="#ca8a04" stroke-width="3" />
            <!-- Counterweight rear -->
            <path d="M 180 50 Q 215 50 215 90 L 180 110 Z" fill="#eab308" />
            <!-- Roll cage cabin -->
            <rect x="100" y="-10" width="65" height="65" rx="5" fill="none" stroke="#0f172a" stroke-width="6" />
            <line x1="100" y1="20" x2="165" y2="20" stroke="#0f172a" stroke-width="4" />
            <!-- Overhead beacon flashing -->
            <ellipse cx="132" cy="-14" rx="8" ry="5" fill="#f97316" />
            <circle cx="132" cy="-14" r="16" fill="#f97316" opacity="0.3">
              <animate attributeName="r" values="8;18;8" dur="0.8s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.6;0.1;0.6" dur="0.8s" repeatCount="indefinite" />
            </circle>

            <!-- Operator in cabin -->
            <circle cx="125" cy="12" r="10" fill="#0f172a" />
            <rect x="118" y="22" width="18" height="24" fill="#0284c7" />

            <!-- Mast & Lift Rails -->
            <rect x="35" y="-35" width="12" height="145" fill="#334155" />
            <rect x="25" y="-35" width="12" height="145" fill="#1e293b" />
            <!-- Fork Carriage & Forks -->
            <rect x="5" y="45" width="30" height="18" fill="#475569" />
            <path d="M 5 62 L -35 62 L -35 70 L 15 70 Z" fill="#0f172a" />
            <!-- Big Wheels -->
            <circle cx="65" cy="115" r="22" fill="#0f172a" stroke="#475569" stroke-width="5" />
            <circle cx="185" cy="115" r="18" fill="#0f172a" stroke="#475569" stroke-width="4" />
            <!-- Sound Waves Indicator -->
            <path d="M -30 20 Q -45 30 -30 40" stroke="#facc15" stroke-width="3" fill="none" stroke-linecap="round">
              <animate attributeName="opacity" values="0.2;1;0.2" dur="0.6s" repeatCount="indefinite" />
            </path>
            <path d="M -40 10 Q -60 30 -40 50" stroke="#facc15" stroke-width="3" fill="none" stroke-linecap="round">
              <animate attributeName="opacity" values="0.1;0.8;0.1" dur="0.6s" repeatCount="indefinite" />
            </path>
          </g>
        </svg>
      `;
    } else if (key === "B") {
      return `
        <svg viewBox="0 0 760 320" width="100%" height="100%">
          <defs>
            <pattern id="hazardStripe" width="20" height="20" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <rect width="10" height="20" fill="#facc15" />
              <rect x="10" width="10" height="20" fill="#000000" />
            </pattern>
          </defs>

          <!-- Stormy Rainy Sky -->
          <rect x="0" y="0" width="760" height="160" fill="#1e293b" />
          <path d="M 80 40 Q 120 10 170 35 Q 220 15 280 40 Q 320 20 380 45 L 380 90 L 80 90 Z" fill="#334155" opacity="0.7" />
          <path d="M 340 30 Q 400 5 460 25 Q 520 10 580 35 Q 640 15 700 40 L 700 90 L 340 90 Z" fill="#334155" opacity="0.6" />

          <!-- Rain Streaks Animation -->
          <g stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="8,12" opacity="0.6">
            <line x1="50" y1="0" x2="30" y2="280">
              <animate attributeName="y1" values="-40;40" dur="0.5s" repeatCount="indefinite" />
              <animate attributeName="y2" values="240;320" dur="0.5s" repeatCount="indefinite" />
            </line>
            <line x1="180" y1="0" x2="160" y2="280">
              <animate attributeName="y1" values="-30;50" dur="0.6s" repeatCount="indefinite" />
              <animate attributeName="y2" values="250;330" dur="0.6s" repeatCount="indefinite" />
            </line>
            <line x1="320" y1="0" x2="300" y2="280">
              <animate attributeName="y1" values="-40;40" dur="0.45s" repeatCount="indefinite" />
              <animate attributeName="y2" values="240;320" dur="0.45s" repeatCount="indefinite" />
            </line>
            <line x1="500" y1="0" x2="480" y2="280">
              <animate attributeName="y1" values="-20;60" dur="0.55s" repeatCount="indefinite" />
              <animate attributeName="y2" values="260;340" dur="0.55s" repeatCount="indefinite" />
            </line>
            <line x1="660" y1="0" x2="640" y2="280">
              <animate attributeName="y1" values="-40;40" dur="0.5s" repeatCount="indefinite" />
              <animate attributeName="y2" values="240;320" dur="0.5s" repeatCount="indefinite" />
            </line>
          </g>

          <!-- Muddy Excavation Ground -->
          <rect x="0" y="150" width="760" height="170" fill="#451a03" />
          <path d="M 0 150 Q 140 145 280 155 Q 360 170 420 220 L 420 320 L 0 320 Z" fill="#78350f" />

          <!-- The Deep Trench Excavation Pit -->
          <polygon points="340,165 410,240 540,240 600,165" fill="#1c1917" stroke="#292524" stroke-width="3" />
          <text x="470" y="210" fill="#ef4444" font-family="'Poppins', sans-serif" font-weight="900" font-size="13" text-anchor="middle">LUBANG GALIAN PROYEK</text>
          <text x="470" y="226" fill="#fca5a5" font-size="10" text-anchor="middle">Kedalaman 3.5 Meter (Tanah Labil)</text>

          <!-- Water Puddles -->
          <ellipse cx="260" cy="180" rx="35" ry="8" fill="#3b82f6" opacity="0.4" />
          <ellipse cx="610" cy="185" rx="45" ry="9" fill="#3b82f6" opacity="0.4" />

          <!-- Snapped Warning Post & Torn Barrier Tape -->
          <g transform="translate(325, 150)">
            <!-- Snapped wooden stake lying down in mud -->
            <rect x="0" y="0" width="8" height="24" fill="#a16207" />
            <rect x="8" y="18" width="45" height="8" rx="2" transform="rotate(35 8 18)" fill="#78350f" stroke="#451a03" />
            <!-- Fallen warning sign face down in puddle -->
            <polygon points="25,30 45,55 5,55" fill="#eab308" stroke="#000" stroke-width="2" transform="rotate(45 25 40)" opacity="0.8" />
            <!-- Torn yellow caution tape dangling -->
            <path d="M 4 8 Q -40 15 -70 8 Q -100 0 -130 14" stroke="url(#hazardStripe)" stroke-width="8" fill="none" />
            <path d="M 38 48 Q 65 65 95 60" stroke="url(#hazardStripe)" stroke-width="7" fill="none" stroke-dasharray="20,10" />
            <!-- Danger Alert Callout -->
            <g transform="translate(-60, -85)">
              <rect x="0" y="0" width="150" height="24" rx="12" fill="#dc2626" />
              <text x="75" y="16" fill="#ffffff" font-family="'Poppins', sans-serif" font-weight="800" font-size="10" text-anchor="middle">⚠️ RAMBU HILANG / ROBOH</text>
            </g>
          </g>

          <!-- Sari Standing Anxiously with Toolbox on Left -->
          <g transform="translate(160, 85)">
            <!-- Head & Helmet -->
            <circle cx="50" cy="28" r="12" fill="#fed7aa" />
            <!-- Hair ponytail -->
            <path d="M 38 22 C 34 32 36 40 42 42" stroke="#78350f" stroke-width="5" fill="none" />
            <path d="M 38 18 C 38 6 64 6 64 18 Z" fill="#ffffff" />
            <rect x="35" y="16" width="32" height="4" rx="2" fill="#cbd5e1" />
            <!-- Face -->
            <circle cx="55" cy="28" r="2" fill="#0f172a" />
            <!-- Body in Work Uniform -->
            <rect x="38" y="40" width="24" height="48" fill="#0369a1" />
            <rect x="38" y="40" width="24" height="24" fill="#ea580c" />
            <line x1="43" y1="40" x2="43" y2="64" stroke="#ffffff" stroke-width="2" />
            <line x1="57" y1="40" x2="57" y2="64" stroke="#ffffff" stroke-width="2" />
            <!-- Legs in work boots -->
            <line x1="44" y1="88" x2="44" y2="132" stroke="#075985" stroke-width="10" stroke-linecap="round" />
            <line x1="56" y1="88" x2="56" y2="132" stroke="#075985" stroke-width="10" stroke-linecap="round" />
            <rect x="36" y="128" width="16" height="10" rx="3" fill="#451a03" />
            <rect x="52" y="128" width="16" height="10" rx="3" fill="#451a03" />
            <!-- Holding Red Metal Toolbox -->
            <path d="M 60 52 Q 74 65 74 80" stroke="#0369a1" stroke-width="7" stroke-linecap="round" fill="none" />
            <rect x="68" y="78" width="32" height="22" rx="3" fill="#dc2626" stroke="#991b1b" stroke-width="2" />
            <rect x="76" y="72" width="16" height="7" rx="2" fill="none" stroke="#0f172a" stroke-width="2" />
            <!-- Question bubble above Sari -->
            <g transform="translate(45, -30)">
              <rect x="0" y="0" width="80" height="22" rx="6" fill="#ffffff" filter="drop-shadow(0 2px 4px rgba(0,0,0,0.3))" />
              <text x="40" y="15" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">Lewat mana?</text>
            </g>
          </g>

          <!-- Destination on Right (Electrical/Pipe Rig) -->
          <g transform="translate(620, 110)">
            <rect x="10" y="0" width="8" height="60" fill="#94a3b8" />
            <rect x="35" y="0" width="8" height="60" fill="#94a3b8" />
            <rect x="0" y="15" width="55" height="10" fill="#64748b" />
            <rect x="5" y="55" width="45" height="25" rx="3" fill="#059669" />
            <text x="27" y="72" font-size="9" font-weight="bold" fill="#fff" text-anchor="middle">STASIUN 2</text>
          </g>
        </svg>
      `;
    } else if (key === "C") {
      return `
        <svg viewBox="0 0 760 320" width="100%" height="100%">
          <defs>
            <radialGradient id="alarmPulse" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="rgba(239, 68, 68, 0.55)" />
              <stop offset="100%" stop-color="rgba(239, 68, 68, 0)" />
            </radialGradient>
          </defs>

          <!-- Dark Factory Hallway with Emergency Lighting -->
          <rect x="0" y="0" width="760" height="320" fill="#111827" />
          <rect x="0" y="200" width="760" height="120" fill="#1f2937" />
          <line x1="0" y1="200" x2="760" y2="200" stroke="#374151" stroke-width="3" />

          <!-- Emergency Sirens Flashing Overhead -->
          <g transform="translate(180, 25)">
            <circle cx="20" cy="20" r="45" fill="url(#alarmPulse)">
              <animate attributeName="r" values="25;55;25" dur="0.7s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.8;0.2;0.8" dur="0.7s" repeatCount="indefinite" />
            </circle>
            <rect x="10" y="5" width="20" height="22" rx="6" fill="#dc2626" />
            <circle cx="20" cy="16" r="6" fill="#fef08a" />
          </g>

          <g transform="translate(560, 25)">
            <circle cx="20" cy="20" r="45" fill="url(#alarmPulse)">
              <animate attributeName="r" values="25;55;25" dur="0.7s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.8;0.2;0.8" dur="0.7s" repeatCount="indefinite" />
            </circle>
            <rect x="10" y="5" width="20" height="22" rx="6" fill="#dc2626" />
            <circle cx="20" cy="16" r="6" fill="#fef08a" />
          </g>

          <!-- Side Emergency Exit (Locked & Blocked) -->
          <g transform="translate(100, 50)">
            <!-- Green Exit Sign Above Door -->
            <rect x="0" y="0" width="130" height="36" rx="4" fill="#16a34a" stroke="#22c55e" stroke-width="2" />
            <foreignObject x="10" y="3" width="30" height="30">${GraphicAssets.getSignSVG("exit", 30)}</foreignObject>
            <text x="75" y="24" fill="#ffffff" font-family="'Poppins', sans-serif" font-weight="900" font-size="12" text-anchor="middle">PINTU KELUAR</text>

            <!-- Door Frame -->
            <rect x="10" y="44" width="110" height="165" fill="#374151" stroke="#4b5563" stroke-width="4" />
            <!-- Door Handle with Heavy Iron Padlock -->
            <rect x="100" y="115" width="8" height="24" rx="3" fill="#cbd5e1" />
            <rect x="94" y="125" width="20" height="20" rx="3" fill="#b91c1c" stroke="#7f1d1d" stroke-width="2" />
            <circle cx="104" cy="132" r="3" fill="#facc15" />

            <!-- Wooden Shipping Pallets Blocking the Exit Door -->
            <g transform="translate(18, 120)">
              <rect x="0" y="35" width="95" height="20" fill="#a16207" stroke="#78350f" stroke-width="2" />
              <rect x="5" y="55" width="15" height="12" fill="#78350f" />
              <rect x="40" y="55" width="15" height="12" fill="#78350f" />
              <rect x="75" y="55" width="15" height="12" fill="#78350f" />

              <rect x="8" y="10" width="95" height="20" fill="#ca8a04" stroke="#854d0e" stroke-width="2" />
              <rect x="13" y="30" width="15" height="10" fill="#854d0e" />
              <rect x="48" y="30" width="15" height="10" fill="#854d0e" />
              <rect x="83" y="30" width="15" height="10" fill="#854d0e" />

              <rect x="2" y="-12" width="105" height="18" fill="#d97706" stroke="#92400e" stroke-width="2" />
            </g>

            <!-- Danger Alert Callout -->
            <g transform="translate(-10, 215)">
              <rect x="0" y="0" width="150" height="24" rx="12" fill="#dc2626" />
              <text x="75" y="16" fill="#ffffff" font-family="'Poppins', sans-serif" font-weight="800" font-size="10" text-anchor="middle">🔒 TERKUNCI & TERHALANG</text>
            </g>
          </g>

          <!-- Confused Workers in Center -->
          <g transform="translate(340, 115)">
            <!-- Worker 1 -->
            <circle cx="40" cy="28" r="12" fill="#fcd34d" />
            <path d="M 28 18 C 28 6 52 6 52 18 Z" fill="#facc15" />
            <rect x="28" y="40" width="24" height="46" fill="#1e3a8a" />
            <rect x="28" y="40" width="24" height="22" fill="#ea580c" />
            <line x1="33" y1="86" x2="33" y2="128" stroke="#0f172a" stroke-width="9" stroke-linecap="round" />
            <line x1="47" y1="86" x2="47" y2="128" stroke="#0f172a" stroke-width="9" stroke-linecap="round" />
            <!-- Pointing arm at locked door -->
            <line x1="32" y1="52" x2="5" y2="52" stroke="#ea580c" stroke-width="6" stroke-linecap="round" />

            <!-- Worker 2 -->
            <circle cx="85" cy="30" r="11" fill="#fed7aa" />
            <path d="M 74 20 C 74 9 96 9 96 20 Z" fill="#ffffff" />
            <rect x="74" y="42" width="22" height="44" fill="#047857" />
            <rect x="74" y="42" width="22" height="20" fill="#ea580c" />
            <line x1="78" y1="86" x2="78" y2="128" stroke="#0f172a" stroke-width="8" stroke-linecap="round" />
            <line x1="92" y1="86" x2="92" y2="128" stroke="#0f172a" stroke-width="8" stroke-linecap="round" />

            <!-- Speech bubble -->
            <g transform="translate(10, -25)">
              <rect x="0" y="0" width="130" height="24" rx="8" fill="#ffffff" />
              <text x="65" y="16" font-size="10" font-weight="bold" fill="#dc2626" text-anchor="middle">Pintunya gembok mati!</text>
            </g>
          </g>

          <!-- Alternative Main Exit Visible on Far Right -->
          <g transform="translate(580, 80)">
            <rect x="0" y="10" width="140" height="150" fill="#1e3a8a" opacity="0.3" stroke="#3b82f6" stroke-width="2" stroke-dasharray="6,4" />
            <!-- Glowing Exit Sign -->
            <rect x="10" y="20" width="120" height="34" rx="4" fill="#16a34a" />
            <text x="70" y="42" fill="#ffffff" font-family="'Poppins', sans-serif" font-weight="900" font-size="10" text-anchor="middle">JALUR UTAMA ➔</text>
            <text x="70" y="90" fill="#60a5fa" font-size="11" font-weight="bold" text-anchor="middle">KORIDOR BEBAS</text>
            <text x="70" y="106" fill="#93c5fd" font-size="10" text-anchor="middle">PINTU BUKA PENUH</text>
          </g>
        </svg>
      `;
    }
    return "";
  },

  // Generates crisp ISO 7010 standard vector safety signs
  getSignSVG(type, size = 64) {
    switch (type) {
      // --- LARANGAN (PROHIBITION - RED CIRCLE WITH SLASH) ---
      case "no-smoking":
        return `
          <svg viewBox="0 0 100 100" width="${size}" height="${size}">
            <circle cx="50" cy="50" r="44" fill="#ffffff" stroke="#dc2626" stroke-width="9" />
            <!-- Cigarette Filter & Body -->
            <rect x="22" y="47" width="10" height="7" rx="1" fill="#f59e0b" />
            <line x1="32" y1="47" x2="32" y2="54" stroke="#ffffff" stroke-width="1" />
            <rect x="33" y="47" width="28" height="7" fill="#ffffff" stroke="#94a3b8" stroke-width="0.8" />
            <!-- Glowing Ember Tip -->
            <path d="M 61 47 L 65 47 Q 67 50.5 65 54 L 61 54 Z" fill="#ef4444" />
            <!-- Rising Smoke Trails -->
            <path d="M 66 45 Q 72 38 68 32 Q 74 26 71 22" stroke="#94a3b8" stroke-width="2.5" stroke-linecap="round" fill="none" />
            <path d="M 70 47 Q 76 42 74 36" stroke="#cbd5e1" stroke-width="2" stroke-linecap="round" fill="none" />
            <line x1="20" y1="20" x2="80" y2="80" stroke="#dc2626" stroke-width="9" stroke-linecap="round" />
          </svg>
        `;

      case "no-open-flame":
        return `
          <svg viewBox="0 0 100 100" width="${size}" height="${size}">
            <circle cx="50" cy="50" r="44" fill="#ffffff" stroke="#dc2626" stroke-width="9" />
            <rect x="26" y="58" width="34" height="6" rx="2" transform="rotate(-35 43 61)" fill="#b45309" />
            <circle cx="56" cy="45" r="5" fill="#ef4444" />
            <path d="M 56 44 C 54 36 60 30 60 22 C 64 28 68 35 66 43 C 65 48 59 49 56 44 Z" fill="#f97316" />
            <path d="M 58 42 C 57 37 60 34 60 29 C 62 33 64 37 63 42 Z" fill="#facc15" />
            <line x1="20" y1="20" x2="80" y2="80" stroke="#dc2626" stroke-width="9" stroke-linecap="round" />
          </svg>
        `;

      case "no-entry":
        return `
          <svg viewBox="0 0 100 100" width="${size}" height="${size}">
            <circle cx="50" cy="50" r="44" fill="#ffffff" stroke="#dc2626" stroke-width="9" />
            <!-- Door Frame & Open Door (ISO P006) -->
            <rect x="52" y="24" width="22" height="52" rx="2" fill="none" stroke="#0f172a" stroke-width="4.5" />
            <polygon points="52,24 52,76 38,70 38,30" fill="#e2e8f0" stroke="#0f172a" stroke-width="3" />
            <!-- Person Approaching Doorway -->
            <circle cx="34" cy="36" r="6" fill="#0f172a" />
            <path d="M 34 43 L 34 58 L 28 72 M 34 58 L 41 72 M 26 51 L 42 47" stroke="#0f172a" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" fill="none" />
            <line x1="20" y1="20" x2="80" y2="80" stroke="#dc2626" stroke-width="9" stroke-linecap="round" />
          </svg>
        `;

      case "no-touch":
        return `
          <svg viewBox="0 0 100 100" width="${size}" height="${size}">
            <circle cx="50" cy="50" r="44" fill="#ffffff" stroke="#dc2626" stroke-width="9" />
            <!-- Hand Silhouette (ISO P010) -->
            <path d="M 40 68 L 40 50 C 40 45 44 45 44 50 L 44 42 C 44 37 48 37 48 42 L 48 38 C 48 33 52 33 52 38 L 52 42 C 52 37 56 37 56 42 L 56 58 C 56 65 52 69 40 69 Z" fill="#0f172a" />
            <!-- Surface/Component Being Touched -->
            <line x1="30" y1="73" x2="70" y2="73" stroke="#0f172a" stroke-width="4.5" stroke-linecap="round" />
            <line x1="20" y1="20" x2="80" y2="80" stroke="#dc2626" stroke-width="9" stroke-linecap="round" />
          </svg>
        `;

      case "no-pedestrian":
        return `
          <svg viewBox="0 0 100 100" width="${size}" height="${size}">
            <circle cx="50" cy="50" r="44" fill="#ffffff" stroke="#dc2626" stroke-width="9" />
            <!-- Pedestrian Silhouette (ISO P004) -->
            <circle cx="50" cy="27" r="6.5" fill="#0f172a" />
            <path d="M 50 35 L 50 53 L 38 73 M 50 53 L 62 73" stroke="#0f172a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none" />
            <path d="M 37 45 L 50 41 L 63 49" stroke="#0f172a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none" />
            <line x1="20" y1="20" x2="80" y2="80" stroke="#dc2626" stroke-width="9" stroke-linecap="round" />
          </svg>
        `;

      case "no-eating":
        return `
          <svg viewBox="0 0 100 100" width="${size}" height="${size}">
            <circle cx="50" cy="50" r="44" fill="#ffffff" stroke="#dc2626" stroke-width="9" />
            <!-- Burger / Food (Left) -->
            <path d="M 26 49 C 26 40 44 40 44 49 Z" fill="#0f172a" />
            <rect x="25" y="51" width="20" height="3" rx="1.5" fill="#0f172a" />
            <path d="M 26 56 L 44 56 C 44 60 26 60 26 56 Z" fill="#0f172a" />
            <!-- Beverage Cup with Straw (Right) -->
            <path d="M 53 45 L 68 45 L 65 67 L 56 67 Z" fill="#0f172a" />
            <rect x="51" y="42" width="19" height="3" rx="1.5" fill="#0f172a" />
            <path d="M 60 42 L 63 30 L 70 28" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round" fill="none" />
            <line x1="20" y1="20" x2="80" y2="80" stroke="#dc2626" stroke-width="9" stroke-linecap="round" />
          </svg>
        `;

      case "prohibition":
        return `
          <svg viewBox="0 0 100 100" width="${size}" height="${size}">
            <circle cx="50" cy="50" r="44" fill="#ffffff" stroke="#dc2626" stroke-width="10" />
            <line x1="20" y1="20" x2="80" y2="80" stroke="#dc2626" stroke-width="10" stroke-linecap="round" />
          </svg>
        `;

      // --- PERINGATAN (WARNING - YELLOW TRIANGLE) ---
      case "electric":
        return `
          <svg viewBox="0 0 100 100" width="${size}" height="${size}">
            <polygon points="50,10 92,85 8,85" fill="#facc15" stroke="#000000" stroke-width="7" stroke-linejoin="round" />
            <polygon points="53,28 40,52 50,52 44,74 62,46 52,46" fill="#000000" />
          </svg>
        `;

      case "slippery":
        return `
          <svg viewBox="0 0 100 100" width="${size}" height="${size}">
            <polygon points="50,10 92,85 8,85" fill="#facc15" stroke="#000000" stroke-width="7" stroke-linejoin="round" />
            <circle cx="48" cy="32" r="5" fill="#000000" />
            <path d="M 52 40 L 40 54 L 30 52 M 40 54 L 54 62 L 66 58 M 54 62 L 50 76" stroke="#000000" stroke-width="4" stroke-linecap="round" fill="none" />
            <path d="M 30 76 Q 45 74 65 76" stroke="#000000" stroke-width="3" stroke-linecap="round" fill="none" />
          </svg>
        `;

      case "forklift":
        return `
          <svg viewBox="0 0 100 100" width="${size}" height="${size}">
            <polygon points="50,10 92,85 8,85" fill="#facc15" stroke="#000000" stroke-width="7" stroke-linejoin="round" />
            <rect x="30" y="52" width="24" height="16" fill="#000000" />
            <path d="M 40 40 L 50 40 L 54 52 L 40 52 Z" fill="#000000" />
            <circle cx="36" cy="70" r="5" fill="#000000" />
            <circle cx="48" cy="70" r="5" fill="#000000" />
            <line x1="58" y1="36" x2="58" y2="70" stroke="#000000" stroke-width="3" />
            <line x1="58" y1="68" x2="68" y2="68" stroke="#000000" stroke-width="3" />
          </svg>
        `;

      case "falling-objects":
        return `
          <svg viewBox="0 0 100 100" width="${size}" height="${size}">
            <polygon points="50,10 92,85 8,85" fill="#facc15" stroke="#000000" stroke-width="7" stroke-linejoin="round" />
            <path d="M 38 68 C 38 56 62 56 62 68 Z" fill="#000000" />
            <rect x="34" y="66" width="32" height="4" rx="1" fill="#000000" />
            <rect x="42" y="32" width="8" height="8" transform="rotate(20 46 36)" fill="#000000" />
            <rect x="56" y="40" width="7" height="7" transform="rotate(-15 59 43)" fill="#000000" />
          </svg>
        `;

      case "hot-surface":
        return `
          <svg viewBox="0 0 100 100" width="${size}" height="${size}">
            <polygon points="50,10 92,85 8,85" fill="#facc15" stroke="#000000" stroke-width="7" stroke-linejoin="round" />
            <rect x="30" y="68" width="40" height="5" rx="2" fill="#000000" />
            <path d="M 38 62 Q 34 52 42 42 Q 36 32 40 25" stroke="#000000" stroke-width="2.5" fill="none" stroke-linecap="round" />
            <path d="M 50 62 Q 46 52 54 42 Q 48 32 52 25" stroke="#000000" stroke-width="2.5" fill="none" stroke-linecap="round" />
            <path d="M 62 62 Q 58 52 66 42 Q 60 32 64 25" stroke="#000000" stroke-width="2.5" fill="none" stroke-linecap="round" />
          </svg>
        `;

      case "flammable":
        return `
          <svg viewBox="0 0 100 100" width="${size}" height="${size}">
            <polygon points="50,10 92,85 8,85" fill="#facc15" stroke="#000000" stroke-width="7" stroke-linejoin="round" />
            <path d="M 50 32 C 55 42 66 52 66 65 C 66 74 58 77 50 77 C 42 77 34 74 34 65 C 34 55 42 45 46 38 C 45 46 49 50 52 48 C 50 42 48 38 50 32 Z" fill="#000000" />
          </svg>
        `;

      case "warning":
        return `
          <svg viewBox="0 0 100 100" width="${size}" height="${size}">
            <polygon points="50,10 92,85 8,85" fill="#facc15" stroke="#000000" stroke-width="7" stroke-linejoin="round" />
            <line x1="50" y1="36" x2="50" y2="58" stroke="#000000" stroke-width="7" stroke-linecap="round" />
            <circle cx="50" cy="71" r="4.5" fill="#000000" />
          </svg>
        `;

      // --- WAJIB (MANDATORY - BLUE CIRCLE WITH WHITE SYMBOL) ---
      case "mandatory":
      case "ppe-helmet":
        return `
          <svg viewBox="0 0 100 100" width="${size}" height="${size}">
            <circle cx="50" cy="50" r="46" fill="#2563eb" />
            <path d="M 28 54 C 28 32 72 32 72 54 Z" fill="#ffffff" />
            <rect x="22" y="52" width="56" height="7" rx="2" fill="#ffffff" />
            <path d="M 34 58 L 50 70 L 66 58" stroke="#ffffff" stroke-width="2.5" fill="none" stroke-linecap="round" />
          </svg>
        `;

      case "ppe-goggles":
        return `
          <svg viewBox="0 0 100 100" width="${size}" height="${size}">
            <circle cx="50" cy="50" r="46" fill="#2563eb" />
            <rect x="25" y="42" width="22" height="18" rx="6" fill="#ffffff" />
            <rect x="53" y="42" width="22" height="18" rx="6" fill="#ffffff" />
            <rect x="44" y="47" width="12" height="5" fill="#ffffff" />
            <path d="M 25 48 L 16 48 M 75 48 L 84 48" stroke="#ffffff" stroke-width="3" stroke-linecap="round" />
          </svg>
        `;

      case "ppe-earmuff":
        return `
          <svg viewBox="0 0 100 100" width="${size}" height="${size}">
            <circle cx="50" cy="50" r="46" fill="#2563eb" />
            <path d="M 28 50 C 28 26 72 26 72 50" stroke="#ffffff" stroke-width="6" fill="none" stroke-linecap="round" />
            <rect x="22" y="46" width="12" height="22" rx="5" fill="#ffffff" />
            <rect x="66" y="46" width="12" height="22" rx="5" fill="#ffffff" />
          </svg>
        `;

      case "ppe-gloves":
        return `
          <svg viewBox="0 0 100 100" width="${size}" height="${size}">
            <circle cx="50" cy="50" r="46" fill="#2563eb" />
            <path d="M 38 68 L 38 52 C 38 48 42 48 42 52 L 42 45 C 42 41 46 41 46 45 L 46 42 C 46 38 50 38 50 42 L 50 45 C 50 42 54 42 54 45 L 54 60 C 54 65 48 68 38 68 Z" fill="#ffffff" />
            <rect x="36" y="67" width="18" height="6" fill="#ffffff" />
          </svg>
        `;

      case "ppe-shoes":
        return `
          <svg viewBox="0 0 100 100" width="${size}" height="${size}">
            <circle cx="50" cy="50" r="46" fill="#2563eb" />
            <path d="M 34 32 L 48 32 L 48 52 L 68 56 C 74 58 74 68 70 70 L 30 70 L 30 40 Z" fill="#ffffff" />
            <rect x="28" y="68" width="44" height="5" rx="1" fill="#93c5fd" />
          </svg>
        `;

      case "ppe-vest":
        return `
          <svg viewBox="0 0 100 100" width="${size}" height="${size}">
            <circle cx="50" cy="50" r="46" fill="#2563eb" />
            <path d="M 30 32 L 44 32 L 46 48 L 54 48 L 56 32 L 70 32 L 72 70 L 28 70 Z" fill="#ffffff" />
            <line x1="28" y1="56" x2="72" y2="56" stroke="#2563eb" stroke-width="3" />
          </svg>
        `;

      // --- INFORMASI & DARURAT (GREEN SQUARE) ---
      case "emergency":
      case "exit":
        return `
          <svg viewBox="0 0 100 100" width="${size}" height="${size}">
            <rect x="6" y="6" width="88" height="88" rx="8" fill="#16a34a" />
            <rect x="62" y="24" width="20" height="52" fill="#ffffff" />
            <circle cx="44" cy="30" r="4.5" fill="#ffffff" />
            <path d="M 44 37 L 44 52 L 34 68 M 44 52 L 52 68 M 36 44 L 54 44" stroke="#ffffff" stroke-width="4" stroke-linecap="round" fill="none" />
            <path d="M 16 50 L 30 50 M 24 43 L 31 50 L 24 57" stroke="#ffffff" stroke-width="4" stroke-linecap="round" fill="none" />
          </svg>
        `;

      case "assembly":
        return `
          <svg viewBox="0 0 100 100" width="${size}" height="${size}">
            <rect x="6" y="6" width="88" height="88" rx="8" fill="#16a34a" />
            <path d="M 22 22 L 34 34 M 25 34 L 34 34 L 34 25" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round" fill="none" />
            <path d="M 78 22 L 66 34 M 66 25 L 66 34 L 75 34" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round" fill="none" />
            <path d="M 22 78 L 34 66 M 34 75 L 34 66 L 25 66" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round" fill="none" />
            <path d="M 78 78 L 66 66 M 75 66 L 66 66 L 66 75" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round" fill="none" />
            <circle cx="50" cy="44" r="5" fill="#ffffff" />
            <path d="M 44 52 L 56 52 L 56 65 L 44 65 Z" fill="#ffffff" />
          </svg>
        `;

      case "firstaid":
        return `
          <svg viewBox="0 0 100 100" width="${size}" height="${size}">
            <rect x="6" y="6" width="88" height="88" rx="8" fill="#16a34a" />
            <rect x="42" y="24" width="16" height="52" rx="2" fill="#ffffff" />
            <rect x="24" y="42" width="52" height="16" rx="2" fill="#ffffff" />
          </svg>
        `;

      case "eyewash":
        return `
          <svg viewBox="0 0 100 100" width="${size}" height="${size}">
            <rect x="6" y="6" width="88" height="88" rx="8" fill="#16a34a" />
            <path d="M 28 50 Q 50 32 72 50 Q 50 68 28 50 Z" stroke="#ffffff" stroke-width="4" fill="none" />
            <circle cx="50" cy="50" r="7" fill="#ffffff" />
            <path d="M 34 32 Q 40 40 44 44 M 66 32 Q 60 40 56 44" stroke="#ffffff" stroke-width="3" stroke-linecap="round" fill="none" />
          </svg>
        `;

      // --- PEMADAM KEBAKARAN (RED SQUARE) ---
      case "fire":
      case "extinguisher":
        return `
          <svg viewBox="0 0 100 100" width="${size}" height="${size}">
            <rect x="6" y="6" width="88" height="88" rx="8" fill="#dc2626" />
            <rect x="42" y="38" width="16" height="38" rx="4" fill="#ffffff" />
            <rect x="46" y="30" width="8" height="8" fill="#ffffff" />
            <line x1="42" y1="30" x2="58" y2="30" stroke="#ffffff" stroke-width="4" />
            <path d="M 54 32 Q 66 36 64 54 L 64 68" stroke="#ffffff" stroke-width="3" fill="none" stroke-linecap="round" />
          </svg>
        `;

      case "alarm-bell":
        return `
          <svg viewBox="0 0 100 100" width="${size}" height="${size}">
            <rect x="6" y="6" width="88" height="88" rx="8" fill="#dc2626" />
            <circle cx="50" cy="50" r="26" fill="#ffffff" />
            <circle cx="50" cy="50" r="16" fill="#dc2626" />
            <circle cx="50" cy="50" r="6" fill="#ffffff" />
          </svg>
        `;

      default:
        return `
          <svg viewBox="0 0 100 100" width="${size}" height="${size}">
            <rect x="6" y="6" width="88" height="88" rx="8" fill="#64748b" />
            <text x="50" y="58" text-anchor="middle" font-size="28" fill="#ffffff" font-family="'Poppins', sans-serif" font-weight="bold">K3</text>
          </svg>
        `;
    }
  }
};

window.GraphicAssets = GraphicAssets;
