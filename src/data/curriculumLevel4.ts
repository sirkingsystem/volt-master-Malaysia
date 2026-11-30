import { CompetencyUnit, WorkActivity } from '../types/game';

export const TAHAP4_COMPETENCY_UNITS: CompetencyUnit[] = [
  {
    id: 'T4-C01',
    levelId: 'T4',
    competencyCategory: 'Core',
    code: 'CU 01',
    nossCode: 'F432-005-4:2019-C01',
    title: 'Pemasangan & Penyelenggaraan Papan Suis Utama LV',
    englishTitle: 'LOW VOLTAGE MAIN SWITCH BOARD INSTALLATION AND MAINTENANCE',
    summary:
      'Perancangan, pemasangan dan penyelenggaraan Papan Suis Utama (LV Main Switch Board): operasi racking ACB, palang bas 415V, panel kapasitor APFC & pelepasan cas spring.',
    emblemImage: '/src/assets/images/cu_wiring_emblem_1796001230165.jpg',
    workActivities: [
      {
        id: 'T4-C01-WA01',
        cuId: 'T4-C01',
        code: 'WA 01',
        title: 'Rancang pemasangan & penyelenggaraan',
        subtitle: 'Kelegaan bilik suis ST, pelan keselamatan MSB & saiz kapasitor APFC',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T4-C01-WA01-Q1',
            cuId: 'T4-C01',
            waId: 'T4-C01-WA01',
            prompt:
              'Semasa merancang susun atur Bilik Suis Utama (MSB) mengikut Peraturan-Peraturan Elektrik 1994, apakah ruang kelegaan kerja minimum di hadapan dan belakang papan suis jenis akses belakang?',
            diagramType: 'loto_safety',
            diagramLabel: 'Perancangan Kelegaan & Keselamatan Bilik Suis MSB',
            diagramHighlight: 'SWITCHROOM_SAFETY',
            options: [
              'Sekurang-kurangnya ~0.9–1.2 m di hadapan dan ~0.75–0.9 m di laluan akses belakang bersama pintu kecemasan membuka ke luar',
              'Cukup 15 cm di belakang asalkan pintu depan boleh dibuka sedikit',
              'Tiada ruang hadapan diperlukan sekiranya ACB telah dipasang',
              'Papan suis boleh diletakkan rapat di bawah tangki air terbuka',
            ],
            correctIndex: 0,
            explanation:
              'Kelegaan selamat membolehkan ACB dirack keluar sepenuhnya serta memberi laluan kecemasan semasa penyelenggaraan.',
            points: 140,
          },
          {
            id: 'T4-C01-WA01-Q2',
            cuId: 'T4-C01',
            waId: 'T4-C01-WA01',
            prompt:
              'Dalam perancangan penyelenggaraan berkala MSB, apakah kelengkapan keselamatan bilik suis yang WAJIB dipastikan tersedia sebelum memulakan kerja?',
            diagramType: 'loto_safety',
            diagramLabel: 'Senarai Semak Kelengkapan Keselamatan Bilik MSB',
            diagramHighlight: 'SWITCHROOM_SAFETY',
            options: [
              'Tikar getah penebat di hadapan MSB, pemadam api CO₂/debu kering, carta rawatan renjatan elektrik, PPE arka kilat dan set LOTO',
              'Karpet kain hiasan dan hos air bomba tekanan tinggi',
              'Topi keselamatan plastik sahaja tanpa sarung tangan penebat',
              'Pena penguji neon kecil sahaja',
            ],
            correctIndex: 0,
            explanation:
              'Peraturan 1994 mewajibkan tikar getah penebat, pemadam api bukan konduktif dan carta rawatan renjatan di bilik suis.',
            points: 140,
          },
          {
            id: 'T4-C01-WA01-Q3',
            cuId: 'T4-C01',
            waId: 'T4-C01-WA01',
            prompt:
              'Semasa merancang kapasiti Bank Kapasitor APFC pada MSB untuk beban 200 kW dengan cos φ₁ = 0.75 (tan φ₁ = 0.882) bagi mencapai cos φ₂ = 0.95 (tan φ₂ = 0.329), berapakah kVAR kapasitor minimum diperlukan?',
            diagramType: 'power_factor',
            diagramLabel: 'Pengiraan Kapasiti Panel APFC pada MSB',
            diagramHighlight: 'CAPACITOR_KVAR',
            options: [
              'Qc = 200 × (0.882 − 0.329) ≈ 110.6 kVAR (pilih bank 120 kVAR)',
              'Qc ≈ 242 kVAR',
              'Qc ≈ 25 kVAR',
              'Qc ≈ 400 kVAR',
            ],
            correctIndex: 0,
            explanation:
              'Formula APFC ialah Qc = P (tan φ₁ − tan φ₂) untuk mengekalkan faktor kuasa melebihi had penalti TNB (< 0.85).',
            points: 150,
          },
        ],
      },
      {
        id: 'T4-C01-WA02',
        cuId: 'T4-C01',
        code: 'WA 02',
        title: 'Pasang LV Switch Board',
        subtitle: 'Pemasangan kubikel MSB, ACB draw-out, Shunt Trip/UVR & Sensing CT APFC',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T4-C01-WA02-Q1',
            cuId: 'T4-C01',
            waId: 'T4-C01-WA02',
            prompt:
              'Apakah fungsi kedudukan racking "TEST" apabila memasang dan menguji Pemutus Litar Udara (ACB) jenis draw-out di dalam kubikel MSB?',
            diagramType: 'hv_substation',
            diagramLabel: 'Kedudukan Draw-Out Pemutus Litar Udara (ACB)',
            diagramHighlight: 'ACB_POSITIONS',
            options: [
              'Sesentuh kuasa utama terasing selamat (shutter tertutup) manakala litar kawalan masih bersambung untuk menguji tutup/trip ACB serta geganti OC/EF tanpa menyalurkan kuasa ke palang bas',
              'Palang bas 415V disambungkan terus ke bumi melalui ACB',
              'Motor kilang terus berjalan seperti kedudukan Connected',
              'Kedua-dua kuasa dan kawalan diputuskan sepenuhnya',
            ],
            correctIndex: 0,
            explanation:
              'Kedudukan TEST membolehkan ujian kawalan trip & penutupan ACB dijalankan dengan selamat sebelum ditolak ke SERVICE.',
            points: 140,
          },
          {
            id: 'T4-C01-WA02-Q2',
            cuId: 'T4-C01',
            waId: 'T4-C01-WA02',
            prompt:
              'Apakah perbezaan fungsi antara gegelung Shunt Trip dengan Undervoltage Release (UVR) yang dipasang pada ACB utama MSB?',
            diagramType: 'hv_substation',
            diagramLabel: 'Pemasangan Gegelung Shunt Trip vs UVR pada ACB',
            diagramHighlight: 'ACB_COILS',
            options: [
              'Shunt Trip menerima isyarat voltan dari geganti/kecemasan untuk mengetrip ACB, manakala UVR automatik mengetrip & menghalang penutupan ACB apabila voltan bekalan hilang atau terlalu rendah',
              'Kedua-duanya mengecas spring mekanikal ACB sahaja',
              'UVR menaikkan voltan daripada 415V kepada 11kV',
              'Shunt Trip hanya bertindak apabila tiada sebarang voltan kawalan',
            ],
            correctIndex: 0,
            explanation:
              'Shunt Trip bertenaga ketika menerima isyarat trip aktif, manakala UVR mesti sentiasa bertenaga normal untuk mengekalkan ACB bertutup.',
            points: 140,
          },
          {
            id: 'T4-C01-WA02-Q3',
            cuId: 'T4-C01',
            waId: 'T4-C01-WA02',
            prompt:
              'Di manakah Pengubah Arus Pengesan (Sensing CT) bagi Pengatur APFC wajib dipasang semasa pendawaian panel MSB?',
            diagramType: 'power_factor',
            diagramLabel: 'Kedudukan CT Pengesan Panel APFC di MSB',
            diagramHighlight: 'APFC_CT',
            options: [
              'Di laluan masuk utama MSB SEBELUM titik cawangan Bank Kapasitor (mengukur arus bersih beban + kapasitor)',
              'Di dalam kabel cawangan Bank Kapasitor sahaja',
              'Pada bar bumi utama MSB',
              'Pada litar lampu bilik pengawal',
            ],
            correctIndex: 0,
            explanation:
              'Memasang CT di hulu membolehkan pengawal APFC mengesan kesan setiap peringkat kapasitor yang dimasukkan.',
            points: 140,
          },
        ],
      },
      {
        id: 'T4-C01-WA03',
        cuId: 'T4-C01',
        code: 'WA 03',
        title: 'Selenggara LV Switch Board',
        subtitle: 'Pelepasan cas spring ACB, nyahcas kapasitor & tork sambungan palang bas',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T4-C01-WA03-Q1',
            cuId: 'T4-C01',
            waId: 'T4-C01-WA03',
            prompt:
              'Sebelum mengeluarkan unit ACB dari kubikel MSB untuk servis sesentuh arka (arc chute), apakah tindakan keselamatan spring yang WAJIB dilakukan?',
            diagramType: 'loto_safety',
            diagramLabel: 'Pelepasan Tenaga Tersimpan Spring ACB',
            diagramHighlight: 'SPRING_DISCHARGE',
            options: [
              'Pastikan ACB OPEN, lepaskan tenaga spring sepenuhnya (DISCHARGED), dan kunci shutter palang bas dengan mangga LOTO',
              'Cas spring sehingga penuh (CHARGED) sebelum dikeluarkan',
              'Biarkan shutter palang bas terbuka luas',
              'Sapu gris berat ke atas sesentuh arka utama',
            ],
            correctIndex: 0,
            explanation:
              'Spring yang masih dicas menyimpan tenaga mekanikal amat kuat dan boleh mencederakan tangan jika terlepas secara tidak sengaja.',
            points: 140,
          },
          {
            id: 'T4-C01-WA03-Q2',
            cuId: 'T4-C01',
            waId: 'T4-C01-WA03',
            prompt:
              'Mengapakah juruteknik penyelenggaraan MSB wajib menunggu masa nyahcas (~5 minit) dan menyemak 0V sebelum menyentuh terminal sel kapasitor kuasa?',
            diagramType: 'loto_safety',
            diagramLabel: 'Keselamatan Nyahcas Baki Kapasitor APFC',
            diagramHighlight: 'CAPACITOR_DISCHARGE',
            options: [
              'Kerana sel kapasitor menyimpan cas voltan tinggi berbahaya walaupun pemutus telah dibuka sehingga perintang nyahcas menurunkan voltan ke paras selamat',
              'Untuk membenarkan minyak kapasitor membeku',
              'Kapasitor tidak pernah menyimpan tenaga selepas dimatikan',
              'Supaya lampu panel dapat bertukar warna',
            ],
            correctIndex: 0,
            explanation:
              'Sentiasa tunggu tempoh nyahcas, sahkan 0V dan buat pembumian sementara sebelum menyentuh bar kapasitor.',
            points: 140,
          },
          {
            id: 'T4-C01-WA03-Q3',
            cuId: 'T4-C01',
            waId: 'T4-C01-WA03',
            prompt:
              'Semasa penyelenggaraan berkala palang bas kuprum MSB, apakah ujian teras menggunakan kamera termografi (sebelum mati) dan alat ujian (semasa mati)?',
            diagramType: 'megger_test',
            diagramLabel: 'Imbasan Terma, Tork Bolt & Ujian Penebatan Palang Bas MSB',
            diagramHighlight: 'MEGGER_3P',
            options: [
              'Imbasan terma untuk mengesan titik panas sambungan semasa berbeban, diikuti pengencangan bolt menggunakan Torque Wrench dan ujian IR (Megger 1000V DC) serta rintangan sentuhan (Ductor)',
              'Menyembur air paip pada palang bas untuk menyejukkannya',
              'Mengikis penebat epoxy dengan pengikis besi',
              'Menanggalkan semua pengikat kabel penebat',
            ],
            correctIndex: 0,
            explanation:
              'Bolt palang bas yang longgar menaikkan rintangan sentuhan ($I^2R$), mencipta titik panas yang merosakkan penebat.',
            points: 150,
          },
        ],
      },
    ],
  },
  {
    id: 'T4-C02',
    levelId: 'T4',
    competencyCategory: 'Core',
    code: 'CU 02',
    nossCode: 'F432-005-4:2019-C02',
    title: 'Penyelenggaraan Pengubah Pengagihan',
    englishTitle: 'DISTRIBUTION TRANSFORMER MAINTENANCE',
    summary:
      'Perancangan, penyelenggaraan dan pengujian pengubah pengagihan 11kV/415V (Dyn11): Geganti Buchholz, Silica Gel Breather, ujian dielektrik minyak (BDV), DGA & penebatan.',
    emblemImage: '/src/assets/images/cu_maintenance_emblem_1796001230634.jpg',
    workActivities: [
      {
        id: 'T4-C02-WA01',
        cuId: 'T4-C02',
        code: 'WA 01',
        title: 'Rancang penyelenggaraan transformer',
        subtitle: 'Spesifikasi vektor Dyn11, Permit Untuk Bekerja (PTW) & pengasingan HV/LV',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T4-C02-WA01-Q1',
            cuId: 'T4-C02',
            waId: 'T4-C02-WA01',
            prompt:
              'Apakah maksud penamaan Kumpulan Vektor "Dyn11" pada papan nama pengubah pengagihan 11kV/415V ketika merancang kerja penyelenggaraan?',
            diagramType: 'hv_substation',
            diagramLabel: 'Pengubah Pengagihan 11kV/415V Dyn11',
            diagramHighlight: 'TRANSFORMER_DYN11',
            options: [
              'Belitan Primer sambungan Delta (D), Sekunder sambungan Star (y) dengan Neutral terkeluar (n), dan anjakan fasa sekunder mendahului primer +30° (jam 11)',
              'Kedua-dua belitan sambungan Star tanpa Neutral',
              'Operasi pada frekuensi 11 Hz dengan 11 fasa',
              'Belitan primer disambung ke arus terus',
            ],
            correctIndex: 0,
            explanation:
              'Delta pada primer memerangkap harmonik ke-3 manakala Star + Neutral menyediakan bekalan 415V 3-fasa dan 240V 1-fasa.',
            points: 150,
          },
          {
            id: 'T4-C02-WA01-Q2',
            cuId: 'T4-C02',
            waId: 'T4-C02-WA01',
            prompt:
              'Sebelum memulakan kerja penyelenggaraan fizikal ke atas pengubah 11kV/415V, apakah pelan pengasingan dua hala yang wajib dirancang dalam PTW?',
            diagramType: 'loto_safety',
            diagramLabel: 'Pelan Pengasingan Dua Hala HV & LV + Earthing',
            diagramHighlight: 'TAP_CHANGER',
            options: [
              'Asingkan pemutus di kedua-dua belah HV (11kV) dan LV (ACB MSB) untuk mengelak suapan balik (backfeed), uji mati, kunci LOTO dan pasang pembumian mudah alih',
              'Matikan bahagian LV sahaja dan biarkan 11kV kekal bertenaga',
              'Hanya gantung tanda kertas tanpa mengunci suis',
              'Terus buka tangki konservator semasa pengubah berbeban',
            ],
            correctIndex: 0,
            explanation:
              'Pengubah boleh menerima voltan songsang dari sebelah LV (seperti genset) jika pengasingan dua hala tidak dibuat.',
            points: 150,
          },
          {
            id: 'T4-C02-WA01-Q3',
            cuId: 'T4-C02',
            waId: 'T4-C02-WA01',
            prompt:
              'Apakah peralatan ujian dan bahan guna habis yang perlu dirancang sebelum turun ke tapak penyelenggaraan pengubah terendam minyak?',
            diagramType: 'hv_substation',
            diagramLabel: 'Persediaan Peralatan Penyelenggaraan Pengubah',
            diagramHighlight: 'OIL_BDV',
            options: [
              'Penguji Penebatan 2.5kV/5kV DC, botol sampel minyak bebas lembapan, Silica Gel baharu, penguji rasio lilitan (TTR) dan kit uji BDV minyak',
              'Hanya pemutar skru kecil dan berus cat',
              'Bekalan air paip untuk menambah paras minyak pengubah',
              'Multimeter poket 9V sahaja',
            ],
            correctIndex: 0,
            explanation:
              'Botol sampel minyak mesti bersih bebas lembapan supaya keputusan ujian BDV dan DGA tepat.',
            points: 140,
          },
        ],
      },
      {
        id: 'T4-C02-WA02',
        cuId: 'T4-C02',
        code: 'WA 02',
        title: 'Selenggara transformer agihan',
        subtitle: 'Geganti Buchholz, Silica Gel Breather, bushing & Off-Circuit Tap Changer',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T4-C02-WA02-Q1',
            cuId: 'T4-C02',
            waId: 'T4-C02-WA02',
            prompt:
              'Bagaimanakah Geganti Buchholz melindungi pengubah terendam minyak melalui dua peringkat tindakan (Alarm & Trip)?',
            diagramType: 'hv_substation',
            diagramLabel: 'Penyelenggaraan & Pemeriksaan Geganti Buchholz',
            diagramHighlight: 'BUCHHOLZ',
            options: [
              'Alarm: Pengumpulan gas perlahan akibat nyahcas/kepanasan dalaman · Trip: Lonjakan aliran minyak deras akibat kerosakan arka besar mengetrip pemutus HV',
              'Ia mengukur suhu bilik suis sahaja',
              'Ia mengawal kelajuan kipas siling pencawang',
              'Ia bertindak sebagai fius litar lampu',
            ],
            correctIndex: 0,
            explanation:
              'Dipasang antara tangki utama dan konservator, Geganti Buchholz diperiksa pelampungnya serta injap pelepas gas ketika servis.',
            points: 150,
          },
          {
            id: 'T4-C02-WA02-Q2',
            cuId: 'T4-C02',
            waId: 'T4-C02-WA02',
            prompt:
              'Apakah petunjuk visual pada Silica Gel Breather pengubah apabila hablur telah tepu menyerap lembapan dan perlu diganti semasa servis?',
            diagramType: 'hv_substation',
            diagramLabel: 'Pemeriksaan Silica Gel Breather & Tangki Konservator',
            diagramHighlight: 'OIL_BDV',
            options: [
              'Warna hablur berubah daripada Biru kepada Merah Jambu (atau Oren kepada Hijau/Tak Berwarna mengikut jenis)',
              'Warna berubah menjadi hitam arang serta-merta',
              'Hablur mengeluarkan bunyi siren amaran',
              'Silica gel mesti direndam dengan air paip setiap minggu',
            ],
            correctIndex: 0,
            explanation:
              'Penyerap lembapan tepu membenarkan udara lembap memasuki konservator lalu merendahkan penebatan minyak pengubah.',
            points: 140,
          },
          {
            id: 'T4-C02-WA02-Q3',
            cuId: 'T4-C02',
            waId: 'T4-C02-WA02',
            prompt:
              'Apakah prosedur keselamatan MANDATORI sebelum memusingkan tombol Penukar Tap Tanpa Beban (Off-Circuit Tap Changer) pada pengubah?',
            diagramType: 'loto_safety',
            diagramLabel: 'Keselamatan Off-Circuit Tap Changer Pengubah',
            diagramHighlight: 'TAP_CHANGER',
            options: [
              'Asingkan dan matikan pengubah sepenuhnya pada kedua-dua belah HV dan LV (Dead & Earthed) sebelum menukar kedudukan tap',
              'Tukar tap ketika pengubah menanggung beban penuh 500A',
              'Hanya matikan suis lampu pencawang sahaja',
              'Pusingkan tombol menggunakan playar semasa 11kV masih ON',
            ],
            correctIndex: 0,
            explanation:
              'Off-Circuit Tap Changer tiada pemadam arka; menukar tap ketika bertenaga mencetuskan letupan tangki minyak!',
            points: 150,
          },
        ],
      },
      {
        id: 'T4-C02-WA03',
        cuId: 'T4-C02',
        code: 'WA 03',
        title: 'Uji transformer agihan',
        subtitle: 'Ujian dielektrik minyak (BDV) IEC 60156, DGA, IR & TTR',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T4-C02-WA03-Q1',
            cuId: 'T4-C02',
            waId: 'T4-C02-WA03',
            prompt:
              'Apakah tujuan Ujian Kekuatan Dielektrik Minyak Pengubah (Oil Breakdown Voltage / BDV Test) pada sela elektrod 2.5 mm mengikut IEC 60156?',
            diagramType: 'hv_substation',
            diagramLabel: 'Ujian Dielektrik Minyak Penebat Pengubah (BDV)',
            diagramHighlight: 'OIL_BDV',
            options: [
              'Menguji keupayaan minyak menahan tegasan voltan tinggi (lazimnya ≥ 30–40 kV dalam perkhidmatan) bagi mengesan pencemaran air atau zarah terampai',
              'Mengukur kelikatan minyak untuk digunakan pada enjin diesel',
              'Mengira jumlah kilowatt pengubah',
              'Menguji ketebalan dinding tangki besi pengubah',
            ],
            correctIndex: 0,
            explanation:
              'Kandungan air sedikit sahaja menurunkan BDV minyak secara drastik, menandakan keperluan penapisan vakum (oil filtration).',
            points: 140,
          },
          {
            id: 'T4-C02-WA03-Q2',
            cuId: 'T4-C02',
            waId: 'T4-C02-WA03',
            prompt:
              'Apakah ujian makmal minyak pengubah yang menganalisis gas terlarut seperti asetilena (C₂H₂) dan hidrogen bagi mengesan nyahcas arka atau titik panas tersembunyi?',
            diagramType: 'hv_substation',
            diagramLabel: 'Analisis Gas Terlarut (DGA) Minyak Pengubah',
            diagramHighlight: 'BUCHHOLZ',
            options: [
              'Analisis Gas Terlarut (Dissolved Gas Analysis - DGA)',
              'Ujian ketumpatan air suling',
              'Ujian pusingan motor 3-fasa',
              'Ujian kelajuan angin bilik pencawang',
            ],
            correctIndex: 0,
            explanation:
              'DGA mengenal pasti jenis kerosakan dalaman berdasarkan gas tertentu (C₂H₂ untuk arka, C₂H₄ untuk panas melampau).',
            points: 140,
          },
          {
            id: 'T4-C02-WA03-Q3',
            cuId: 'T4-C02',
            waId: 'T4-C02-WA03',
            prompt:
              'Semasa menguji Rintangan Penebatan (IR) dan Nisbah Lilitan (TTR) pengubah 11kV/415V sebelum dihidupkan semula, apakah tiga kombinasi ujian IR yang wajib direkodkan?',
            diagramType: 'megger_test',
            diagramLabel: 'Ujian IR (HV-E, LV-E, HV-LV) & Nisbah Belitan (TTR)',
            diagramHighlight: 'MEGGER_3P',
            options: [
              'Ukur HV–Bumi, LV–Bumi dan HV–LV (pada 2.5kV/5kV DC bagi HV dan 1kV DC bagi LV) bersama Ujian TTR serta Rintangan Belitan',
              'Ukur antara fasa L1 ke fasa L2 sahaja menggunakan multimeter',
              'Jalankan ujian 50V terus pada penangkap kilat',
              'Hanya ukur berat tangki minyak',
            ],
            correctIndex: 0,
            explanation:
              'Gabungan ujian IR 3-kombinasi dan TTR mengesahkan integriti penebatan serta ketepatan nisbah tap sebelum pentauliahan.',
            points: 150,
          },
        ],
      },
    ],
  },
  {
    id: 'T4-C03',
    levelId: 'T4',
    competencyCategory: 'Core',
    code: 'CU 03',
    nossCode: 'F432-005-4:2019-C03',
    title: 'Sistem Kabel Bawah Tanah Voltan Rendah',
    englishTitle: 'LOW VOLTAGE UNDERGROUND CABLE SYSTEM INSTALLATION AND MAINTENANCE',
    summary:
      'Perancangan, pemasangan dan penyelenggaraan kabel bawah tanah LV (XLPE/SWA/PVC): penggalian parit, jejari lenturan, straight-through joint & pengesanan kerosakan TDR.',
    emblemImage: '/src/assets/images/cu_wiring_emblem_1796001230165.jpg',
    workActivities: [
      {
        id: 'T4-C03-WA01',
        cuId: 'T4-C03',
        code: 'WA 01',
        title: 'Rancang pemasangan & penyelenggaraan',
        subtitle: 'Kabel XLPE 90°C, pengesan utiliti bawah tanah CAT/Genny & faktor derating tanah',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T4-C03-WA01-Q1',
            cuId: 'T4-C03',
            waId: 'T4-C03-WA01',
            prompt:
              'Mengapakah kabel berpenebat XLPE/SWA/PVC lebih digemari ketika merancang feeder utama bawah tanah berbanding PVC/SWA/PVC?',
            diagramType: 'cable_calculation',
            diagramLabel: 'Kelebihan Terma Penebat XLPE (90°C)',
            diagramHighlight: 'XLPE_CABLE',
            options: [
              'Penebat termoset XLPE membenarkan suhu kendalian konduktor sehingga 90°C (berbanding 70°C PVC), memberi keupayaan arus lebih tinggi dan tahan suhu litar pintas 250°C',
              'Kabel XLPE tidak memerlukan sebarang tamatan atau gland',
              'Kabel XLPE mempunyai suhu had maksimum 25°C',
              'Kabel XLPE tidak mengandungi pengalir logam',
            ],
            correctIndex: 0,
            explanation:
              'Suhu kendalian 90°C membolehkan kabel XLPE membawa arus lebih tinggi bagi saiz konduktor yang sama.',
            points: 140,
          },
          {
            id: 'T4-C03-WA01-Q2',
            cuId: 'T4-C03',
            waId: 'T4-C03-WA01',
            prompt:
              'Sebelum kerja penggalian parit kabel bawah tanah dimulakan di tapak, apakah langkah perancangan keselamatan yang WAJIB dilaksanakan terlebih dahulu?',
            diagramType: 'layout_plan',
            diagramLabel: 'Pengesanan Utiliti Sedia Ada & Permit Korekan Tapak',
            diagramHighlight: 'TRENCH_DETAIL',
            options: [
              'Semak pelan As-Built utiliti, imbas dengan Cable/Pipe Locator (CAT & Genny), gali lubang ujian tangan (trial pit) dan dapatkan permit korekan',
              'Gunakan jengkaut terus tanpa menyemak paip air atau kabel hidup',
              'Gali pada waktu malam tanpa lampu amaran',
              'Hanya gunakan kompas telefon bimbit',
            ],
            correctIndex: 0,
            explanation:
              'Pengesanan awal kabel elektrik serta paip gas/air sedia ada menghalang kemalangan maut korekan.',
            points: 140,
          },
          {
            id: 'T4-C03-WA01-Q3',
            cuId: 'T4-C03',
            waId: 'T4-C03-WA01',
            prompt:
              'Apakah faktor pembetulan (Derating Factor) khusus yang perlu dikira bagi kabel ditanam di dalam tanah selain suhu ambien tanah?',
            diagramType: 'cable_calculation',
            diagramLabel: 'Faktor Pembetulan Kabel Bawah Tanah',
            diagramHighlight: 'DERATING',
            options: [
              'Kedalaman tanam, kerintangan terma tanah (soil thermal resistivity), faktor pengelompokan kabel bersebelahan (grouping) dan penggunaan saluran paip HDPE/GI',
              'Warna cat dinding bangunan',
              'Bilangan lampu kecemasan di pejabat',
              'Jenama mangga bilik suis',
            ],
            correctIndex: 0,
            explanation:
              'Kerintangan terma tanah tinggi dan pengelompokan rapat mengurangkan pelesapan haba kabel lalu menurunkan kapasiti arus selamat.',
            points: 140,
          },
        ],
      },
      {
        id: 'T4-C03-WA02',
        cuId: 'T4-C03',
        code: 'WA 02',
        title: 'Pasang kabel bawah tanah LV',
        subtitle: 'Susunan parit pasir/slab/pita amaran, jejari lenturan minimum & Cast Resin Jointing',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T4-C03-WA02-Q1',
            cuId: 'T4-C03',
            waId: 'T4-C03-WA02',
            prompt:
              'Semasa memasang kabel berperisai XLPE/SWA/PVC terus di dalam parit tanah (direct buried), apakah susunan lapisan perlindungan yang betul dari dasar parit ke atas?',
            diagramType: 'layout_plan',
            diagramLabel: 'Keratan Rentas Parit Kabel Bawah Tanah',
            diagramHighlight: 'TRENCH_DETAIL',
            options: [
              'Alas pasir halus → kabel → timbus pasir halus → bata / plat pelindung mekanikal (cable slab/HDPE) → tanah asal → pita amaran elektrik ~300mm di atas kabel',
              'Letak kabel di atas batu tajam tanpa pasir atau pita amaran',
              'Tanam kabel sedalam 5 cm sahaja dari permukaan tar jalan',
              'Isi keseluruhan parit dengan simen konkrit cair tanpa paip',
            ],
            correctIndex: 0,
            explanation:
              'Pasir halus melesapkan haba dan melindungi sarung luar PVC manakala slab dan pita amaran memberi perlindungan korekan masa depan.',
            points: 140,
          },
          {
            id: 'T4-C03-WA02-Q2',
            cuId: 'T4-C03',
            waId: 'T4-C03-WA02',
            prompt:
              'Mengapakah had Jejari Lenturan Minimum (Minimum Bending Radius) wajib dipatuhi semasa menarik kabel kuasa berperisai berbilang teras?',
            diagramType: 'layout_plan',
            diagramLabel: 'Jejari Lenturan Minimum Kabel Berperisai',
            diagramHighlight: 'TRENCH_DETAIL',
            options: [
              'Membengkok terlalu tajam merosakkan lapisan penebat XLPE, menyebatangkan perisai keluli SWA dan mewujudkan titik lemah penebatan bawah tanah',
              'Supaya kabel kelihatan lebih panjang daripada ukuran sebenar',
              'Kerana kabel berperisai tidak boleh dibengkokkan melebihi 5 darjah',
              'Hanya untuk menjimatkan masa menarik kabel',
            ],
            correctIndex: 0,
            explanation:
              'Melentur di bawah had (8×–12× diameter luar kabel bagi SWA berbilang teras) mencederakan struktur penebat dalaman.',
            points: 140,
          },
          {
            id: 'T4-C03-WA02-Q3',
            cuId: 'T4-C03',
            waId: 'T4-C03-WA02',
            prompt:
              'Dalam penyambungan kabel bawah tanah LV menggunakan kit Resin Tuang (Cast Resin Straight-Through Joint), apakah dua syarat kritikal selain ketepatan pengeliman ferrule?',
            diagramType: 'three_phase_supply',
            diagramLabel: 'Penyambungan Lurus Kabel Bawah Tanah (Resin Joint)',
            diagramHighlight: 'SWA_CABLE',
            options: [
              'Menyambung keterusan perisai keluli (SWA) merentasi sendi dengan jalinan tembaga + spring roll serta mengisi acuan resin hingga tiada gelembung udara/kelembapan',
              'Menyambung semua empat teras fasa bersama ke dalam satu ferrule',
              'Menggunakan pita kertas biasa tanpa resin kalis air',
              'Membiarkan acuan terbuka kepada air bawah tanah sebelum mengeras',
            ],
            correctIndex: 0,
            explanation:
              'Keterusan perisai bumi SWA dan pengedapan kedap air resin menghalang kegagalan joint akibat lembapan tanah.',
            points: 150,
          },
        ],
      },
      {
        id: 'T4-C03-WA03',
        cuId: 'T4-C03',
        code: 'WA 03',
        title: 'Selenggara kabel bawah tanah LV',
        subtitle: 'Pengesanan jarak kerosakan TDR/Murray Loop, ujian penebatan & pemeriksaan tamatan SWA',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T4-C03-WA03-Q1',
            cuId: 'T4-C03',
            waId: 'T4-C03-WA03',
            prompt:
              'Alat apakah digunakan ketika menyelenggara kabel bawah tanah bermasalah untuk mengukur jarak anggaran lokasi kabel terputus atau litar pintas dari hujung panel?',
            diagramType: 'megger_test',
            diagramLabel: 'Pengesanan Jarak Kerosakan Kabel (TDR / Cable Locator)',
            diagramHighlight: 'MEGGER_3P',
            options: [
              'Time Domain Reflectometer (TDR) atau ujian Jambatan Murray Loop (bersama Underground Cable Route Locator untuk laluan tepat)',
              'Clamp Meter AC biasa sahaja',
              'Pena penguji neon 240V',
              'Termometer inframerah dinding',
            ],
            correctIndex: 0,
            explanation:
              'TDR menghantar denyutan voltan rendah dan mengukur masa pantulan gema untuk mengira jarak kerosakan dalam meter.',
            points: 150,
          },
          {
            id: 'T4-C03-WA03-Q2',
            cuId: 'T4-C03',
            waId: 'T4-C03-WA03',
            prompt:
              'Apakah ujian wajib terhadap kabel bawah tanah yang baru dibaiki/disambung sebelum parit ditimbus sepenuhnya dan bekalan dihidupkan?',
            diagramType: 'megger_test',
            diagramLabel: 'Ujian Pentauliahan Sebelum Timbus Parit Kabel',
            diagramHighlight: 'MEGGER_3P',
            options: [
              'Ujian keterusan konduktor & perisai bumi, ujian rintangan penebatan 10 kombinasi (500V/1000V DC ≥ 1.0 MΩ), urutan fasa serta kemas kini lukisan As-Built',
              'Hanya menimbus tanah terus dan cuba tutup MCB',
              'Mengukur suhu pasir sahaja',
              'Tiada ujian diperlukan selepas sambungan resin',
            ],
            correctIndex: 0,
            explanation:
              'Menguji sebelum menimbus parit membolehkan pembetulan segera jika terdapat kecacatan jointing sebelum kerja turapan.',
            points: 140,
          },
          {
            id: 'T4-C03-WA03-Q3',
            cuId: 'T4-C03',
            waId: 'T4-C03-WA03',
            prompt:
              'Semasa penyelenggaraan berkala kabel bawah tanah di tamatan MSB (cable gland & marshalling box), apakah tanda kerosakan awal yang perlu diperbetulkan?',
            diagramType: 'three_phase_supply',
            diagramLabel: 'Pemeriksaan Tamatan SWA Gland & Penebatan Sarung',
            diagramHighlight: 'SWA_CABLE',
            options: [
              'Kelonggaran lug/gland perisai SWA, kesan lembapan atau penyusupan air melalui gland, pengoksidaan tembaga dan kehilangan ikatan bumi armor tag',
              'Label penanda nombor litar masih jelas dibaca',
              'Bacaan ujian penebatan melebihi 500 MΩ',
              'Kabel terlindung kemas di dalam dulang keluli',
            ],
            correctIndex: 0,
            explanation:
              'Penyusupan air atau kelonggaran armor tag pada gland melemahkan penebat hujung kabel dan laluan arus rosak bumi.',
            points: 140,
          },
        ],
      },
    ],
  },
  {
    id: 'T4-C04',
    levelId: 'T4',
    competencyCategory: 'Core',
    code: 'CU 04',
    nossCode: 'F432-005-4:2019-C04',
    title: 'Sistem Talian Atas Voltan Rendah',
    englishTitle: 'LOW VOLTAGE OVERHEAD SYSTEM INSTALLATION AND MAINTENANCE',
    summary:
      'Perancangan, pemasangan dan penyelenggaraan sistem talian atas LV: tiang talian atas, kabel ABC (Neutral Messenger), dawai umbang (stay wire), IPC & kelegaan jalan.',
    emblemImage: '/src/assets/images/cu_wiring_emblem_1796001230165.jpg',
    workActivities: [
      {
        id: 'T4-C04-WA01',
        cuId: 'T4-C04',
        code: 'WA 01',
        title: 'Rancang pemasangan & penyelenggaraan',
        subtitle: 'Kelegaan menegak lintasan jalan ST, lokasi stay wire & pelan keselamatan tinggi',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T4-C04-WA01-Q1',
            cuId: 'T4-C04',
            waId: 'T4-C04-WA01',
            prompt:
              'Mengikut Peraturan-Peraturan Elektrik 1994 bagi talian atas LV yang merentasi jalan raya awam, mengapakah kelegaan menegak minimum (~5.5m–6.0m) mesti dirancang pada suhu maksimum?',
            diagramType: 'overhead_line',
            diagramLabel: 'Jarak Kelegaan Menegak Talian Atas Merentas Jalan',
            diagramHighlight: 'CLEARANCE',
            options: [
              'Kerana pada suhu panas/beban tinggi kabel mengembang menyebabkan lendutan (sag) bertambah ke bawah; kelegaan minimum menjamin keselamatan laluan lori dan kenderaan tinggi',
              'Supaya burung tidak dapat hinggap di atas tiang',
              'Kerana kabel mengecut ke bawah apabila suhu persekitaran sangat sejuk',
              'Tiada had kelegaan minimum diperlukan di jalan raya',
            ],
            correctIndex: 0,
            explanation:
              'Pengembangan terma menyebabkan lendutan talian paling rendah pada waktu panas dan arus beban puncak.',
            points: 140,
          },
          {
            id: 'T4-C04-WA01-Q2',
            cuId: 'T4-C04',
            waId: 'T4-C04-WA01',
            prompt:
              'Dalam pelan susun atur tiang talian atas LV, di manakah dawai umbang (Stay Wire) wajib dirancangkan?',
            diagramType: 'overhead_line',
            diagramLabel: 'Kedudukan Tiang Sudut, Tiang Tamat & Stay Wire',
            diagramHighlight: 'STAY_INSULATOR',
            options: [
              'Pada tiang tamat (terminal pole), tiang sudut (angle pole) dan tiang cabang tee ke arah bertentangan tarikan tegangan konduktor',
              'Hanya di tengah padang tanpa menyentuh sebarang tiang',
              'Disambung merentangi tengah jalan raya utama',
              'Tiang tamat tidak memerlukan sokongan mekanikal',
            ],
            correctIndex: 0,
            explanation:
              'Stay wire mengimbangi tarikan tegangan kabel ABC supaya tiang tidak condong atau tumbang.',
            points: 140,
          },
          {
            id: 'T4-C04-WA01-Q3',
            cuId: 'T4-C04',
            waId: 'T4-C04-WA01',
            prompt:
              'Apakah keperluan keselamatan kerja di ketinggian yang wajib dirancang sebelum memasang atau membaiki talian atas LV?',
            diagramType: 'loto_safety',
            diagramLabel: 'Keselamatan Kerja Tinggi & Pengasingan Talian Atas',
            diagramHighlight: 'LOTO_LOCK',
            options: [
              'Penggunaan skylift atau tangga fiberglass bukan pengalir, full-body safety harness berganda, kon lalu lintas, LOTO & pembumian sementara',
              'Memanjat tiang tanpa tali pinggang keselamatan atau helmet',
              'Bekerja di bawah hujan lebat dengan kilat berhampiran',
              'Menyandarkan tangga aluminium basah ke konduktor hidup',
            ],
            correctIndex: 0,
            explanation:
              'Kerja di ketinggian menggabungkan bahaya jatuh dan elektrik; harness, tangga bukan pengalir serta LOTO adalah kritikal.',
            points: 140,
          },
        ],
      },
      {
        id: 'T4-C04-WA02',
        cuId: 'T4-C04',
        code: 'WA 02',
        title: 'Pasang sistem talian atas LV',
        subtitle: 'Kabel ABC Neutral Messenger, Stay Insulator & penyambung IPC',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T4-C04-WA02-Q1',
            cuId: 'T4-C04',
            waId: 'T4-C04-WA02',
            prompt:
              'Dalam pemasangan Kabel Berangkai Udara (Aerial Bundled Cable / ABC), konduktor manakah yang menyokong berat mekanikal rentangan kabel pada Suspension / Dead-End Clamp?',
            diagramType: 'overhead_line',
            diagramLabel: 'Struktur Kabel ABC & Penggantungan Tiang',
            diagramHighlight: 'ABC_MESSENGER',
            options: [
              'Konduktor Neutral Pembawa Beban (Neutral Messenger Alloy) berkekuatan tegangan tinggi',
              'Konduktor Fasa L1 berwarna coklat sahaja',
              'Penebat plastik luar yang tidak mempunyai dawai sokongan',
              'Dawai tembaga halus 1.5 mm²',
            ],
            correctIndex: 0,
            explanation:
              'Teras aloi Neutral Messenger menanggung beban mekanikal rentangan antara tiang supaya teras fasa tidak tertegang.',
            points: 140,
          },
          {
            id: 'T4-C04-WA02-Q2',
            cuId: 'T4-C04',
            waId: 'T4-C04-WA02',
            prompt:
              'Apakah tujuan memasang Penebat Umbang (Stay Insulator) sekurang-kurangnya 3 meter di atas tanah pada dawai umbang keluli (Stay Wire)?',
            diagramType: 'overhead_line',
            diagramLabel: 'Fungsi Dawai Umbang (Stay Wire) & Penebat Stay',
            diagramHighlight: 'STAY_INSULATOR',
            options: [
              'Mengasingkan bahagian bawah dawai umbang yang boleh dicapai orang awam daripada bahagian atas tiang sekiranya berlaku kebocoran fasa hidup',
              'Untuk melemahkan kekuatan tarikan dawai umbang',
              'Supaya dawai umbang boleh membawa arus beban 415V ke tanah',
              'Hanya sebagai pemantul cahaya waktu malam',
            ],
            correctIndex: 0,
            explanation:
              'Stay insulator menghalang bahagian bawah dawai umbang daripada menjadi hidup dan membahayakan orang ramai.',
            points: 140,
          },
          {
            id: 'T4-C04-WA02-Q3',
            cuId: 'T4-C04',
            waId: 'T4-C04-WA02',
            prompt:
              'Apakah jenis penyambung khas yang digunakan untuk mencabang kabel servis pengguna ke talian utama ABC tanpa mengupas penebat XLPE secara terbuka?',
            diagramType: 'overhead_line',
            diagramLabel: 'Penyambung Penebuk Penebat (IPC) pada Talian ABC',
            diagramHighlight: 'IPC_CLAMP',
            options: [
              'Penyambung Penebuk Penebat (Insulation Piercing Connector - IPC) dengan kepala bolt ricih tork (shear-head bolt)',
              'Pita pelekat kertas biasa',
              'Penyambung skru tembaga terbuka tanpa penutup',
              'Memotong keseluruhan kabel ABC utama dengan gergaji',
            ],
            correctIndex: 0,
            explanation:
              'IPC menembusi penebat XLPE secara kedap air apabila kepala bolt ricih putus tepat pada tork ditetapkan.',
            points: 140,
          },
        ],
      },
      {
        id: 'T4-C04-WA03',
        cuId: 'T4-C04',
        code: 'WA 03',
        title: 'Selenggara sistem talian atas LV',
        subtitle: 'Pemangkasan dahan pokok, pembumian sementara kerja mati & semakan titik panas IPC',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T4-C04-WA03-Q1',
            cuId: 'T4-C04',
            waId: 'T4-C04-WA03',
            prompt:
              'Apakah pemeriksaan berkala utama di sepanjang laluan talian atas LV untuk mencegah gangguan bekalan akibat ribut dan haiwan?',
            diagramType: 'overhead_line',
            diagramLabel: 'Penyelenggaraan Pencegahan Talian Atas LV',
            diagramHighlight: 'CLEARANCE',
            options: [
              'Pemangkasan dahan pokok menghampiri talian, semakan kecondongan tiang & ketegangan stay wire, pembaikan clamp/IPC berkarat dan pemeriksaan surge arrester',
              'Mengecat keseluruhan kabel ABC dengan cat minyak setiap bulan',
              'Menanggalkan dawai umbang daripada semua tiang sudut',
              'Menggantikan kabel XLPE dengan tali nilon',
            ],
            correctIndex: 0,
            explanation:
              'Sentuhan dahan pokok ketika ribut, clamp berkarat dan stay wire longgar merupakan punca tertinggi kerosakan talian atas.',
            points: 130,
          },
          {
            id: 'T4-C04-WA03-Q2',
            cuId: 'T4-C04',
            waId: 'T4-C04-WA03',
            prompt:
              'Semasa kerja penyelenggaraan mati (dead working) talian atas antara dua tiang, mengapakah pembumian sementara dipasang pada kedua-dua belah zon kerja?',
            diagramType: 'loto_safety',
            diagramLabel: 'Pembumian Sementara di Kedua-dua Belah Zon Kerja Talian Atas',
            diagramHighlight: 'LOTO_LOCK',
            options: [
              'Melindungi pekerja daripada suapan balik elektrik (seperti penjana mudah alih), voltan teraruh dan pengaktifan tidak sengaja dari mana-mana arah',
              'Untuk menaikkan voltan talian semasa diservis',
              'Supaya lampu jalan kekal menyala semasa kabel dipotong',
              'Menggantikan tali pinggang keselamatan harness',
            ],
            correctIndex: 0,
            explanation:
              'Pembumian sementara memastikan zon kerja kekal pada keupayaan bumi (0V) sekiranya berlaku suapan balik genset.',
            points: 150,
          },
          {
            id: 'T4-C04-WA03-Q3',
            cuId: 'T4-C04',
            waId: 'T4-C04-WA03',
            prompt:
              'Apakah punca kerosakan yang kerap dikesan dengan kamera termografi pada penyambung servis talian atas ABC dan apakah tindakan pembaikannya?',
            diagramType: 'overhead_line',
            diagramLabel: 'Pemeriksaan Titik Panas Clamp & IPC Talian Atas',
            diagramHighlight: 'IPC_CLAMP',
            options: [
              'Rintangan sentuhan tinggi pada penyambung IPC/clamp akibat longgar atau hakisan galvanik aluminium-kuprum; ganti menggunakan penyambung IPC/bi-metallic baharu pada tork tepat',
              'Warna penebat XLPE hitam menyerap cahaya bulan',
              'Kabel terlebih panjang 2 meter pada gelung simpanan',
              'Penebat umbang bersih tanpa retakan',
            ],
            correctIndex: 0,
            explanation:
              'Kakisan atau tork longgar pada sambungan aluminium-kuprum menaikkan haba setempat sehingga boleh memutuskan konduktor fasa/neutral.',
            points: 140,
          },
        ],
      },
    ],
  },
  {
    id: 'T4-C05',
    levelId: 'T4',
    competencyCategory: 'Core',
    code: 'CU 05',
    nossCode: 'F432-005-4:2019-C05',
    title: 'Diagnosa Sistem Penyaman Udara & Pengudaraan Mekanikal',
    englishTitle: 'AIR CONDITIONING AND MECHANICAL VENTILATION SYSTEM TROUBLESHOOT',
    summary:
      'Perancangan penyelesaian masalah, pelaksanaan diagnosa elektrik dan pembaikan sistem ACMV (AHU, Chiller, Cooling Tower & Jet Fan): interlock aliran udara, HP/LP switch & geganti fasa.',
    emblemImage: '/src/assets/images/cu_maintenance_emblem_1796001230634.jpg',
    workActivities: [
      {
        id: 'T4-C05-WA01',
        cuId: 'T4-C05',
        code: 'WA 01',
        title: 'Rancang penyelesaian masalah ACMV',
        subtitle: 'Semakan skematik interlock ACMV, jujukan CHWP/Chiller & pelan LOTO',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T4-C05-WA01-Q1',
            cuId: 'T4-C05',
            waId: 'T4-C05-WA01',
            prompt:
              'Sebelum memulakan penyelesaian masalah elektrik pada sistem Chiller / AHU berpusat, apakah dokumen rujukan dan alatan pengujian asas yang perlu dirancang tersedia?',
            diagramType: 'acmv_control',
            diagramLabel: 'Rujukan Skematik Jujukan Kawalan & Interlock ACMV',
            diagramHighlight: 'AIRFLOW_LOCK',
            options: [
              'Skematik pendawaian kawalan/kuasa ACMV, carta jujukan interlock, multimeter True-RMS, clamp meter, Megger 500V/1000V dan set LOTO',
              'Hanya tangga kayu dan pita pelekat hitam',
              'Pelan landskap taman luar bangunan',
              'Tong gas pemadam api semata-mata tanpa meter elektrik',
            ],
            correctIndex: 0,
            explanation:
              'Skematik kawalan membolehkan juruteknik menjejak litar saling kunci (air flow switch, water flow switch, HP/LP) secara sistematik.',
            points: 140,
          },
          {
            id: 'T4-C05-WA01-Q2',
            cuId: 'T4-C05',
            waId: 'T4-C05-WA01',
            prompt:
              'Dalam susunan logik operasi sistem Chiller, mengapakah pam air sejuk (CHWP) dan menara penyejuk mesti beroperasi dahulu sebelum pemampat Chiller dibenarkan mula?',
            diagramType: 'acmv_control',
            diagramLabel: 'Jujukan Interlock Pam Air Sejuk & Menara Penyejuk ACMV',
            diagramHighlight: 'HP_TRIP',
            options: [
              'Mengesahkan aliran air melalui evaporator & condenser mencukupi (melalui Flow Switch) agar air tidak membeku pecah dan tekanan kondenser tidak melonjak tinggi',
              'Supaya bil elektrik bangunan menjadi dua kali ganda',
              'Kerana pam air tidak menggunakan motor elektrik',
              'Untuk mematikan semua kipas AHU di tingkat atas',
            ],
            correctIndex: 0,
            explanation:
              'Jika pemampat hidup tanpa aliran air, tiub penukar haba berisiko membeku atau pemampat trip pada HP Cut-Out.',
            points: 140,
          },
          {
            id: 'T4-C05-WA01-Q3',
            cuId: 'T4-C05',
            waId: 'T4-C05-WA01',
            prompt:
              'Apakah komponen kawalan utama yang perlu disemak dalam pelan diagnosa sistem pengudaraan tempat letak kereta bawah tanah (Basement Car Park Jet Fan)?',
            diagramType: 'acmv_control',
            diagramLabel: 'Perancangan Diagnosa Sistem Pengudaraan & Penderia CO',
            diagramHighlight: 'CO_SENSOR',
            options: [
              'Penderia Karbon Monoksida (CO Sensor), panel pemula VFD/2-kelajuan kipas ekzos serta isyarat pintasan penggera kebakaran (Fire Mode override)',
              'Penderia hujan di luar bumbung sahaja',
              'Suis apung tangki najis',
              'Termostat peti sejuk domestik',
            ],
            correctIndex: 0,
            explanation:
              'Kipas ekzos bawah tanah dikawal oleh aras ppm gas CO pada waktu biasa dan menerima isyarat kecemasan daripada panel penggera kebakaran.',
            points: 140,
          },
        ],
      },
      {
        id: 'T4-C05-WA02',
        cuId: 'T4-C05',
        code: 'WA 02',
        title: 'Laksanakan penyelesaian masalah ACMV',
        subtitle: 'Diagnosa Airflow Switch, HP/LP Cut-Out & ujian penebatan belitan pemampat',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T4-C05-WA02-Q1',
            cuId: 'T4-C05',
            waId: 'T4-C05-WA02',
            prompt:
              'Pemampat enggan menyala walaupun termostat memanggil penyejukan dan fius kawalan sihat, manakala kipas AHU tidak meniup angin kerana tali sawatnya putus. Mengapakah pemampat tidak hidup?',
            diagramType: 'acmv_control',
            diagramLabel: 'Diagnosa Interlock Suis Aliran Udara (Airflow Switch)',
            diagramHighlight: 'AIRFLOW_LOCK',
            options: [
              'Suis aliran udara (Airflow Switch) dalam litar saling kunci keselamatan kekal terbuka kerana tiada aliran udara, menghalang gegelung penyejat membeku',
              'Kipas AHU tidak berkaitan langsung dengan litar pemampat',
              'Termostat hanya menghidupkan lampu bilik',
              'Kerana penapis udara terlalu bersih',
            ],
            correctIndex: 0,
            explanation:
              'Airflow Switch memutuskan litar gegelung penyentuh pemampat atau pemanas saluran apabila tiada tekanan aliran udara.',
            points: 140,
          },
          {
            id: 'T4-C05-WA02-Q2',
            cuId: 'T4-C05',
            waId: 'T4-C05-WA02',
            prompt:
              'Sebuah unit penyejuk trip melalui Suis Tekanan Tinggi (HP Cut-Out) selepas 5 minit beroperasi, manakala unit lain trip melalui Suis Tekanan Rendah (LP Cut-Out). Apakah punca yang sepadan?',
            diagramType: 'acmv_control',
            diagramLabel: 'Diagnosa HP Cut-Out vs LP Cut-Out Sistem ACMV',
            diagramHighlight: 'HP_TRIP',
            options: [
              'HP Trip: motor kipas kondenser/pam menara gagal atau kondenser kotor · LP Trip: kebocoran gas pendingin atau penyejat beku tersumbat',
              'Kedua-duanya berpunca daripada warna pintu panel',
              'HP Trip disebabkan gas pendingin kosong 100%',
              'LP Trip disebabkan voltan masuk terlalu tinggi 500V',
            ],
            correctIndex: 0,
            explanation:
              'HP melindungi daripada tekanan nyahcas lampau; LP melindungi pemampat daripada sedutan kering tanpa gas pendingin.',
            points: 140,
          },
          {
            id: 'T4-C05-WA02-Q3',
            cuId: 'T4-C05',
            waId: 'T4-C05-WA02',
            prompt:
              'Ujian Megger 500V DC antara terminal U-V-W pemampat hermetik (kabel dicabut) ke paip tembaga menunjukkan 0.15 MΩ selepas RCCB kerap trip. Apakah kesimpulan diagnosa?',
            diagramType: 'megger_test',
            diagramLabel: 'Ujian Penebatan Belitan Pemampat Hermetik',
            diagramHighlight: 'MEGGER_FAIL',
            options: [
              'Penebatan belitan motor pemampat telah rosak ke bumi (grounded winding) — unit pemampat disahkan rosak dalaman',
              'Bacaan 0.15 MΩ adalah normal bagi motor baharu',
              'Kerosakan hanya berpunca daripada bateri alat kawalan jauh',
              'Masalah selesai jika RCCB 30mA ditukar kepada 500mA',
            ],
            correctIndex: 0,
            explanation:
              'Bacaan < 1.0 MΩ pada terminal pemampat terasing membuktikan kebocoran penebat dalaman yang memerlukan penggantian pemampat.',
            points: 140,
          },
        ],
      },
      {
        id: 'T4-C05-WA03',
        cuId: 'T4-C05',
        code: 'WA 03',
        title: 'Laksanakan pembaikan sistem ACMV',
        subtitle: 'Pembetulan urutan fasa pemampat scroll, penggantian kapasitor & pengesahan interlock',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T4-C05-WA03-Q1',
            cuId: 'T4-C05',
            waId: 'T4-C05-WA03',
            prompt:
              'Selepas menukar penyentuh pada pemampat scroll 3-fasa, unit berbunyi bising tanpa penyejukan dan Geganti Urutan Fasa menyala merah. Apakah tindakan pembaikan tepat?',
            diagramType: 'three_phase_supply',
            diagramLabel: 'Pembetulan Urutan Fasa pada Pemampat Scroll ACMV',
            diagramHighlight: 'PHASE_SEQ',
            options: [
              'Asingkan bekalan (LOTO), kemudian tukar kedudukan dua fasa bekalan masuk (cth. L1 dan L2) di hulu pengesan fasa/motor supaya arah putaran betul',
              'Pintaskan sesentuh Geganti Urutan Fasa supaya pemampat berjalan songsang',
              'Cabut wayar bumi untuk mengurangkan bunyi bising',
              'Biarkan pemampat berjalan songsang selama 2 jam',
            ],
            correctIndex: 0,
            explanation:
              'Pemampat scroll tidak memampatkan gas apabila berpusing songsang; menukar dua fasa membetulkan urutan fasa dengan selamat.',
            points: 140,
          },
          {
            id: 'T4-C05-WA03-Q2',
            cuId: 'T4-C05',
            waId: 'T4-C05-WA03',
            prompt:
              'Apabila mengganti kapasitor larian (run capacitor) yang bengkak pada motor kipas kondenser 1-fasa, apakah spesifikasi gantian yang wajib dipatuhi?',
            diagramType: 'acmv_control',
            diagramLabel: 'Penggantian Kapasitor Motor Kipas Kondenser ACMV',
            diagramHighlight: 'HP_TRIP',
            options: [
              'Nilai kemuatan (µF) sama dan kadaran voltan kerja AC sama atau lebih tinggi (cth. 440V/450V AC), kemudian sahkan arus larian (FLA) kembali normal',
              'Pasang kapasitor elektrolitik DC 16V dengan nilai µF sepuluh kali ganda',
              'Pintaskan terus wayar kapasitor tanpa komponen',
              'Gunakan kapasitor 100V DC',
            ],
            correctIndex: 0,
            explanation:
              'Nilai µF tepat mengekalkan anjakan fasa belitan bantu manakala kadaran voltan AC ≥ 440V menahan voltan larian berterusan.',
            points: 140,
          },
          {
            id: 'T4-C05-WA03-Q3',
            cuId: 'T4-C05',
            waId: 'T4-C05-WA03',
            prompt:
              'Selepas membaiki panel kawalan ACMV yang terpelantik (mengganti OLR atau penyentuh hangus), apakah pengesahan akhir sebelum sistem diserahkan beroperasi?',
            diagramType: 'clamp_meter',
            diagramLabel: 'Pengesahan Arus Larian & Saling Kunci Selepas Pembaikan',
            diagramHighlight: 'THREE_PHASE_CLAMP',
            options: [
              'Sahkan semua interlock keselamatan bertindak (Airflow Switch, HP/LP, E-Stop), ukur arus 3 fasa seimbang di bawah FLA papan nama dan rekodkan dalam log pembaikan',
              'Tutup pintu panel dan tinggalkan tanpa mengukur arus motor',
              'Naikkan tetapan OLR ke paras maksimum supaya tidak pernah trip',
              'Tanggalkan pengikat kabel supaya mudah dibuka semula',
            ],
            correctIndex: 0,
            explanation:
              'Ujian arus larian dan fungsi interlock memastikan kerosakan punca tidak berulang.',
            points: 140,
          },
        ],
      },
    ],
  },
  {
    id: 'T4-C06',
    levelId: 'T4',
    competencyCategory: 'Core',
    code: 'CU 06',
    nossCode: 'F432-005-4:2019-C06',
    title: 'Pemasangan & Penyelenggaraan Pemula Lembut',
    englishTitle: 'SOFT STARTER INSTALLATION AND MAINTENANCE',
    summary:
      'Perancangan, pemasangan dan penyelenggaraan Pemula Lembut (Soft Starter): kawalan SCR antiparallel, Bypass Contactor, fius semikonduktor pantas & amaran kedudukan kapasitor PF.',
    emblemImage: '/src/assets/images/cu_motor_emblem_1796001231135.jpg',
    workActivities: [
      {
        id: 'T4-C06-WA01',
        cuId: 'T4-C06',
        code: 'WA 01',
        title: 'Rancang pemasangan & penyelenggaraan',
        subtitle: 'Prinsip SCR 50Hz, fius semikonduktor aR/gR & tetapan Soft Stop pam air',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T4-C06-WA01-Q1',
            cuId: 'T4-C06',
            waId: 'T4-C06-WA01',
            prompt:
              'Bagaimanakah Pemula Lembut (Soft Starter) mengurangkan arus permulaan dan kejutan tork motor aruhan 3-fasa berbanding VFD?',
            diagramType: 'soft_starter',
            diagramLabel: 'Kawalan Voltan Beransur melalui SCR / Thyristor',
            diagramHighlight: 'SCR_RAMP',
            options: [
              'Mengawal sudut nyalaan thyristor/SCR antiparallel untuk menaikkan voltan terminal secara beransur-ansur (Ramp-Up) pada frekuensi malar 50Hz',
              'Menukar frekuensi daripada 0Hz ke 50Hz secara PWM seperti VFD',
              'Menyambung perintang pasir ke dalam rotor sahaja',
              'Mematikan satu daripada tiga fasa semasa permulaan',
            ],
            correctIndex: 0,
            explanation:
              'Soft Starter mengawal voltan RMS pada frekuensi tetap 50Hz, manakala VFD mengawal kedua-dua voltan dan frekuensi.',
            points: 140,
          },
          {
            id: 'T4-C06-WA01-Q2',
            cuId: 'T4-C06',
            waId: 'T4-C06-WA01',
            prompt:
              'Apakah jenis fius khas yang mesti dirancang di bahagian masuk Soft Starter untuk melindungi komponen semikonduktor SCR apabila berlaku litar pintas motor?',
            diagramType: 'soft_starter',
            diagramLabel: 'Perlindungan Fius Semikonduktor Ultra-Pantas',
            diagramHighlight: 'SCR_RAMP',
            options: [
              'Fius Semikonduktor Bertindak Ultra-Pantas (Ultra-Rapid Semiconductor Fuse, kelas aR/gR) dengan nilai $I^2 t$ lebih rendah daripada SCR',
              'Dawai fius timah biasa 60A',
              'MCCB lengah masa panjang sahaja tanpa perlindungan SCR',
              'Kapasitor 10 µF',
            ],
            correctIndex: 0,
            explanation:
              'Pemutus litar mekanikal terlalu perlahan untuk melindungi silikon SCR; fius ultra-pantas memutus dalam pecahan kitaran.',
            points: 140,
          },
          {
            id: 'T4-C06-WA01-Q3',
            cuId: 'T4-C06',
            waId: 'T4-C06-WA01',
            prompt:
              'Dalam merancang sistem pam air tekanan tinggi menggunakan Soft Starter, apakah faedah mengaktifkan ciri "Soft Stop" (Ramp-Down Time)?',
            diagramType: 'soft_starter',
            diagramLabel: 'Lengkung Ramp-Down (Soft Stop) bagi Sistem Pam',
            diagramHighlight: 'SOFT_STOP',
            options: [
              'Menurunkan voltan & daya kilas motor secara perlahan untuk mengelakkan hentaman tekanan paip mengejut (Water Hammer) yang memecahkan injap dan paip',
              'Menggandakan kelajuan pam sebelum berhenti',
              'Mengeringkan air di dalam tangki serta-merta',
              'Meningkatkan lonjakan arus penutupan',
            ],
            correctIndex: 0,
            explanation:
              'Soft Stop melambatkan nyahpecutan pam secara terkawal supaya gelombang kejutan tekanan bendalir (water hammer) tidak berlaku.',
            points: 140,
          },
        ],
      },
      {
        id: 'T4-C06-WA02',
        cuId: 'T4-C06',
        code: 'WA 02',
        title: 'Pasang soft starter',
        subtitle: 'Bypass Contactor, amaran kedudukan kapasitor PF & kelegaan pengudaraan panel',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T4-C06-WA02-Q1',
            cuId: 'T4-C06',
            waId: 'T4-C06-WA02',
            prompt:
              'Apakah tujuan Penyentuh Pintasan (Bypass Contactor — terbina dalam atau luaran) menutup sebaik sahaja motor mencapai kelajuan penuh selepas tamat Ramp-Up?',
            diagramType: 'soft_starter',
            diagramLabel: 'Fungsi Bypass Contactor pada Soft Starter',
            diagramHighlight: 'BYPASS',
            options: [
              'Memintas SCR supaya arus larian berterusan tidak lagi melalui komponen semikonduktor, menghapuskan haba SCR serta meningkatkan kecekapan dan hayat unit',
              'Untuk memperlahankan kelajuan motor kepada separuh',
              'Untuk menukar arah putaran motor secara automatik',
              'Menggantikan suis pengasing utama panel',
            ],
            correctIndex: 0,
            explanation:
              'Bypass Contactor memintas laluan kuasa apabila pecutan selesai kerana arus berterusan melalui SCR menjana haba tinggi.',
            points: 140,
          },
          {
            id: 'T4-C06-WA02-Q2',
            cuId: 'T4-C06',
            waId: 'T4-C06-WA02',
            prompt:
              'Mengapakah Bank Kapasitor Pembetulan Faktor Kuasa TIDAK BOLEH sekali-kali disambung pada bahagian OUTPUT (sebelah motor T1/T2/T3) selepas Soft Starter?',
            diagramType: 'soft_starter',
            diagramLabel: 'Amaran Kedudukan Kapasitor PF dengan Soft Starter',
            diagramHighlight: 'NO_CAP_OUTPUT',
            options: [
              'Bentuk gelombang pensuisan SCR mencipta lonjakan arus pengecasan tinggi ke dalam kapasitor yang akan memusnahkan thyristor/SCR dengan segera',
              'Kerana kapasitor tidak berfungsi pada 50Hz',
              'Untuk menjimatkan wayar bumi',
              'Kapasitor hanya rosak jika dipasang di sebelah bekalan masuk',
            ],
            correctIndex: 0,
            explanation:
              'Kapasitor PF mesti dipasang di sebelah bekalan masuk (upstream) sebelum penyentuh utama Soft Starter, bukan di output motor.',
            points: 150,
          },
          {
            id: 'T4-C06-WA02-Q3',
            cuId: 'T4-C06',
            waId: 'T4-C06-WA02',
            prompt:
              'Semasa memasang unit Soft Starter di dalam panel kawalan MCC, apakah keperluan orientasi dan kelegaan fizikal yang wajib dipatuhi?',
            diagramType: 'soft_starter',
            diagramLabel: 'Pemasangan Tegak & Kelegaan Aliran Udara Heatsink',
            diagramHighlight: 'SCR_RAMP',
            options: [
              'Pasang secara menegak dengan jarak kelegaan atas/bawah mencukupi (cth. ≥ 100–150 mm) bagi perolakan haba heatsink tanpa kabel menghalang aliran kipas',
              'Pasang secara terbalik di lantai panel tanpa kipas',
              'Tutup kesemua lubang pengudaraan heatsink dengan span',
              'Hanya sambung dua fasa kuasa ke terminal L1 dan L2',
            ],
            correctIndex: 0,
            explanation:
              'Orientasi menegak dan kelegaan aliran udara memastikan penyejukan heatsink berfungsi mengikut spesifikasi pengeluar.',
            points: 140,
          },
        ],
      },
      {
        id: 'T4-C06-WA03',
        cuId: 'T4-C06',
        code: 'WA 03',
        title: 'Selenggara dan baiki kerosakan soft starter',
        subtitle: 'Ujian statik SCR, larangan Megger terus pada SCR & servis Bypass Contactor',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T4-C06-WA03-Q1',
            cuId: 'T4-C06',
            waId: 'T4-C06-WA03',
            prompt:
              'Unit Soft Starter kerap trip kod "Overtemperature" dan kipas heatsink tersumbat habuk. Jika diukur dengan multimeter pada blok kuasa setelah diasingkan, apakah bacaan normal rintangan merentasi pasangan SCR (L1–T1) tanpa isyarat gate?',
            diagramType: 'megger_test',
            diagramLabel: 'Pemeriksaan Terma & Ujian Statik SCR Soft Starter',
            diagramHighlight: 'ISOLATE_ELECTRONICS',
            options: [
              'Rintangan tinggi / terbuka (jika Bypass terbuka); bacaan menghampiri 0 Ω menandakan SCR telah rosak terbakar pintas (shorted SCR)',
              'Sentiasa tepat 0.01 Ω apabila tiada voltan kawalan',
              'Sentiasa membaca 50 Hz pada multimeter DC',
              'Mesti diuji menggunakan Megger 2500V DC terus merentasi SCR',
            ],
            correctIndex: 0,
            explanation:
              'SCR sihat menghalang arus tanpa picuan gate (dan JANGAN guna Megger merentasi SCR kerana akan merosakkan simpang semikonduktor!).',
            points: 150,
          },
          {
            id: 'T4-C06-WA03-Q2',
            cuId: 'T4-C06',
            waId: 'T4-C06-WA03',
            prompt:
              'Jika motor pada Soft Starter gagal melepasi mod pecutan dan memaparkan ralat "Bypass Contactor Fail" atau "SCR Overheat", apakah pemeriksaan pembaikan yang perlu dilakukan?',
            diagramType: 'soft_starter',
            diagramLabel: 'Diagnosa & Pembaikan Sesentuh Bypass Contactor',
            diagramHighlight: 'BYPASS',
            options: [
              'Periksa gegelung kawalan, sesentuh bantu dan sesentuh kuasa Bypass Contactor (jika haus/terbakar) serta periksa geganti haba dan tork lug kuasa',
              'Cabut kabel motor daripada Soft Starter dan biarkan lompang',
              'Naikkan masa Ramp-Up menjadi 10 minit tanpa beban',
              'Sambungkan kapasitor faktor kuasa ke terminal output T1-T2-T3',
            ],
            correctIndex: 0,
            explanation:
              'Jika Bypass gagal menutup, SCR terus menanggung arus larian penuh lalu panas melampau dan memicu kod kerosakan.',
            points: 140,
          },
          {
            id: 'T4-C06-WA03-Q3',
            cuId: 'T4-C06',
            waId: 'T4-C06-WA03',
            prompt:
              'Sebelum melakukan ujian penebatan (Megger) ke atas kabel motor 3-fasa yang bersambung pada Soft Starter, apakah tindakan wajib juruteknik?',
            diagramType: 'megger_test',
            diagramLabel: 'Pengasingan Elektronik Soft Starter Sebelum Ujian Megger',
            diagramHighlight: 'ISOLATE_ELECTRONICS',
            options: [
              'Asingkan dan cabut kabel motor daripada terminal output (T1, T2, T3) Soft Starter dahulu supaya voltan ujian 500V/1000V DC tidak merosakkan SCR dan papan kawalan',
              'Tekan butang Megger terus pada terminal output semasa bersambung',
              'Biarkan bekalan masuk 415V masih ON',
              'Pintaskan L1, L2 dan L3 kepada Bumi semasa ujian berjalan',
            ],
            correctIndex: 0,
            explanation:
              'Pengasingan fizikal kabel motor melindungi semikonduktor Soft Starter daripada rosak akibat voltan tinggi ujian Megger.',
            points: 140,
          },
        ],
      },
    ],
  },
  {
    id: 'T4-C07',
    levelId: 'T4',
    competencyCategory: 'Core',
    code: 'CU 07',
    nossCode: 'F432-005-4:2019-C07',
    title: 'Penyeliaan Pelaksanaan Projek Elektrik',
    englishTitle: 'ELECTRICAL PROJECT IMPLEMENTATION SUPERVISION',
    summary:
      'Perancangan penyeliaan, pelaksanaan penyeliaan tapak (BQ, VO, kawalan kualiti & keselamatan) serta penyediaan laporan prestasi projek, Borang G & H dan lukisan As-Built.',
    emblemImage: '/src/assets/images/cu_drawing_emblem_1796001229315.jpg',
    workActivities: [
      {
        id: 'T4-C07-WA01',
        cuId: 'T4-C07',
        code: 'WA 01',
        title: 'Rancang penyeliaan projek',
        subtitle: 'Carta Gantt, Laluan Kritikal (CPM), kelulusan bahan (MOS) & lukisan CSD',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T4-C07-WA01-Q1',
            cuId: 'T4-C07',
            waId: 'T4-C07-WA01',
            prompt:
              'Dalam merancang penyeliaan projek elektrik berskala besar, apakah fungsi Carta Gantt (Gantt Chart) dan Analisis Laluan Kritikal (Critical Path Method)?',
            diagramType: 'layout_plan',
            diagramLabel: 'Penjadualan Projek Elektrik & Laluan Kritikal',
            diagramHighlight: 'PROJECT_GANTT',
            options: [
              'Merancang jujukan aktiviti, garis masa sasaran (S-Curve), serta mengenal pasti tugasan kritikal yang tidak boleh tertangguh tanpa menunda tarikh siap projek',
              'Mengira jumlah rintangan elektrod bumi di tapak',
              'Melukis simbol lampu dan kipas pada pelan siling',
              'Menggantikan sijil ujian pentauliahan Borang H',
            ],
            correctIndex: 0,
            explanation:
              'Sebarang kelewatan pada aktiviti Laluan Kritikal (contohnya penghantaran MSB atau pengubah) terus menunda keseluruhan tarikh siap projek.',
            points: 140,
          },
          {
            id: 'T4-C07-WA01-Q2',
            cuId: 'T4-C07',
            waId: 'T4-C07-WA01',
            prompt:
              'Mengapakah penyelia perlu merancang semakan Kelulusan Bahan & Method Statement (MOS) sebelum kerja pemasangan dimulakan di tapak?',
            diagramType: 'layout_plan',
            diagramLabel: 'Semakan Spesifikasi Bahan & Method Statement (MOS)',
            diagramHighlight: 'AS_BUILT',
            options: [
              'Memastikan jenama, saiz kabel, sijil SIRIM/ST peralatan dan kaedah kerja mematuhi spesifikasi kontrak serta piawaian keselamatan sebelum pesanan dan pemasangan dibuat',
              'Untuk mempercepatkan pembelian kabel tiruan berharga murah',
              'Supaya kontraktor dapat menukar jenama tanpa pengetahuan pemilik',
              'Sebagai ganti kepada pelan keselamatan tapak',
            ],
            correctIndex: 0,
            explanation:
              'Kelulusan bahan awal mengelakkan kerja pembongkaran mahal apabila bahan didapati tidak menepati spesifikasi tender.',
            points: 140,
          },
          {
            id: 'T4-C07-WA01-Q3',
            cuId: 'T4-C07',
            waId: 'T4-C07-WA01',
            prompt:
              'Apakah dokumen penyelarasan antara kontraktor elektrik, mekanikal dan awam yang wajib disemak oleh penyelia sebelum pemasangan dulang kabel dan plinth?',
            diagramType: 'layout_plan',
            diagramLabel: 'Penyelarasan Lukisan Bersepadu (CSD / M&E Coordination)',
            diagramHighlight: 'PROJECT_GANTT',
            options: [
              'Lukisan Perkhidmatan Bersepadu (Combined Services Drawing - CSD) bagi mengelak pertembungan laluan kabel dengan paip air/saluran udara serta mengesahkan dimensi plinth bilik suis',
              'Pemilihan warna langsir ruang pejabat',
              'Jadual cuti tahunan kerani luar tapak',
              'Jenis tayar kenderaan pelanggan',
            ],
            correctIndex: 0,
            explanation:
              'Penyelarasan CSD mengelakkan pertembungan fizikal M&E dan menjamin kerja pembinaan plinth serta bukaan slab menepati jadual.',
            points: 140,
          },
        ],
      },
      {
        id: 'T4-C07-WA02',
        cuId: 'T4-C07',
        code: 'WA 02',
        title: 'Laksanakan penyeliaan projek',
        subtitle: 'Arahan Perubahan Kerja (VO), pemeriksaan RFI & kawalan keselamatan tapak',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T4-C07-WA02-Q1',
            cuId: 'T4-C07',
            waId: 'T4-C07-WA02',
            prompt:
              'Apakah tujuan Arahan Perubahan Kerja (Variation Order - VO) bertulis yang disahkan oleh Pegawai Penguasa/Perunding sebelum kerja tambahan tapak dilaksanakan?',
            diagramType: 'layout_plan',
            diagramLabel: 'Pengurusan Kontrak & Arahan Perubahan Kerja (VO)',
            diagramHighlight: 'AS_BUILT',
            options: [
              'Merekod serta meluluskan perubahan skop, spesifikasi atau kuantiti daripada kontrak/BQ asal secara sah dari segi kos dan lanjutan masa sebelum tuntutan dibuat',
              'Membenarkan kontraktor menukar kabel sesuka hati tanpa kelulusan',
              'Menggantikan ujian Megger papan agihan',
              'Sebagai surat pelepasan daripada pematuhan SIRIM',
            ],
            correctIndex: 0,
            explanation:
              'Kerja perubahan tanpa kelulusan VO bertulis berisiko dipertikaikan semasa penilaian bayaran kemajuan dan akaun muktamad.',
            points: 140,
          },
          {
            id: 'T4-C07-WA02-Q2',
            cuId: 'T4-C07',
            waId: 'T4-C07-WA02',
            prompt:
              'Semasa melaksanakan penyeliaan kerja tersembunyi (concealed wiring / trenching) sebelum konkrit atau pasir ditimbus, apakah tindakan wajib penyelia?',
            diagramType: 'layout_plan',
            diagramLabel: 'Pemeriksaan Kualiti & Request For Inspection (RFI)',
            diagramHighlight: 'TRENCH_DETAIL',
            options: [
              'Laksanakan pemeriksaan bersama melalui Request For Inspection (RFI), sahkan laluan konduit/ujian keterusan dan simpan rekod foto bertanda aras sebelum penutupan',
              'Biarkan kontraktor awam menimbus konkrit tanpa pemeriksaan',
              'Tunggu hingga bangunan siap sepenuhnya baru memecahkan lantai',
              'Tandatangan kelulusan RFI tanpa turun ke tapak',
            ],
            correctIndex: 0,
            explanation:
              'Pemeriksaan RFI sebelum konkrit/timbus mengesahkan konduit tidak rosak serta mengelakkan kerja pecah semula.',
            points: 140,
          },
          {
            id: 'T4-C07-WA02-Q3',
            cuId: 'T4-C07',
            waId: 'T4-C07-WA02',
            prompt:
              'Apakah tindakan penyelia apabila mendapati pekerja di tapak menggunakan alat kuasa mudah alih rosak tanpa perlindungan RCD 30mA atau bekerja tanpa PPE asas?',
            diagramType: 'loto_safety',
            diagramLabel: 'Penguatkuasaan Keselamatan Tapak & Stop Work Order',
            diagramHighlight: 'PTW_SYSTEM',
            options: [
              'Hentikan kerja tidak selamat serta-merta, asingkan alatan rosak dengan tag rosak, wajibkan bekalan dilindungi RCD 30mA dan PPE lengkap serta rekod dalam log keselamatan',
              'Biarkan pekerja terus bekerja asalkan projek cepat siap',
              'Tunggu hingga berlaku kemalangan baru menegur pekerja',
              'Cabut MCB kecemasan papan sementara tapak',
            ],
            correctIndex: 0,
            explanation:
              'Penyelia bertanggungjawab menghentikan amalan tidak selamat dan memastikan pematuhan akta keselamatan tapak.',
            points: 140,
          },
        ],
      },
      {
        id: 'T4-C07-WA03',
        cuId: 'T4-C07',
        code: 'WA 03',
        title: 'Sediakan laporan prestasi projek',
        subtitle: 'Laporan S-Curve, Borang G & H Peraturan Elektrik 1994, As-Built & Manual O&M',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T4-C07-WA03-Q1',
            cuId: 'T4-C07',
            waId: 'T4-C07-WA03',
            prompt:
              'Dalam laporan prestasi bulanan projek elektrik, apakah yang ditunjukkan apabila keluk kemajuan sebenar pada S-Curve berada di bawah keluk jadual dirancang (Planned vs Actual)?',
            diagramType: 'layout_plan',
            diagramLabel: 'Pemantauan S-Curve & Pelan Pemulihan Kelewatan Projek',
            diagramHighlight: 'PROJECT_GANTT',
            options: [
              'Projek mengalami kelewatan (negative variance), memerlukan analisis punca dan pelan pemulihan (catch-up plan) seperti penambahan tenaga kerja atau jadual bahan',
              'Projek telah siap tiga bulan lebih awal',
              'Semua bayaran projek telah dilupuskan',
              'Tiada sebarang laporan diperlukan lagi',
            ],
            correctIndex: 0,
            explanation:
              'Analisis S-Curve mengesan jurang kemajuan awal supaya pelan pemulihan dapat dilaksanakan sebelum tarikh serahan terjejas.',
            points: 140,
          },
          {
            id: 'T4-C07-WA03-Q2',
            cuId: 'T4-C07',
            waId: 'T4-C07-WA03',
            prompt:
              'Mengikut Peraturan 12–14 Peraturan-Peraturan Elektrik 1994, apakah dua borang perakuan statutori yang WAJIB dilengkapkan dan disertakan dalam laporan penyiapan sebelum bekalan TNB dimohon?',
            diagramType: 'layout_plan',
            diagramLabel: 'Dokumentasi Statutori Borang G & H (ST)',
            diagramHighlight: 'FORM_GH',
            options: [
              'Borang G (Perakuan Penyeliaan & Penyiapan) dan Borang H (Perakuan Ujian)',
              'Borang Cukai Pendapatan dan Resit Perkakasan',
              'Borang permohonan lesen kenderaan sahaja',
              'Pelan lukisan arkitek tanpa tandatangan orang kompeten',
            ],
            correctIndex: 0,
            explanation:
              'Borang G mengesahkan penyeliaan mengikut peraturan, manakala Borang H memperakui keputusan semua ujian keselamatan elektrik lulus.',
            points: 140,
          },
          {
            id: 'T4-C07-WA03-Q3',
            cuId: 'T4-C07',
            waId: 'T4-C07-WA03',
            prompt:
              'Apakah kepentingan menyertakan Lukisan Terbina (As-Built Drawings) dan Manual O&M pada hari penyerahan projek (Handover)?',
            diagramType: 'layout_plan',
            diagramLabel: 'Penyerahan Projek: As-Built & O&M Manual',
            diagramHighlight: 'AS_BUILT',
            options: [
              'Merekodkan kedudukan sebenar kabel bawah tanah, saiz kabel akhir dan pindaan tapak untuk rujukan operasi, pengesanan kerosakan dan ubah suai selamat pemilik',
              'Sekadar lukisan konsep awal yang boleh dilupuskan selepas siap',
              'Untuk menyembunyikan nombor litar DB daripada juruelektrik penyenggaraan',
              'Hanya diperlukan jika projek gagal disiapkan',
            ],
            correctIndex: 0,
            explanation:
              'Tanpa As-Built Drawing tepat, pengorekan atau pengubahsuaian masa hadapan berisiko tinggi melanggar kabel bawah tanah sedia ada.',
            points: 140,
          },
        ],
      },
    ],
  },
  {
    id: 'T4-C08',
    levelId: 'T4',
    competencyCategory: 'Core',
    code: 'CU 08',
    nossCode: 'F432-005-4:2019-C08',
    title: 'Pemasangan Pengawal Logik Boleh Aturcara (PLC)',
    englishTitle: 'PROGRAMMABLE LOGIC CONTROLLER (PLC) INSTALLATION',
    summary:
      'Perancangan pemasangan PLC, pendawaian PLC termasuk integrasi IoT (Ethernet/Modbus TCP/MQTT Gateway & sensor I/O) serta pengaturcaraan Ladder Logic dan ujian fungsi PLC.',
    emblemImage: '/src/assets/images/cu_motor_emblem_1796001231135.jpg',
    workActivities: [
      {
        id: 'T4-C08-WA01',
        cuId: 'T4-C08',
        code: 'WA 01',
        title: 'Rancang pemasangan PLC',
        subtitle: 'Pemilihan Output Relay vs Transistor, litar fail-safe E-Stop & pengasingan EMI',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T4-C08-WA01-Q1',
            cuId: 'T4-C08',
            waId: 'T4-C08-WA01',
            prompt:
              'Apakah kelebihan Modul Output Geganti (Relay Output) berbanding Modul Output Transistor semasa merancang kawalan gegelung penyentuh 240V AC secara langsung daripada PLC?',
            diagramType: 'plc_vfd_solar',
            diagramLabel: 'Pemilihan Modul Keluaran PLC (Relay vs Transistor)',
            diagramHighlight: 'PLC_LADDER',
            options: [
              'Output Geganti menyediakan pengasingan galvani dan boleh menukar beban AC (240V AC) atau DC, manakala output Transistor terhad kepada beban DC pensuisan pantas sahaja',
              'Output Transistor direka khas untuk pensuisan terus 415V AC',
              'Output Geganti tidak mempunyai had hayat mekanikal sesentuh',
              'Tiada perbezaan antara Relay dan Transistor',
            ],
            correctIndex: 0,
            explanation:
              'Output transistor akan rosak jika disambung ke AC; ia sesuai untuk beban DC laju seperti injap solenoid 24V DC atau PWM.',
            points: 140,
          },
          {
            id: 'T4-C08-WA01-Q2',
            cuId: 'T4-C08',
            waId: 'T4-C08-WA01',
            prompt:
              'Mengapakah butang Henti Kecemasan (Emergency Stop) fizikal wajib dirancang menggunakan sesentuh NC dalam litar keras (hardwired fail-safe) dan bukan bergantung kepada perisian PLC semata-mata?',
            diagramType: 'plc_vfd_solar',
            diagramLabel: 'Pendawaian Keselamatan Fail-Safe E-Stop PLC',
            diagramHighlight: 'PLC_LADDER',
            options: [
              'Jika CPU PLC terhenti (hang) atau wayar input terputus, litar perkakasan NC masih memutuskan kuasa gegelung penyentuh penggerak secara langsung dan selamat',
              'Kerana PLC tidak berupaya membaca sebarang suis butang tekan',
              'Untuk menjimatkan satu alamat output pada PLC',
              'Supaya mesin boleh terus beroperasi walaupun butang E-Stop ditekan',
            ],
            correctIndex: 0,
            explanation:
              'Piawaian keselamatan jentera menetapkan fungsi E-Stop mesti bertindak pada peringkat perkakasan fizikal (fail-safe NC).',
            points: 150,
          },
          {
            id: 'T4-C08-WA01-Q3',
            cuId: 'T4-C08',
            waId: 'T4-C08-WA01',
            prompt:
              'Apakah dokumen dan pelan fizikal panel yang wajib dirancang sebelum memulakan pendawaian sistem PLC di dalam kabinet kawalan?',
            diagramType: 'plc_vfd_solar',
            diagramLabel: 'Jadual Alamat I/O & Pengasingan Kabel Isyarat PLC',
            diagramHighlight: 'PLC_LADDER',
            options: [
              'Jadual Alamat I/O lengkap, skematik bekalan 24V DC berfius, pengasingan trunking kabel kuasa VFD daripada kabel I/O/komunikasi serta pembumian skrin kabel',
              'Melilit kabel isyarat 24V DC bersama kabel kuasa motor 415V dalam trunking yang sama',
              'Membuat pendawaian tanpa nombor tag wayar atau lukisan skematik',
              'Menggunakan satu MCB 63A terus tanpa bekalan kuasa 24V DC',
            ],
            correctIndex: 0,
            explanation:
              'Pengasingan fizikal kabel kuasa dan kabel isyarat mengelakkan gangguan elektromagnetik (EMI) ke atas input analog dan komunikasi PLC.',
            points: 140,
          },
        ],
      },
      {
        id: 'T4-C08-WA02',
        cuId: 'T4-C08',
        code: 'WA 02',
        title: 'Pasang PLC termasuk IoT',
        subtitle: 'Pendawaian I/O 24V DC (PNP/Sink), diod flyback & integrasi IIoT Gateway (Modbus TCP/MQTT)',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T4-C08-WA02-Q1',
            cuId: 'T4-C08',
            waId: 'T4-C08-WA02',
            prompt:
              'Semasa memasang sistem PLC termasuk integrasi IoT (Industrial IoT Gateway untuk pemantauan awan/SCADA), bagaimanakah sambungan komunikasi data dipasang secara selamat?',
            diagramType: 'plc_vfd_solar',
            diagramLabel: 'Pendawaian PLC bersama Industrial IoT Gateway',
            diagramHighlight: 'PLC_LADDER',
            options: [
              'Hubungkan PLC ke IIoT Gateway melalui port Ethernet (Modbus TCP / OPC UA) atau RS-485 terlindung (Modbus RTU), serta asingkan rangkaian OT/IT dengan firewall sebelum menghantar telemetri MQTT/HTTPS',
              'Sambungkan kabel kuasa 415V AC terus ke port RJ45 Ethernet PLC',
              'Gunakan wayar bumi hijau sebagai kabel komunikasi data',
              'Cabut bateri memori PLC untuk mengaktifkan sambungan IoT',
            ],
            correctIndex: 0,
            explanation:
              'Protokol industri (Modbus TCP/RTU, OPC UA) melalui kabel data terlindung dan pengasingan rangkaian OT/IT melindungi PLC daripada gangguan EMI serta ancaman siber.',
            points: 150,
          },
          {
            id: 'T4-C08-WA02-Q2',
            cuId: 'T4-C08',
            waId: 'T4-C08-WA02',
            prompt:
              'Mengapakah diod pelindung arus balik (Flyback Diode) dipasang songsang merentasi gegelung injap solenoid 24V DC yang disambung ke modul keluaran PLC?',
            diagramType: 'plc_vfd_solar',
            diagramLabel: 'Perlindungan Flyback Diode pada Beban Induktif DC PLC',
            diagramHighlight: 'PLC_LADDER',
            options: [
              'Menyerap lonjakan voltan induktif songsang (back-EMF) ketika gegelung dimatikan supaya transistor atau sesentuh modul keluaran PLC tidak rosak terbakar',
              'Untuk menukar bekalan 24V DC kepada 240V AC',
              'Supaya solenoid kekal hidup walaupun kuasa dimatikan',
              'Untuk mempercepatkan sambungan internet IoT',
            ],
            correctIndex: 0,
            explanation:
              'Beban induktif DC menjana denyutan voltan songsang tinggi apabila dinyahaktifkan; diod flyback melindungi komponen pensuisan keluaran PLC.',
            points: 140,
          },
          {
            id: 'T4-C08-WA02-Q3',
            cuId: 'T4-C08',
            waId: 'T4-C08-WA02',
            prompt:
              'Apabila memasang sensor induktif 3-wayar jenis PNP pada kad input PLC berkonfigurasi SINK (Common COM disambung ke 0V DC), bagaimanakah penyambungan wayar sensor tersebut?',
            diagramType: 'plc_vfd_solar',
            diagramLabel: 'Pendawaian Sensor PNP ke Kad Input PLC (Sink Input)',
            diagramHighlight: 'PLC_LADDER',
            options: [
              'Coklat ke +24V DC, Biru ke 0V DC, dan wayar isyarat Hitam (mengeluarkan +24V apabila mengesan) disambung ke terminal input PLC (cth. X000) dengan COM input pada 0V DC',
              'Wayar isyarat hitam disambung terus ke +24V DC tanpa melalui input PLC',
              'Terminal COM input dan sensor PNP disambung ke 240V AC',
              'Tiada perbezaan sambungan antara sensor PNP dan NPN',
            ],
            correctIndex: 0,
            explanation:
              'Sensor PNP mensuis +24V DC ke input PLC, maka terminal Common (COM) kad input mesti berada pada 0V DC untuk melengkapkan litar.',
            points: 150,
          },
        ],
      },
      {
        id: 'T4-C08-WA03',
        cuId: 'T4-C08',
        code: 'WA 03',
        title: 'Uji fungsi PLC',
        subtitle: 'Logik input NC dalam Ladder, pemasa TON, semakan Cold/Hot I/O & telemetri IoT',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T4-C08-WA03-Q1',
            cuId: 'T4-C08',
            waId: 'T4-C08-WA03',
            prompt:
              'Jika butang Henti fizikal disambung sebagai sesentuh Normally Closed (NC) pada Input X001 (sentiasa memberi 24V = 1 apabila tidak ditekan), arahan apakah mesti diletakkan dalam Ladder Logic supaya anak tangga membenarkan motor hidup?',
            diagramType: 'plc_vfd_solar',
            diagramLabel: 'Padanan Logik Input Fizikal NC dalam Ladder Logic',
            diagramHighlight: 'PLC_LADDER',
            options: [
              'Arahan Normally Open (—| |— X001), kerana bit X001 sudah bernilai TRUE (1) selagi butang Henti tidak ditekan',
              'Arahan Normally Closed (—|/|— X001)',
              'Arahan Counter CTU',
              'Tidak perlu meletakkan X001 dalam program',
            ],
            correctIndex: 0,
            explanation:
              'Input fizikal NC sentiasa menutup laluan 24V ke kad input (bit = 1); arahan —| |— membenarkan aliran logik sehingga butang ditekan atau wayar terputus.',
            points: 150,
          },
          {
            id: 'T4-C08-WA03-Q2',
            cuId: 'T4-C08',
            waId: 'T4-C08-WA03',
            prompt:
              'Apakah fungsi arahan Pemasa TON (Timer On-Delay) dengan Preset = 8 saat sebelum mengaktifkan penyentuh kedua dalam jujukan automasi PLC?',
            diagramType: 'plc_vfd_solar',
            diagramLabel: 'Jujukan Pemasa TON dalam Ladder Logic',
            diagramHighlight: 'PLC_TIMER',
            options: [
              'Melengahkan pengaktifan keluaran (Done bit = 1) sehingga input pemboleh kekal ON berterusan selama 8 saat penuh',
              'Menghidupkan keluaran selama 8 saat sebaik sahaja input dimatikan',
              'Mengira jumlah litar pintas di papan suis',
              'Menukar kelajuan CPU PLC kepada 8 Hz',
            ],
            correctIndex: 0,
            explanation:
              'TON mula mengira apabila syarat anak tangga benar dan menetapkan bit Done kepada 1 selepas tempoh Preset tercapai.',
            points: 140,
          },
          {
            id: 'T4-C08-WA03-Q3',
            cuId: 'T4-C08',
            waId: 'T4-C08-WA03',
            prompt:
              'Semasa menjalankan ujian fungsi lengkap PLC termasuk modul IoT sebelum operasi sebenar mesin, apakah turutan semakan ujian I/O yang betul?',
            diagramType: 'plc_vfd_solar',
            diagramLabel: 'Ujian Simulasi I/O, E-Stop & Pengesahan Telemetri IoT',
            diagramHighlight: 'PLC_TIMER',
            options: [
              'Sahkan setiap input fizikal (LED input & monitor perisian), uji jujukan output serta E-Stop hardwired tanpa beban kuasa motor dahulu, sahkan data register dipaparkan tepat pada papan pemuka IoT/HMI, dan pastikan tiada bit tertinggal dalam mod Force',
              'Terus jalankan mod AUTO pada beban penuh tanpa memeriksa arah putaran motor',
              'Biarkan semua bit Force ON kekal aktif di dalam PLC selepas tamat ujian',
              'Pintaskan suis had mesin supaya ujian lebih pantas',
            ],
            correctIndex: 0,
            explanation:
              'Ujian I/O titik demi titik tanpa beban kuasa mengesan kesilapan pendawaian awal sebelum motor dihidupkan dan mengesahkan ketepatan telemetri IoT.',
            points: 140,
          },
        ],
      },
    ],
  },
  {
    id: 'T4-C09',
    levelId: 'T4',
    competencyCategory: 'Core',
    code: 'CU 09',
    nossCode: 'F432-005-4:2019-C09',
    title: 'Pemasangan & Pengujian Sistem Pembumian LV',
    englishTitle: 'LOW VOLTAGE EARTHING SYSTEM INSTALLATION AND TESTING',
    summary:
      'Perancangan, pemasangan dan pengujian sistem pembumian LV (TT, TN-S): saiz adiabatik CPC, jarak rod bumi selari, ikatan ekuipotensi & kaedah 62% E-P-C.',
    emblemImage: '/src/assets/images/cu_maintenance_emblem_1796001230634.jpg',
    workActivities: [
      {
        id: 'T4-C09-WA01',
        cuId: 'T4-C09',
        code: 'WA 01',
        title: 'Rancang pemasangan sistem pembumian',
        subtitle: 'Skim TT vs TN-S, persamaan adiabatik CPC S = √(I²t)/k & rawatan tanah',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T4-C09-WA01-Q1',
            cuId: 'T4-C09',
            waId: 'T4-C09-WA01',
            prompt:
              'Mengapakah sistem pembumian premis pengguna di Malaysia bagi sambungan terus dari rangkaian atas/tiang awam TNB lazimnya dikelaskan sebagai Sistem TT dan mewajibkan perlindungan RCCB?',
            diagramType: 'three_phase_supply',
            diagramLabel: 'Senibina Pembumian TT vs TN-S',
            diagramHighlight: 'EARTH_ROD',
            options: [
              'Dalam sistem TT, pengguna menyediakan elektrod buminya sendiri tanpa sambungan logam terus ke neutral pencawang; rintangan tanah (Ra) tinggi lalu memerlukan RCCB untuk trip pantas apabila berlaku bocor bumi',
              'Kerana sistem TT tidak menggunakan sebarang elektrod bumi',
              'Kerana voltan bekalan ialah 100V DC',
              'Supaya fius 13A dapat menggantikan elektrod bumi',
            ],
            correctIndex: 0,
            explanation:
              'Rintangan tanah dalam gelung rosak bumi sistem TT mengehadkan arus rosak supaya MCB mungkin tidak sempat trip — maka RCCB adalah wajib.',
            points: 150,
          },
          {
            id: 'T4-C09-WA01-Q2',
            cuId: 'T4-C09',
            waId: 'T4-C09-WA01',
            prompt:
              'Dalam persamaan adiabatik menentukan luas keratan rentas minimum konduktor pelindung bumi ($S = \\frac{\\sqrt{I^2 t}}{k}$), apakah yang diwakili oleh $t$ dan pemalar $k$?',
            diagramType: 'cable_calculation',
            diagramLabel: 'Persamaan Adiabatik Konduktor Pelindung (CPC)',
            diagramHighlight: 'ADIABATIC',
            options: [
              '$t$ ialah masa pemutusan peranti perlindungan (saat) bagi arus rosak $I$, manakala $k$ ialah pemalar bahan konduktor & jenis penebatnya (cth. kuprum PVC = 115, XLPE = 143)',
              '$t$ ialah suhu bilik suis dan $k$ ialah harga kabel per meter',
              '$t$ ialah panjang kabel dalam meter',
              'Persamaan ini hanya digunakan untuk sistem 12V DC',
            ],
            correctIndex: 0,
            explanation:
              'Memastikan $S$ mencukupi menjamin konduktor bumi tidak melebur akibat haba litar pintas sebelum pemutus litar trip.',
            points: 150,
          },
          {
            id: 'T4-C09-WA01-Q3',
            cuId: 'T4-C09',
            waId: 'T4-C09-WA01',
            prompt:
              'Apakah jenis bahan rawatan tanah (Earth Enhancement Compound) yang wajar dirancang untuk tanah berpasir/berbatu berintangan tinggi tanpa menghakis rod tembaga?',
            diagramType: 'three_phase_supply',
            diagramLabel: 'Perancangan Rawatan Tanah (Bentonite / Chemical Earthing)',
            diagramHighlight: 'EARTH_ROD',
            options: [
              'Sebatian Bentonite-Graphite atau konduktif bebas kakisan yang mengekalkan lembapan serta rintangan rendah (elakkan garam kasar biasa yang mengakis rod)',
              'Menuang minyak enjin terpakai di sekeliling rod bumi',
              'Membalut rod tembaga dengan plastik PVC kedap air',
              'Mengisi lubang bumi dengan serpihan kaca kering',
            ],
            correctIndex: 0,
            explanation:
              'Sebatian bentonite/karbon konduktif merendahkan rintangan sentuhan tanah secara kekal tanpa merosakkan elektrod kuprum.',
            points: 140,
          },
        ],
      },
      {
        id: 'T4-C09-WA02',
        cuId: 'T4-C09',
        code: 'WA 02',
        title: 'Pasang sistem pembumian LV',
        subtitle: 'Jarak rod bumi selari, kimpalan eksotermik, Earth Chamber & ikatan ekuipotensi',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T4-C09-WA02-Q1',
            cuId: 'T4-C09',
            waId: 'T4-C09-WA02',
            prompt:
              'Apabila memasang beberapa batang rod elektrod kuprum secara selari di dalam lubang pemeriksaan bumi (Earth Pit) untuk merendahkan rintangan tanah (Ra), berapakah jarak pemisahan minimum yang disyorkan?',
            diagramType: 'three_phase_supply',
            diagramLabel: 'Susunan Rod Elektrod Bumi Selari',
            diagramHighlight: 'EARTH_ROD',
            options: [
              'Sekurang-kurangnya sama dengan panjang/kedalaman rod yang ditanam (atau 1–2× panjang rod, cth. ≥ 2–3 meter) supaya zon rintangan tanah tidak bertindih',
              '5 cm bersebelahan di dalam lubang simen yang sama',
              '1000 meter berasingan',
              'Rod selari tidak boleh disambung dengan jalur tembaga',
            ],
            correctIndex: 0,
            explanation:
              'Menanam rod terlalu rapat menyebabkan hemisfera keupayaan bertindih lalu mengurangkan keberkesanan sambungan selari.',
            points: 140,
          },
          {
            id: 'T4-C09-WA02-Q2',
            cuId: 'T4-C09',
            waId: 'T4-C09-WA02',
            prompt:
              'Mengapakah Ikatan Ekuipotensi Utama (Main Equipotential Bonding) wajib dipasang antara Terminal Bumi Utama (MET) dengan paip air logam masuk dan struktur keluli bangunan?',
            diagramType: 'three_phase_supply',
            diagramLabel: 'Ikatan Ekuipotensi Utama pada Paip Logam & Struktur',
            diagramHighlight: 'EARTH_ROD',
            options: [
              'Menyamakan keupayaan voltan antara semua bahagian logam terdedah supaya tiada beza keupayaan sentuhan berbahaya wujud semasa kerosakan bumi',
              'Untuk menyalurkan arus beban 415V melalui paip air bangunan',
              'Untuk menghalang air mengalir ke dalam tangki',
              'Hanya untuk menggantikan wayar neutral pada DB',
            ],
            correctIndex: 0,
            explanation:
              'Ikatan ekuipotensi menghapuskan voltan sentuhan berbahaya apabila pengguna menyentuh rangka logam elektrik dan paip logam serentak.',
            points: 140,
          },
          {
            id: 'T4-C09-WA02-Q3',
            cuId: 'T4-C09',
            waId: 'T4-C09-WA02',
            prompt:
              'Apakah kelebihan menyambung jalur tembaga (Copper Tape) ke rod bumi bawah tanah menggunakan Kimpalan Eksotermik (Exothermic / Cadweld) berbanding pengapit skru biasa?',
            diagramType: 'three_phase_supply',
            diagramLabel: 'Sambungan Kekal Kimpalan Eksotermik & Earth Chamber',
            diagramHighlight: 'EARTH_ROD',
            options: [
              'Membentuk ikatan molekul kuprum kekal yang kalis kakisan tanah, tidak longgar akibat getaran serta mampu membawa arus rosak tinggi tanpa merosot',
              'Ia boleh dibuka dengan jari tangan pada bila-bila masa',
              'Ia menambah rintangan sambungan kepada 100 Ω',
              'Ia hanya digunakan untuk wayar plastik',
            ],
            correctIndex: 0,
            explanation:
              'Sambungan eksotermik kekal tahan kakisan dalam tanah berbanding pengapit mekanikal.',
            points: 140,
          },
        ],
      },
      {
        id: 'T4-C09-WA03',
        cuId: 'T4-C09',
        code: 'WA 03',
        title: 'Uji sistem pembumian LV',
        subtitle: 'Kaedah Fall-of-Potential 62% (E-P-C), ujian Zs & tindakan penurunan Ra',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T4-C09-WA03-Q1',
            cuId: 'T4-C09',
            waId: 'T4-C09-WA03',
            prompt:
              'Apakah syarat pengesahan dalam ujian rintangan elektrod bumi kaedah Fall-of-Potential apabila pancang voltan P digerakkan ke 52%, 62%, dan 72% jarak E–C?',
            diagramType: 'megger_test',
            diagramLabel: 'Pengesahan Zon Dataran (Plateau) Ujian E-P-C',
            diagramHighlight: 'EARTH_TESTER',
            options: [
              'Ketiga-tiga bacaan (R1, R2, R3) mestilah hampir sekata (perbezaan < 5%); bacaan tengah pada 62% diambil sebagai rintangan elektrod bumi sebenar',
              'Bacaan pada 52% mesti 10 kali lebih tinggi daripada 72%',
              'Pancang C mesti disentuh dengan kabel hidup 240V',
              'Pautan bumi MSB mesti kekal tersambung kepada paip air',
            ],
            correctIndex: 0,
            explanation:
              'Bacaan mendatar di sekitar 62% membuktikan pancang arus C cukup jauh untuk mengelak pertindihan medan antara E dan C.',
            points: 140,
          },
          {
            id: 'T4-C09-WA03-Q2',
            cuId: 'T4-C09',
            waId: 'T4-C09-WA03',
            prompt:
              'Apakah tujuan Ujian Galangan Gelung Rosak Bumi (Earth Fault Loop Impedance - $Z_s$) pada hujung litar akhir berbanding ujian rintangan rod bumi (Ra) semata-mata?',
            diagramType: 'megger_test',
            diagramLabel: 'Ujian Galangan Gelung Rosak Bumi (Zs = Ze + R1 + R2)',
            diagramHighlight: 'EARTH_TESTER',
            options: [
              'Mengesahkan keseluruhan laluan arus rosak bumi cukup rendah supaya peranti perlindungan (MCB/Fius/RCCB) sempat trip dalam masa selamat',
              'Mengukur suhu bilik suis MSB sahaja',
              'Menggantikan ujian kekutuban soket 13A',
              'Menguji kelajuan putaran motor 3-fasa',
            ],
            correctIndex: 0,
            explanation:
              'Nilai $Z_s$ menentukan magnitud arus rosak ($I_f = U_0 / Z_s$) untuk memastikan pelantikan pantas dalam had masa keselamatan.',
            points: 150,
          },
          {
            id: 'T4-C09-WA03-Q3',
            cuId: 'T4-C09',
            waId: 'T4-C09-WA03',
            prompt:
              'Jika bacaan ujian rintangan elektrod bumi (Ra) didapati terlalu tinggi melebihi had sasaran MSB (cth. > 1 Ω), apakah langkah pembetulan kejuruteraan yang tepat?',
            diagramType: 'three_phase_supply',
            diagramLabel: 'Tindakan Penurunan Rintangan Elektrod Bumi',
            diagramHighlight: 'EARTH_ROD',
            options: [
              'Tambah kedalaman rod, tambah bilangan rod selari pada jarak ≥ 2–3 meter dengan jalur tembaga dan gunakan rawatan tanah Bentonite konduktif',
              'Putuskan wayar bumi daripada terminal MET',
              'Gunakan rod kayu sebagai pengganti tembaga',
              'Siram minyak pelincir enjin ke dalam earth chamber',
            ],
            correctIndex: 0,
            explanation:
              'Menambah kedalaman ke lapisan tanah lembap dan memasang rod selari pada jarak mencukupi menurunkan Ra secara berkesan.',
            points: 140,
          },
        ],
      },
    ],
  },
  {
    id: 'T4-E01',
    levelId: 'T4',
    competencyCategory: 'Elektif',
    code: 'EL 01',
    nossCode: 'F432-005-4:2019-E01',
    title: 'Sistem Motor Arus Terus (DC) (Elektif)',
    englishTitle: 'DC MOTOR SYSTEM INSTALLATION AND MAINTENANCE',
    summary:
      'Elektif: Perancangan, pemasangan dan penyelenggaraan sistem Motor Arus Terus (Shunt, Series, Compound), bahaya litar medan terbuka, komutator & berus karbon serta kawalan kelajuan DC.',
    emblemImage: '/src/assets/images/cu_motor_emblem_1796001231135.jpg',
    workActivities: [
      {
        id: 'T4-E01-WA01',
        cuId: 'T4-E01',
        code: 'WA 01',
        title: 'Rancang pemasangan & penyelenggaraan',
        subtitle: 'Ciri Motor DC Shunt/Siri, geganti Field Loss & kawalan Armatur vs Medan',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T4-E01-WA01-Q1',
            cuId: 'T4-E01',
            waId: 'T4-E01-WA01',
            prompt:
              'Mengapakah geganti kehilangan medan (Field Loss Relay) wajib dirancang pada Motor DC Pirau (DC Shunt Motor) sekiranya sambungan belitan medan (F1–F2) terputus ketika berjalan tanpa beban?',
            diagramType: 'dc_motor',
            diagramLabel: 'Kesan Litar Medan Terbuka pada Motor DC Shunt',
            diagramHighlight: 'FIELD_LOSS',
            options: [
              'Fluks magnet jatuh menghampiri sifar ($N \\propto E_b / \\Phi$), menyebabkan motor memecut ke kelajuan melampau (Overspeed Runaway) yang boleh menghancurkan rotor secara empar',
              'Motor berhenti sejuk dengan selamat serta-merta',
              'Motor menukar voltan DC kepada AC 50Hz',
              'Kelajuan motor menjadi tetap pada 500 RPM',
            ],
            correctIndex: 0,
            explanation:
              'Kerana $N \\propto 1/\\Phi$, kehilangan arus medan menyebabkan motor DC pirau memecut di luar kawalan kecuali diputuskan oleh Field Loss Relay.',
            points: 150,
          },
          {
            id: 'T4-E01-WA01-Q2',
            cuId: 'T4-E01',
            waId: 'T4-E01-WA01',
            prompt:
              'Mengapakah Motor DC Siri (DC Series Motor) TIDAK BOLEH dirancang beroperasi tanpa beban mekanikal tetap pada acinya?',
            diagramType: 'dc_motor',
            diagramLabel: 'Ciri Daya Kilas & Kelajuan Motor DC Siri',
            diagramHighlight: 'SERIES_MOTOR',
            options: [
              'Pada keadaan tanpa beban, arus armatur/medan amat kecil menyebabkan fluks magnet sangat lemah lalu kelajuan motor melonjak ke tahap merbahaya',
              'Motor DC Siri tidak mempunyai daya kilas permulaan',
              'Motor DC Siri hanya berjalan menggunakan bekalan AC 415V',
              'Berus karbonnya hanya berfungsi apabila diputar dengan tangan',
            ],
            correctIndex: 0,
            explanation:
              'Motor DC Siri memberi tork mula amat tinggi (sesuai untuk kren & win) tetapi wajib bersambung tetap kepada beban untuk mengelak overspeed.',
            points: 140,
          },
          {
            id: 'T4-E01-WA01-Q3',
            cuId: 'T4-E01',
            waId: 'T4-E01-WA01',
            prompt:
              'Dalam merancang kawalan kelajuan Motor DC menggunakan Pemacu DC (DC Drive), apakah perbezaan julat Kawalan Voltan Armatur berbanding Pelemahan Medan (Field Weakening)?',
            diagramType: 'dc_motor',
            diagramLabel: 'Kawalan Voltan Armatur vs Pelemahan Medan Motor DC',
            diagramHighlight: 'SPEED_CONTROL',
            options: [
              'Kawalan Voltan Armatur mengawal kelajuan DARI 0 HINGGA KELAJUAN ASAS (tork malar); Pelemahan Medan menaikkan kelajuan MELEBIHI KELAJUAN ASAS (kuasa malar)',
              'Pelemahan Medan hanya menurunkan kelajuan kepada sifar',
              'Kawalan Armatur membolehkan motor mencapai kelajuan infiniti',
              'Kedua-duanya hanya berfungsi untuk motor 3-fasa sangkar tupai',
            ],
            correctIndex: 0,
            explanation:
              'Kawalan armatur memberi tork malar di bawah kelajuan asas, manakala pelemahan medan menaikkan RPM di atas kelajuan asas pada kuasa malar.',
            points: 150,
          },
        ],
      },
      {
        id: 'T4-E01-WA02',
        cuId: 'T4-E01',
        code: 'WA 02',
        title: 'Pasang sistem motor DC',
        subtitle: 'Penukaran arah putaran A1-A2/F1-F2, blower penyejukan paksa & ujian pra-hidup',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T4-E01-WA02-Q1',
            cuId: 'T4-E01',
            waId: 'T4-E01-WA02',
            prompt:
              'Bagaimanakah cara menukar arah putaran sebuah Motor DC Pirau (Shunt) apabila didapati berpusing terbalik semasa pemasangan?',
            diagramType: 'dc_motor',
            diagramLabel: 'Penukaran Arah Putaran Motor DC',
            diagramHighlight: 'REVERSE_DC',
            options: [
              'Menterbalikkan kekutuban SAMA ADA punca Armatur (A1–A2) ATAU punca Medan (F1–F2) sahaja — jangan terbalikkan kedua-duanya serentak',
              'Menterbalikkan kedua-dua punca bekalan masuk DC serentak ke motor lengkap',
              'Menanggalkan berus karbon daripada pemegangnya',
              'Menggunakan fius lebih besar',
            ],
            correctIndex: 0,
            explanation:
              'Jika kedua-dua belitan diterbalikkan serentak, arah daya kilas kekal sama; balikkan satu belitan sahaja.',
            points: 140,
          },
          {
            id: 'T4-E01-WA02-Q2',
            cuId: 'T4-E01',
            waId: 'T4-E01-WA02',
            prompt:
              'Mengapakah motor DC industri berkuasa besar dipasang dengan unit kipas penyejukan paksa luaran (Forced Cooling Blower) yang berinterlock dengan DC Drive?',
            diagramType: 'dc_motor',
            diagramLabel: 'Pemasangan Penyejukan Paksa Motor DC',
            diagramHighlight: 'SPEED_CONTROL',
            options: [
              'Supaya aliran udara penyejukan ke atas armatur dan komutator kekal mencukupi walaupun motor beroperasi lama pada kelajuan rendah tork tinggi',
              'Untuk menukar arah putaran rotor tanpa elektrik',
              'Untuk menaikkan voltan armatur menjadi 11kV',
              'Supaya berus karbon cepat haus',
            ],
            correctIndex: 0,
            explanation:
              'Pada kelajuan rendah, kipas aci terbina dalam tidak menghasilkan angin mencukupi; blower luaran menghalang lampau panas belitan.',
            points: 140,
          },
          {
            id: 'T4-E01-WA02-Q3',
            cuId: 'T4-E01',
            waId: 'T4-E01-WA02',
            prompt:
              'Apakah ujian wajib terhadap belitan dan penebatan motor DC yang baru dipasang sebelum disambung ke Pemacu DC (DC Drive)?',
            diagramType: 'megger_test',
            diagramLabel: 'Pengesahan Belitan & Penebatan Motor DC Sebelum Hidup',
            diagramHighlight: 'ISOLATE_ELECTRONICS',
            options: [
              'Asingkan kabel daripada DC Drive dahulu, ukur IR armatur & medan ke bumi (≥ 1.0 MΩ pada 500V/1000V DC), sahkan keterusan A1-A2 & F1-F2 serta pastikan medan bertenaga sebelum armatur',
              'Jalankan Megger 1000V terus ke terminal output thyristor DC Drive',
              'Salurkan voltan armatur penuh tanpa menyambung litar medan',
              'Pasang aci motor tanpa penjajaran coupling',
            ],
            correctIndex: 0,
            explanation:
              'Mengasingkan DC Drive melindungi komponen semikonduktor thyristor daripada voltan ujian tinggi Megger.',
            points: 140,
          },
        ],
      },
      {
        id: 'T4-E01-WA03',
        cuId: 'T4-E01',
        code: 'WA 03',
        title: 'Selenggara sistem motor DC',
        subtitle: 'Komutator high mica/undercutting, bedding berus karbon & pembersihan habuk karbon',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T4-E01-WA03-Q1',
            cuId: 'T4-E01',
            waId: 'T4-E01-WA03',
            prompt:
              'Semasa penyelenggaraan berkala Motor DC, apakah punca percikan bunga api (sparking) berlebihan pada berus karbon dan komutator selain kehausan panjang berus?',
            diagramType: 'dc_motor',
            diagramLabel: 'Pemeriksaan Komutator & Berus Karbon Motor DC',
            diagramHighlight: 'COMMUTATOR',
            options: [
              'Permukaan komutator kotor/tidak rata (eccentric), penebat mika antara segmen tersembul tinggi (high mica), tekanan spring tidak sekata atau kedudukan neutral brush lari',
              'Suhu bilik terlalu sejuk',
              'Warna kabel bekalan merah dan hitam terlalu terang',
              'Voltan AC 50Hz terlalu stabil',
            ],
            correctIndex: 0,
            explanation:
              'High mica menyebabkan berus melompat lalu mencetuskan arka; mica undercutting dan bedding berus memulihkan sentuhan lancar.',
            points: 140,
          },
          {
            id: 'T4-E01-WA03-Q2',
            cuId: 'T4-E01',
            waId: 'T4-E01-WA03',
            prompt:
              'Bagaimanakah kaedah betul melakukan "bedding-in" semasa menggantikan set berus karbon baharu pada komutator Motor DC?',
            diagramType: 'dc_motor',
            diagramLabel: 'Proses Bedding Berus Karbon & Tekanan Spring',
            diagramHighlight: 'COMMUTATOR',
            options: [
              'Gunakan kertas pasir bukan pengalir halus (glass paper/commutator stone — BUKAN emery cloth logam!) menghadap berus, vakum bersih habuk dan sahkan tekanan spring seragam',
              'Gunakan kertas pasir emery logam kasar dan biarkan serpihan besi di celah komutator',
              'Campurkan gred berus karbon berbeza dalam satu pemegang',
              'Potong spring pemegang supaya sentuhan longgar',
            ],
            correctIndex: 0,
            explanation:
              'Emery cloth mengandungi zarah pengalir yang boleh memintaskan segmen komutator; kertas pasir bukan pengalir menjamin lengkungan sentuhan bersih.',
            points: 150,
          },
          {
            id: 'T4-E01-WA03-Q3',
            cuId: 'T4-E01',
            waId: 'T4-E01-WA03',
            prompt:
              'Mengapakah habuk karbon yang berkumpul di celah alur penebat komutator dan penebat pemegang berus wajib dibersihkan semasa penyelenggaraan?',
            diagramType: 'dc_motor',
            diagramLabel: 'Pembersihan Alur Komutator & Pencegahan Flashover',
            diagramHighlight: 'COMMUTATOR',
            options: [
              'Habuk karbon bersifat pengalir; pengumpulannya di celah mika mencipta laluan pintas antara segmen komutator, kejatuhan penebatan ke bumi dan risiko ring-fire / flashover',
              'Untuk menukar warna tembaga komutator menjadi biru terang',
              'Kerana habuk karbon meningkatkan kelajuan motor dengan selamat',
              'Untuk menanggalkan filem patina pelindung secara kasar',
            ],
            correctIndex: 0,
            explanation:
              'Habuk berus konduktif menyebabkan tracking antara segmen komutator bersebelahan dan merendahkan bacaan penebatan armatur.',
            points: 140,
          },
        ],
      },
    ],
  },
];

