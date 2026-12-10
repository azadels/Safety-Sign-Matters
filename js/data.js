/**
 * Safety Sign Matters - Structured Educational Data & Storyboard Content
 * Aligned with the interactive learning storyboard (Imbar dkk., 2021 / GBIM & JM)
 */

const APP_DATA = {
  meta: {
    title: "Safety Sign Matters",
    subtitle: "Pelatihan Identifikasi Rambu dan Pengambilan Keputusan Keselamatan bagi Pekerja Lapangan dan Industri",
    program: "Program Studi S1 Teknologi Pendidikan · Fakultas Ilmu Pendidikan · Universitas Negeri Jakarta",
    year: "2026",
    classInfo: "Kelas C 2024 · Tim 8",
    authors: [
      { name: "Azadel Aristo Azariah P", nim: "1101624050", role: "Project Manager" },
      { name: "Hafiz Sastera Wiguna", nim: "1101624074", role: "Desainer Instruksional" },
      { name: "Lintang Kumala Dewi", nim: "1101624055", role: "Pengembang MPI & Ilustrasi" }
    ],
    lecturers: [
      "Kunto Imbar Nursetyo, S.Pd., M.Pd.",
      "Resti Utami, M.Pd."
    ]
  },

  // Color & category principles
  signCategories: {
    larangan: {
      name: "Larangan",
      colorName: "Merah",
      hex: "#dc2626",
      shape: "Lingkaran dengan garis diagonal coret",
      symbolColor: "Simbol hitam di tengah latar putih",
      meaning: "Stop! Jangan dilakukan sama sekali, walau cuma sebentar.",
      keyword: "Merah = Jangan",
      iso: "ISO 7010 P-series"
    },
    peringatan: {
      name: "Peringatan",
      colorName: "Kuning",
      hex: "#d97706",
      shape: "Segitiga",
      symbolColor: "Tepi hitam, simbol hitam di latar kuning",
      meaning: "Awas, ada bahaya di depan! Pelankan langkah dan cek sekitar.",
      keyword: "Kuning = Hati-hati",
      iso: "ISO 7010 W-series"
    },
    wajib: {
      name: "Wajib",
      colorName: "Biru",
      hex: "#2563eb",
      shape: "Lingkaran",
      symbolColor: "Simbol putih di latar biru",
      meaning: "Syarat masuk area: APD harus terpasang sebelum mulai kerja.",
      keyword: "Biru = Wajib",
      iso: "ISO 7010 M-series"
    },
    darurat: {
      name: "Informasi & Darurat",
      colorName: "Hijau",
      hex: "#16a34a",
      shape: "Persegi / Persegi panjang",
      symbolColor: "Simbol putih di latar hijau",
      meaning: "Penunjuk jalan selamat: pintu keluar, titik kumpul, & kotak P3K.",
      keyword: "Hijau = Selamat",
      iso: "ISO 7010 E-series"
    },
    pemadam: {
      name: "Peralatan Pemadam Kebakaran",
      colorName: "Merah Persegi",
      hex: "#b91c1c",
      shape: "Persegi / Persegi panjang",
      symbolColor: "Simbol putih di latar merah",
      meaning: "Lokasi alat pemadam api (APAR, hidran, tombol alarm kebakaran).",
      keyword: "Merah Persegi = Pemadam",
      iso: "ISO 7010 F-series"
    }
  },

  // S02: Denah Inspeksi 7 Zones (Industrial Plant Floorplan)
  zones: [
    {
      id: 1,
      code: "1. GERBANG",
      title: "1. GERBANG",
      sub: "Pos Masuk · Kode Warna & Bentuk",
      areaTag: "POS SEKURITI & AKSES",
      color: "#c2410c",
      bgTint: "#ffedd5",
      startScene: "S04",
      tooltip: "Mulai dari sini! Kenali arti 4 warna dasar rambu sebelum masuk area pabrik.",
      fieldTip: "Hafalkan kode warna (Merah, Kuning, Biru, Hijau) biar langsung paham tanpa baca tulisan panjang.",
      targetCompetency: "Dasar Rambu"
    },
    {
      id: 2,
      code: "2. LARANGAN",
      title: "2. LARANGAN",
      sub: "Area Tangki & B3 · Merah Coret",
      areaTag: "AREA TANGKI & B3",
      color: "#dc2626",
      bgTint: "#fee2e2",
      startScene: "S07",
      tooltip: "Aturan keras di area mudah terbakar & tegangan tinggi. Nggak ada istilah 'cuma sebentar'.",
      fieldTip: "Uap thinner atau gas tidak terlihat mata—satu percikan api dari rokok bisa langsung menyambar!",
      targetCompetency: "Zona Merah"
    },
    {
      id: 3,
      code: "3. PERINGATAN",
      title: "3. PERINGATAN",
      sub: "Gudang & Forklift · Kuning Segitiga",
      areaTag: "GUDANG & LOGISTIK",
      color: "#d97706",
      bgTint: "#fef3c7",
      startScene: "S09",
      tooltip: "Kenali titik rawan di gudang: blindspot forklift, lantai oli licin, sampai pipa panas.",
      fieldTip: "Di pertigaan lorong gudang, berhenti sebentar dan kontak mata sama operator forklift sebelum nyebrang.",
      targetCompetency: "Zona Kuning"
    },
    {
      id: 4,
      code: "4. WAJIB",
      title: "4. WAJIB",
      sub: "Area Produksi · APD & Biru Lingkaran",
      areaTag: "AREA PRODUKSI & MESIN",
      color: "#2563eb",
      bgTint: "#dbeafe",
      startScene: "S11",
      tooltip: "Cek APD wajib sebelum pegang mesin: helm, kacamata gerinda, ear plug, sarung tangan, sepatu safety.",
      fieldTip: "Bising ruang kompresor (>85 dB) merusak pendengaran pelan-pelan dan tidak bisa disembuhkan.",
      targetCompetency: "Zona Biru"
    },
    {
      id: 5,
      code: "5. INFORMASI & DARURAT",
      title: "5. INFORMASI & DARURAT",
      sub: "Koridor Selamat · Jalur Evakuasi & APAR",
      areaTag: "KORIDOR EVAKUASI",
      color: "#16a34a",
      bgTint: "#dcfce7",
      startScene: "S13",
      tooltip: "Posisi pintu darurat, titik kumpul, P3K, dan cara cepat pakai APAR (T-A-T-A).",
      fieldTip: "Jangan pernah tumpuk palet di depan pintu keluar darurat atau di depan kotak APAR!",
      targetCompetency: "Evakuasi & APAR"
    },
    {
      id: 6,
      code: "6. KEPUTUSAN",
      title: "6. KEPUTUSAN",
      sub: "Ruang Kontrol · Simulasi Kasus Lapangan",
      areaTag: "SIMULASI KASUS",
      color: "#9333ea",
      bgTint: "#f3e8ff",
      startScene: "S16",
      tooltip: "Uji sikap kerja: gimana kalau rambu pudar, ketutup terpal, atau bertentangan sama perintah?",
      fieldTip: "Kalau rambu rusak atau aturan tabrakan, jangan nebak-nebak—tunda kerja & lapor pengawas K3.",
      targetCompetency: "Studi Kasus"
    },
    {
      id: 7,
      code: "7. MISI AKHIR",
      title: "7. MISI AKHIR",
      sub: "Kantor K3 · Kuis & Checklist Lapangan",
      areaTag: "KANTOR K3",
      color: "#475569",
      bgTint: "#e2e8f0",
      startScene: "S21",
      tooltip: "Pembuktian akhir: 10 soal situasi lapangan, rangkuman saku, & checklist inspeksi harian.",
      fieldTip: "Selesaikan kuis lapangan di Kantor K3 untuk dapat rekap kesiapan kerja aman.",
      targetCompetency: "Uji Lapangan"
    }
  ],

  // S06: Zona 1 Memory Game (6 pairs = 12 cards)
  memoryPairs: [
    {
      id: 1,
      type: "sign",
      category: "larangan",
      label: "Lingkaran Merah Coret",
      iconType: "prohibition",
      matchId: "m1"
    },
    {
      id: 2,
      type: "text",
      category: "larangan",
      label: "LARANGAN\nJangan lakukan!",
      matchId: "m1"
    },
    {
      id: 3,
      type: "sign",
      category: "peringatan",
      label: "Segitiga Kuning",
      iconType: "warning",
      matchId: "m2"
    },
    {
      id: 4,
      type: "text",
      category: "peringatan",
      label: "PERINGATAN\nAda bahaya, hati-hati",
      matchId: "m2"
    },
    {
      id: 5,
      type: "sign",
      category: "wajib",
      label: "Lingkaran Biru",
      iconType: "mandatory",
      matchId: "m3"
    },
    {
      id: 6,
      type: "text",
      category: "wajib",
      label: "WAJIB\nHarus dilakukan/dipakai",
      matchId: "m3"
    },
    {
      id: 7,
      type: "sign",
      category: "darurat",
      label: "Persegi Hijau",
      iconType: "emergency",
      matchId: "m4"
    },
    {
      id: 8,
      type: "text",
      category: "darurat",
      label: "INFORMASI / DARURAT\nKondisi aman & P3K",
      matchId: "m4"
    },
    {
      id: 9,
      type: "sign",
      category: "pemadam",
      label: "Persegi Merah",
      iconType: "fire",
      matchId: "m5"
    },
    {
      id: 10,
      type: "text",
      category: "pemadam",
      label: "PERALATAN PEMADAM\nAPAR, hidran, alarm",
      matchId: "m5"
    },
    {
      id: 11,
      type: "sign",
      category: "darurat",
      label: "Panah Pintu Keluar Hijau",
      iconType: "exit",
      matchId: "m6"
    },
    {
      id: 12,
      type: "text",
      category: "darurat",
      label: "JALUR EVAKUASI\nArah keluar darurat",
      matchId: "m6"
    }
  ],

  // S07: Zona 2 - Rambu Larangan Dialog Cards (6 cards)
  prohibitionCards: [
    {
      id: 1,
      signName: "Dilarang Merokok",
      isoCode: "ISO 7010 P002",
      icon: "no-smoking",
      frontHint: "Rambu apa ini?",
      backTitle: "DILARANG MEROKOK",
      location: "Gudang cat, thinner, dan bahan kimia mudah terbakar.",
      correctAction: "Jangan menyalakan rokok dan jangan bawa rokok menyala, walau hanya sebentar.",
      hazardNote: "Puntung rokok kecil dapat memicu ledakan uap thinner seketika."
    },
    {
      id: 2,
      signName: "Dilarang Menyalakan Api Terbuka",
      isoCode: "ISO 7010 P003",
      icon: "no-open-flame",
      frontHint: "Rambu apa ini?",
      backTitle: "DILARANG MENYALAKAN API TERBUKA",
      location: "Area tangki bahan bakar dan penyimpanan zat mudah terbakar.",
      correctAction: "Dilarang menyalakan korek api, lilin, pemantik, atau pekerjaan las tanpa izin kerja panas.",
      hazardNote: "Sumber panas terbuka langsung membakar gas yang terakumulasi di udara."
    },
    {
      id: 3,
      signName: "Dilarang Masuk bagi yang Tidak Berkepentingan",
      isoCode: "ISO 7010 P006",
      icon: "no-entry",
      frontHint: "Rambu apa ini?",
      backTitle: "DILARANG MASUK (NON-AUTHORIZED)",
      location: "Ruang panel tegangan tinggi, ruang mesin kompresor, laboratorium khusus.",
      correctAction: "Hanya personel berkualifikasi dan berizin yang boleh masuk.",
      hazardNote: "Mencegah paparan tegangan mematikan dan tersentuh komponen berputar."
    },
    {
      id: 4,
      signName: "Dilarang Menyentuh",
      isoCode: "ISO 7010 P010",
      icon: "no-touch",
      frontHint: "Rambu apa ini?",
      backTitle: "DILARANG MENYENTUH",
      location: "Panel kontrol mesin sedang perbaikan, permukaan panas, kabel terbuka.",
      correctAction: "Jangan sentuh tombol, tuas, pipa, atau komponen bersangkutan.",
      hazardNote: "Dapat memicu mesin bergerak tak terkontrol atau tersengat arus bocor."
    },
    {
      id: 5,
      signName: "Dilarang Lewat bagi Pejalan Kaki",
      isoCode: "ISO 7010 P004",
      icon: "no-pedestrian",
      frontHint: "Rambu apa ini?",
      backTitle: "DILARANG LEWAT PEJALAN KAKI",
      location: "Jalur manuver alat berat, lorong utama forklift, loading dock sibuk.",
      correctAction: "Gunakan jalur pejalan kaki bertanda hijau di samping, jangan melintas di jalur forklift.",
      hazardNote: "Forklift memiliki titik buta (blindspot) besar saat membawa muatan tinggi."
    },
    {
      id: 6,
      signName: "Dilarang Makan dan Minum",
      isoCode: "ISO 7010 P022",
      icon: "no-eating",
      frontHint: "Rambu apa ini?",
      backTitle: "DILARANG MAKAN & MINUM",
      location: "Area penyimpanan bahan kimia, ruang pestisida, area bengkel berdebu logam.",
      correctAction: "Makan dan minum hanya di kantin atau ruang istirahat yang bersih.",
      hazardNote: "Zat kimia beracun atau partikel timbal dapat tertelan melalui makanan/minuman."
    }
  ],

  // S08: Zona 2 - Latihan 2 Drag & Drop (5 signs to 5 target locations)
  dragDropLocations: [
    {
      id: "loc1",
      locNumber: 1,
      name: "Gudang Cat & Thinner",
      locBadge: "Bahan Mudah Terbakar",
      locIcon: "fa-spray-can",
      desc: "Menyimpan drum thinner dan zat pelarut mudah menguap. Uap pekat di udara sangat rentan meledak tersulut bara atau pemantik.",
      expectedSign: "Dilarang Merokok",
      signId: "sign_smoke",
      icon: "no-smoking",
      isoCode: "ISO P002",
      signLabel: "Dilarang Merokok",
      explanation: "Dilarang menyalakan atau membawa rokok berbara karena uap pelarut thinner dapat seketika tersambar."
    },
    {
      id: "loc2",
      locNumber: 2,
      name: "Ruang Panel Listrik Utama",
      locBadge: "Tegangan Tinggi 380V",
      locIcon: "fa-bolt",
      desc: "Instalasi transmisi daya tinggi 380V. Sangat berisiko sengatan fatal bagi pekerja awam yang tidak memiliki otorisasi & APD khusus.",
      expectedSign: "Dilarang Masuk Tanpa Izin",
      signId: "sign_entry",
      icon: "no-entry",
      isoCode: "ISO P006",
      signLabel: "Dilarang Masuk Tanpa Izin",
      explanation: "Pintu instalasi tegangan tinggi tertutup rapat untuk mencegah masuknya pihak non-teknisi yang tidak berkepentingan."
    },
    {
      id: "loc3",
      locNumber: 3,
      name: "Jalur Lintasan Forklift",
      locBadge: "Logistik & Muatan Berat",
      locIcon: "fa-truck-ramp-box",
      desc: "Area perlintasan aktif armada forklift pengangkut palet material berat dengan titik buta (blindspot) kemudi yang luas.",
      expectedSign: "Dilarang Lewat Pejalan Kaki",
      signId: "sign_pedestrian",
      icon: "no-pedestrian",
      isoCode: "ISO P004",
      signLabel: "Dilarang Lewat Pejalan Kaki",
      explanation: "Pejalan kaki dilarang menggunakan jalur forklift untuk menghindari risiko fatal tertabrak alat berat."
    },
    {
      id: "loc4",
      locNumber: 4,
      name: "Panel Mesin Sedang Diperbaiki",
      locBadge: "Lockout / Tagout (LOTO)",
      locIcon: "fa-gears",
      desc: "Teknisi sedang melakukan servis pemeliharaan di dalam mesin. Mengoperasikan atau menyentuh panel dapat memutar motor secara mendadak.",
      expectedSign: "Dilarang Menyentuh",
      signId: "sign_touch",
      icon: "no-touch",
      isoCode: "ISO P010",
      signLabel: "Dilarang Menyentuh / Mengoperasikan",
      explanation: "Dilarang menyentuh atau memutar tuas sakelar yang sedang dalam pemeliharaan mekanik."
    },
    {
      id: "loc5",
      locNumber: 5,
      name: "Area Penyimpanan Kimia",
      locBadge: "Zat Toksik & Korosif",
      locIcon: "fa-flask-vial",
      desc: "Menyimpan bahan kimia reaktif dan beracun. Debu dan uap zat berbahaya dapat mengontaminasi konsumsi makanan/minuman.",
      expectedSign: "Dilarang Makan dan Minum",
      signId: "sign_eating",
      icon: "no-eating",
      isoCode: "ISO P022",
      signLabel: "Dilarang Makan dan Minum",
      explanation: "Dilarang membawa makanan atau minuman ke zona bahan kimia demi mencegah racun tertelan ke dalam tubuh."
    }
  ],

  // S09: Zona 3 - Rambu Peringatan (6 warehouse danger points)
  warningHotspots: [
    {
      id: 1,
      title: "Awas Tegangan Listrik",
      x: 32,
      y: 35,
      icon: "electric",
      hazard: "Bahaya sengatan arus listrik tegangan tinggi.",
      safeAction: "Jangan sentuh panel atau kabel terbuka. Pastikan hanya teknisi listrik bersertifikat yang menangani perbaikan dan selalu patuhi prosedur LOTO."
    },
    {
      id: 2,
      title: "Awas Lantai Licin",
      x: 52,
      y: 78,
      icon: "slippery",
      hazard: "Bahaya terpeleset akibat tumpahan oli, air, atau cairan pembersih.",
      safeAction: "Perlambat langkah, jangan berlari, pakai sepatu keselamatan anti-slip, dan segera laporkan agar dipasang barikade serta dibersihkan."
    },
    {
      id: 3,
      title: "Awas Forklift / Kendaraan Industri",
      x: 22,
      y: 62,
      icon: "forklift",
      hazard: "Bahaya tertabrak, terjepit muatan, atau tersenggol manuver forklift.",
      safeAction: "Berhenti sebelum persimpangan lorong, lakukan kontak mata dengan operator forklift, pastikan forklift berhenti sebelum Anda melintas."
    },
    {
      id: 4,
      title: "Awas Benda Jatuh dari Atas",
      x: 48,
      y: 22,
      icon: "falling-objects",
      hazard: "Bahaya tertimpa material yang jatuh dari rak tinggi atau scaffolding.",
      safeAction: "Wajib kenakan helm pengaman (safety helmet), jangan melintas tepat di bawah pengangkatan barang crane/forklift."
    },
    {
      id: 5,
      title: "Awas Permukaan Panas",
      x: 68,
      y: 38,
      icon: "hot-surface",
      hazard: "Bahaya luka bakar akibat pipa uap, boiler, atau knalpot mesin operasional.",
      safeAction: "Jaga jarak aman, jangan bersandar pada pipa tanpa insulasi, dan gunakan sarung tangan tahan panas bila harus bekerja di dekatnya."
    },
    {
      id: 6,
      title: "Awas Bahan Mudah Terbakar",
      x: 82,
      y: 54,
      icon: "flammable",
      hazard: "Bahaya kebakaran cepat atau ledakan dari uap zat kimia / cairan bakar.",
      safeAction: "Jauhkan sumber percikan dan api, pastikan ventilasi udara memadai, dan ketahui letak APAR terdekat."
    }
  ],

  // S10: Zona 3 - Latihan 3 (5 Single Choice Questions)
  warningQuiz: [
    {
      id: 1,
      question: "Rambu segitiga kuning bergambar kilatan petir. Apa artinya?",
      icon: "electric",
      options: [
        { text: "Boleh masuk asalkan mengenakan APD lengkap", correct: false },
        { text: "Awas, ada bahaya sengatan listrik tegangan tinggi", correct: true },
        { text: "Wajib memakai sarung tangan kain biasa", correct: false }
      ],
      explanation: "Segitiga kuning = peringatan bahaya. Simbol petir menunjukkan bahaya sengatan listrik. Jangan sentuh dan ikuti prosedur K3."
    },
    {
      id: 2,
      question: "Anda melihat rambu 'Awas Lantai Licin' di lorong yang basah. Apa tindakan awal yang paling tepat?",
      icon: "slippery",
      options: [
        { text: "Berlari secepat mungkin agar segera keluar dari area licin", correct: false },
        { text: "Mengabaikannya karena sudah memakai sepatu keselamatan biasa", correct: false },
        { text: "Berjalan perlahan, ekstra waspada, dan melapor agar area segera dibersihkan", correct: true }
      ],
      explanation: "Langkah aman saat melihat rambu kuning adalah memperlambat langkah, mengamati pijakan, dan melapor agar tidak membahayakan orang lain."
    },
    {
      id: 3,
      question: "Anda tiba di pertigaan lorong gudang dengan rambu 'Awas Forklift'. Apa yang harus dilakukan?",
      icon: "forklift",
      options: [
        { text: "Berhenti sejenak, menoleh ke kiri dan kanan, lalu menyeberang saat aman", correct: true },
        { text: "Menyeberang sambil mengecek pesan di ponsel karena merasa sudah terbiasa", correct: false },
        { text: "Menunggu hingga rambu dilepas oleh mandor", correct: false }
      ],
      explanation: "Kecelakaan forklift sering terjadi akibat kebiasaan lengah. Selalu berhenti, tengok kiri-kanan, dan buat kontak mata dengan operator sebelum melintas."
    },
    {
      id: 4,
      question: "Rambu 'Awas Benda Jatuh' dipasang di area bawah pemasangan atap gudang. Sikap yang paling tepat?",
      icon: "falling-objects",
      options: [
        { text: "Berdiri tepat di bawah pekerjaan agar mudah membantu pekerja di atas", correct: false },
        { text: "Melepas helm kerja agar kepala terasa lebih sejuk dan nyaman", correct: false },
        { text: "Menghindari area di bawah beban kerja dan memastikan helm terpasang erat", correct: true }
      ],
      explanation: "Jangan pernah berada di bawah area pengangkatan muatan. Helm melindungi kepala dari serpihan baut atau alat yang terjatuh."
    },
    {
      id: 5,
      question: "Apa perbedaan paling mendasar antara rambu peringatan kuning dengan rambu larangan merah?",
      icon: "warning",
      options: [
        { text: "Rambu kuning melarang perbuatan, sedangkan rambu merah memperingatkan bahaya", correct: false },
        { text: "Rambu kuning mengingatkan adanya bahaya (waspada), rambu merah (lingkaran coret) melarang perbuatan", correct: true },
        { text: "Keduanya memiliki arti yang persis sama tanpa perbedaan", correct: false }
      ],
      explanation: "Rambu kuning = 'Hati-hati, waspadai bahaya di sekitar Anda'. Rambu merah coret = 'Jangan lakukan perbuatan ini sama sekali'."
    }
  ],

  // S11: Zona 4 - Accordion APD (6 PPE Items)
  ppeItems: [
    {
      id: 1,
      name: "Helm Pengaman (Safety Helmet)",
      icon: "ppe-helmet",
      iso: "ISO 7010 M014",
      function: "Melindungi kepala dari benturan, kejatuhan material keras, dan serpihan tajam dari atas.",
      usage: "Wajib dipakai di area konstruksi, area gudang rak tinggi, pemeliharaan mesin, dan bongkar muat.",
      pakBimaNote: "Pak Bima selalu memakainya dengan tali dagu terpasang rapi!"
    },
    {
      id: 2,
      name: "Kacamata Pengaman (Safety Goggles)",
      icon: "ppe-goggles",
      iso: "ISO 7010 M004",
      function: "Melindungi mata dari percikan serpihan logam, debu gerinda, dan cipratan zat kimia berbahaya.",
      usage: "Wajib saat menggerinda besi, memotong logam, mengelas, atau menangani cairan kimia korosif.",
      pakBimaNote: "Mata tidak memiliki suku cadang; pastikan lensa jernih dan pas di wajah."
    },
    {
      id: 3,
      name: "Pelindung Telinga (Ear Plug / Muff)",
      icon: "ppe-earmuff",
      iso: "ISO 7010 M003",
      function: "Mengurangi intensitas suara bising agar tidak merusak gendang telinga dan saraf pendengaran.",
      usage: "Wajib digunakan di ruang kompresor, bengkel tempa, area genset, dan mesin bising (>85 dB).",
      pakBimaNote: "Kerusakan pendengaran akibat bising terjadi perlahan dan tidak bisa disembuhkan!"
    },
    {
      id: 4,
      name: "Sarung Tangan Kerja (Safety Gloves)",
      icon: "ppe-gloves",
      iso: "ISO 7010 M005",
      function: "Melindungi tangan dari goresan benda tajam, panas permukaan, dan paparan iritasi bahan kimia.",
      usage: "Gunakan sarung kulit untuk mengangkat besi tajam, sarung tahan panas untuk las, dan nitril untuk kimia.",
      pakBimaNote: "Pilih jenis sarung tangan yang tepat sesuai risiko bahaya yang dihadapi."
    },
    {
      id: 5,
      name: "Sepatu Keselamatan (Safety Shoes)",
      icon: "ppe-shoes",
      iso: "ISO 7010 M008",
      function: "Melindungi kaki dari tusukan paku berkarat, benturan benda berat (ujung besi/steel toe), dan anti-tergelincir.",
      usage: "Wajib dipakai di seluruh area lapangan pabrik, bengkel, dan lokasi proyek.",
      pakBimaNote: "Sol baja mencegah paku menembus telapak kaki pekerja."
    },
    {
      id: 6,
      name: "Rompi Reflektif (High-Vis Vest)",
      icon: "ppe-vest",
      iso: "ISO 7010 M015",
      function: "Meningkatkan visibilitas pekerja agar mudah terlihat oleh operator forklift dan pengemudi truk di malam atau kondisi minim cahaya.",
      usage: "Wajib di area lalu lintas alat berat, pergudangan aktif, pekerjaan malam hari, dan konstruksi jalan.",
      pakBimaNote: "Pita reflektif memantulkan cahaya lampu kendaraan dari jarak jauh."
    }
  ],

  // S12: Zona 4 - Latihan 4 Drag the Words (6 sentences + 7 bank words with 1 distractor)
  dragWordsExercise: {
    sentences: [
      { id: 1, text: "Ada benda jatuh dari atas → wajib pakai", blank: "helm pengaman" },
      { id: 2, text: "Bekerja di dekat mesin yang sangat bising → wajib pakai", blank: "pelindung telinga" },
      { id: 3, text: "Menggerinda besi dan serpihan beterbangan → wajib pakai", blank: "kacamata pengaman" },
      { id: 4, text: "Mengangkat plat besi tajam dan berkarat → wajib pakai", blank: "sarung tangan" },
      { id: 5, text: "Berjalan di area banyak paku dan beban berat → wajib pakai", blank: "sepatu keselamatan" },
      { id: 6, text: "Bekerja dekat lalu lintas kendaraan malam hari → wajib pakai", blank: "rompi reflektif" }
    ],
    wordBank: [
      "helm pengaman",
      "pelindung telinga",
      "kacamata pengaman",
      "sarung tangan",
      "sepatu keselamatan",
      "rompi reflektif",
      "topi kain" // distractor
    ]
  },

  // S13: Zona 5 - Informasi & Darurat Hotspots (Floorplan)
  emergencyHotspots: [
    {
      id: 1,
      title: "Jalur Evakuasi & Pintu Keluar Darurat",
      x: 65,
      y: 65,
      color: "green",
      icon: "exit",
      desc: "Rambu hijau dengan panah arah menunjukkan rute tercepat dan teraman menuju pintu keluar saat kondisi darurat. Jaga jalur ini tetap bebas dari tumpukan barang."
    },
    {
      id: 2,
      title: "Titik Kumpul (Assembly Point)",
      x: 75,
      y: 20,
      color: "green",
      icon: "assembly",
      desc: "Lokasi terbuka di luar bangunan yang aman dari runtuhan dan kobaran api. Semua pekerja wajib berkumpul di sini untuk pendataan jumlah personel."
    },
    {
      id: 3,
      title: "Kotak P3K (First Aid)",
      x: 52,
      y: 42,
      color: "green",
      icon: "firstaid",
      desc: "Menyediakan obat luka, perban steril, antiseptik, dan bidai untuk penanganan darurat kecelakaan kerja sebelum bantuan medis tiba."
    },
    {
      id: 4,
      title: "APAR (Alat Pemadam Api Ringan)",
      x: 48,
      y: 28,
      color: "red",
      icon: "extinguisher",
      desc: "Rambu persegi merah menunjukkan lokasi APAR. Digunakan hanya untuk memadamkan api yang masih kecil dengan syarat jalur evakuasi tetap aman di belakang Anda."
    },
    {
      id: 5,
      title: "Alarm Kebakaran Manual (Break Glass)",
      x: 42,
      y: 18,
      color: "red",
      icon: "alarm-bell",
      desc: "Tombol manual darurat warna merah. Pecahkan kaca dan tekan tombol untuk membunyikan sirine evakuasi ke seluruh pabrik saat melihat api pertama kali."
    },
    {
      id: 6,
      title: "Pencuci Mata Darurat (Eyewash Station)",
      x: 18,
      y: 45,
      color: "green",
      icon: "eyewash",
      desc: "Fasilitas bilas mata darurat dengan air mengalir bertekanan lembut bila mata pekerja terkena cipratan bahan kimia berbahaya. Bilas minimal 15 menit."
    }
  ],

  // S14: Zona 5 - Latihan 5 Sort Evacuation Steps (6 steps)
  evacuationSteps: [
    { id: 1, order: 1, text: "Dengar bunyi alarm darurat atau instruksi pengeras suara" },
    { id: 2, order: 2, text: "Hentikan pekerjaan dan segera matikan mesin/alat kerja bila aman" },
    { id: 3, order: 3, text: "Ikuti rambu hijau jalur evakuasi menuju pintu keluar terdekat" },
    { id: 4, order: 4, text: "Jangan membawa barang besar dan dilarang kembali masuk ke dalam" },
    { id: 5, order: 5, text: "Berkumpul dengan tertib di titik kumpul (Assembly Point) di luar" },
    { id: 6, order: 6, text: "Lapor kehadiran kepada koordinator evakuasi untuk pengecekan data" }
  ],

  // S15: Zona 5 - APAR quiz checkpoints for each TATS step
  aparCheckpoints: {
    cp1: {
      question: "Kapan APAR boleh Anda gunakan untuk memadamkan api?",
      options: [
        { text: "Kapan pun api terlihat, tidak peduli seberapa besar apinya", correct: false },
        { text: "Api masih kecil, jalur evakuasi aman di belakang Anda, dan Anda telah terlatih", correct: true },
        { text: "Hanya jika ada atasan atau rekan kerja yang menonton", correct: false }
      ],
      explanation: "APAR hanya dirancang untuk api tahap awal (mula). Jika api sudah membesar ke langit-langit, segera tinggalkan ruangan dan evakuasi!"
    },
    cp2: {
      question: "Setelah menarik pin pengaman (Tarik), apa tindakan kedua dalam teknik TATS / PASS?",
      options: [
        { text: "Langsung menekan handle tanpa mengarahkan selang", correct: false },
        { text: "Mengarahkan corong/nozzle ke pangkal/dasar api (Arahkan)", correct: true },
        { text: "Meletakkan tabung APAR di atas lantai", correct: false }
      ],
      explanation: "Langkah kedua adalah ARAHKAN nozzle tepat ke titik pangkal bahan yang terbakar, bukan ke lidah api bagian atas!"
    },
    cp3: {
      question: "Saat menekan tuas APAR, apa yang harus Anda lakukan?",
      options: [
        { text: "Tekan tuas agar bahan pemadam keluar sambil nozzle tetap diarahkan ke pangkal api", correct: true },
        { text: "Arahkan nozzle ke atas api dan lepaskan tuas", correct: false },
        { text: "Jauhkan nozzle dari api sebelum menekan tuas", correct: false }
      ],
      explanation: "Tekan tuas untuk mengeluarkan bahan pemadam, dan pertahankan arah nozzle ke pangkal api."
    },
    cp4: {
      question: "Bagaimana cara menyapukan nozzle pada tahap terakhir?",
      options: [
        { text: "Sapukan dari sisi ke sisi pada pangkal api hingga padam", correct: true },
        { text: "Arahkan terus ke bagian atas lidah api", correct: false },
        { text: "Semprotkan hanya ke satu titik lalu segera berhenti", correct: false }
      ],
      explanation: "Sapukan semprotan dari sisi ke sisi pada pangkal api sampai api padam. Jika api membesar, segera evakuasi."
    }
  },

  // S16-S19: Zona 6 - Decision Scenarios
  scenarios: [
    {
      id: "A",
      title: "Skenario A: Rambu Tertutup (Area Gudang)",
      scene: "S17",
      video: "assets/zona6-video-1.mp4",
      videoCaptions: "assets/zona6-video-1.id.vtt",
      videoCaption: "Cuplikan video: rambu peringatan forklift tampak di sisi lorong; visual tidak menunjukkan rambu tertutup.",
      context: "Rudi sedang membawa dus barang. Rambu 'Awas Forklift' di persimpangan lorong gudang tertutup tumpukan dus palet. Dari balik rak tinggi terdengar desau mesin forklift yang mendekat.",
      question: "Kalau Anda adalah Rudi, tindakan apa yang Anda ambil?",
      choices: [
        {
          id: "A1",
          label: "A1. Lanjut jalan cepat-cepat, karena biasanya lorong itu aman.",
          isCorrect: false,
          outcome: "BAHAYA! Forklift tiba-tiba muncul dari persimpangan dan mengerem mendadak dengan suara decitan keras! Rudi nyaris tertabrak fatal.",
          pakBimaReaction: "PB-05",
          feedback: "Rambu yang tertutup tetap menandakan adanya potensi bahaya maut. Jangan pernah berasumsi 'biasanya aman'. Coba lagi!"
        },
        {
          id: "A2",
          label: "A2. Berhenti, amati kiri-kanan, tunggu forklift lewat hingga aman, lalu laporkan agar tumpukan dus dipindahkan.",
          isCorrect: true,
          outcome: "TEPAT & AMAN! Rudi berhenti di jarak aman. Forklift melintas tanpa hambatan. Rudi kemudian memberitahu supervisor gudang agar rambu tidak tertutup lagi.",
          pakBimaReaction: "PB-04",
          feedback: "Luar biasa! Menerapkan 4 Langkah Aman: Berhenti, Amati bahaya sekitar, Lapor ke atasan, dan Pilih tindakan paling aman!"
        },
        {
          id: "A3",
          label: "A3. Langsung melangkah ke tengah persimpangan untuk menggeser dus penutup rambu, baru kemudian lewat.",
          isCorrect: false,
          outcome: "BERBAHAYA! Niat merapikan rambu sangat baik, namun Rudi berdiri tepat di titik buta persimpangan saat forklift melaju kencang.",
          pakBimaReaction: "PB-05",
          feedback: "Niat Anda baik, tetapi keselamatan diri nomor satu! Amati lalu lintas forklift hingga aman terlebih dahulu sebelum merapikan atau melapor. Coba lagi!"
        }
      ]
    },
    {
      id: "B",
      title: "Skenario B: Rambu Hilang (Area Proyek)",
      scene: "S18",
      video: "assets/zona6-video-2.mp4",
      videoCaptions: "assets/zona6-video-2.id.vtt",
      videoCaption: "Cuplikan video: rambu dan pita pembatas tampak di sekitar galian; visual tidak menunjukkan keduanya hilang.",
      context: "Hujan deras baru saja reda. Di area proyek galian fondasi, tiang rambu 'Awas Lubang Galian' patah dan pita pembatas robek hanyut. Sari perlu mengambil kotak peralatan di seberang galian.",
      question: "Apa tindakan paling aman yang sebaiknya Sari lakukan?",
      choices: [
        {
          id: "B1",
          label: "B1. Menganggap karena tidak ada rambu berarti kondisi aman, lalu melintas di bibir galian.",
          isCorrect: false,
          outcome: "LONGSOR KECIL! Tanah tebing yang basah ambles saat dipijak Sari. Sari tergelincir dan hampir jatuh ke dasar lubang galian yang dalam.",
          pakBimaReaction: "PB-05",
          feedback: "Prinsip K3: 'Tidak ada rambu BUKAN berarti area tersebut aman!' Kondisi fisik tanah labil setelah hujan. Coba lagi!"
        },
        {
          id: "B2",
          label: "B2. Berhenti, menjauhi tepi galian, melapor ke mandor, dan tidak melintas sebelum barikade dipasang kembali.",
          isCorrect: true,
          outcome: "SANGAT AMAN! Sari mundur ke jarak aman dan melapor ke mandor K3. Mandor memasang barikade baru dan menunjuk jembatan penyeberangan aman.",
          pakBimaReaction: "PB-04",
          feedback: "Tepat sekali! Menghindari bahaya sekunder dan segera melapor kepada penanggung jawab lapangan."
        },
        {
          id: "B3",
          label: "B3. Bertanya kepada rekan kerja sepintas, lalu ikut melintas karena rekan berkata 'kemarin aman kok'.",
          isCorrect: false,
          outcome: "RISIKO TINGGI! Pendapat rekan hanya tebakan tanpa pemeriksaan struktur tanah basah pascahujan. Bahaya longsor tetap mengintai.",
          pakBimaReaction: "PB-05",
          feedback: "Pendapat rekan kerja bukan pengganti prosedur keselamatan atau inspeksi mandor K3. Utamakan pelaporan resmi. Coba lagi!"
        }
      ]
    },
    {
      id: "C",
      title: "Skenario C: Rambu Bertentangan (Evakuasi Pabrik)",
      scene: "S19",
      video: "assets/zona6-video-3.mp4",
      videoCaptions: "assets/zona6-video-3.id.vtt",
      videoCaption: "Cuplikan video: alarm menyala, pintu sisi kiri terhalang palet, dan pekerja bergerak ke kanan; status kunci pintu tidak tampak jelas.",
      context: "Alarm kebakaran berbunyi kencang di ruang produksi. Rambu hijau 'Pintu Keluar' menunjuk ke arah pintu samping, namun saat didekati pintu samping tersebut ternyata terkunci dan terhalang tumpukan palet berat. Sementara itu, pintu keluar utama di seberang ruangan terlihat jelas terbuka dan bebas halangan.",
      question: "Apa keputusan terbaik yang harus Anda ambil?",
      choices: [
        {
          id: "C1",
          label: "C1. Memaksa mendobrak pintu samping atau berusaha memindahkan tumpukan palet berat.",
          isCorrect: false,
          outcome: "WAKTU TERBUANG & SESAK ASAP! Rudi dan rekan membuang waktu 2 menit berharga di tengah asap pekat yang mulai turun dari atap.",
          pakBimaReaction: "PB-05",
          feedback: "Jangan memaksakan jalur yang terhalang! Saat evakuasi kebakaran, setiap detik sangat krusial. Gunakan jalur alternatif yang jelas aman. Coba lagi!"
        },
        {
          id: "C2",
          label: "C2. Mengalihkan rute ke pintu utama yang bebas hambatan, mengajak rekan lain keluar, berkumpul di titik kumpul, lalu melapor.",
          isCorrect: true,
          outcome: "SELAMAT BERSAMA! Semua pekerja berhasil keluar dengan selamat ke titik kumpul dalam 45 detik. Di titik kumpul, kondisi pintu terkunci dilaporkan ke tim damkar.",
          pakBimaReaction: "PB-04",
          feedback: "Hebat! Realitas keselamatan di lapangan jauh lebih penting daripada mematuhi satu rambu panah yang mengarah ke jebakan terkunci!"
        },
        {
          id: "C3",
          label: "C3. Berdiam diri di depan pintu samping menunggu petugas pemadam datang membuka pintu.",
          isCorrect: false,
          outcome: "SANGAT BERBAHAYA! Bertahan di dalam ruangan yang mulai terbakar dapat menyebabkan keracunan gas monoksida dan jebakan api.",
          pakBimaReaction: "PB-05",
          feedback: "Saat alarm berbunyi, segera bergerak ke jalur keluar yang aman! Jangan pernah menunda atau berdiam diri tanpa tindakan. Coba lagi!"
        }
      ]
    }
  ],

  // S20: Zona 6 - Latihan 6 Mark the Words (Incident Report)
  incidentReport: {
    instruction: "Temukan tindakan yang keliru dalam cerita berikut.",
    sentences: [
      { text: "Pagi itu hujan. Rudi melihat rambu 'Awas Lantai Licin' hampir lepas dari dinding.", feedback: "Kalimat ini menjelaskan kondisi rambu, bukan tindakan Rudi." },
      { text: "Ia membiarkannya.", isError: true, feedback: "Rambu yang hampir lepas tetap berbahaya. Rudi seharusnya melapor agar area diamankan dan rambu diperbaiki oleh petugas berwenang." },
      { text: "Di dekat tangga, rambu 'Awas Lubang' hilang.", feedback: "Kalimat ini menjelaskan kondisi rambu yang hilang, bukan tindakan tokoh." },
      { text: "Rudi mengira tidak ada rambu berarti aman, lalu melangkah.", isError: true, feedback: "Tidak adanya rambu bukan bukti bahwa area aman. Rudi seharusnya berhenti, menghindari area berisiko, dan melaporkannya." },
      { text: "Di gudang, rambu pintu keluar tertutup dus.", feedback: "Kalimat ini menunjukkan kondisi yang perlu diperhatikan, bukan tindakan tokoh." },
      { text: "Rudi memindahkan rambu itu tanpa izin.", isError: true, feedback: "Rambu keselamatan tidak boleh dipindahkan tanpa izin. Rudi seharusnya melapor dan meminta petugas berwenang menanganinya." },
      { text: "Sori, ia tidak melaporkan apa pun.", isError: true, feedback: "Bahaya dan rambu yang bermasalah harus segera dilaporkan agar dapat ditangani sebelum mencelakakan orang lain." },
      { text: "Sari berhenti di tangga, menjauh dari tepi, dan melapor ke mandor.", feedback: "Ini tindakan aman: Sari menjaga jarak dari bahaya dan melaporkannya kepada mandor." }
    ]
  },

  // S22: Zona 7 - Kuis Akhir 10 Soal (TIK 1 - 7)
  finalQuiz: [
    {
      id: 1,
      tik: "TIK 1",
      relatedZone: 1,
      question: "Apa fungsi utama rambu keselamatan di lingkungan kerja industri dan lapangan?",
      options: [
        { text: "Sebagai hiasan dinding agar area pabrik terlihat lebih rapi", correct: false },
        { text: "Memberi pesan keselamatan lewat warna, bentuk, dan simbol secara cepat sebelum kecelakaan terjadi", correct: true },
        { text: "Menggantikan seluruh kewajiban prosedur operasi standar dan pengawasan kerja", correct: false }
      ],
      explanation: "Rambu keselamatan menyampaikan pesan peringatan visual instan agar pekerja waspada dan terlindung dari bahaya tersembunyi."
    },
    {
      id: 2,
      tik: "TIK 2",
      relatedZone: 1,
      question: "Rambu keselamatan berbentuk lingkaran biru dengan gambar helm putih di tengahnya memiliki arti?",
      options: [
        { text: "Dilarang memakai helm di area ini", correct: false },
        { text: "Helm kerja sedang dipinjamkan", correct: false },
        { text: "Wajib memakai helm pengaman saat memasuki area ini", correct: true }
      ],
      explanation: "Warna biru berbentuk lingkaran menunjukkan instruksi WAJIB (kewajiban pemakaian APD atau tindakan tertentu)."
    },
    {
      id: 3,
      tik: "TIK 2",
      relatedZone: 1,
      question: "Dalam standar warna keselamatan K3 (ISO 3864), warna HIJAU menandakan?",
      options: [
        { text: "Kondisi aman, fasilitas pertolongan pertama (P3K), dan rute jalur evakuasi darurat", correct: true },
        { text: "Larangan keras terhadap perbuatan berbahaya", correct: false },
        { text: "Peringatan bahaya radiasi dan sengatan tegangan tinggi", correct: false }
      ],
      explanation: "Hijau = Kondisi aman dan selamat (Safe Condition), seperti pintu darurat, eyewash, dan titik kumpul."
    },
    {
      id: 4,
      tik: "TIK 3",
      relatedZone: 2,
      question: "Di gudang cat/thinner terpasang rambu lingkaran merah rokok dicoret. Seorang rekan berkata 'sebatang saja di pojok, tidak ada mandor kok'. Tanggapan yang tepat?",
      options: [
        { text: "Boleh saja jika asapnya ditiup ke luar jendela", correct: false },
        { text: "Boleh asalkan tidak ada pengawas K3 yang sedang berpatroli", correct: false },
        { text: "Tolak dengan tegas; tidak boleh merokok atau menyalakan api walau sebentar karena uap thinner sangat mudah meledak", correct: true }
      ],
      explanation: "Rambu larangan berlaku MUTLAK tanpa toleransi 'sebentar' dan tanpa bergantung pada ada tidaknya pengawas K3."
    },
    {
      id: 5,
      tik: "TIK 4",
      relatedZone: 3,
      question: "Anda melihat rambu segitiga kuning dengan simbol petir hitam. Sikap awal paling aman yang harus Anda ambil adalah?",
      options: [
        { text: "Wajib mengenakan sarung tangan basah lalu mencoba membuka panel", correct: false },
        { text: "Waspada bahaya tegangan listrik, jangan sentuh panel/kabel terbuka, dan patuhi prosedur kerja", correct: true },
        { text: "Aman disentuh selama kaki tidak menyentuh lantai", correct: false }
      ],
      explanation: "Rambu kuning mengingatkan kewaspadaan: perlambat langkah, amati potensi bahaya arus listrik, dan dilarang menyentuh sembarangan."
    },
    {
      id: 6,
      tik: "TIK 5",
      relatedZone: 4,
      question: "Anda bertugas melakukan pekerjaan menggerinda plat baja di mana serpihan bunga api beterbangan. Alat Pelindung Diri (APD) primer untuk mata adalah?",
      options: [
        { text: "Kacamata pengaman (Safety Goggles) berpelindung sisi rapat", correct: true },
        { text: "Topi kain berpenutup kepala", correct: false },
        { text: "Sarung tangan katun tebal", correct: false }
      ],
      explanation: "Kacamata pengaman dirancang khusus menahan benturan serpihan gram besi dan percikan api pemotongan logam."
    },
    {
      id: 7,
      tik: "TIK 6",
      relatedZone: 5,
      question: "Sirine alarm kebakaran berbunyi kencang di seluruh area pabrik. Langkah pertama yang harus Anda lakukan adalah?",
      options: [
        { text: "Mengemas seluruh barang pribadi dan laptop ke dalam ransel", correct: false },
        { text: "Menunggu teman kerja selesai merapikan berkasnya", correct: false },
        { text: "Menghentikan pekerjaan, mematikan peralatan bila aman, dan segera mengikuti rambu hijau menuju titik kumpul", correct: true }
      ],
      explanation: "Langkah evakuasi darurat awal: matikan peralatan berbahaya bila aman dilakukan seketika, lalu segera ikuti rambu rute evakuasi tanpa menunda."
    },
    {
      id: 8,
      tik: "TIK 6",
      relatedZone: 5,
      question: "Setelah Anda mencabut pin pengaman tabung APAR (Tarik), tindakan selanjutnya menurut prosedur TATS / PASS adalah?",
      options: [
        { text: "Menyapu corong ke udara tanpa menekan tuas handle", correct: false },
        { text: "Mengarahkan corong/nozzle ke pangkal/titik dasar api", correct: true },
        { text: "Meletakkan kembali tabung APAR di gantungan dinding", correct: false }
      ],
      explanation: "Teknik TATS: Tarik pin → Arahkan nozzle ke dasar api → Tekan tuas handle → Sapukan serbuk pemadam dari sisi ke sisi."
    },
    {
      id: 9,
      tik: "TIK 7",
      relatedZone: 6,
      question: "Rambu 'Awas Lubang Galian' di tepi tebing proyek hilang terbawa air hujan. Tindakan paling tepat bagi pekerja adalah?",
      options: [
        { text: "Berhenti, menjauhi area bibir tebing, dan segera melapor kepada mandor/K3", correct: true },
        { text: "Langsung melintas cepat karena berasumsi tidak ada rambu berarti aman", correct: false },
        { text: "Menebak sendiri kedalaman lubang dan mengajak rekan ikut melompat", correct: false }
      ],
      explanation: "Prinsip utama: ketiadaan rambu BUKAN bukti situasi aman. Ambil tindakan paling hati-hati dan laporkan temuan bahaya ke pihak berwenang."
    },
    {
      id: 10,
      tik: "TIK 7",
      relatedZone: 6,
      question: "Saat alarm berbunyi, rambu hijau menunjuk pintu samping yang ternyata terkunci gembok dan terhalang palet kayu. Keputusan paling tepat?",
      options: [
        { text: "Tetap berdiri menunggu di depan pintu terkunci tersebut hingga petugas tiba", correct: false },
        { text: "Memaksa mendobrak pintu dan membuang waktu menggeser beban berat palet", correct: false },
        { text: "Memilih rute jalur keluar lain yang jelas aman dan terbuka, mengajak rekan, menuju titik kumpul, lalu melapor", correct: true }
      ],
      explanation: "Kondisi fisik keselamatan nyata mengalahkan rambu statis yang salah arah. Segera beralih ke pintu keluar alternatif yang aman."
    }
  ],

  // S23: Zona 7 - Rangkuman 7 Panel Accordion
  summaryAccordion: [
    {
      zone: "1. Gerbang Masuk",
      badge: "Dasar K3",
      color: "#64748b",
      content: "Rambu keselamatan memberi pesan instan lewat kombinasi 4 warna, bentuk geometris, dan piktogram simbol internasional (ISO 7010). Rambu hanya bermanfaat jika dilihat, dipahami maknanya, dan dipatuhi secara konsisten."
    },
    {
      zone: "2. Zona Larangan",
      badge: "Merah = Jangan",
      color: "#dc2626",
      content: "Lingkaran merah dengan garis diagonal coret menandakan larangan mutlak. Larangan berlaku 24 jam walau 'hanya sebentar' dan dilarang memindahkan rambu tanpa wewenang pengawas K3."
    },
    {
      zone: "3. Zona Peringatan",
      badge: "Kuning = Hati-hati",
      color: "#d97706",
      content: "Segitiga kuning dengan batas hitam mengingatkan adanya potensi bahaya di lingkungan sekitar (listrik, lantai licin, forklift, benda jatuh). Sikap aman: perlambat langkah, amati sekeliling, dan ikuti prosedur K3."
    },
    {
      zone: "4. Zona Wajib & APD",
      badge: "Biru = Wajib",
      color: "#2563eb",
      content: "Lingkaran biru dengan piktogram putih menandakan kewajiban memakai APD (helm, goggle, earplug, sarung tangan, safety shoes, rompi). Ingat: APD adalah benteng perlindungan terakhir bagi tubuh pekerja."
    },
    {
      zone: "5. Zona Informasi & Darurat",
      badge: "Hijau = Selamat",
      color: "#16a34a",
      content: "Persegi hijau menunjukkan rute evakuasi, pintu darurat, kotak P3K, dan titik kumpul (Assembly Point). Persegi merah menandakan alat pemadam api (APAR). Gunakan APAR dengan teknik TATS (Tarik, Arahkan, Tekan, Sapu)."
    },
    {
      zone: "6. Zona Keputusan",
      badge: "Rambu Bermasalah",
      color: "#9333ea",
      content: "Bila menemukan rambu rusak, hilang, tertutup tumpukan, atau bertentangan dengan fakta lapangan: ingat 4 Langkah Aman (Berhenti, Amati, Lapor/Tanya, Pilih yang paling aman). Ketiadaan rambu bukan berarti aman!"
    },
    {
      zone: "7. Misi Akhir",
      badge: "Penerapan Kerja",
      color: "#ea580c",
      content: "Terapkan pengetahuan keselamatan ini dalam praktik nyata di lapangan. Lakukan inspeksi visual rambu berkala menggunakan checklist K3 dan saling mengingatkan antar-rekan kerja demi nihil kecelakaan (zero accident)."
    }
  ],

  // S24: Zona 7 - Komitmen & Checklist
  commitments: [
    { id: 1, text: "Saya membaca dan memperhatikan rambu keselamatan sebelum memasuki area kerja baru." },
    { id: 2, text: "Saya selalu mengenakan APD yang lengkap dan sesuai dengan potensi bahaya tugas saya." },
    { id: 3, text: "Saya segera melapor kepada mandor/pengawas K3 jika melihat rambu rusak, hilang, atau tertutup." },
    { id: 4, text: "Saya menghafal rute pintu darurat, lokasi kotak P3K, dan titik kumpul di area kerja saya." },
    { id: 5, text: "Saya berani dan santun mengingatkan rekan kerja yang melanggar rambu keselamatan." },
    { id: 6, text: "Saya tidak pernah menebak-nebak arti rambu yang tidak saya kenal; saya selalu bertanya." }
  ],

  checklistItems: [
    { id: 1, text: "Identifikasi seluruh rambu K3 yang terpasang di rute dan workstation harian Anda." },
    { id: 2, text: "Periksa apakah kondisi fisik rambu bersih, tidak berdebu tebal, tidak retak, dan tidak pudar warnanya." },
    { id: 3, text: "Pastikan tidak ada rambu darurat atau jalur keluar yang tertutup tumpukan palet, drum, atau dus material." },
    { id: 4, text: "Cek keberadaan potensi bahaya baru (misal galian atau perbaikan listrik) yang belum dipasangi barikade/rambu K3." },
    { id: 5, text: "Pastikan tabung APAR di dinding dalam kondisi siap pakai (jarum manometer di zona hijau dan pin tersegel)." },
    { id: 6, text: "Laporkan seluruh catatan temuan rambu bermasalah kepada pengawas K3 dan fasilitator pelatihan." }
  ],

  // S26: Rujukan Lengkap (APA 7)
  references: [
    {
      category: "Standar dan Peraturan Perundang-undangan K3",
      items: [
        "International Organization for Standardization. (2011). Graphical symbols — Safety colours and safety signs — Part 1: Design principles for safety signs and safety markings (ISO 3864-1:2011).",
        "International Organization for Standardization. (2019). Graphical symbols — Safety colours and safety signs — Registered safety signs (ISO 7010:2019).",
        "Republik Indonesia. (1970). Undang-Undang Republik Indonesia Nomor 1 Tahun 1970 tentang Keselamatan Kerja.",
        "Kementerian Tenaga Kerja dan Transmigrasi RI. (2010). Peraturan Menteri Tenaga Kerja dan Transmigrasi No. PER.08/MEN/VII/2010 tentang Alat Pelindung Diri.",
        "Kementerian Tenaga Kerja RI. (1980). Peraturan Menteri Tenaga Kerja dan Transmigrasi No. PER.04/MEN/1980 tentang Syarat-syarat Pemasangan dan Pemeliharaan Alat Pemadam Api Ringan (APAR).",
        "Kementerian Tenaga Kerja RI. (1999). Keputusan Menteri Tenaga Kerja No. KEP.186/MEN/1999 tentang Unit Penanggulangan Kebakaran di Tempat Kerja."
      ]
    },
    {
      category: "Teori Pembelajaran Orang Dewasa & Multimedia",
      items: [
        "Knowles, M. S., Holton, E. F., III, & Swanson, R. A. (2015). The adult learner: The definitive classic in adult education and human resource development (8th ed.). Routledge.",
        "Mayer, R. E. (2021). Multimedia learning (3rd ed.). Cambridge University Press.",
        "Wogalter, M. S., Conzola, V. C., & Smith-Jackson, T. L. (2002). Research-based guidelines for warning design and evaluation. Applied Ergonomics, 33(3), 219–230."
      ]
    },
    {
      category: "Desain Media & Storyboard Pembelajaran",
      items: [
        "Hannafin, M. J., & Peck, K. L. (1988). The design, development, and evaluation of instructional software. Macmillan.",
        "Imbar, K., Ariani, D., Widyaningrum, R., & Syahyani, R. (2021). Ragam storyboard untuk produksi media pembelajaran. Jurnal Pembelajaran Inovatif, 4(1), 108–120. https://doi.org/10.21009/JPI.041.14"
      ]
    }
  ]
};

window.APP_DATA = APP_DATA;
