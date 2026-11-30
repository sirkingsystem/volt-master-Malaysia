import { CompetencyUnit, WorkActivity } from '../types/game';

export const TAHAP4_COMPETENCY_UNITS: CompetencyUnit[] = [
  {
    id: 'T4-C01',
    levelId: 'T4',
    code: 'CU 01',
    nossCode: 'F432-005-4:2019-C01',
    title: 'Reka Bentuk Kuasa & Faktor Kuasa',
    englishTitle: 'Power System Design & Power Factor Correction',
    summary:
      'Analisis Kehendak Maksimum (MD), pengiraan kapasitor pembetulan faktor kuasa (APFC), penalti TNB < 0.85, dan pemilihan kabel kuasa XLPE/SWA voltan rendah serta tinggi.',
    emblemImage: '/src/assets/images/cu_drawing_emblem_1796001229315.jpg',
    workActivities: [
      {
        id: 'T4-C01-WA01',
        cuId: 'T4-C01',
        code: 'WA 01',
        title: 'Analisis Kehendak Maksimum (MD) & Reka Bentuk MSB',
        subtitle: 'Pengiraan kVA bangunan, imbangan beban & pelan kuasa TNB',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T4-C01-WA01-Q1',
            cuId: 'T4-C01',
            waId: 'T4-C01-WA01',
            prompt:
              'Sebuah kilang mempunyai Kehendak Maksimum (Maximum Demand) beban aktif 340 kW pada faktor kuasa purata 0.85 mengekor (lagging). Berapakah nilai kuasa ketara (Apparent Power, S dalam kVA) untuk penentuan saiz pengubah TNB dan Papan Suis Utama (MSB)?',
            diagramType: 'power_factor',
            diagramLabel: 'Segitiga Kuasa: kW, kVAR & kVA',
            diagramHighlight: 'POWER_TRIANGLE',
            options: [
              '400 kVA (kerana S = P / cos φ = 340 / 0.85 = 400 kVA)',
              '289 kVA (340 × 0.85)',
              '340 kVA',
              '680 kVA',
            ],
            correctIndex: 0,
            explanation:
              'Saiz pengubah, penjana dan palang bas MSB ditentukan berdasarkan kuasa ketara kVA (S = kW / cos φ). Dengan 340 / 0.85 = 400 kVA, pengubah minimum seterusnya biasanya dipilih 500 kVA untuk margin simpanan.',
            points: 140,
          },
          {
            id: 'T4-C01-WA01-Q2',
            cuId: 'T4-C01',
            waId: 'T4-C01-WA01',
            prompt:
              'Berapakah paras faktor kuasa minimum (cos φ) bagi pemasangan pengguna komersial/industri sebelum pihak utiliti (TNB) mengenakan surcaj penalti faktor kuasa di Semenanjung Malaysia?',
            diagramType: 'power_factor',
            diagramLabel: 'Ambang Surcaj Faktor Kuasa Utiliti (0.85)',
            diagramHighlight: 'TNB_PENALTY',
            options: [
              'Di bawah 0.85 mengekor (lagging) — penalti dikenakan 1.5% bagi setiap 0.01 di bawah 0.85 (dan 3% setiap 0.01 di bawah 0.75)',
              'Di bawah 0.50 sahaja',
              'Di bawah 0.99 sahaja',
              'Tiada penalti faktor kuasa dikenakan kepada kilang',
            ],
            correctIndex: 0,
            explanation:
              'Faktor kuasa < 0.85 meningkatkan arus talian tanpa menghasilkan kerja berguna dan membebankan rangkaian utiliti, justeru surcaj penalti dikenakan di bawah 0.85 (sasaran reka bentuk APFC lazimnya 0.95–0.98 lagging).',
            points: 140,
          },
          {
            id: 'T4-C01-WA01-Q3',
            cuId: 'T4-C01',
            waId: 'T4-C01-WA01',
            prompt:
              'Dalam menentukan saiz palang bas tembaga Papan Suis Utama (MSB) berkapasiti 1000A, selain keupayaan arus berterusan, apakah parameter mekanikal-elektrik kritikal lain yang wajib disahkan mengikut reka bentuk IEC 61439?',
            diagramType: 'hv_substation',
            diagramLabel: 'Keupayaan Tahan Litar Pintas Palang Bas MSB',
            diagramHighlight: 'BUSBAR_FAULT',
            options: [
              'Keupayaan menahan arus litar pintas (Short-Time Withstand Current, Icw cth. 50 kA selama 1 saat) dan penebat jarak kelegaan (Clearance & Creepage)',
              'Berat pintu besi berwarna kelabu sahaja',
              'Panjang kabel soket 13A bilik pengawal',
              'Kadar kelajuan putaran kipas siling pejabat',
            ],
            correctIndex: 0,
            explanation:
              'Semasa kerosakan litar pintas berhampiran pengubah, daya elektromagnetik yang amat kuat boleh membengkokkan palang bas MSB jika sokongan penebat dan penarafan kA (Icw/Ipk) tidak mematuhi IEC 61439.',
            points: 150,
          },
          {
            id: 'T4-C01-WA01-Q4',
            cuId: 'T4-C01',
            waId: 'T4-C01-WA01',
            prompt:
              'Apabila mereka bentuk beban bangunan berbilang tingkat, mengapakah suis utama Papan Suis Utama (MSB) lazimnya menyediakan margin simpanan (spare capacity) sekitar 20% hingga 25%?',
            diagramType: 'power_factor',
            diagramLabel: 'Perancangan Margin Kapasiti Masa Hadapan',
            diagramHighlight: 'SPARE_CAPACITY',
            options: [
              'Menampung pertambahan beban pada masa hadapan tanpa menukar palang bas dan kabel sesalur masuk utama serta mengelakkan operasi berterusan pada had maksimum',
              'Kerana suis ACB hanya berfungsi jika 25% palang bas dibiarkan kosong',
              'Untuk mengelakkan meter TNB daripada merekodkan bacaan kWj',
              'Supaya kabel tidak perlu menggunakan penyokong dulang',
            ],
            correctIndex: 0,
            explanation:
              'Kapasiti simpanan 20–25% memastikan pengembangan kemudahan, kestabilan haba komponen, serta kebolehpercayaan jangka panjang sistem pengagihan.',
            points: 140,
          },
        ],
      },
      {
        id: 'T4-C01-WA02',
        cuId: 'T4-C01',
        code: 'WA 02',
        title: 'Bank Kapasitor & Pengatur Faktor Kuasa Automatik (APFC)',
        subtitle: 'Pengiraan kVAR, detuned reactor harmonik & keselamatan nyahcas',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T4-C01-WA02-Q1',
            cuId: 'T4-C01',
            waId: 'T4-C01-WA02',
            prompt:
              'Sebuah kilang beroperasi pada beban aktif P = 200 kW dengan faktor kuasa awal 0.75 (tan φ₁ ≈ 0.882). Untuk menaikkan faktor kuasa kepada 0.95 (tan φ₂ ≈ 0.329), berapakah kapasiti bank kapasitor (Qc dalam kVAR) yang diperlukan?',
            diagramType: 'power_factor',
            diagramLabel: 'Formula Pembetulan Faktor Kuasa: Qc = P × (tan φ₁ - tan φ₂)',
            diagramHighlight: 'CAPACITOR_KVAR',
            options: [
              '≈ 110.6 kVAR (pilih bank kapasitor 120 kVAR berperingkat)',
              '≈ 242.0 kVAR',
              '≈ 40.0 kVAR',
              '≈ 200.0 kVAR',
            ],
            correctIndex: 0,
            explanation:
              'Qc = P × (tan φ₁ − tan φ₂) = 200 × (0.882 − 0.329) = 200 × 0.553 = 110.6 kVAR. Dengan langkah contohnya 4 × 30 kVAR = 120 kVAR pada panel APFC, sasaran 0.95 dicapai lancar.',
            points: 150,
          },
          {
            id: 'T4-C01-WA02-Q2',
            cuId: 'T4-C01',
            waId: 'T4-C01-WA02',
            prompt:
              'Mengapakah panel Bank Kapasitor di kilang moden yang mempunyai banyak beban VFD, UPS dan pemanas induksi wajib dipasang bersama Reaktor Penyahala (Detuned Reactor, cth. 7% / 189 Hz)?',
            diagramType: 'power_factor',
            diagramLabel: 'Perlindungan Resonans Harmonik (Detuned Capacitor Bank)',
            diagramHighlight: 'DETUNED_REACTOR',
            options: [
              'Untuk mengelakkan resonans selari antara kapasitor dan induktans pengubah serta menghalang arus harmonik ke-5 dan ke-7 daripada merosakkan/meletupkan sel kapasitor',
              'Untuk menukar frekuensi bekalan TNB daripada 50Hz kepada 400Hz',
              'Untuk menyalakan lampu panel tanpa geganti APFC',
              'Untuk mengurangkan voltan kapasitor kepada 12V DC',
            ],
            correctIndex: 0,
            explanation:
              'Impedans kapasitor menurun pada frekuensi tinggi ($X_C = 1/2\\pi fC$), menyebabkan arus harmonik tertarik masuk dan menyebabkan lampau panas/resonan. Reaktor 7% menala frekuensi resonans ke 189 Hz (di bawah harmonik ke-5 = 250 Hz).',
            points: 150,
          },
          {
            id: 'T4-C01-WA02-Q3',
            cuId: 'T4-C01',
            waId: 'T4-C01-WA02',
            prompt:
              'Apakah fungsi perintang nyahcas (Discharge Resistor) yang dipasang merentasi terminal setiap unit kapasitor kuasa dan berapa lamakah masa menunggu wajib sebelum jurutera menyentuh sel kapasitor selepas pengasingan?',
            diagramType: 'loto_safety',
            diagramLabel: 'Keselamatan Nyahcas Baki Kapasitor Kuasa',
            diagramHighlight: 'CAPACITOR_DISCHARGE',
            options: [
              'Menurunkan voltan cas tersimpan kapasitor ke paras selamat (≤ 50V/75V dalam 1–3 minit); tunggu masa nyahcas penuh + sahkan 0V DC/AC sebelum sentuh atau pendekkan ke bumi',
              'Untuk menaikkan voltan kapasitor menjadi 1000V semasa suis dimatikan',
              'Tiada cas tersimpan dalam kapasitor kuasa, boleh disentuh serta-merta',
              'Perintang digunakan untuk menyejukkan minyak kapasitor',
            ],
            correctIndex: 0,
            explanation:
              'Kapasitor menyimpan tenaga elektrostatik bervoltan tinggi walaupun selepas suis utama dipadamkan. Perintang nyahcas + masa tunggu (biasanya 5 minit untuk selamat) dan pengesahan voltmeter + earthing stick adalah kritikal.',
            points: 140,
          },
          {
            id: 'T4-C01-WA02-Q4',
            cuId: 'T4-C01',
            waId: 'T4-C01-WA02',
            prompt:
              'Untuk membolehkan Pengawal APFC (Power Factor Regulator) mengesan sudut fasa beban dengan tepat, di manakah CT pengesan (Sensing CT) untuk APFC MESTI dipasang?',
            diagramType: 'power_factor',
            diagramLabel: 'Kedudukan Pemasangan Sensing CT bagi Panel APFC',
            diagramHighlight: 'APFC_CT',
            options: [
              'Di laluan masuk utama MSB SEBELUM titik sambungan cawangan Bank Kapasitor (menjumlahkan arus beban dan arus kapasitor)',
              'Di dalam cawangan Bank Kapasitor itu sendiri sahaja',
              'Di litar lampu pejabat tingkat atas',
              'Pada konduktor bumi utama bangunan',
            ],
            correctIndex: 0,
            explanation:
              'CT APFC mesti mengukur jumlah keseluruhan arus bersih (beban + bank kapasitor) pada salah satu fasa masuk utama (lazimnya L1, dengan rujukan voltan L2–L3) supaya pengawal tahu kesan sebenar setiap langkah kapasitor.',
            points: 150,
          },
        ],
      },
      {
        id: 'T4-C01-WA03',
        cuId: 'T4-C01',
        code: 'WA 03',
        title: 'Kabel Kuasa XLPE & Kapasiti Arus Litar Pintas',
        subtitle: 'Penebatan XLPE (90°C), penarafan kA adiabatik $S = \\frac{I\\sqrt{t}}{k}$',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T4-C01-WA03-Q1',
            cuId: 'T4-C01',
            waId: 'T4-C01-WA03',
            prompt:
              'Mengapakah kabel berpenebat XLPE/SWA/PVC sering dipilih bagi kabel feeder utama dari pencawang pengubah ke Papan Suis Utama (MSB) berbanding kabel penebat PVC biasa?',
            diagramType: 'cable_calculation',
            diagramLabel: 'Kelebihan Terma Kabel XLPE (90°C) vs PVC (70°C)',
            diagramHighlight: 'XLPE_CABLE',
            options: [
              'XLPE tahan suhu kendalian konduktor berterusan sehingga 90°C (berbanding 70°C untuk PVC), membolehkan keupayaan membawa arus lebih tinggi dan tahan suhu litar pintas (250°C)',
              'Kabel XLPE tidak memerlukan sebarang tamatan atau gland',
              'XLPE diperbuat daripada konduktor kayu terawat',
              'Kabel XLPE mempunyai suhu maksimum 30°C sahaja',
            ],
            correctIndex: 0,
            explanation:
              'Penebat termoset Cross-Linked Polyethylene (XLPE) mengekalkan integriti pada suhu operasi 90°C dan suhu puncak litar pintas 250°C, menghasilkan saiz kabel lebih kompak bagi arus yang sama.',
            points: 140,
          },
          {
            id: 'T4-C01-WA03-Q2',
            cuId: 'T4-C01',
            waId: 'T4-C01-WA03',
            prompt:
              'Dalam pengiraan saiz konduktor pelindung bumi (CPC) mengikut persamaan adiabatik MS IEC 60364 ($S = \\frac{\\sqrt{I^2 t}}{k}$), apakah maksud pemboleh ubah $t$?',
            diagramType: 'cable_calculation',
            diagramLabel: 'Persamaan Adiabatik Saiz Konduktor Bumi (CPC)',
            diagramHighlight: 'ADIABATIC',
            options: [
              'Masa pemutusan (operating time dalam saat) oleh peranti perlindungan (ACB/MCCB/Fius) bagi arus rosak bumi $I$',
              'Suhu persekitaran bilik suis dalam darjah Celsius',
              'Ketebalan dinding konkrit bilik pencawang',
              'Bilangan tahun jangka hayat kabel',
            ],
            correctIndex: 0,
            explanation:
              'Lengkung masa-arus (time-current curve) peranti perlindungan menentukan masa $t$ sehingga kerosakan diputuskan. Semakin pantas pemutus litar trip, semakin rendah tenaga haba $I^2 t$ yang perlu diserap oleh kabel.',
            points: 150,
          },
          {
            id: 'T4-C01-WA03-Q3',
            cuId: 'T4-C01',
            waId: 'T4-C01-WA03',
            prompt:
              'Apabila kabel kuasa 11 kV (Voltan Tinggi) 3-teras XLPE disambungkan ke alat suis RMU menggunakan Heat-Shrink atau Cold-Shrink Termination Kit, apakah tujuan utama Lapisan Kawalan Tegasan (Stress Control Tube)?',
            diagramType: 'hv_substation',
            diagramLabel: 'Kawalan Tegasan Medan Elektrik pada Tamatan Kabel 11kV',
            diagramHighlight: 'HV_TERMINATION',
            options: [
              'Menghalang penumpuan tegasan medan elektrik tinggi di hujung potongan skrin separuh pengalir (semicon screen) yang boleh mencetuskan nyahcas separa (partial discharge) dan kegagalan penebat',
              'Hanya untuk memberi warna merah berkilat pada hujung kabel',
              'Untuk menyambungkan fasa L1 terus ke skrin tembaga bumi',
              'Untuk menaikkan voltan daripada 11kV ke 33kV',
            ],
            correctIndex: 0,
            explanation:
              'Pada voltan tinggi (11kV ke atas), membuang lapisan semicon menghasilkan pinggir medan elektrik yang amat padat. Stress control meratakan taburan garisan medan elektrik agar penebat tidak ditembusi.',
            points: 150,
          },
          {
            id: 'T4-C01-WA03-Q4',
            cuId: 'T4-C01',
            waId: 'T4-C01-WA03',
            prompt:
              'Apabila menanam kabel berperisai XLPE/SWA terus di dalam parit bawah tanah, mengapakah lapisan pasir halus, batu bata/plat amaran polietilena dan pita amaran kuning dipasang di atas kabel?',
            diagramType: 'layout_plan',
            diagramLabel: 'Keratan Rentas Parit Kabel Bawah Tanah (Trenching)',
            diagramHighlight: 'TRENCH_DETAIL',
            options: [
              'Pasir melindungi kabel daripada batu tajam & membantu pelesapan haba, manakala plat dan pita amaran memberi isyarat awal kepada kerja pengorekan akan datang',
              'Untuk menyumbat air hujan di dalam parit',
              'Supaya kabel tidak kelihatan oleh jurutera tapak',
              'Untuk meningkatkan rintangan penebatan kepada 1000V',
            ],
            correctIndex: 0,
            explanation:
              'Pemasangan bawah tanah standard memerlukan alas pasir bersih tanpa batu tajam, penutup perlindungan mekanikal (slab/plat HDPE), dan pita amaran elektrik ~300mm di atas kabel.',
            points: 140,
          },
        ],
      },
    ],
  },
  {
    id: 'T4-C02',
    levelId: 'T4',
    code: 'CU 02',
    nossCode: 'F432-005-4:2019-C02',
    title: 'MSB, Pengubah & Perlindungan Geganti',
    englishTitle: 'MSB, Transformers & Protection Relays',
    summary:
      'Operasi Pemutus Litar Udara (ACB), penyelenggaraan pengubah kuasa 11kV/415V (Dyn11, Buchholz), dan penentukuran geganti perlindungan arus lebih (OC) & rosak bumi (EF).',
    emblemImage: '/src/assets/images/cu_wiring_emblem_1796001230165.jpg',
    workActivities: [
      {
        id: 'T4-C02-WA01',
        cuId: 'T4-C02',
        code: 'WA 01',
        title: 'Papan Suis Utama (MSB) & Pemutus Litar Udara (ACB)',
        subtitle: 'Kedudukan Service/Test/Isolated, spring charging & diskriminasi',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T4-C02-WA01-Q1',
            cuId: 'T4-C02',
            waId: 'T4-C02-WA01',
            prompt:
              'Apakah perbezaan fungsi antara tiga kedudukan racking Pemutus Litar Udara (ACB) jenis draw-out di dalam Papan Suis Utama (MSB): CONNECTED (Service), TEST, dan ISOLATED?',
            diagramType: 'hv_substation',
            diagramLabel: 'Kedudukan Draw-Out Pemutus Litar Udara (ACB)',
            diagramHighlight: 'ACB_POSITIONS',
            options: [
              'CONNECTED: Kuasa & kawalan bersambung · TEST: Kuasa utama terasing (shutter tertutup) tetapi litar kawalan/geganti masih boleh diuji · ISOLATED: Kedua-dua kuasa & kawalan terputus sepenuhnya',
              'TEST bermaksud palang bas utama 415V disambung terus ke bumi',
              'ISOLATED membenarkan motor kilang terus berjalan seperti biasa',
              'Tiada beza antara ketiga-tiga kedudukan tersebut',
            ],
            correctIndex: 0,
            explanation:
              'Kedudukan TEST membenarkan jurutera menguji operasi tutup/trip ACB dan geganti OC/EF dengan selamat tanpa memberi tenaga kepada palang bas utama MSB.',
            points: 140,
          },
          {
            id: 'T4-C02-WA01-Q2',
            cuId: 'T4-C02',
            waId: 'T4-C02-WA01',
            prompt:
              'Mengapakah prinsip Diskriminasi Perlindungan (Protection Discrimination / Selectivity) mesti dipatuhi antara ACB masuk utama MSB (cth. 1600A) dengan MCCB keluar (cth. 250A)?',
            diagramType: 'hv_substation',
            diagramLabel: 'Koordinasi Masa-Arus (Selectivity) ACB vs MCCB',
            diagramHighlight: 'DISCRIMINATION',
            options: [
              'Supaya hanya pemutus litar paling hampir dengan lokasi kerosakan (MCCB 250A) yang terpelantik, manakala ACB utama kekal ON supaya bahagian lain kilang tidak terputus bekalan',
              'Supaya ACB utama sentiasa trip lebih cepat daripada MCCB litar akhir',
              'Untuk mematikan keseluruhan kilang apabila satu lampu pejabat mengalami litar pintas',
              'Supaya tiada pemutus litar yang perlu trip',
            ],
            correctIndex: 0,
            explanation:
              'Melalui penyelarasan arus pickup dan masa lengah (cth. Short-Time Delay pada ACB), kerosakan di litar hilir diputuskan secara setempat tanpa menjejaskan keseluruhan papan suis utama.',
            points: 150,
          },
          {
            id: 'T4-C02-WA01-Q3',
            cuId: 'T4-C02',
            waId: 'T4-C02-WA01',
            prompt:
              'Apakah peranan Shunt Trip Coil berbanding Undervoltage Release (UVR) pada sesuatu Pemutus Litar Udara (ACB)?',
            diagramType: 'hv_substation',
            diagramLabel: 'Gegelung Pelantikan Shunt Trip vs Undervoltage (UVR)',
            diagramHighlight: 'ACB_COILS',
            options: [
              'Shunt Trip menerima isyarat voltan daripada geganti (OC/EF/butang kecemasan) untuk mengetrip ACB, manakala UVR secara automatik mengetrip & menghalang ACB ditutup apabila voltan bekalan hilang/jatuh terlalu rendah',
              'Kedua-duanya berfungsi mengecas spring ACB sahaja',
              'Shunt Trip hanya berfungsi apabila voltan menjadi sifar',
              'UVR menaikkan voltan daripada 415V kepada 11kV',
            ],
            correctIndex: 0,
            explanation:
              'Shunt Trip memerlukan voltan untuk trip (sering dilengkapi bekalan DC bateri/kapasitor trip unit agar kekal berfungsi semasa voltan AC merudum); UVR pula perlu bertenaga untuk membenarkan ACB ditutup.',
            points: 140,
          },
          {
            id: 'T4-C02-WA01-Q4',
            cuId: 'T4-C02',
            waId: 'T4-C02-WA01',
            prompt:
              'Sebelum menyentuh bahagian mekanisme sesentuh utama atau mengeluarkan unit ACB dari kubikel MSB untuk servis, apakah prosedur mekanikal wajib terhadap spring penutup (Closing Spring)?',
            diagramType: 'loto_safety',
            diagramLabel: 'Pelepasan Tenaga Tersimpan Spring ACB',
            diagramHighlight: 'SPRING_DISCHARGE',
            options: [
              'Pastikan ACB dalam keadaan OPEN, spring dalam keadaan DISCHARGED (tenaga mekanikal dilepaskan), dan shutter busbar dikunci padlocks',
              'Cas spring sepenuhnya (CHARGED) sebelum mengangkat ACB keluar',
              'Biarkan pintu shutter logam terbuka luas dengan tangan',
              'Sembur gris tebal terus ke atas permukaan sesentuh arka',
            ],
            correctIndex: 0,
            explanation:
              'Spring ACB menyimpan tenaga mekanikal amat kuat; melepaskan cas spring (Open-Close-Open semasa terasing) dan mengunci shutter palang bas mencegah kecederaan tangan serta sentuhan palang bas 415V hidup.',
            points: 140,
          },
        ],
      },
      {
        id: 'T4-C02-WA02',
        cuId: 'T4-C02',
        code: 'WA 02',
        title: 'Pengubah Kuasa 11kV/415V & Pencawang Pengguna',
        subtitle: 'Kumpulan vektor Dyn11, Geganti Buchholz & ujian minyak pengubah',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T4-C02-WA02-Q1',
            cuId: 'T4-C02',
            waId: 'T4-C02-WA02',
            prompt:
              'Apakah maksud penamaan Kumpulan Vektor "Dyn11" bagi pengubah penurun voltan piawai 11kV / 415V di Malaysia?',
            diagramType: 'hv_substation',
            diagramLabel: 'Pengubah Kuasa 11kV/415V Kumpulan Vektor Dyn11',
            diagramHighlight: 'TRANSFORMER_DYN11',
            options: [
              'Belitan Primer (HV) sambungan Delta (D), Belitan Sekunder (LV) sambungan Star (y) dengan titik Neutral keluar (n), dan anjakan fasa sekunder mendahului primer sebanyak +30° (kedudukan jam 11)',
              'Kedua-dua primer dan sekunder disambung secara Star tanpa neutral',
              'Pengubah hanya beroperasi pada 11 Hz dengan 11 fasa',
              'Primer disambung ke bumi dan sekunder disambung kepada arus terus',
            ],
            correctIndex: 0,
            explanation:
              'Sambungan Delta pada primer memerangkap arus harmonik ke-3 dan membekalkan voltan stabil, manakala sambungan Star (y+n) pada sekunder menyediakan 415V talian-talian dan 240V fasa-neutral.',
            points: 150,
          },
          {
            id: 'T4-C02-WA02-Q2',
            cuId: 'T4-C02',
            waId: 'T4-C02-WA02',
            prompt:
              'Pada pengubah kuasa terendam minyak jenis tangki konservator, bagaimanakah Geganti Buchholz mengesan kerosakan dalaman pengubah dengan dua peringkat tindakan (Alarm & Trip)?',
            diagramType: 'hv_substation',
            diagramLabel: 'Perlindungan Dalaman Pengubah: Geganti Buchholz',
            diagramHighlight: 'BUCHHOLZ',
            options: [
              'Peringkat 1 (Alarm): Pengumpulan gas perlahan akibat nyahcas/kepanasan minyak menurunkan apungan atas · Peringkat 2 (Trip): Lonjakan arus minyak deras akibat arka besar menggerakkan sesekat bawah untuk mentrip suis HV',
              'Ia mengukur suhu bilik pengawal menggunakan termometer udara',
              'Ia memutarkan kipas penyejuk di siling pencawang',
              'Ia bertindak sebagai fius 13A pada bahagian LV',
            ],
            correctIndex: 0,
            explanation:
              'Geganti Buchholz dipasang pada paip bersudut di antara tangki utama pengubah dan tangki konservator; ia amat sensitif mengesan kerosakan penebatan dalaman awal sebelum letupan tangki berlaku.',
            points: 150,
          },
          {
            id: 'T4-C02-WA02-Q3',
            cuId: 'T4-C02',
            waId: 'T4-C02-WA02',
            prompt:
              'Apakah tujuan Ujian Kekuatan Dielektrik Minyak Pengubah (Oil BDV Test) serta warna piawai gel silika (Silica Gel Breather) yang masih kering dan baik?',
            diagramType: 'hv_substation',
            diagramLabel: 'Penyelenggaraan Minyak Penebat & Silica Gel Breather',
            diagramHighlight: 'OIL_BDV',
            options: [
              'Menguji keupayaan penebatan minyak menahan tembusan elektrik (lazimnya ≥ 30–40 kV pada sela 2.5mm mengikut IEC 60156); gel silika sihat berwarna Biru/Oren sebelum bertukar Merah Jambu/Hijau apabila lembap',
              'Menguji kelikatan minyak untuk digunakan pada enjin lori; gel silika sentiasa berwarna hitam',
              'Menyukat kandungan gula dalam minyak',
              'Gel silika mesti direndam dalam air sebelum dipasang',
            ],
            correctIndex: 0,
            explanation:
              'Kelembapan merosakkan kekuatan dielektrik minyak pengubah dengan drastik. Silica gel breather menyerap lembapan udara semasa pengubah "bernafas"; apabila tepu (berubah warna), ia mesti diganti atau dikeringkan.',
            points: 140,
          },
          {
            id: 'T4-C02-WA02-Q4',
            cuId: 'T4-C02',
            waId: 'T4-C02-WA02',
            prompt:
              'Apakah langkah keselamatan MANDATORI sebelum melaraskan kedudukan Penukar Tap Tanpa Beban (Off-Circuit Tap Changer) pada pengubah 11kV/415V?',
            diagramType: 'loto_safety',
            diagramLabel: 'Operasi Selamat Off-Circuit Tap Changer',
            diagramHighlight: 'TAP_CHANGER',
            options: [
              'Pengubah MESTI diasingkan dan dimatikan sepenuhnya pada kedua-dua belah HV dan LV (Dead & Earthed) sebelum memusingkan tombol tap changer',
              'Pusingkan tombol tap changer semasa pengubah menanggung beban penuh 500A supaya bacaan voltan terus dilihat',
              'Hanya matikan lampu bilik pencawang sahaja',
              'Gunakan playar untuk mengetuk tombol tap ketika 11kV masih ON',
            ],
            correctIndex: 0,
            explanation:
              'Penukar tap jenis Off-Circuit tidak mempunyai ruang pemadam arka; menukar tap ketika pengubah bertenaga akan menyebabkan arka letupan hebat di dalam tangki minyak!',
            points: 150,
          },
        ],
      },
      {
        id: 'T4-C02-WA03',
        cuId: 'T4-C02',
        code: 'WA 03',
        title: 'Geganti Perlindungan Arus Lebih (OC) & Rosak Bumi (EF)',
        subtitle: 'Lengkung IDMT, tetapan PSM/TMS & peraturan keselamatan CT',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T4-C02-WA03-Q1',
            cuId: 'T4-C02',
            waId: 'T4-C02-WA03',
            prompt:
              'Mengapakah litar sekunder Pengubah Arus (Current Transformer / CT) WAJIB dipintaskan terlebih dahulu (melalui CT Shorting Link) sebelum menanggalkan ammeter atau geganti perlindungan ketika palang bas primer masih bertenaga?',
            diagramType: 'hv_substation',
            diagramLabel: 'Bahaya Litar Sekunder Pengubah Arus (CT) Terbuka',
            diagramHighlight: 'CT_SHORTING',
            options: [
              'Jika litar sekunder CT terbuka ketika arus primer mengalir, keseluruhan MMF primer menepukan teras besi dan menjana voltan puncak ribuan volt (kV) pada terminal sekunder yang boleh merosakkan penebat serta meragut nyawa',
              'Untuk menaikkan arus bekalan bangunan dua kali ganda',
              'Kerana ammeter akan berputar ke belakang jika tidak dipintaskan',
              'CT menghasilkan voltan 0V apabila sekundernya terbuka',
            ],
            correctIndex: 0,
            explanation:
              'Berbeza daripada pengubah voltan, CT ialah sumber arus; membiarkan sekundernya terbuka (R = ∞) memaksa voltan sekunder naik mendadak ke ribuan volt bersama pemanasan teras melampau!',
            points: 150,
          },
          {
            id: 'T4-C02-WA03-Q2',
            cuId: 'T4-C02',
            waId: 'T4-C02-WA03',
            prompt:
              'Dalam Geganti Perlindungan Arus Lebih ciri IDMT (Inverse Definite Minimum Time), apakah kesan menurunkan nilai Time Multiplier Setting (TMS) daripada 0.4 kepada 0.15?',
            diagramType: 'hv_substation',
            diagramLabel: 'Ciri Lengkung Masa-Arus IDMT (PSM vs TMS)',
            diagramHighlight: 'IDMT_CURVE',
            options: [
              'Masa pelantikan (operating time) geganti menjadi lebih pantas secara berkadar terus bagi tahap arus rosak yang sama, membantu koordinasi berperingkat (grading)',
              'Arus pickup geganti meningkat kepada 500%',
              'Geganti mengambil masa lebih lama (lebih perlahan) untuk trip',
              'Geganti bertukar menjadi geganti voltan lampau',
            ],
            correctIndex: 0,
            explanation:
              'Masa trip t = TMS × masa lengkung asas pada sesuatu nilai PSM. Maka mengurangkan TMS memendekkan masa trip bagi memudahkan diskriminasi antara papan agihan hilir dan MSB.',
            points: 150,
          },
          {
            id: 'T4-C02-WA03-Q3',
            cuId: 'T4-C02',
            waId: 'T4-C02-WA03',
            prompt:
              'Bagaimana Geganti Rosak Bumi (Earth Fault Relay - EFR) disambungkan secara baki (Residual Connection) menggunakan tiga buah CT pada fasa L1, L2 dan L3?',
            diagramType: 'hv_substation',
            diagramLabel: 'Sambungan Baki (Residual) 3-CT untuk Geganti EF',
            diagramHighlight: 'RESIDUAL_EF',
            options: [
              'Ketiga-tiga terminal sekunder CT disambung selari supaya jumlah vektor arus fasa (I_L1 + I_L2 + I_L3) mengalir melalui gegelung EF hanya apabila wujud arus rosak ke bumi',
              'Hanya CT fasa L1 disambung terus ke terminal bumi bar hijau',
              'Ketiga-tiga CT disambung bersiri dengan gegelung lampu penunjuk',
              'EFR membaca voltan 415V secara langsung tanpa sebarang CT',
            ],
            correctIndex: 0,
            explanation:
              'Dalam operasi normal seimbang (atau beban fasa-ke-fasa), I_L1 + I_L2 + I_L3 = 0, jadi tiada arus melalui gegelung EF. Sebarang kerosakan ke bumi mewujudkan arus baki yang menggerakkan EFR dengan sensitiviti tinggi (cth. 10%–20% CT).',
            points: 150,
          },
          {
            id: 'T4-C02-WA03-Q4',
            cuId: 'T4-C02',
            waId: 'T4-C02-WA03',
            prompt:
              'Mengapakah Ujian Suntikan Sekunder (Secondary Injection Test) dijalankan semasa pentauliahan geganti OC/EF di Papan Suis Utama sebelum MSB diaktifkan?',
            diagramType: 'megger_test',
            diagramLabel: 'Ujian Suntikan Sekunder Geganti Perlindungan',
            diagramHighlight: 'SECONDARY_INJECTION',
            options: [
              'Untuk mengesahkan ketepatan masa trip geganti mengikut lengkung IDMT serta memastikan isyarat trip benar-benar mengaktifkan Shunt Trip dan membuka ACB',
              'Untuk mengecas bateri telefon pintar jurutera tapak',
              'Untuk menukar nisbah belitan pengubah 11kV TNB',
              'Untuk menggantikan ujian penebatan kabel',
            ],
            correctIndex: 0,
            explanation:
              'Secondary injection menyuntik arus ujian terus ke terminal geganti bagi mengesahkan lengkung masa-arus (cth. pada 2× dan 5× arus tetapan) dan mengesahkan fungsi mekanikal litar trip ACB.',
            points: 140,
          },
        ],
      },
    ],
  },
  {
    id: 'T4-C03',
    levelId: 'T4',
    code: 'CU 03',
    nossCode: 'F432-005-4:2019-C03',
    title: 'Automasi PLC, VFD & Tenaga Solar PV',
    englishTitle: 'Industrial PLC, VFD Drives & Solar PV / ATS',
    summary:
      'Pengaturcaraan Ladder Logic PLC, kawalan kelajuan motor menggunakan VFD/Inverter (nisbah V/f), serta integrasi Solar PV Tersambung Grid dan Suis Pemindahan Automatik (ATS) Genset.',
    emblemImage: '/src/assets/images/cu_motor_emblem_1796001231135.jpg',
    workActivities: [
      {
        id: 'T4-C03-WA01',
        cuId: 'T4-C03',
        code: 'WA 01',
        title: 'Pengawal Logik Boleh Aturcara (PLC) & Rajah Tangga',
        subtitle: 'Input/Output 24V DC, Ladder Logic NO/NC, Timer TON & keselamatan',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T4-C03-WA01-Q1',
            cuId: 'T4-C03',
            waId: 'T4-C03-WA01',
            prompt:
              'Dalam pendawaian butang Henti Kecemasan (Emergency Stop) fizikal ke sistem kawalan berasaskan PLC, mengapakah suis kecemasan mesti disambung dengan sesentuh Normally Closed (NC) secara "fail-safe" (termasuk pemutusan litar keras ke gegelung penyentuh)?',
            diagramType: 'plc_vfd_solar',
            diagramLabel: 'Keselamatan Fail-Safe Butang Kecemasan PLC',
            diagramHighlight: 'PLC_LADDER',
            options: [
              'Supaya sekiranya wayar terputus atau bekalan kawalan hilang, input menjadi FALSE (terbuka) dan litar keras mematikan penyentuh serta-merta tanpa bergantung kepada perisian PLC semata-mata',
              'Kerana PLC tidak boleh membaca sesentuh NC',
              'Supaya mesin berjalan lebih laju apabila wayar terputus',
              'Untuk menjimatkan satu bit memori dalam CPU PLC',
            ],
            correctIndex: 0,
            explanation:
              'Mengikut piawaian keselamatan jentera (IEC 60204-1 / ISO 13849), fungsi Henti Kecemasan mesti bertindak secara hardwired fail-safe (NC) memutuskan kuasa penggerak secara langsung, tidak hanya melalui program perisian PLC.',
            points: 150,
          },
          {
            id: 'T4-C03-WA01-Q2',
            cuId: 'T4-C03',
            waId: 'T4-C03-WA01',
            prompt:
              'Dalam atur cara Ladder Logic PLC, jika butang Henti fizikal yang disambung pada terminal Input X001 adalah jenis Normally Closed (NC), arahan sesentuh apakah yang lazim ditulis di dalam Ladder Logic supaya anak tangga membenarkan motor hidup semasa butang TIDAK ditekan?',
            diagramType: 'plc_vfd_solar',
            diagramLabel: 'Logik Input Fizikal NC dalam Ladder PLC',
            diagramHighlight: 'PLC_LADDER',
            options: [
              'Sesentuh Normally Open (—| |— X001) dalam perisian kerana input fizikal NC sentiasa memberi isyarat HIGH (1) selagi butang tidak ditekan',
              'Sesentuh Normally Closed (—|/|— X001) dalam perisian',
              'Arahan Counter CTU tanpa reset',
              'Arahan Output gegelung ( ) terus pada rail kiri',
            ],
            correctIndex: 0,
            explanation:
              'Butang fizikal NC sentiasa mengalirkan 24V ke input X001 (bit X001 = 1); apabila arahan —| |— X001 digunakan, ia kekal tertutup dalam logik sehingga butang Henti ditekan atau wayar putus (X001 menjadi 0).',
            points: 150,
          },
          {
            id: 'T4-C03-WA01-Q3',
            cuId: 'T4-C03',
            waId: 'T4-C03-WA01',
            prompt:
              'Apakah fungsi arahan Pemasa TON (Timer On-Delay) dengan tetapan Preset = 10s dalam jujukan kawalan automasi pengangkut (conveyor) atau pemula motor?',
            diagramType: 'plc_vfd_solar',
            diagramLabel: 'Fungsi Pemasa TON (On-Delay Timer) dalam PLC',
            diagramHighlight: 'PLC_TIMER',
            options: [
              'Mengaktifkan bit keluaran (Done/Q) hanya selepas isyarat input pemasa kekal ON secara berterusan selama 10 saat; jika input terputus sebelum 10s, masa ditetapkan semula ke 0',
              'Menghidupkan keluaran terus selama 10 saat walaupun input sentiasa OFF',
              'Mengira jumlah kotak yang jatuh tanpa mengira masa',
              'Mengubah frekuensi kuasa TNB kepada 10 Hz',
            ],
            correctIndex: 0,
            explanation:
              'Timer On-Delay (TON) melengahkan pengaktifan keluaran selepas keadaan pemboleh (enable) menjadi benar bagi tempoh Preset yang ditetapkan.',
            points: 140,
          },
          {
            id: 'T4-C03-WA01-Q4',
            cuId: 'T4-C03',
            waId: 'T4-C03-WA01',
            prompt:
              'Apakah kelebihan utama menggunakan Modul Keluaran Geganti (Relay Output) berbanding Modul Keluaran Transistor (24V DC) pada PLC untuk memandu gegelung penyentuh 240V AC secara langsung?',
            diagramType: 'plc_vfd_solar',
            diagramLabel: 'Perbandingan Modul Output PLC: Relay vs Transistor',
            diagramHighlight: 'PLC_LADDER',
            options: [
              'Output Geganti menyediakan pengasingan galvani lengkap dan boleh menukar beban AC atau DC pelbagai voltan (cth. 240V AC), manakala output Transistor terhad kepada beban DC berkelajuan tinggi sahaja',
              'Output Transistor boleh menyambung terus palang bas 11kV',
              'Output Geganti tidak mempunyai sebarang had arus sesentuh',
              'Output Transistor hanya berfungsi dengan lampu pendarfluor 240V',
            ],
            correctIndex: 0,
            explanation:
              'Output Geganti lebih fleksibel untuk AC/DC (cth. memandu gegelung penyentuh atau lampu 240V AC), manakala output Transistor pantas sesuai untuk kawalan PWM, injap solenoid 24V DC atau motor pelangkah.',
            points: 140,
          },
        ],
      },
      {
        id: 'T4-C03-WA02',
        cuId: 'T4-C03',
        code: 'WA 02',
        title: 'Pemacu Frekuensi Boleh Ubah (VFD / Inverter)',
        subtitle: 'Kawalan kelajuan $n_s = 120f/p$, nisbah V/f & masa pecutan',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T4-C03-WA02-Q1',
            cuId: 'T4-C03',
            waId: 'T4-C03-WA02',
            prompt:
              'Sebuah motor aruhan 3-fasa 4-kutub (4-pole) mempunyai kelajuan segerak 1500 RPM pada frekuensi 50 Hz. Jika Pemacu Frekuensi Boleh Ubah (VFD) dilaraskan kepada 30 Hz, berapakah kelajuan segerak baharu ($n_s = 120f/p$)?',
            diagramType: 'plc_vfd_solar',
            diagramLabel: 'Kawalan Kelajuan Motor dengan VFD (ns = 120f / p)',
            diagramHighlight: 'VFD_DRIVE',
            options: [
              '900 RPM (120 × 30 / 4 = 900 RPM)',
              '1500 RPM (kelajuan tidak berubah)',
              '3000 RPM',
              '600 RPM',
            ],
            correctIndex: 0,
            explanation:
              'Menggunakan $n_s = 120f / p$: pada 30 Hz dan 4 kutub, $n_s = (120 \\times 30) / 4 = 900\\text{ RPM}$. VFD menukar frekuensi dan voltan secara berkadar bagi mengekalkan daya kilas motor.',
            points: 140,
          },
          {
            id: 'T4-C03-WA02-Q2',
            cuId: 'T4-C03',
            waId: 'T4-C03-WA02',
            prompt:
              'Mengapakah VFD perlu mengekalkan nisbah Voltan kepada Frekuensi (V/f Ratio) malar apabila kelajuan motor diturunkan di bawah 50 Hz?',
            diagramType: 'plc_vfd_solar',
            diagramLabel: 'Prinsip Nisbah V/f Malar pada Pemacu VFD',
            diagramHighlight: 'VFD_DRIVE',
            options: [
              'Untuk mengekalkan fluks magnet stator pada tahap optimum supaya motor tidak mengalami tepu magnet (jika V terlalu tinggi) atau kehilangan daya kilas (jika V terlalu rendah)',
              'Supaya kabel motor tidak memerlukan pembumian',
              'Untuk menggandakan voltan DC link kepada 10,000V',
              'Agar kipas penyejuk motor berpusing ke belakang',
            ],
            correctIndex: 0,
            explanation:
              'Fluks magnet berkadar terus dengan V/f. Menurunkan f tanpa menurunkan V akan menepukan teras stator dan menarik arus pemagnetan melampau; mengekalkan V/f (cth. 415V/50Hz = 8.3 V/Hz) mengekalkan keupayaan tork.',
            points: 150,
          },
          {
            id: 'T4-C03-WA02-Q3',
            cuId: 'T4-C03',
            waId: 'T4-C03-WA02',
            prompt:
              'Selepas mematikan bekalan masuk VFD, mengapakah juruteknik MESTI menunggu sehingga lampu penunjuk DC Bus padam (lazimnya 5–10 minit) dan menyemak voltan terminal DC+ / DC− sebelum membuka penutup atau menyentuh kabel output motor?',
            diagramType: 'loto_safety',
            diagramLabel: 'Keselamatan Kapasitor DC Bus pada VFD',
            diagramHighlight: 'CAPACITOR_DISCHARGE',
            options: [
              'Kerana bank kapasitor penapis DC Bus di dalam VFD masih menyimpan cas maut ~560–680V DC walaupun suis pengasing AC telah dimatikan',
              'Untuk membenarkan memori parameter VFD terpadam secara automatik',
              'Supaya motor dapat memusingkan acinya secara manual dengan lebih laju',
              'Tiada voltan DC di dalam VFD selepas bekalan AC diputuskan',
            ],
            correctIndex: 0,
            explanation:
              'Penerus jambatan 3-fasa pada 415V AC mengecas kapasitor DC Bus kepada √2 × 415V ≈ 587V DC! Sentiasa patuhi masa nyahcas pengeluar dan sahkan 0V DC dengan meter sebelum bekerja.',
            points: 150,
          },
          {
            id: 'T4-C03-WA02-Q4',
            cuId: 'T4-C03',
            waId: 'T4-C03-WA02',
            prompt:
              'Apabila memasang kabel antara VFD dan motor, mengapakah kabel berskrin (Shielded/Screened VFD Cable) dibumikan 360° pada kedua-dua hujung amat disyorkan?',
            diagramType: 'plc_vfd_solar',
            diagramLabel: 'Pengurusan Gangguan Elektromagnet (EMC) Kabel VFD',
            diagramHighlight: 'VFD_DRIVE',
            options: [
              'Menghalang hingar pensuisan PWM frekuensi tinggi daripada mengganggu kabel isyarat PLC, sensor analog dan mengelakkan RCCB terpelantik palsu',
              'Untuk menukar kabel 3-fasa menjadi kabel 1-fasa',
              'Supaya motor tidak perlu disejukkan oleh kipas',
              'Untuk menaikkan arus harmonik di papan agihan',
            ],
            correctIndex: 0,
            explanation:
              'Keluaran PWM IGBT pada VFD mempunyai kadar dv/dt yang sangat curam; skrin kuprum dibumikan dengan betul membendung gangguan EMI/RFI dan menyediakan laluan pulangan arus kapasitif frekuensi tinggi.',
            points: 140,
          },
        ],
      },
      {
        id: 'T4-C03-WA03',
        cuId: 'T4-C03',
        code: 'WA 03',
        title: 'Solar PV Tersambung Grid & Sistem Genset + ATS',
        subtitle: 'Anti-Islanding, pemutus DC Solar, serta interlock TNB-Genset',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T4-C03-WA03-Q1',
            cuId: 'T4-C03',
            waId: 'T4-C03-WA03',
            prompt:
              'Apakah fungsi keselamatan wajib "Anti-Islanding" pada Penyongsang Solar PV Tersambung Grid (Grid-Tied Inverter) mengikut piawaian Suruhanjaya Tenaga / IEEE 1547?',
            diagramType: 'plc_vfd_solar',
            diagramLabel: 'Perlindungan Anti-Islanding Solar PV Tersambung Grid',
            diagramHighlight: 'SOLAR_ATS',
            options: [
              'Inverter wajib mematikan bekalan keluarannya ke grid secara automatik (dalam masa < 2 saat) sebaik sahaja bekalan utiliti TNB terputus supaya tidak merbahayakan pekerja TNB yang membaiki talian',
              'Inverter menyambungkan terus panel solar DC ke palang bas 11kV tanpa penyegerakan',
              'Inverter terus mengeksport elektrik ke tiang jalan semasa TNB melakukan penyelenggaraan',
              'Untuk menyejukkan panel solar di atas bumbung dengan menyembur air',
            ],
            correctIndex: 0,
            explanation:
              'Jika inverter terus menyuap kuasa ke grid ketika bekalan TNB terputus ("islanding"), talian yang disangka mati oleh pekerja utiliti menjadi hidup dan membawa maut!',
            points: 150,
          },
          {
            id: 'T4-C03-WA03-Q2',
            cuId: 'T4-C03',
            waId: 'T4-C03-WA03',
            prompt:
              'Mengapakah suis pengasing (isolator) litar rentetan panel Solar PV MESTI menggunakan Suis Pengasing DC Khas (True DC Isolator) dan bukan MCB/Isolator AC biasa?',
            diagramType: 'plc_vfd_solar',
            diagramLabel: 'Bahaya Arka Arus Terus (DC) pada Rentetan Solar PV',
            diagramHighlight: 'SOLAR_ATS',
            options: [
              'Arus terus (DC) tiada titik lintasan sifar (zero-crossing) seperti AC, menyebabkan arka elektrik DC sukar padam dan mampu membakar suis AC biasa hingga mencetuskan kebakaran bumbung',
              'Suis AC tidak boleh dipasang di luar rumah kerana warnanya putih',
              'Panel solar menghasilkan voltan 50Hz yang terlalu perlahan',
              'Suis DC lebih lambat memutuskan litar berbanding suis AC',
            ],
            correctIndex: 0,
            explanation:
              'Dalam AC 50Hz, arus turun ke sifar 100 kali sesaat membantu memadamkan arka. Arus DC bervoltan tinggi (600V–1000V DC) mengekalkan arka berterusan melainkan diputuskan oleh suis berkadar DC dengan ruang pemadam arka dan kelajuan pegas pantas.',
            points: 150,
          },
          {
            id: 'T4-C03-WA03-Q3',
            cuId: 'T4-C03',
            waId: 'T4-C03-WA03',
            prompt:
              'Dalam Suis Pemindahan Automatik (Automatic Transfer Switch - ATS) antara bekalan TNB dan Penjana Tunggusedia (Standby Genset), apakah peraturan saling kunci (Interlock) yang paling kritikal?',
            diagramType: 'plc_vfd_solar',
            diagramLabel: 'Saling Kunci ATS: Bekalan Utiliti (TNB) vs Genset',
            diagramHighlight: 'SOLAR_ATS',
            options: [
              'Pemutus bekalan TNB dan pemutus Genset wajib mempunyai saling kunci mekanikal dan elektrik (4-kutub jika Neutral berasingan) supaya kedua-dua sumber tidak dapat tersambung serentak tanpa penyegerakan',
              'TNB dan Genset dibiarkan bersambung serentak secara rawak pada palang bas yang sama',
              'ATS hanya memutuskan fasa L1 sahaja manakala L2 dan L3 kekal tersambung',
              'Genset dihidupkan secara songsang untuk mengecas bateri TNB',
            ],
            correctIndex: 0,
            explanation:
              'Menyambung penjana yang tidak disegerakkan (out of phase) terus ke grid TNB akan merosakkan alternator genset secara dahsyat dan menyuap voltan balik (backfeed) ke rangkaian TNB!',
            points: 150,
          },
          {
            id: 'T4-C03-WA03-Q4',
            cuId: 'T4-C03',
            waId: 'T4-C03-WA03',
            prompt:
              'Sekiranya bekalan TNB pulih semula semasa bangunan sedang dibekalkan oleh Genset melalui ATS, apakah jujukan automatik yang berlaku pada pengawal ATS?',
            diagramType: 'plc_vfd_solar',
            diagramLabel: 'Jujukan Pemindahan Balik ATS & Tempoh Sejuk Genset',
            diagramHighlight: 'SOLAR_ATS',
            options: [
              'Menunggu tempoh pengesahan kestabilan voltan TNB (Stabilisation Timer) → memindahkan beban kembali ke TNB → menjalankan Genset tanpa beban selama ~3–5 minit (Cooling-down Timer) sebelum enjin dimatikan',
              'Mematikan enjin Genset serta-merta sebelum memindahkan beban ke TNB',
              'Membiarkan Genset berjalan selama-lamanya sehingga kehabisan diesel',
              'Menghidupkan penggera kebakaran setiap kali TNB pulih',
            ],
            correctIndex: 0,
            explanation:
              'Tempoh penstabilan mengelakkan pemindahan berulang ketika grid masih berkelip, dan tempoh penyejukan (cool-down) melindungi turbocharger/enjin diesel daripada kerosakan terma.',
            points: 140,
          },
        ],
      },
    ],
  },
  {
    id: 'T4-C04',
    levelId: 'T4',
    code: 'CU 04',
    nossCode: 'F432-005-4:2019-C04',
    title: 'Penyeliaan, Audit Tenaga & Perundangan ST',
    englishTitle: 'Site Supervision, Energy Audit & ST Regulations',
    summary:
      'Pematuhan Akta Bekalan Elektrik 1990 & Peraturan Elektrik 1994 (Borang G & H, kekompetenan PW/AO), audit tenaga & harmonik THD, serta pengurusan Permit Kerja (PTW) & HIRARC.',
    emblemImage: '/src/assets/images/cu_maintenance_emblem_1796001230634.jpg',
    workActivities: [
      {
        id: 'T4-C04-WA01',
        cuId: 'T4-C04',
        code: 'WA 01',
        title: 'Peraturan-Peraturan Elektrik 1994 & Borang G/H',
        subtitle: 'Kekompetenan Suruhanjaya Tenaga, Perakuan Penyeliaan & Ujian',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T4-C04-WA01-Q1',
            cuId: 'T4-C04',
            waId: 'T4-C04-WA01',
            prompt:
              'Mengikut Peraturan-Peraturan Elektrik 1994 (Peraturan 12–14) di bawah seliaan Suruhanjaya Tenaga (ST), siapakah yang bertanggungjawab menandatangani Borang G (Perakuan Penyeliaan & Penyiapan) dan Borang H (Perakuan Ujian) sebelum bekalan elektrik baharu dimohon daripada TNB?',
            diagramType: 'layout_plan',
            diagramLabel: 'Dokumentasi Statutori Borang G & Borang H (ST)',
            diagramHighlight: 'FORM_GH',
            options: [
              'Borang G oleh Pendawai Berkelayakan (PW) / Jurutera Kompeten yang menyelia pendawaian; Borang H oleh Orang Kompeten yang bertauliah menguji (cth. Pendawai sekatan Pengujian Endorsan atau Jurutera Perkhidmatan/Penjaga Jentera berkaitan)',
              'Kedua-dua Borang G dan H boleh ditandatangani oleh pemilik rumah tanpa lesen',
              'Oleh pegawai kewangan kolej atau pembekal kabel sahaja',
              'Borang G & H hanya diperlukan untuk litar lampu 12V DC',
            ],
            correctIndex: 0,
            explanation:
              'Peraturan 13 dan 14 mewajibkan Borang G (Supervision and Completion) dan Borang H (Test Certificate) disahkan oleh Orang Kompeten yang berdaftar dengan Suruhanjaya Tenaga bagi menjamin keselamatan pemasangan.',
            points: 140,
          },
          {
            id: 'T4-C04-WA01-Q2',
            cuId: 'T4-C04',
            waId: 'T4-C04-WA01',
            prompt:
              'Apakah perbezaan bidang tugas antara Penjaga Jentera Elektrik (Chargeman) kategori A0 / A1 / A4 dengan Pendawai Elektrik (Wireman PW2 / PW4) mengikut Peraturan Elektrik 1994?',
            diagramType: 'hv_substation',
            diagramLabel: 'Skop Kekompetenan Suruhanjaya Tenaga (PW vs Chargeman)',
            diagramHighlight: 'COMPETENCY',
            options: [
              'Pendawai (PW) berlesen melaksanakan kerja pendawaian & pemasangan baru/tambahan sehingga had kekompetenannya; Penjaga Jentera (Chargeman) mengendali, menyelia operasi dan menyelenggara pemasangan/pepasangan elektrik hidup termasuk MSB & genset (A1/A4)',
              'Pendawai PW2 boleh mengendalikan pencawang 33kV secara bersendirian',
              'Penjaga Jentera A0 tidak dibenarkan menyentuh sebarang papan suis',
              'Tiada sebarang perbezaan skop di bawah undang-undang Malaysia',
            ],
            correctIndex: 0,
            explanation:
              'PW2 terhad kepada 1-fasa, PW4 kepada 3-fasa; manakala Penjaga Jentera A0/A1/A4 (LV) dan BO/B1/B4 (HV) mengawal selia pengendalian serta penyelenggaraan pepasangan aktif mengikut had voltan/sekatannya.',
            points: 150,
          },
          {
            id: 'T4-C04-WA01-Q3',
            cuId: 'T4-C04',
            waId: 'T4-C04-WA01',
            prompt:
              'Mengikut Peraturan 110(2) Peraturan-Peraturan Elektrik 1994, berapa kerapkah pepasangan elektrik (selain domestik) seperti kilang dan bangunan komersial perlu dilawati dan diperiksa oleh Orang Kompeten yang berdaftar (Visiting Engineer / Chargeman)?',
            diagramType: 'layout_plan',
            diagramLabel: 'Jadual Pemeriksaan Berkala Pepasangan (Peraturan 110)',
            diagramHighlight: 'PERIODIC_CHECK',
            options: [
              'Secara berkala mengikut jadual kekerapan yang ditetapkan oleh Peraturan/ST (contohnya setiap bulan atau suku tahun bergantung kepada kapasiti & kategori pepasangan) dengan rekod dalam buku log rasmi',
              'Sekali setiap 25 tahun sahaja',
              'Hanya apabila berlakunya kebakaran di bilik suis',
              'Setiap hari oleh pelanggan awam tanpa buku log',
            ],
            correctIndex: 0,
            explanation:
              'Peraturan 67 & 110 mewajibkan pemeriksaan dan penyenggaraan berkala direkodkan dalam buku log pemeriksaan yang boleh diaudit oleh pegawai Suruhanjaya Tenaga pada bila-bila masa.',
            points: 140,
          },
          {
            id: 'T4-C04-WA01-Q4',
            cuId: 'T4-C04',
            waId: 'T4-C04-WA01',
            prompt:
              'Di dalam bilik suis utama (MSB Room) melebihi 415V/600V mengikut keperluan peraturan keselamatan, apakah peralatan keselamatan asas yang WAJIB disediakan di pintu masuk bilik suis?',
            diagramType: 'loto_safety',
            diagramLabel: 'Kelengkapan Keselamatan Wajib Bilik Suis MSB',
            diagramHighlight: 'SWITCHROOM_SAFETY',
            options: [
              'Tikar getah penebat (Rubber Insulating Mat) di hadapan panel, carta Rawatan Renjatan Elektrik, alat pemadam api CO₂/serbuk kering, papan tanda "BAHAYA", serta kunci pintu terhad kepada orang kompeten',
              'Tong air terbuka dan karpet kain biasa di hadapan ACB',
              'Papan tanda tempat letak kereta awam',
              'Tiada apa-apa peralatan diperlukan asalkan lampu bilik terang',
            ],
            correctIndex: 0,
            explanation:
              'Tikar getah penebat mengasingkan pengendali dari potensi bumi, carta renjatan elektrik membimbing pertolongan cemas segera, dan alat pemadam api bukan konduktif (CO₂) wajib disediakan di bilik suis.',
            points: 140,
          },
        ],
      },
      {
        id: 'T4-C04-WA02',
        cuId: 'T4-C04',
        code: 'WA 02',
        title: 'Audit Tenaga & Pengurusan Kualiti Kuasa (Harmonik)',
        subtitle: 'Pengukuran THD, Energy Logger, beban puncak & penjimatan tenaga',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T4-C04-WA02-Q1',
            cuId: 'T4-C04',
            waId: 'T4-C04-WA02',
            prompt:
              'Semasa menjalankan audit kualiti kuasa dengan Power Quality Analyzer, anda mendapati Herotan Harmonik Jumlah Arus (THD-I) tinggi dan arus pada konduktor Neutral melebihi arus fasa walaupun beban L1-L2-L3 kelihatan seimbang. Harmonik tertib manakah yang menyebabkan arus bertimbun di dalam konduktor Neutral?',
            diagramType: 'power_factor',
            diagramLabel: 'Kesan Harmonik Triplen (ke-3, ke-9, ke-15) pada Neutral',
            diagramHighlight: 'HARMONICS_THD',
            options: [
              'Harmonik Triplen (gandaan ganjil ke-3, iaitu ke-3, ke-9, ke-15) daripada beban tidak linear seperti SMPS komputer dan lampu LED yang bersudut sefasa (zero-sequence), lalu menjumlah bukannya membatalkan satu sama lain di Neutral',
              'Harmonik genap ke-2 sahaja',
              'Gelombang asas 50 Hz yang terlalu bersih',
              'Kesan medan magnet daripada bumi',
            ],
            correctIndex: 0,
            explanation:
              'Berbeza dengan arus asas 50Hz yang beranjak 120° dan terbatal di Neutral apabila seimbang, harmonik ke-3 (150Hz) di ketiga-tiga fasa adalah sefasa (3 × 120° = 360°), menyebabkan arus Neutral boleh mencecah 1.73× arus fasa!',
            points: 160,
          },
          {
            id: 'T4-C04-WA02-Q2',
            cuId: 'T4-C04',
            waId: 'T4-C04-WA02',
            prompt:
              'Dalam strategi Pengurusan Tenaga Industri (Energy Management) di bawah tarif komersial/industri yang mempunyai Caj Kehendak Maksimum (RM/kW semasa waktu puncak), apakah langkah paling menjimatkan kos bil bulanan tanpa mengurangkan pengeluaran?',
            diagramType: 'power_factor',
            diagramLabel: 'Pemangkasan Beban Puncak (Peak Shaving / Load Shifting)',
            diagramHighlight: 'PEAK_SHAVING',
            options: [
              'Peralihan Beban (Load Shifting) & Pemangkasan Puncak (Peak Shaving) — menjadualkan mesin berkuasa tinggi beroperasi di luar waktu puncak atau berperingkat supaya bacaan kW puncak 30-minit tidak melonjak serentak',
              'Menghidupkan kesemua mesin pemanas dan pemampat secara serentak tepat pada jam 11:00 pagi',
              'Memasang lampu limpah halogen tambahan di tempat letak kereta pada waktu siang',
              'Menurunkan faktor kuasa kepada 0.60',
            ],
            correctIndex: 0,
            explanation:
              'Walaupun satu lonjakan beban serentak berlaku hanya selama 30 minit dalam sebulan, caj MD dikira berdasarkan puncak tertinggi tersebut untuk sepanjang bulan! Penjadualan berperingkat menurunkan bil dengan ketara.',
            points: 150,
          },
          {
            id: 'T4-C04-WA02-Q3',
            cuId: 'T4-C04',
            waId: 'T4-C04-WA02',
            prompt:
              'Apakah kesan langsung pemasangan Pemacu VFD pada pam air empar yang sebelum ini dikawal oleh injap pendikit (throttling valve) jika kadar aliran dikurangkan sebanyak 20% (kelajuan kepada 80%) mengikut Hukum Afiniti Pam?',
            diagramType: 'plc_vfd_solar',
            diagramLabel: 'Penjimatan Tenaga Hukum Afiniti Pam (P ∝ N³)',
            diagramHighlight: 'VFD_DRIVE',
            options: [
              'Kuasa elektrik yang digunakan berkurang hampir 50% (kerana kuasa berkadar kubik dengan kelajuan: $0.8^3 = 0.512$), menjimatkan tenaga secara drastik berbanding menutup injap secara mekanikal',
              'Kuasa elektrik meningkat sebanyak 200%',
              'Tiada perbezaan penggunaan tenaga kWj antara VFD dan injap manual',
              'Motor akan berhenti membekalkan air pada kelajuan 80%',
            ],
            correctIndex: 0,
            explanation:
              'Mengikut Hukum Afiniti untuk pam dan kipas empar: Aliran $\\propto N$, Turus $\\propto N^2$, dan Kuasa $\\propto N^3$. Mengurangkan kelajuan 20% menjimatkan hampir 49% tenaga elektrik!',
            points: 160,
          },
          {
            id: 'T4-C04-WA02-Q4',
            cuId: 'T4-C04',
            waId: 'T4-C04-WA02',
            prompt:
              'Apakah jenis Penapis Harmonik yang paling berkesan untuk menindas pelbagai frekuensi harmonik dinamik (ke-5, ke-7, ke-11, ke-13) di Papan Suis Utama apabila beban VFD sentiasa berubah-ubah?',
            diagramType: 'power_factor',
            diagramLabel: 'Penapis Harmonik Aktif (AHF) vs Pasif',
            diagramHighlight: 'HARMONICS_THD',
            options: [
              'Penapis Harmonik Aktif (Active Harmonic Filter - AHF) yang menyuntik arus pampasan berfasa bertentangan secara masa nyata',
              'Menukar kabel bumi kepada kabel warna merah',
              'Menanggalkan semua penapis dan menambah beban lampu pijar',
              'Menggantikan MCCB dengan penyentuh magnet',
            ],
            correctIndex: 0,
            explanation:
              'AHF memantau profil arus harmonik secara masa nyata melalui CT dan menyuntik arus songsang supaya bentuk gelombang arus bersih sinusoidal dikekalkan di punca bekalan.',
            points: 150,
          },
        ],
      },
      {
        id: 'T4-C04-WA03',
        cuId: 'T4-C04',
        code: 'WA 03',
        title: 'Pengurusan Projek, PTW & Keselamatan Voltan Tinggi',
        subtitle: 'HIRARC, Permit Untuk Bekerja (PTW) & tatacara kerja HV',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T4-C04-WA03-Q1',
            cuId: 'T4-C04',
            waId: 'T4-C04-WA03',
            prompt:
              'Apakah tujuan sistem Permit Untuk Bekerja (Permit-To-Work / PTW) bertulis yang dikeluarkan oleh Orang Diberi Kuasa (Authorised Person) sebelum kerja penyelenggaraan pada Alat Suis 11kV atau MSB?',
            diagramType: 'loto_safety',
            diagramLabel: 'Sistem Permit Untuk Bekerja (PTW) & Pengesahan Mati',
            diagramHighlight: 'PTW_SYSTEM',
            options: [
              'Dokumen rasmi keselamatan yang mengesahkan litar tertentu telah diasingkan, dikunci, disahkan mati dan dibumikan (Circuit Main Earth) serta mengawal selia siapa yang bekerja dan bila bekalan boleh dipulihkan',
              'Resit pembayaran gaji lebih masa untuk juruelektrik tapak',
              'Surat kebenaran untuk bekerja tanpa memakai PPE atau kasut keselamatan',
              'Sijil kelayakan untuk memandu jengkaut tapak pembinaan',
            ],
            correctIndex: 0,
            explanation:
              'PTW ialah kawalan pentadbiran tertinggi dalam kerja berisiko tinggi (HV/MSB) bagi memastikan pengasingan tepat, pembumian sementara dipasang, dan pembatalan PTW ditandatangani oleh semua kumpulan kerja sebelum pengaktifan semula.',
            points: 150,
          },
          {
            id: 'T4-C04-WA03-Q2',
            cuId: 'T4-C04',
            waId: 'T4-C04-WA03',
            prompt:
              'Apakah susunan 6 langkah emas pengasingan selamat pada pepasangan Voltan Tinggi (11kV) sebelum mengeluarkan Permit Untuk Bekerja (PTW)?',
            diagramType: 'loto_safety',
            diagramLabel: '6 Langkah Emas Keselamatan Kerja Voltan Tinggi',
            diagramHighlight: 'HV_GOLDEN_RULES',
            options: [
              '1. Putus & Asingkan bekalan · 2. Kunci & Tag (LOTO) · 3. Uji sahkan Mati dengan HV Voltage Detector (Prove-Test-Prove) · 4. Pasang Pembumian Selamat (Circuit Main Earth) · 5. Penghadang & Papan Tanda Zon Kerja · 6. Keluarkan PTW',
              '1. Terus pegang kabel dengan tangan · 2. Matikan lampu · 3. Keluarkan PTW tanpa penguji voltan',
              '1. Pasang wayar bumi dahulu ketika 11kV masih hidup · 2. Matikan pemutus litar kemudian',
              '1. Buka semua skru penutup · 2. Tanyakan rakan sama ada suis sudah mati',
            ],
            correctIndex: 0,
            explanation:
              'Jangan sekali-kali memasang pembumi (earthing switch) sebelum mengasingkan bekalan dan mengesahkan mati dengan HV detector! Urutan ini wajib dipatuhi tanpa kompromi.',
            points: 160,
          },
          {
            id: 'T4-C04-WA03-Q3',
            cuId: 'T4-C04',
            waId: 'T4-C04-WA03',
            prompt:
              'Dalam penilaian risiko tapak HIRARC (Hazard Identification, Risk Assessment, and Risk Control) bagi kerja mengendalikan papan suis hidup 415V/11kV yang berisiko Arc Flash, apakah hierarki kawalan risiko PALING berkesan berbanding bergantung kepada pakaian PPE semata-mata?',
            diagramType: 'loto_safety',
            diagramLabel: 'Hierarki Kawalan Risiko HIRARC (Penghapusan & Kejuruteraan)',
            diagramHighlight: 'HIRARC',
            options: [
              'Penghapusan / Pengasingan (bekerja dalam keadaan mati LOTO) dan Kawalan Kejuruteraan (pensuisan jarak jauh / remote racking / panel tahan arka) — PPE ialah barisan pertahanan terakhir',
              'Memakai baju hujan plastik nipis sebagai pengganti sut Arc Flash',
              'Menutup mata ketika menekan butang ON ACB',
              'Menghapuskan penggunaan borang HIRARC supaya kerja lebih cepat siap',
            ],
            correctIndex: 0,
            explanation:
              'Mengikut hierarki HIRARC (Elimination → Substitution → Engineering → Administrative → PPE), menyahtenaga sistem (bekerja mati) dan pensuisan jarak jauh jauh lebih selamat daripada bergantung kepada PPE sahaja.',
            points: 150,
          },
          {
            id: 'T4-C04-WA03-Q4',
            cuId: 'T4-C04',
            waId: 'T4-C04-WA03',
            prompt:
              'Semasa menyelia dokumen tender Senarai Kuantiti (Bill of Quantities / BQ) dan Lukisan Terbina (As-Built Drawings) pada fasa penyerahan projek elektrik, apakah tujuan utama Lukisan Terbina (As-Built Drawing)?',
            diagramType: 'layout_plan',
            diagramLabel: 'Penyerahan Projek: Lukisan Terbina (As-Built) & O&M Manual',
            diagramHighlight: 'AS_BUILT',
            options: [
              'Merekodkan kedudukan sebenar laluan kabel bawah tanah, saiz kabel akhir, nombor litar DB dan pengubahsuaian tapak yang telah dibuat untuk rujukan penyelenggaraan dan pengubahsuaian selamat di masa hadapan',
              'Sekadar lukisan konsep awal arkitek sebelum projek dimulakan',
              'Untuk menyembunyikan laluan kabel sebenar daripada pemilik bangunan',
              'Dokumen iklan promosi kontraktor kepada orang awam',
            ],
            correctIndex: 0,
            explanation:
              'Lukisan Pembinaan (Construction Drawing) sering berubah di tapak; As-Built Drawing mengesahkan realiti sebenar yang terpasang bersama Manual Operasi & Penyelenggaraan (O&M) untuk pasukan fasiliti.',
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
  title: 'Peperiksaan Bersepadu Tahap 4 (DKM Kejuruteraan Elektrik)',
  subtitle: 'Menggabungkan cabaran Reka Bentuk Kuasa, MSB/HV, PLC/VFD/Solar & Perundangan ST',
  passThresholdPercent: 75,
  questions: [
    {
      id: 'FIN4-Q1',
      cuId: 'T4-FINAL',
      waId: FINAL_CHALLENGE_T4_ID,
      prompt:
        '[T4-CU 01 · Faktor Kuasa] Sebuah kilang mencatat beban maksimum 450 kW pada cos φ₁ = 0.78 (tan φ₁ ≈ 0.802) dan menerima penalti TNB setiap bulan. Untuk meningkatkan faktor kuasa kepada 0.96 (tan φ₂ ≈ 0.292), berapakah jumlah kVAR kapasitor minimum yang diperlukan?',
      diagramType: 'power_factor',
      diagramLabel: 'Pengiraan Bank Kapasitor Peringkat Pengurusan',
      diagramHighlight: 'CAPACITOR_KVAR',
      options: [
        '≈ 229.5 kVAR (memerlukan panel APFC 240 kVAR atau 250 kVAR dengan reaktor penyahala 7%)',
        '≈ 450 kVAR',
        '≈ 81 kVAR',
        '≈ 120 kVAR',
      ],
      correctIndex: 0,
      explanation:
        'Qc = 450 × (0.802 − 0.292) = 450 × 0.510 = 229.5 kVAR. Memilih panel APFC 240–250 kVAR jenis detuned menghapuskan penalti TNB < 0.85 dan melegakan kapasiti kVA pengubah.',
      points: 250,
    },
    {
      id: 'FIN4-Q2',
      cuId: 'T4-FINAL',
      waId: FINAL_CHALLENGE_T4_ID,
      prompt:
        '[T4-CU 01 · Reka Bentuk MSB] Apabila pengubah 1000 kVA 11kV/415V membekalkan Papan Suis Utama (MSB) dengan arus beban penuh sekunder sekitar 1391A (impedans Z% pengubah ≈ 5%), apakah kadaran minimum palang bas dan keupayaan litar pintas ACB utama yang wajar?',
      diagramType: 'hv_substation',
      diagramLabel: 'Penentuan Saiz ACB & Palang Bas MSB 1000 kVA',
      diagramHighlight: 'BUSBAR_FAULT',
      options: [
        'ACB & Palang Bas 1600A dengan keupayaan pemutusan litar pintas sekurang-kurangnya 35 kA – 50 kA (kerana arus rosak prospektif ≈ 1391 / 0.05 ≈ 27.8 kA + sumbangan motor)',
        'MCB 100A dengan kadaran 6 kA',
        'ACB 800A dengan kadaran 10 kA',
        'Suis pisau terbuka 400A tanpa perlindungan',
      ],
      correctIndex: 0,
      explanation:
        'Arus beban penuh 1000 kVA ≈ 1391A memerlukan penarafan 1600A. Dengan impedans pengubah 5%, arus litar pintas prospektif simetri ≈ 27.8 kA (ditambah sumbangan motor kilang), maka kadaran 50 kA dipilih untuk keselamatan.',
      points: 260,
    },
    {
      id: 'FIN4-Q3',
      cuId: 'T4-FINAL',
      waId: FINAL_CHALLENGE_T4_ID,
      prompt:
        '[T4-CU 01 · Kabel HV] Semasa melakukan pemeriksaan kabel XLPE 11kV yang baru ditamatkan pada RMU pencawang, penguji melaporkan bacaan rintangan penebatan hanya 5 MΩ pada ujian 5000V DC akibat kesan kelembapan pada permukaan Stress Control Tube. Apakah tindakan kejuruteraan yang betul?',
      diagramType: 'hv_substation',
      diagramLabel: 'Pemeriksaan Kualiti Tamatan Kabel 11kV',
      diagramHighlight: 'HV_TERMINATION',
      options: [
        'Menolak pentauliahan kabel tersebut; buat semula tamatan 11kV dengan pembersihan semicon serta kawalan kelembapan yang ketat dan lulus ujian 5000V DC serta VLF/Pressure Test sebelum diaktifkan',
        'Hidupkan bekalan 11kV terus kerana wap air akan kering sendiri apabila kabel panas',
        'Balut dengan pita plastik kuning sahaja',
        'Turunkan voltan ujian kepada 9V bateri supaya bacaan tinggi',
      ],
      correctIndex: 0,
      explanation:
        'Sebarang kecacatan atau kelembapan pada tamatan kabel 11kV akan mencetuskan partial discharge dan letupan kotak tamatan sejurus selepas diaktifkan!',
      points: 250,
    },
    {
      id: 'FIN4-Q4',
      cuId: 'T4-FINAL',
      waId: FINAL_CHALLENGE_T4_ID,
      prompt:
        '[T4-CU 02 · Pengubah Kuasa] Sebuah pencawang pengguna mengaktifkan isyarat "Buchholz Alarm" pada panel amaran utama tanpa mengetrip pemutus litar 11kV. Apakah langkah penyiasatan segera yang tepat dilakukan oleh Orang Kompeten?',
      diagramType: 'hv_substation',
      diagramLabel: 'Tindakan Terhadap Amaran Peringkat 1 Geganti Buchholz',
      diagramHighlight: 'BUCHHOLZ',
      options: [
        'Melaporkan dan menjalankan pensampelan gas dari injap ujian Buchholz (untuk menganalisis gas mudah terbakar / DGA minyak pengubah) serta memeriksa paras minyak tangki konservator dan suhu pengubah; jadualkan pengasingan pemeriksaan dalaman jika gas rosak dikesan',
        'Memotong wayar penggera Buchholz supaya bunyi bising berhenti',
        'Memasukkan semula suis trip secara paksa berulang kali',
        'Menuang air paip ke dalam tangki konservator pengubah',
      ],
      correctIndex: 0,
      explanation:
        'Gas terperangkap pada peringkat Alarm mungkin berpunca daripada udara terperangkap selepas pengisian minyak (tidak berbau/tak terbakar) ATAU kerosakan penebat/pemanasan teras (gas mudah terbakar seperti hidrogen/asetilena). Ujian gas & DGA menentukan tindakan kritikal seterusnya.',
      points: 260,
    },
    {
      id: 'FIN4-Q5',
      cuId: 'T4-FINAL',
      waId: FINAL_CHALLENGE_T4_ID,
      prompt:
        '[T4-CU 02 · Perlindungan Geganti] Semasa jurutera menanggalkan kabel Ammeter dari papan suis MSB yang masih bertenaga tanpa menutup CT Shorting Link, bunyi dengungan kuat dan percikan arka berlaku di blok terminal CT. Apakah bahaya yang sedang berlaku?',
      diagramType: 'hv_substation',
      diagramLabel: 'Kecemasan Litar Sekunder CT Terbuka',
      diagramHighlight: 'CT_SHORTING',
      options: [
        'Litar sekunder Pengubah Arus (CT) menjadi terbuka ketika arus primer mengalir, menyebabkan ketepuan teras dan voltan ribuan volt (kV) merentasi terminal terbuka',
        'Voltan bekalan 415V bertukar menjadi 0V secara tiba-tiba',
        'Faktor kuasa bangunan naik ke 1.0',
        'Bateri sandaran panel sedang dicas penuh',
      ],
      correctIndex: 0,
      explanation:
        'Terminal sekunder CT yang terbuka menjana voltan puncak maut dan boleh membakar penebat gegelung CT. Jangan sentuh dengan tangan kosong — asingkan beban/punca primer atau pintaskan melalui link berpenebat mengikut prosedur selamat.',
      points: 260,
    },
    {
      id: 'FIN4-Q6',
      cuId: 'T4-FINAL',
      waId: FINAL_CHALLENGE_T4_ID,
      prompt:
        '[T4-CU 02 · Diskriminasi ACB-MCCB] Dalam satu kejadian litar pintas pada motor 55 kW (MCCB keluar 160A di papan sub-MSB), keseluruhan kilang bergelap kerana ACB utama 1600A di MSB turut terpelantik pada masa yang sama. Apakah punca kegagalan koordinasi ini?',
      diagramType: 'hv_substation',
      diagramLabel: 'Analisis Kegagalan Diskriminasi Masa-Arus',
      diagramHighlight: 'DISCRIMINATION',
      options: [
        'Tetapan Instantaneous Trip (I_inst) atau Short-Time Delay pada geganti/unit trip ACB utama dilaras terlalu rendah/cepat sehingga bertindih dengan masa pemutusan MCCB 160A',
        'Kabel motor 55 kW terlalu tebal',
        'MCCB 160A mempunyai warna pemegang yang salah',
        'Voltan TNB terlalu tepat pada 415V',
      ],
      correctIndex: 0,
      explanation:
        'Untuk mengekalkan diskriminasi, ACB utama perlu dilengahkan sedikit (cth. Short-Time Delay 0.2s–0.4s) dan had Instantaneous dilaras melebihi arus rosak di hilir sub-papan supaya MCCB setempat sempat memutuskan kerosakan dahulu.',
      points: 250,
    },
    {
      id: 'FIN4-Q7',
      cuId: 'T4-FINAL',
      waId: FINAL_CHALLENGE_T4_ID,
      prompt:
        '[T4-CU 03 · PLC & Fail-Safe] Seorang penyelia meminta juruteknik mengalihkan suis Henti Kecemasan (E-Stop) daripada pendawaian NC kepada NO supaya lebih mudah dipasang, dan menyambungkannya ke input PLC sahaja tanpa pemutus kuasa gegelung penyentuh. Apakah penilaian kejuruteraan anda?',
      diagramType: 'plc_vfd_solar',
      diagramLabel: 'Audit Keselamatan Reka Bentuk E-Stop PLC',
      diagramHighlight: 'PLC_LADDER',
      options: [
        'TIDAK BOLEH DILULUSKAN — melanggar prinsip fail-safe kerana wayar putus pada litar NO tidak akan menghentikan mesin dan bergantung penuh kepada perisian PLC adalah tidak selamat',
        'Boleh diluluskan asalkan butang ditampal pelekat merah',
        'Boleh diluluskan kerana input NO menjimatkan elektrik PLC',
        'Henti kecemasan tidak diperlukan apabila mesin menggunakan PLC',
      ],
      correctIndex: 0,
      explanation:
        'Litar Henti Kecemasan wajib menggunakan sesentuh NC berpanduan mekanikal (positive opening) dalam susunan fail-safe yang memutuskan kuasa penggerak melalui geganti keselamatan/penyentuh perkakasan.',
      points: 250,
    },
    {
      id: 'FIN4-Q8',
      cuId: 'T4-FINAL',
      waId: FINAL_CHALLENGE_T4_ID,
      prompt:
        '[T4-CU 03 · VFD & Penjimatan] Sebuah menara penyejuk menggunakan kipas 3-fasa 30 kW yang kini berjalan 100% pada 50 Hz. Dengan pemasangan VFD, kelajuan kipas dikurangkan kepada 70% (35 Hz) pada waktu malam. Mengikut Hukum Afiniti ($P \\propto N^3$), berapakah anggaran kuasa baharu kipas tersebut?',
      diagramType: 'plc_vfd_solar',
      diagramLabel: 'Pengiraan Penjimatan Kuasa VFD (Hukum Afiniti)',
      diagramHighlight: 'VFD_DRIVE',
      options: [
        '≈ 10.3 kW (kerana 30 × 0.7³ = 30 × 0.343 = 10.29 kW — penjimatan ~65%!)',
        '21.0 kW (30 × 0.7)',
        '30.0 kW (tiada penjimatan)',
        '42.8 kW',
      ],
      correctIndex: 0,
      explanation:
        'Kuasa beban tork boleh ubah (kipas/pam empar) berubah mengikut kuasa tiga kelajuan: $0.7^3 = 0.343 \\times 30\\text{ kW} = 10.29\\text{ kW}$, menjadikannya projek audit tenaga berpulangan pantas (ROI tinggi).',
      points: 260,
    },
    {
      id: 'FIN4-Q9',
      cuId: 'T4-FINAL',
      waId: FINAL_CHALLENGE_T4_ID,
      prompt:
        '[T4-CU 03 · Solar PV & ATS] Di sebuah kilang yang mempunyai kedua-dua sistem Penjana Tunggusedia (Genset + ATS) dan Sistem Solar PV Tersambung Grid 100 kWp, mengapakah inverter Solar PV MESTI disambung di sebelah TNB (upstream daripada ATS) ATAU dihalang daripada menyuap kuasa semasa mod Genset?',
      diagramType: 'plc_vfd_solar',
      diagramLabel: 'Integrasi Solar PV bersama Penjana Tunggusedia (ATS)',
      diagramHighlight: 'SOLAR_ATS',
      options: [
        'Jika Solar PV menghasilkan kuasa melebihi beban kilang semasa Genset beroperasi, kuasa songsang (reverse power) akan mengalir masuk ke alternator Genset dan merosakkan enjin/AVR Genset!',
        'Kerana cahaya matahari tidak berfungsi apabila enjin diesel berbunyi',
        'Supaya Genset boleh mengecas panel solar pada waktu malam',
        'Untuk mengurangkan voltan solar kepada 12V',
      ],
      correctIndex: 0,
      explanation:
        'Penjana diesel tidak boleh menyerap kuasa elektrik songsang! Menyambungkan titik suapan Solar PV di sebelah grid (upstream ATS) memastikan Solar PV automatik terasing oleh ciri Anti-Islanding apabila grid TNB mati dan beban dipindahkan ke Genset.',
      points: 260,
    },
    {
      id: 'FIN4-Q10',
      cuId: 'T4-FINAL',
      waId: FINAL_CHALLENGE_T4_ID,
      prompt:
        '[T4-CU 04 · Audit Tenaga & Harmonik] Dalam pejabat bertingkat yang dipenuhi beratus komputer dan lampu LED, konduktor Neutral menjadi panas melampau (arus Neutral > arus fasa) walaupun arus fasa L1, L2 dan L3 seimbang. Apakah punca fizik elektrik utama?',
      diagramType: 'power_factor',
      diagramLabel: 'Diagnosa Lampau Panas Konduktor Neutral Akibat Harmonik',
      diagramHighlight: 'HARMONICS_THD',
      options: [
        'Arus Harmonik Triplen (tertib ke-3, ke-9, ke-15) daripada bekalan kuasa pensuisan (SMPS) bercampur sefasa dan berganda di konduktor Neutral',
        'Kabel fasa L1 berwarna coklat berbanding merah',
        'Faktor kuasa bangunan terlalu hampir kepada 1.00',
        'Suhu penyaman udara bilik terlalu sejuk',
      ],
      correctIndex: 0,
      explanation:
        'Harmonik triplen adalah komponen urutan sifar (zero-sequence); di titik bintang neutral ketiga-tiga fasa menjumlahkannya sehingga arus neutral boleh mencecah ~173% daripada arus fasa.',
      points: 250,
    },
    {
      id: 'FIN4-Q11',
      cuId: 'T4-FINAL',
      waId: FINAL_CHALLENGE_T4_ID,
      prompt:
        '[T4-CU 04 · Perundangan ST] Kontraktor elektrik baru menyiapkan pemasangan pendawaian 3-fasa 415V kilang baharu untuk permohonan meter TNB. Dokumen statutori apakah di bawah Peraturan-Peraturan Elektrik 1994 yang WAJIB disahkan sebelum meter dan bekalan TNB boleh disambungkan?',
      diagramType: 'layout_plan',
      diagramLabel: 'Pematuhan Statutori Sebelum Pengaktifan Bekalan Utiliti',
      diagramHighlight: 'FORM_GH',
      options: [
        'Borang G (Perakuan Penyeliaan & Penyiapan) dan Borang H (Perakuan Ujian) yang ditandatangani oleh Orang Kompeten Suruhanjaya Tenaga yang berkaitan',
        'Surat sokongan daripada pengurus kantin kilang',
        'Resit pembelian sepana dan pemutar skru',
        'Sijil jaminan warna cat dinding kilang',
      ],
      correctIndex: 0,
      explanation:
        'Mengikut Peraturan 11–14 Peraturan-Peraturan Elektrik 1994, tiada pepasangan boleh menerima bekalan daripada pemegang lesen utiliti tanpa Borang G dan Borang H yang sah.',
      points: 240,
    },
    {
      id: 'FIN4-Q12',
      cuId: 'T4-FINAL',
      waId: FINAL_CHALLENGE_T4_ID,
      prompt:
        '[T4-CU 04 · Keselamatan HV & PTW] Anda ialah Orang Diberi Kuasa (Authorised Person) yang menguruskan kerja penyelenggaraan alat suis 11kV. Kontraktor meminta untuk memulakan kerja pada kabel feeder selepas melihat pemutus litar VCB berada pada kedudukan OFF. Mengapa anda WAJIB menahan pengeluaran Permit Untuk Bekerja (PTW) sehingga langkah seterusnya selesai?',
      diagramType: 'loto_safety',
      diagramLabel: 'Kawalan Tatacara Permit Untuk Bekerja (PTW) 11kV',
      diagramHighlight: 'HV_GOLDEN_RULES',
      options: [
        'Kerana hanya mematikan VCB belum mencukupi; litar mesti dirack-out/diasingkan, dikunci LOTO, diuji mati (Prove-Test-Prove) dengan HV detector, dan dibumikan melalui Circuit Main Earth (CME) sebelum PTW boleh dikeluarkan',
        'Kerana kontraktor belum membawa bekas minuman ke bilik pencawang',
        'Kerana PTW hanya dikeluarkan selepas kerja selesai dibaiki',
        'Kerana suis 11kV tidak perlu dibumikan semasa penyelenggaraan kabel',
      ],
      correctIndex: 0,
      explanation:
        'Dalam sistem Voltan Tinggi, kabel panjang menyimpan cas kapasitif berbahaya dan boleh menerima suapan balik (backfeed); pengasingan fizikal + kunci + ujian mati + pembumian kekal (CME) wajib diselesaikan sebelum menandatangani PTW.',
      points: 260,
    },
  ],
};