export const FINAL_CHALLENGE_T4_ID = 'FINAL-TAHAP4';

export const FINAL_CHALLENGE_T4: WorkActivity = {
  id: FINAL_CHALLENGE_T4_ID,
  cuId: 'T4-FINAL',
  code: 'CABARAN AKHIR',
  title: 'Peperiksaan Bersepadu Tahap 4 (F432-005-4:2019)',
  subtitle: 'Menggabungkan kesemua 10 Unit Kompetensi (9 Core + 1 Elektif)',
  passThresholdPercent: 75,
  questions: [
    {
      id: 'FIN4-Q1',
      cuId: 'T4-FINAL',
      waId: FINAL_CHALLENGE_T4_ID,
      prompt:
        '[CU 01 · Papan Suis Utama LV] Sebelum mengeluarkan unit ACB draw-out dari kubikel MSB untuk diservis, urutan langkah keselamatan yang manakah betul?',
      diagramType: 'hv_substation',
      diagramLabel: 'Prosedur Racking Out & Keselamatan Spring ACB',
      diagramHighlight: 'ACB_POSITIONS',
      options: [
        'Buka (OPEN) ACB → rack keluar ke TEST/ISOLATED → lepaskan cas spring penutup (DISCHARGED) → kunci LOTO & shutter palang bas',
        'Rack keluar ACB semasa masih bertutup ON dan spring penuh',
        'Biarkan shutter palang bas terbuka semasa bekerja',
        'Matikan suis lampu bilik sahaja',
      ],
      correctIndex: 0,
      explanation:
        'ACB hanya boleh dirack keluar dalam keadaan OPEN dengan pelepasan cas spring mekanikal dan penguncian shutter palang bas.',
      points: 240,
    },
    {
      id: 'FIN4-Q2',
      cuId: 'T4-FINAL',
      waId: FINAL_CHALLENGE_T4_ID,
      prompt:
        '[CU 01 · MSB & APFC] Sebuah kilang beban 450 kW pada cos φ₁ = 0.78 (tan φ₁=0.802) mahu menaikkan cos φ kepada 0.96 (tan φ₂=0.292) untuk mengelak penalti TNB < 0.85. Berapakah saiz kVAR kapasitor minimum diperlukan?',
      diagramType: 'power_factor',
      diagramLabel: 'Pengiraan Kapasitor APFC pada MSB',
      diagramHighlight: 'CAPACITOR_KVAR',
      options: [
        '≈ 229.5 kVAR (pilih panel APFC 240–250 kVAR detuned)',
        '≈ 450 kVAR',
        '≈ 81 kVAR',
        '≈ 120 kVAR',
      ],
      correctIndex: 0,
      explanation:
        'Qc = 450 × (0.802 − 0.292) = 229.5 kVAR.',
      points: 250,
    },
    {
      id: 'FIN4-Q3',
      cuId: 'T4-FINAL',
      waId: FINAL_CHALLENGE_T4_ID,
      prompt:
        '[CU 02 · Pengubah Pengagihan] Geganti Buchholz mengaktifkan "Buchholz Alarm" peringkat pertama tanpa mengetrip suis HV. Apakah tindakan orang kompeten?',
      diagramType: 'hv_substation',
      diagramLabel: 'Tindakan Terhadap Isyarat Alarm Geganti Buchholz',
      diagramHighlight: 'BUCHHOLZ',
      options: [
        'Jalankan pensampelan gas daripada injap Buchholz dan ujian DGA minyak serta periksa paras konservator/suhu pengubah; asingkan segera jika gas mudah terbakar dikesan',
        'Potong wayar penggera supaya bunyi berhenti',
        'Tuang air paip ke dalam tangki konservator',
        'Tukar kedudukan Off-Circuit Tap Changer semasa pengubah hidup',
      ],
      correctIndex: 0,
      explanation:
        'Analisis gas Buchholz/DGA membezakan antara udara terperangkap dan penguraian minyak akibat kerosakan dalaman.',
      points: 250,
    },
    {
      id: 'FIN4-Q4',
      cuId: 'T4-FINAL',
      waId: FINAL_CHALLENGE_T4_ID,
      prompt:
        '[CU 03 · Kabel Bawah Tanah LV] Apakah alat untuk menentukan jarak tepat lokasi kerosakan litar pintas/terputus pada kabel bawah tanah XLPE/SWA sepanjang 300 meter, serta lapisan wajib di atas kabel dalam parit?',
      diagramType: 'layout_plan',
      diagramLabel: 'Pengesanan Kerosakan TDR & Perlindungan Parit Kabel',
      diagramHighlight: 'TRENCH_DETAIL',
      options: [
        'Time Domain Reflectometer (TDR) untuk jarak kerosakan; parit kabel mesti beralaskan pasir halus, plat pelindung mekanikal dan pita amaran ~300mm di atas kabel',
        'Gunakan Clamp Meter dan tanam kabel di atas batu kasar tanpa pita amaran',
        'Hanya gunakan pena penguji neon',
        'Tuang konkrit tanpa pasir',
      ],
      correctIndex: 0,
      explanation:
        'TDR mengesan jarak kerosakan dengan pantulan denyutan, manakala alas pasir + slab pelindung + pita amaran melindungi kabel bawah tanah.',
      points: 240,
    },
    {
      id: 'FIN4-Q5',
      cuId: 'T4-FINAL',
      waId: FINAL_CHALLENGE_T4_ID,
      prompt:
        '[CU 04 · Talian Atas LV] Mengapakah Penebat Umbang (Stay Insulator) dipasang pada dawai umbang tiang LV dan penyambung jenis apakah digunakan untuk menyambung servis ke kabel ABC?',
      diagramType: 'overhead_line',
      diagramLabel: 'Keselamatan Dawai Umbang & Penyambung IPC Talian ABC',
      diagramHighlight: 'STAY_INSULATOR',
      options: [
        'Stay Insulator mengasingkan bahagian bawah dawai umbang daripada bahagian atas jika berlaku kebocoran fasa; servis disambung menggunakan Insulation Piercing Connector (IPC)',
        'Stay Insulator menyambung fasa L1 ke bumi dan servis disambung dengan pita kertas',
        'Kedua-duanya tidak diperlukan pada talian ABC',
        'Talian atas dibenarkan bersentuhan dengan bumbung lori',
      ],
      correctIndex: 0,
      explanation:
        'Stay insulator melindungi orang awam di paras jalan dan IPC menembusi penebat ABC secara kalis air.',
      points: 240,
    },
    {
      id: 'FIN4-Q6',
      cuId: 'T4-FINAL',
      waId: FINAL_CHALLENGE_T4_ID,
      prompt:
        '[CU 05 · Diagnosa ACMV] Pemampat penyejuk komersial berhenti setiap 5 minit melalui Suis Tekanan Tinggi (HP Cut-Out). Pemeriksaan elektrik menunjukkan motor pemampat baik, tetapi bahagian luaran kondenser amat panas. Apakah pemeriksaan elektrik seterusnya?',
      diagramType: 'acmv_control',
      diagramLabel: 'Diagnosa Kerosakan HP Cut-Out Sistem ACMV',
      diagramHighlight: 'HP_TRIP',
      options: [
        'Periksa bekalan, kapasitor larian, OLR dan belitan motor kipas kondenser (atau pam air menara penyejuk) serta kebersihan sirip gegelung kondenser',
        'Tanggalkan dawai suis HP supaya pemampat berjalan tanpa perlindungan',
        'Isi lebih banyak gas pendingin sehingga melebihi had',
        'Tukar tali sawat AHU kepada lebih longgar',
      ],
      correctIndex: 0,
      explanation:
        'Kipas kondenser yang mati tidak membuang haba menyebabkan tekanan nyahcas melonjak dan memicu HP Cut-Out.',
      points: 240,
    },
    {
      id: 'FIN4-Q7',
      cuId: 'T4-FINAL',
      waId: FINAL_CHALLENGE_T4_ID,
      prompt:
        '[CU 06 · Pemula Lembut / Soft Starter] Apakah fungsi Bypass Contactor pada Soft Starter selepas motor mencapai kelajuan penuh, dan di manakah kapasitor faktor kuasa mesti diletakkan?',
      diagramType: 'soft_starter',
      diagramLabel: 'Operasi Bypass Contactor & Kedudukan Kapasitor',
      diagramHighlight: 'BYPASS',
      options: [
        'Bypass Contactor memintas SCR bagi mengurangkan haba berterusan; sebarang kapasitor faktor kuasa MESTI dipasang di sebelah bekalan masuk (upstream), bukan di terminal output motor',
        'Kapasitor mesti dipasang di output motor selepas SCR',
        'Bypass Contactor terbuka semasa motor berjalan penuh',
        'Soft Starter tidak menggunakan semikonduktor SCR',
      ],
      correctIndex: 0,
      explanation:
        'Kapasitor pada output akan merosakkan SCR akibat lonjakan arus pensuisan; ia wajib diletakkan di hulu sebelum penyentuh utama.',
      points: 250,
    },
    {
      id: 'FIN4-Q8',
      cuId: 'T4-FINAL',
      waId: FINAL_CHALLENGE_T4_ID,
      prompt:
        '[CU 07 · Penyeliaan Projek] Sebelum permohonan meter TNB dan penyerahan projek bangunan komersial siap dilaksanakan, apakah dokumen statutori dan teknikal yang wajib disahkan?',
      diagramType: 'layout_plan',
      diagramLabel: 'Borang G & H, As-Built Drawing & O&M Manual',
      diagramHighlight: 'FORM_GH',
      options: [
        'Borang G & Borang H (Peraturan Elektrik 1994) oleh Orang Kompeten bersama Lukisan Terbina (As-Built Drawings) dan Manual O&M lengkap',
        'Pelan lakaran awal arkitek tanpa tandatangan ujian',
        'Resit pembelian alatan tangan sahaja',
        'Borang pengisytiharan lisan tanpa dokumen bertulis',
      ],
      correctIndex: 0,
      explanation:
        'Borang G & H mematuhi Peraturan Elektrik 1994 manakala As-Built & Manual O&M memastikan rekod penyelenggaraan masa depan yang tepat.',
      points: 240,
    },
    {
      id: 'FIN4-Q9',
      cuId: 'T4-FINAL',
      waId: FINAL_CHALLENGE_T4_ID,
      prompt:
        '[CU 08 · Pemasangan PLC & IoT] Dalam pemasangan PLC dengan IoT Gateway, butang Henti fizikal jenis NC disambung ke Input X001 dan butang E-Stop dipasang. Apakah prinsip reka bentuk yang tepat?',
      diagramType: 'plc_vfd_solar',
      diagramLabel: 'Keselamatan Hardwired E-Stop, Logik Input NC & IIoT PLC',
      diagramHighlight: 'PLC_LADDER',
      options: [
        'Gunakan arahan —| |— X001 dalam Ladder bagi input fizikal NC, kekalkan E-Stop NC secara hardwired fail-safe, dan hubungkan PLC ke IoT Gateway melalui port Ethernet/RS-485 terasing',
        'Gunakan E-Stop jenis NO di dalam perisian PLC sahaja tanpa pemutus perkakasan',
        'Sambungkan beban kuasa 415V terus ke port Ethernet PLC',
        'Output Transistor digunakan untuk pensuisan langsung 240V AC',
      ],
      correctIndex: 0,
      explanation:
        'Input NC fizikal sentiasa HIGH sehingga ditekan, litar E-Stop kekal fail-safe perkakasan, dan telemetri IoT menggunakan antara muka data terasing.',
      points: 250,
    },
    {
      id: 'FIN4-Q10',
      cuId: 'T4-FINAL',
      waId: FINAL_CHALLENGE_T4_ID,
      prompt:
        '[CU 09 · Sistem Pembumian LV] Mengapakah jarak antara rod bumi selari mesti sekurang-kurangnya sama dengan kedalaman rod, dan apakah maksud pemalar $k$ dalam persamaan adiabatik $S = \\frac{\\sqrt{I^2 t}}{k}$?',
      diagramType: 'cable_calculation',
      diagramLabel: 'Reka Bentuk Elektrod Selari & Persamaan Adiabatik CPC',
      diagramHighlight: 'ADIABATIC',
      options: [
        'Mengelak pertindihan zon rintangan tanah antara rod; pemalar $k$ bergantung kepada bahan konduktor (kuprum/aluminium) dan had suhu penebatnya',
        'Rod mesti ditanam rapat 2 cm antara satu sama lain dan $k$ ialah harga kabel',
        'Persamaan adiabatik hanya untuk mengira bil elektrik',
        'Sistem TT tidak memerlukan elektrod bumi atau RCCB',
      ],
      correctIndex: 0,
      explanation:
        'Pemisahan rod memaksimumkan pengurangan Ra dan formula adiabatik memastikan konduktor CPC tahan tenaga haba $I^2 t$ kerosakan bumi.',
      points: 250,
    },
    {
      id: 'FIN4-Q11',
      cuId: 'T4-FINAL',
      waId: FINAL_CHALLENGE_T4_ID,
      prompt:
        '[EL 01 · Sistem Motor DC] Apakah risiko paling berbahaya sekiranya litar medan (F1–F2) Motor DC Pirau (Shunt) terputus ketika berjalan tanpa beban, dan bagaimana cara menukar arah putarannya?',
      diagramType: 'dc_motor',
      diagramLabel: 'Keselamatan & Kawalan Arah Motor DC Pirau',
      diagramHighlight: 'FIELD_LOSS',
      options: [
        'Motor memecut melampau (Overspeed Runaway) kerana fluks menghampiri sifar; arah putaran ditukar dengan menterbalikkan kekutuban sama ada Armatur (A1–A2) ATAU Medan (F1–F2) sahaja',
        'Motor terus berhenti sejuk; arah putaran ditukar dengan menterbalikkan kedua-dua punca serentak',
        'Motor DC boleh dijalankan tanpa beban jika jenis Siri tulen',
        'Komutator tidak pernah memerlukan pemeriksaan berus karbon',
      ],
      correctIndex: 0,
      explanation:
        'Kehilangan medan pada motor DC Shunt menyebabkan kelajuan melonjak di luar kawalan, manakala pertukaran arah memerlukan pembalikan satu belitan sahaja.',
      points: 250,
    },
    {
      id: 'FIN4-Q12',
      cuId: 'T4-FINAL',
      waId: FINAL_CHALLENGE_T4_ID,
      prompt:
        '[Integrasi Tahap 4] Dalam audit keselamatan bilik suis MSB & pengubah 11kV/415V mengikut peraturan ST, apakah kelengkapan keselamatan bilik suis dan tatacara kerja mati yang wajib dipatuhi?',
      diagramType: 'loto_safety',
      diagramLabel: 'Pematuhan Bilik Suis MSB & Tatacara PTW / LOTO',
      diagramHighlight: 'SWITCHROOM_SAFETY',
      options: [
        'Tikar getah penebat di hadapan MSB, carta rawatan renjatan, pemadam api CO₂, penguncian bilik kepada orang kompeten, serta prosedur LOTO + Prove–Test–Prove sebelum sentuhan',
        'Karpet kain biasa dan tong air terbuka di hadapan MSB',
        'Kerja membaiki palang bas boleh dibuat tanpa ujian 0V',
        'Kunci LOTO boleh dipotong oleh sesiapa sahaja tanpa izin pemilik kunci',
      ],
      correctIndex: 0,
      explanation:
        'Tikar getah penebat, alat pemadam api bukan konduktif dan tatacara pengasingan LOTO lengkap ialah syarat keselamatan asas pepasangan LV/HV.',
      points: 250,
    },
  ],
};
