import { CompetencyUnit, WorkActivity } from '../types/game';

export const TAHAP3_COMPETENCY_UNITS: CompetencyUnit[] = [
  {
    id: 'T3-C01',
    levelId: 'T3',
    competencyCategory: 'Core',
    code: 'CU 01',
    nossCode: 'F432-005-3:2019-C01',
    title: 'Lukisan Tiga Fasa',
    englishTitle: 'THREE PHASE DRAWING',
    summary:
      'Penyediaan keperluan lukisan tiga fasa, penghasilan lukisan skematik satu garisan (SLD) & susun atur 3-fasa, pengiraan beban serta penyediaan dokumen cadangan lukisan.',
    emblemImage: '/src/assets/images/cu_drawing_emblem_1796001229315.jpg',
    workActivities: [
      {
        id: 'T3-C01-WA01',
        cuId: 'T3-C01',
        code: 'WA 01',
        title: 'Sediakan keperluan lukisan',
        subtitle: 'Spesifikasi pelanggan, simbol 3-fasa piawai MS IEC, skala & anggaran beban',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T3-C01-WA01-Q1',
            cuId: 'T3-C01',
            waId: 'T3-C01-WA01',
            prompt:
              'Sebelum memulakan lukisan elektrik tiga fasa sesuatu bangunan komersial, apakah maklumat asas keperluan lukisan yang wajib dikumpulkan daripada pelan arkitek dan spesifikasi beban?',
            diagramType: 'layout_plan',
            diagramLabel: 'Keperluan Asas Penyediaan Lukisan 3-Fasa',
            diagramHighlight: 'AS_BUILT',
            options: [
              'Pelan lantai berskala, lokasi punca bekalan TNB/SSB, senarai kelengkapan kuasa 3-fasa (motor/ACMV) beserta kW, dan piawaian simbol MS IEC',
              'Hanya warna dinding pejabat dan jenis perabot',
              'Jenama komputer pekerja pentadbiran sahaja',
              'Pelan paip pembetungan tanpa ukuran skala',
            ],
            correctIndex: 0,
            explanation:
              'Pengumpulan pelan berskala, beban kW 3-fasa, titik masuk bekalan dan rujukan simbol piawai menentukan ketepatan keseluruhan reka bentuk lukisan.',
            points: 120,
          },
          {
            id: 'T3-C01-WA01-Q2',
            cuId: 'T3-C01',
            waId: 'T3-C01-WA01',
            prompt:
              'Dalam lukisan keperluan beban 3-fasa, sebuah mesin pemampat udara mempunyai kuasa input 15 kW pada bekalan 415V dengan faktor kuasa (cos φ) = 0.85. Hitung arus talian (IL) yang diperlukan.',
            diagramType: 'cable_calculation',
            diagramLabel: 'Pengiraan Arus Talian Tiga Fasa untuk Jadual Beban',
            diagramHighlight: 'THREE_PHASE_CALC',
            options: [
              '≈ 24.55 A (IL = 15,000 / (√3 × 415 × 0.85))',
              '≈ 42.50 A',
              '≈ 73.50 A',
              '≈ 8.15 A',
            ],
            correctIndex: 0,
            explanation:
              'IL = P / (√3 × VL × cos φ) = 15,000 / (1.732 × 415 × 0.85) ≈ 24.55 A.',
            points: 130,
          },
          {
            id: 'T3-C01-WA01-Q3',
            cuId: 'T3-C01',
            waId: 'T3-C01-WA01',
            prompt:
              'Mengapakah nilai Faktor Kepelbagaian (Diversity Factor) dan Kehendak Maksimum (Maximum Demand) perlu ditetapkan dalam peringkat keperluan lukisan sebelum melukis saiz kabel utama?',
            diagramType: 'cable_calculation',
            diagramLabel: 'Penentuan Kehendak Maksimum & Saiz Feeder 3-Fasa',
            diagramHighlight: 'DERATING',
            options: [
              'Kerana tidak semua beban beroperasi serentak pada kuasa puncak; MD memberi saiz kabel utama dan kadaran MCCB yang ekonomik serta tepat',
              'Untuk mengecilkan wayar bumi kepada 0.5 mm²',
              'Supaya semua beban dimatikan selama 12 jam',
              'Untuk mengelakkan pemasangan suis utama pada DB',
            ],
            correctIndex: 0,
            explanation:
              'Menggunakan jumlah beban tersambung (Connected Load) tanpa kepelbagaian menyebabkan kabel dan suis menjadi terlalu besar serta membazir kos.',
            points: 120,
          },
        ],
      },
      {
        id: 'T3-C01-WA02',
        cuId: 'T3-C01',
        code: 'WA 02',
        title: 'Hasilkan lukisan tiga fasa',
        subtitle: 'Lukisan skematik SLD SSB, simbol MCCB/CT/ASS & jadual imbangan fasa L1-L2-L3',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T3-C01-WA02-Q1',
            cuId: 'T3-C01',
            waId: 'T3-C01-WA02',
            prompt:
              'Dalam lukisan skematik satu garisan (Single Line Diagram) Papan Suis Kecil 3-fasa, apakah fungsi Suis Pemilih Ammeter (Ammeter Selector Switch - ASS) yang dilukis bersama Pengubah Arus (CT)?',
            diagramType: 'three_phase_supply',
            diagramLabel: 'Skematik Pengukuran Arus 3-Fasa (CT + ASS)',
            diagramHighlight: 'BUSBAR_RYBN',
            options: [
              'Membenarkan satu meter Ammeter membaca arus bagi setiap fasa L1, L2, L3 dan kedudukan OFF secara bergilir',
              'Menukarkan voltan 415V kepada 12V DC untuk lampu kecemasan',
              'Memutuskan litar utama secara automatik apabila berlaku kilat',
              'Menyukat rintangan penebatan kabel antara fasa Merah dan Bumi',
            ],
            correctIndex: 0,
            explanation:
              'Suis Pemilih Ammeter (ASS) membolehkan satu meter panel membaca arus sekunder CT bagi fasa L1, L2, L3, atau OFF tanpa memerlukan tiga meter berasingan.',
            points: 120,
          },
          {
            id: 'T3-C01-WA02-Q2',
            cuId: 'T3-C01',
            waId: 'T3-C01-WA02',
            prompt:
              'Mengapakah lukisan skematik bekalan masuk 3-fasa melebihi 100A melabelkan Pemutus Litar Kes Teracu (MCCB) berbanding MCB biasa?',
            diagramType: 'three_phase_supply',
            diagramLabel: 'Perbandingan MCCB vs MCB pada Lukisan Skematik SSB',
            diagramHighlight: 'MCCB_MAIN',
            options: [
              'MCCB mempunyai keupayaan pemutusan litar pintas (kA) lebih tinggi serta arus trip boleh laras untuk perlindungan 3-kutub/4-kutub',
              'MCCB tidak mempunyai mekanisme pelantikan haba atau magnetik',
              'MCB hanya boleh digunakan pada litar arus terus (DC)',
              'MCCB tidak memerlukan sambungan pembumian panel',
            ],
            correctIndex: 0,
            explanation:
              'MCCB direka untuk arus beban tinggi (100A–1600A) dengan kapasiti pemutusan tinggi (25kA–50kA) serta boleh dilaras mengikut koordinasi litar.',
            points: 120,
          },
          {
            id: 'T3-C01-WA02-Q3',
            cuId: 'T3-C01',
            waId: 'T3-C01-WA02',
            prompt:
              'Pada jadual beban (Load Schedule) lukisan agihan 3-fasa, apakah tujuan utama mengagihkan litar akhir 1-fasa secara sama rata pada palang bas L1, L2 dan L3?',
            diagramType: 'three_phase_supply',
            diagramLabel: 'Pengimbangan Beban Fasa L1, L2 & L3',
            diagramHighlight: 'PHASE_BALANCE',
            options: [
              'Mengurangkan arus pulangan pada konduktor Neutral dan mengelakkan beban lampau pada satu fasa sahaja',
              'Menghapuskan keperluan memasang suis utama dan RCCB',
              'Meningkatkan frekuensi bekalan daripada 50Hz kepada 150Hz',
              'Supaya lampu menyala pada voltan 415V',
            ],
            correctIndex: 0,
            explanation:
              'Apabila beban tiga fasa seimbang, jumlah vektor arus Neutral menghampiri sifar dan kecekapan pengagihan meningkat.',
            points: 120,
          },
        ],
      },
      {
        id: 'T3-C01-WA03',
        cuId: 'T3-C01',
        code: 'WA 03',
        title: 'Sediakan dokumen cadangan lukisan',
        subtitle: 'Blok tajuk, bil bahan (BOM), semakan susutan voltan & pengesahan peraturan ST',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T3-C01-WA03-Q1',
            cuId: 'T3-C01',
            waId: 'T3-C01-WA03',
            prompt:
              'Dalam dokumen cadangan lukisan tiga fasa untuk kelulusan dan sebut harga, apakah komponen maklumat wajib yang mesti disertakan di dalam Blok Tajuk (Title Block) dan Legenda?',
            diagramType: 'layout_plan',
            diagramLabel: 'Blok Tajuk, Legenda & Rekod Semakan Lukisan',
            diagramHighlight: 'FORM_GH',
            options: [
              'Nama projek, tajuk lukisan, nombor rujukan & semakan (Revision), skala, tarikh, legenda simbol piawai, serta ruang tandatangan pelukis dan penyemak bertauliah',
              'Hanya harga bil elektrik rumah pelukis',
              'Nombor telefon pembekal makanan tapak',
              'Lukisan tanpa legenda simbol atau skala',
            ],
            correctIndex: 0,
            explanation:
              'Blok tajuk dan legenda lengkap memastikan lukisan boleh ditafsir tepat oleh jurutera, juruelektrik tapak dan pemeriksa Suruhanjaya Tenaga.',
            points: 120,
          },
          {
            id: 'T3-C01-WA03-Q2',
            cuId: 'T3-C01',
            waId: 'T3-C01-WA03',
            prompt:
              'Ketika menyemak pengiraan teknikal dalam dokumen cadangan lukisan 3-fasa mengikut MS IEC 60364, berapakah had susutan voltan maksimum yang dibenarkan bagi litar pencahayaan dan litar kuasa lain?',
            diagramType: 'cable_calculation',
            diagramLabel: 'Semakan Had Susutan Voltan dalam Cadangan Lukisan',
            diagramHighlight: 'VOLT_DROP_3P',
            options: [
              'Pencahayaan: ≤ 3% · Litar kuasa lain: ≤ 5% daripada voltan nominal bekalan',
              'Pencahayaan: ≤ 15% · Litar kuasa: ≤ 25%',
              'Dibenarkan sehingga 100V',
              'Tiada had susutan voltan dalam sistem 3-fasa',
            ],
            correctIndex: 0,
            explanation:
              'Pengesahan susutan voltan ≤ 3% (pencahayaan) dan ≤ 5% (kuasa lain) wajib dimasukkan dalam cadangan lukisan bagi mengelakkan lampu malap dan motor panas.',
            points: 130,
          },
          {
            id: 'T3-C01-WA03-Q3',
            cuId: 'T3-C01',
            waId: 'T3-C01-WA03',
            prompt:
              'Jika arus reka bentuk Ib = 48 A dilindungi MCCB In = 63 A, dengan faktor pembetulan Ca = 0.87 dan Cg = 0.80, berapakah nilai arus jadual minimum (It) kabel yang perlu disenaraikan dalam Bil Bahan (BOM) dokumen cadangan?',
            diagramType: 'cable_calculation',
            diagramLabel: 'Semakan Saiz Kabel dalam Bil Bahan: It ≥ In / (Ca × Cg)',
            diagramHighlight: 'DERATING',
            options: [
              'It ≥ 90.5 A (kerana 63 / (0.87 × 0.80) = 90.52 A)',
              'It ≥ 43.8 A',
              'It ≥ 48.0 A',
              'It ≥ 200.0 A',
            ],
            correctIndex: 0,
            explanation:
              'Pengiraan pembetulan suhu (Ca) dan pengelompokan (Cg) menjamin senarai kabel dalam BOM cadangan mampu membawa beban secara selamat.',
            points: 130,
          },
        ],
      },
    ],
  },
  {
    id: 'T3-C02',
    levelId: 'T3',
    competencyCategory: 'Core',
    code: 'CU 02',
    nossCode: 'F432-005-3:2019-C02',
    title: 'Pendawaian Tiga Fasa',
    englishTitle: 'THREE PHASE WIRING',
    summary:
      'Penyediaan keperluan pendawaian 3-fasa, pelaksanaan sistem pendawaian sesalur logam/konduit/dulang kabel/SWA, serta pemasangan dan penamatan papan agihan tiga fasa.',
    emblemImage: '/src/assets/images/cu_wiring_emblem_1796001230165.jpg',
    workActivities: [
      {
        id: 'T3-C02-WA01',
        cuId: 'T3-C02',
        code: 'WA 01',
        title: 'Sediakan keperluan pendawaian',
        subtitle: 'Kod warna harmoni L1-L2-L3-N-E, PPE, alatan tapak & semakan label SIRIM/ST',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T3-C02-WA01-Q1',
            cuId: 'T3-C02',
            waId: 'T3-C02-WA01',
            prompt:
              'Mengikut kod warna harmoni MS IEC 60446 yang perlu disediakan bagi sistem 3-fasa 4-dawai baharu, apakah pasangan warna konduktor L1, L2, L3, Neutral dan Bumi yang betul?',
            diagramType: 'cable_colors',
            diagramLabel: 'Kod Warna Kabel 3-Fasa Harmoni',
            diagramHighlight: 'THREE_PHASE_COLORS',
            options: [
              'L1: Coklat · L2: Hitam · L3: Kelabu · N: Biru · E: Hijau-Kuning',
              'L1: Biru · L2: Hijau · L3: Putih · N: Coklat · E: Hitam',
              'L1: Merah · L2: Biru · L3: Hijau · N: Kuning · E: Kelabu',
              'Semua fasa menggunakan warna Biru dan Neutral menggunakan Merah',
            ],
            correctIndex: 0,
            explanation:
              'Kod harmoni MS IEC menetapkan Coklat (L1), Hitam (L2), Kelabu (L3), Biru (N), dan Hijau-Kuning (Bumi), berbeza daripada sistem lama R-Y-B-Hitam.',
            points: 130,
          },
          {
            id: 'T3-C02-WA01-Q2',
            cuId: 'T3-C02',
            waId: 'T3-C02-WA01',
            prompt:
              'Sebelum memulakan pemasangan sesalur logam (GI trunking) dan kabel SWA di tapak, apakah alat keselamatan dan perkakasan khusus yang wajib disediakan?',
            diagramType: 'loto_safety',
            diagramLabel: 'Persediaan PPE & Alatan Pendawaian 3-Fasa',
            diagramHighlight: 'LOTO_LOCK',
            options: [
              'Kasut keselamatan, topi keselamatan, sarung tangan kerja, gogal pelindung (kerja menggerudi/mengisar), mesin penebuk sesalur, pemotong kabel berperisai, pengelim lug hidraulik & kunci LOTO',
              'Selipar getah biasa dan pisau dapur sahaja',
              'Hanya pita pelekat kertas tanpa alatan pengelim',
              'Tiada PPE diperlukan di tapak pemasangan baharu',
            ],
            correctIndex: 0,
            explanation:
              'Kerja memotong keluli trunking/perisai SWA dan mengelim lug kuasa besar memerlukan PPE lengkap dan alatan kejuruteraan yang betul.',
            points: 120,
          },
          {
            id: 'T3-C02-WA01-Q3',
            cuId: 'T3-C02',
            waId: 'T3-C02-WA01',
            prompt:
              'Mengapakah bahan pendawaian seperti kabel PVC/XLPE, sesalur logam dan pemutus litar wajib disemak mempunyai tanda kelulusan SIRIM & CoA Suruhanjaya Tenaga sebelum dipasang?',
            diagramType: 'layout_plan',
            diagramLabel: 'Semakan Spesifikasi Bahan Pendawaian (SIRIM / ST CoA)',
            diagramHighlight: 'MATERIAL_QA',
            options: [
              'Mematuhi Peraturan-Peraturan Elektrik 1994 serta memastikan ketebalan penebat, keupayaan bawa arus dan ketahanan api menepati piawaian keselamatan',
              'Hanya untuk mencantikkan permukaan stor bahan',
              'Supaya warna kabel lebih berkilat',
              'Kerana bahan tidak berlabel tidak muat masuk ke konduit',
            ],
            correctIndex: 0,
            explanation:
              'Pemasangan kabel tiruan atau aksesori tanpa kelulusan SIRIM/ST berisiko menyebabkan kepanasan melampau, kebakaran elektrik dan gagal pemeriksaan pentauliahan.',
            points: 120,
          },
        ],
      },
      {
        id: 'T3-C02-WA02',
        cuId: 'T3-C02',
        code: 'WA 02',
        title: 'Laksanakan pendawaian tiga fasa',
        subtitle: 'Sesalur logam GI, faktor ruang 45%, ikatan bumi tembaga & penarikan kabel SWA',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T3-C02-WA02-Q1',
            cuId: 'T3-C02',
            waId: 'T3-C02-WA02',
            prompt:
              'Mengapakah jalur penyambung kuprum (Copper Earth Link) dipasang merentasi setiap cantuman sesalur logam bergalvani (GI Trunking)?',
            diagramType: 'three_phase_supply',
            diagramLabel: 'Keterusan Pembumian Sesalur Logam',
            diagramHighlight: 'EARTH_BOND',
            options: [
              'Menjamin keterusan elektrik pembumian berintangan rendah sekiranya skru cantuman longgar atau permukaan logam bersalut cat',
              'Mengalirkan arus neutral lampu ke siling',
              'Berfungsi sebagai rel bas fasa L1',
              'Hanya untuk hiasan luaran',
            ],
            correctIndex: 0,
            explanation:
              'Sesalur logam ialah bahagian pengalir terdedah; penyambung tembaga mengekalkan laluan arus rosak ke bumi tanpa terputus.',
            points: 120,
          },
          {
            id: 'T3-C02-WA02-Q2',
            cuId: 'T3-C02',
            waId: 'T3-C02-WA02',
            prompt:
              'Berapakah faktor ruang maksimum (Space Factor) yang dibenarkan apabila menarik kabel-kabel di dalam sesalur logam (trunking)?',
            diagramType: 'cable_calculation',
            diagramLabel: 'Faktor Ruang Kabel dalam Sesalur Logam',
            diagramHighlight: 'SPACE_FACTOR',
            options: [
              '45% daripada luas keratan rentas dalaman sesalur',
              '90% penuh padat dengan kabel',
              '10% sahaja',
              '80% jika kabel berwarna biru',
            ],
            correctIndex: 0,
            explanation:
              'Mengehadkan isian kepada ≤ 45% menyediakan ruang udara bagi pelesapan haba kabel serta memudahkan kerja penarikan kabel.',
            points: 120,
          },
          {
            id: 'T3-C02-WA02-Q3',
            cuId: 'T3-C02',
            waId: 'T3-C02-WA02',
            prompt:
              'Apakah kelengkapan wajib apabila kabel PVC menembusi lubang tebukan kepingan keluli pada dinding kotak suis atau sesalur logam?',
            diagramType: 'three_phase_supply',
            diagramLabel: 'Perlindungan Tepi Tajam Logam',
            diagramHighlight: 'GROMMET',
            options: [
              'Sesendal getah (Rubber Grommet) atau bush pelindung untuk mengelakkan tepi logam tajam memotong penebat kabel',
              'Pita kertas surat khabar',
              'Menyapu minyak pelincir pada penebat',
              'Membiarkan kabel bersentuhan terus dengan besi tajam',
            ],
            correctIndex: 0,
            explanation:
              'Getaran atau tarikan kabel pada tepi besi tajam mudah menghiris penebat PVC dan menyebabkan kerosakan ke bumi.',
            points: 120,
          },
        ],
      },
      {
        id: 'T3-C02-WA03',
        cuId: 'T3-C02',
        code: 'WA 03',
        title: 'Pasang papan agihan tiga fasa',
        subtitle: 'Pemasangan DB 3-fasa/SSB, TP MCB/MCCB, Brass Cable Gland SWA & carta litar',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T3-C02-WA03-Q1',
            cuId: 'T3-C02',
            waId: 'T3-C02-WA03',
            prompt:
              'Mengapakah litar motor 3-fasa MESTI ditamatkan pada pemutus litar 3-kutub bersepadu (TP MCB/MCCB) di papan agihan dan bukannya tiga MCB 1-kutub berasingan?',
            diagramType: 'db_board',
            diagramLabel: 'Pemutus Litar 3-Kutub vs 1-Kutub pada DB 3-Fasa',
            diagramHighlight: 'TP_MCB',
            options: [
              'Jika satu fasa trip, MCB 1-kutub berasingan membiarkan dua fasa lain terus membekalkan kuasa (Single-Phasing) yang merosakkan belitan motor',
              'Tiga MCB 1-kutub tidak boleh dipasang di rel DIN',
              'TP MCB hanya berfungsi pada 240V',
              'MCB 1-kutub hanya untuk arus terus',
            ],
            correctIndex: 0,
            explanation:
              'TP MCB/MCCB mempunyai mekanisme pelantikan bersama (common trip bar) untuk memutuskan kesemua tiga fasa serentak.',
            points: 130,
          },
          {
            id: 'T3-C02-WA03-Q2',
            cuId: 'T3-C02',
            waId: 'T3-C02-WA03',
            prompt:
              'Semasa menamatkan kabel masukan berperisai PVC/SWA/PVC ke papan agihan 3-fasa menggunakan Brass Cable Gland, apakah peranan gelang bumi (Banjo / Earth Tag)?',
            diagramType: 'three_phase_supply',
            diagramLabel: 'Penamatan Gland SWA & Banjo Earth Tag pada DB',
            diagramHighlight: 'SWA_CABLE',
            options: [
              'Menyambungkan perisai dawai keluli (SWA) secara elektrik yang kukuh ke bar bumi utama atau selongsong papan agihan',
              'Menyambung fasa L1 terus ke badan logam panel',
              'Menggantikan fungsi penyambung Neutral',
              'Bertindak sebagai fius litar kawalan',
            ],
            correctIndex: 0,
            explanation:
              'Earth tag menghubungkan lapisan perisai SWA ke sistem pembumian panel supaya sebarang kerosakan kabel memicu perlindungan segera.',
            points: 130,
          },
          {
            id: 'T3-C02-WA03-Q3',
            cuId: 'T3-C02',
            waId: 'T3-C02-WA03',
            prompt:
              'Apakah amalan penamatan (termination & dressing) yang betul pada palang Neutral, palang Bumi dan pintu Papan Agihan 3-Fasa yang baru dipasang?',
            diagramType: 'db_board',
            diagramLabel: 'Kekemasan Terminal & Carta Litar Papan Agihan 3-Fasa',
            diagramHighlight: 'MAIN_TO_MCB',
            options: [
              'Susun konduktor Neutral dan Bumi mengikut turutan nombor litar MCB, gunakan ferul/lug berpenebat pada kabel halus, ketatkan mengikut tork dan tampal Carta Litar (DB Chart) lengkap',
              'Campurkan semua wayar Neutral dan Bumi di satu bar yang sama',
              'Klip dua wayar saiz berbeza tanpa penandaan pada pintu tanpa carta litar',
              'Biarkan penutup kosong (blanking plate) litar simpanan terbuka luas',
            ],
            correctIndex: 0,
            explanation:
              'Penandaan teratur, penutup IP2X pada bukaan kosong serta carta litar DB memastikan penyelenggaraan selamat dan pematuhan IEE/MS IEC.',
            points: 130,
          },
        ],
      },
    ],
  },
  {
    id: 'T3-C03',
    levelId: 'T3',
    competencyCategory: 'Core',
    code: 'CU 03',
    nossCode: 'F432-005-3:2019-C03',
    title: 'Penyelenggaraan Sistem Tiga Fasa',
    englishTitle: 'THREE PHASE SYSTEM MAINTENANCE',
    summary:
      'Penyediaan keperluan penyelenggaraan sistem 3-fasa, pelaksanaan kerja penyelenggaraan pembetulan & pencegahan (LOTO, imbangan fasa, tork, termografi), serta penyediaan laporan penyelenggaraan.',
    emblemImage: '/src/assets/images/cu_maintenance_emblem_1796001230634.jpg',
    workActivities: [
      {
        id: 'T3-C03-WA01',
        cuId: 'T3-C03',
        code: 'WA 01',
        title: 'Sediakan keperluan penyelenggaraan',
        subtitle: 'Senarai semak PPM, LOTO, PPE, pengesan hotspot termografi & alat uji 3-fasa',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T3-C03-WA01-Q1',
            cuId: 'T3-C03',
            waId: 'T3-C03-WA01',
            prompt:
              'Sebelum melaksanakan penyelenggaraan berjadual atau pembaikan pada Papan Suis Kecil (SSB) 3-fasa, apakah dokumen dan kelengkapan keselamatan asas yang wajib disediakan terlebih dahulu?',
            diagramType: 'loto_safety',
            diagramLabel: 'Persediaan Kerja Penyelenggaraan & Kit LOTO 3-Fasa',
            diagramHighlight: 'LOTO_LOCK',
            options: [
              'Skematik satu garisan SSB terkini, jadual gangguan bekalan (notis pengguna), kit LOTO (mangga & tag), penguji voltan 2-kutub GS38, multimeter, clamp meter dan PPE elektrik lengkap',
              'Hanya pemutar skru penguji neon dan pita pelekat hitam',
              'Kain basah untuk mengelap palang bas semasa hidup',
              'Tiada dokumen diperlukan sebelum mematikan bekalan bangunan',
            ],
            correctIndex: 0,
            explanation:
              'Persediaan skematik tepat, komunikasi notis gangguan, peralatan LOTO dan alat ukur bertauliah mengelak kesilapan pensuisan dan kemalangan arka.',
            points: 130,
          },
          {
            id: 'T3-C03-WA01-Q2',
            cuId: 'T3-C03',
            waId: 'T3-C03-WA01',
            prompt:
              'Selepas pengasing utama dikunci LOTO pada papan agihan 3-fasa, berapakah kombinasi voltan yang wajib diuji (Prove–Test–Prove) untuk mengesahkan 0V sebelum kerja sentuhan dimulakan?',
            diagramType: 'loto_safety',
            diagramLabel: 'Ujian Mati 10 Pasangan pada Sistem 3-Fasa',
            diagramHighlight: 'DEAD_TEST_3P',
            options: [
              'Kesemua 10 pasangan antara L1, L2, L3, N dan E (L1-L2, L1-L3, L2-L3, setiap fasa ke N, setiap fasa ke E, serta N-E)',
              'Hanya antara L1 dan N sahaja',
              'Cukup melihat lampu penunjuk pintu panel padam',
              'Menggunakan pena penguji neon satu kutub',
            ],
            correctIndex: 0,
            explanation:
              'Menguji kesemua 10 kombinasi dengan penguji voltan GS38 memastikan tiada sesentuh pengasing yang terlekat atau voltan suapan balik.',
            points: 140,
          },
          {
            id: 'T3-C03-WA01-Q3',
            cuId: 'T3-C03',
            waId: 'T3-C03-WA01',
            prompt:
              'Alat apakah perlu disediakan dalam kit penyelenggaraan pencegahan untuk mengetatkan semula bolt palang bas kuprum (busbar) dan terminal MCCB mengikut nilai tork spesifikasi pengeluar?',
            diagramType: 'three_phase_supply',
            diagramLabel: 'Persediaan Perengkuh Tork Berpenebat',
            diagramHighlight: 'TORQUE_WRENCH',
            options: [
              'Perengkuh Tork Berpenebat (Insulated Torque Wrench) yang telah ditentukur serta penanda Torque Seal',
              'Sepana paip mengikut anggaran kekuatan tangan',
              'Playar gabung biasa',
              'Tukul besi kecil',
            ],
            correctIndex: 0,
            explanation:
              'Penggunaan torque wrench mengelakkan sambungan terlalu longgar (punca hotspot) atau terlalu ketat sehingga mematahkan bolt tembaga.',
            points: 130,
          },
        ],
      },
      {
        id: 'T3-C03-WA02',
        cuId: 'T3-C03',
        code: 'WA 02',
        title: 'Laksanakan kerja penyelenggaraan',
        subtitle: 'Diagnosa Floating Neutral, imbangan arus fasa, kebocoran bumi & baiki hotspot MCCB',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T3-C03-WA02-Q1',
            cuId: 'T3-C03',
            waId: 'T3-C03-WA02',
            prompt:
              'Apakah kesan paling berbahaya kepada beban 1-fasa apabila sambungan Neutral utama di papan agihan 3-fasa terputus (Floating Neutral) semasa beban tidak seimbang?',
            diagramType: 'fault_diagnosis',
            diagramLabel: 'Kerosakan Neutral Terapung (Floating Neutral)',
            diagramHighlight: 'OPEN_NEUTRAL',
            options: [
              'Voltan pada fasa berbeban ringan melonjak menghampiri 300V–400V dan membakar peralatan, manakala fasa berbeban berat mengalami voltan rendah',
              'Semua lampu terpadam dengan selamat tanpa kerosakan',
              'Voltan setiap fasa kekal tepat 240V',
              'Motor 3-fasa berpusing lebih laju tanpa bunyi',
            ],
            correctIndex: 0,
            explanation:
              'Ketiadaan laluan pulangan Neutral mewujudkan litar pembahagi voltan bersiri merentasi 415V fasa-ke-fasa yang merosakkan alatan pada fasa ringan.',
            points: 140,
          },
          {
            id: 'T3-C03-WA02-Q2',
            cuId: 'T3-C03',
            waId: 'T3-C03-WA02',
            prompt:
              'Semasa menyukat arus dengan Clamp Meter, anda mendapati L1 = 82A, L2 = 18A, L3 = 20A, dan konduktor Neutral membawa ~63A. Apakah tindakan kerja penyelenggaraan yang perlu dilaksanakan?',
            diagramType: 'clamp_meter',
            diagramLabel: 'Imbangan Semula Beban Fasa L1-L2-L3',
            diagramHighlight: 'UNBALANCED_LOAD',
            options: [
              'Mengagihkan semula sebahagian litar akhir 1-fasa daripada fasa L1 ke fasa L2 dan L3 supaya beban seimbang dan arus Neutral menurun',
              'Memutuskan kabel Neutral terus daripada palang bas',
              'Menukar saiz fasa L2 dan L3 menjadi lebih kecil',
              'Membiarkan sahaja kerana arus 82A pada satu fasa adalah normal',
            ],
            correctIndex: 0,
            explanation:
              'Pengimbangan semula fasa mengurangkan arus Neutral, menurunkan kehilangan $I^2 R$ dan mengelakkan trip beban lebih pada L1.',
            points: 130,
          },
          {
            id: 'T3-C03-WA02-Q3',
            cuId: 'T3-C03',
            waId: 'T3-C03-WA02',
            prompt:
              'Kamera termografi inframerah mengesan terminal keluar Fasa L2 pada MCCB 100A bersuhu 94°C berbanding 41°C pada L1 dan L3. Apakah punca dan kerja pembaikan yang betul?',
            diagramType: 'db_board',
            diagramLabel: 'Pembetulan Hotspot Terminal MCCB',
            diagramHighlight: 'LOOSE_HOTSPOT',
            options: [
              'Skru terminal atau lug kabel L2 longgar/teroksida atau sesentuh MCCB haus — asingkan LOTO (0V), bersihkan/tukar lug & ketatkan mengikut tork spesifikasi',
              'Kabel L2 berwarna hitam menyerap haba lampu bilik',
              'Sembur air penyejuk ke atas MCCB semasa bertenaga',
              'Cat terminal dengan cat minyak hijau',
            ],
            correctIndex: 0,
            explanation:
              'Peningkatan suhu mendadak pada satu fasa menandakan rintangan sentuhan tinggi ($P = I^2 R$) dan wajib diperbaiki secara mati.',
            points: 140,
          },
        ],
      },
      {
        id: 'T3-C03-WA03',
        cuId: 'T3-C03',
        code: 'WA 03',
        title: 'Sediakan laporan penyelenggaraan',
        subtitle: 'Rekod bacaan sebelum/selepas, analisis arus bocor, cadangan pembaikan & buku log',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T3-C03-WA03-Q1',
            cuId: 'T3-C03',
            waId: 'T3-C03-WA03',
            prompt:
              'Dalam laporan penyelenggaraan sistem 3-fasa, juruteknik merekodkan bacaan Leakage Clamp Meter (merangkumi L1+L2+L3+N) sebanyak 450 mA sebelum pembaikan. Apakah tafsiran yang perlu ditulis dalam laporan?',
            diagramType: 'clamp_meter',
            diagramLabel: 'Dokumentasi Bacaan Arus Bocor Baki dalam Laporan',
            diagramHighlight: 'LEAKAGE_CLAMP',
            options: [
              'Terdapat arus bocor ke bumi (Earth Leakage) sebanyak 450 mA yang memerlukan pengasingan litar untuk mengesan penebat kabel atau beban yang rosak',
              'Sistem beroperasi sempurna dengan kecekapan 450%',
              'Jumlah arus beban keseluruhan ialah 0.45A',
              'Bacaan voltan talian ialah 450V',
            ],
            correctIndex: 0,
            explanation:
              'Hasil tambah vektor L1+L2+L3+N sepatutnya hampir sifar; bacaan baki 450 mA mesti dilaporkan sebagai penemuan kebocoran bumi berisiko.',
            points: 140,
          },
          {
            id: 'T3-C03-WA03-Q2',
            cuId: 'T3-C03',
            waId: 'T3-C03-WA03',
            prompt:
              'Apakah komponen data wajib yang mesti dimasukkan di dalam Laporan Penyelenggaraan Sistem Tiga Fasa bagi tujuan pematuhan audit dan pengurusan fasiliti?',
            diagramType: 'layout_plan',
            diagramLabel: 'Struktur Kandungan Laporan Penyelenggaraan 3-Fasa',
            diagramHighlight: 'AS_BUILT',
            options: [
              'Tarikh & ID panel, bacaan voltan/arus L1-L2-L3-N & termografi sebelum dan selepas servis, kerosakan ditemui, alat ganti digunakan, status keselamatan dan tandatangan pengesahan',
              'Hanya senarai nama pekerja tanpa sebarang angka bacaan meter',
              'Gambar pintu bangunan dari luar sahaja',
              'Anggaran cuaca pada minggu berikutnya',
            ],
            correctIndex: 0,
            explanation:
              'Perbandingan bacaan Sebelum dan Selepas membuktikan keberkesanan kerja penyelenggaraan serta menyediakan garis asas untuk pemeriksaan akan datang.',
            points: 130,
          },
          {
            id: 'T3-C03-WA03-Q3',
            cuId: 'T3-C03',
            waId: 'T3-C03-WA03',
            prompt:
              'Sekiranya kerosakan kekal tidak dapat dibaiki serta-merta semasa penyelenggaraan (contohnya MCCB utama retak dan menunggu alat ganti), apakah pengesyoran wajib dalam laporan?',
            diagramType: 'loto_safety',
            diagramLabel: 'Pengesyoran Risiko & Penguncian Keselamatan dalam Laporan',
            diagramHighlight: 'LOTO_LOCK',
            options: [
              'Asingkan dan kunci (LOTO) litar bermasalah dengan tag amaran "BAHAYA — JANGAN HIDUPKAN", maklumkan pengurus premis secara bertulis dan senaraikan spesifikasi alat ganti segera',
              'Pintaskan MCCB dengan dawai tembaga sehingga alat ganti tiba bulan depan',
              'Rahsiakan kerosakan supaya premis terus beroperasi seperti biasa',
              'Padamkan rekod panel tersebut daripada senarai aset',
            ],
            correctIndex: 0,
            explanation:
              'Melaporkan kerosakan kritikal secara bertulis dan mengasingkan litar berbahaya adalah tanggungjawab profesional demi mencegah kebakaran atau kemalangan.',
            points: 140,
          },
        ],
      },
    ],
  },
  {
    id: 'T3-C04',
    levelId: 'T3',
    competencyCategory: 'Core',
    code: 'CU 04',
    nossCode: 'F432-005-3:2019-C04',
    title: 'Pemasangan Sistem Motor Tiga Fasa',
    englishTitle: 'THREE PHASE MOTOR SYSTEM INSTALLATION',
    summary:
      'Penyediaan keperluan pemasangan motor 3-fasa, pemasangan & penamatan motor (Bintang/Delta), pemasangan panel kawalan Mara-Songsang & Bintang-Delta, serta pengujian fungsi lengkap.',
    emblemImage: '/src/assets/images/cu_motor_emblem_1796001231135.jpg',
    workActivities: [
      {
        id: 'T3-C04-WA01',
        cuId: 'T3-C04',
        code: 'WA 01',
        title: 'Sediakan keperluan pemasangan',
        subtitle: 'Tafsiran papan nama motor 3-fasa, pemilihan jenis pemula & pelarasan OLR',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T3-C04-WA01-Q1',
            cuId: 'T3-C04',
            waId: 'T3-C04-WA01',
            prompt:
              'Mengapakah Pemula Bintang-Delta (Star-Delta) dipilih dalam peringkat perancangan pemasangan bagi motor 3-fasa berkuasa sederhana/besar (cth. > 7.5 kW) berbanding pemula DOL?',
            diagramType: 'star_delta_starter',
            diagramLabel: 'Pemilihan Pemula Bintang-Delta (Arus Mula 1/3 DOL)',
            diagramHighlight: 'CURRENT_ONE_THIRD',
            options: [
              'Permulaan Star mengehadkan voltan belitan kepada VL/√3 (240V), menurunkan arus mula dan daya kilas mula kepada 1/3 (33%) daripada nilai DOL bagi mengelak kejatuhan voltan talian',
              'Untuk menggandakan arus permulaan sebanyak 18 kali ganda FLC',
              'Supaya motor berjalan menggunakan 1-fasa 240V',
              'Kerana ia tidak memerlukan kabel pembumian',
            ],
            correctIndex: 0,
            explanation:
              'Mengurangkan voltan permulaan kepada 58% menurunkan lonjakan arus mula kepada satu pertiga daripada DOL, melindungi pengagihan kuasa kilang.',
            points: 140,
          },
          {
            id: 'T3-C04-WA01-Q2',
            cuId: 'T3-C04',
            waId: 'T3-C04-WA01',
            prompt:
              'Pada papan nama motor 3-fasa tertera "240V / 415V · Δ / Y · 50Hz". Apakah maklumat asas yang diperoleh sebelum memasang motor tersebut pada bekalan 415V 3-fasa?',
            diagramType: 'star_delta_starter',
            diagramLabel: 'Tafsiran Papan Nama Motor 3-Fasa (240/415V)',
            diagramHighlight: 'MOTOR_STAR_LINK',
            options: [
              'Setiap belitan motor hanya berkadar 240V; maka pada talian 415V motor ini wajib disambung secara Bintang (Y) dan TIDAK sesuai untuk pemula Star-Delta 415V',
              'Motor ini wajib disambung secara Delta (Δ) pada 415V',
              'Motor ini ialah motor arus terus 240V',
              'Motor ini hanya boleh berjalan pada frekuensi 60Hz',
            ],
            correctIndex: 0,
            explanation:
              'Pemula Star-Delta pada bekalan 415V memerlukan motor berkadar 415V Delta (tertera 415V / 720V Δ/Y); motor 240/415V hanya boleh disambung Star pada 415V.',
            points: 140,
          },
          {
            id: 'T3-C04-WA01-Q3',
            cuId: 'T3-C04',
            waId: 'T3-C04-WA01',
            prompt:
              'Sebuah motor berkadar Delta 415V mempunyai FLC talian = 28 A dan akan dipasang dengan pemula Star-Delta di mana OLR diletakkan di bawah Penyentuh Utama. Berapakah julat OLR yang perlu disediakan?',
            diagramType: 'star_delta_starter',
            diagramLabel: 'Penentuan Julat OLR pada Pemula Star-Delta (0.58 × FLC)',
            diagramHighlight: 'OLR_STAR_DELTA',
            options: [
              'Sekitar 16.2 A (kerana arus cabang belitan Delta ialah 0.58 × FLC = 28 / √3)',
              '28.0 A',
              '48.5 A',
              '5.0 A',
            ],
            correctIndex: 0,
            explanation:
              'OLR dalam laluan belitan hanya membawa arus fasa = FLC / √3 ≈ 0.58 × 28 A = 16.24 A.',
            points: 150,
          },
        ],
      },
      {
        id: 'T3-C04-WA02',
        cuId: 'T3-C04',
        code: 'WA 02',
        title: 'Pasang dan tamatkan motor tiga fasa',
        subtitle: 'Tapak motor, terminal U1-V1-W1 & U2-V2-W2, konduit fleksibel & pembumian',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T3-C04-WA02-Q1',
            cuId: 'T3-C04',
            waId: 'T3-C04-WA02',
            prompt:
              'Bagi motor 3-fasa berpenarafan "240V / 415V · Δ / Y" yang dioperasikan secara DOL pada bekalan 415V, bagaimanakah kepingan penyambung tembaga di kotak terminal motor mesti dipasang?',
            diagramType: 'star_delta_starter',
            diagramLabel: 'Sambungan Terminal Motor Bintang (Star) 415V',
            diagramHighlight: 'MOTOR_STAR_LINK',
            options: [
              'Sambungan Bintang (Y / Star): Pautkan W2–U2–V2 bersama secara melintang dan sambungkan L1, L2, L3 pada U1, V1, W1',
              'Sambungan Delta (Δ) menegak terus pada bekalan 415V',
              'Tanggalkan semua kepingan penyambung dan sambung 1-fasa sahaja',
              'Sambung U1 terus ke skru bumi motor',
            ],
            correctIndex: 0,
            explanation:
              'Sambungan Star menghubungkan hujung belitan W2-U2-V2 menjadi titik bintang supaya setiap belitan hanya menerima 415 / √3 = 240V.',
            points: 140,
          },
          {
            id: 'T3-C04-WA02-Q2',
            cuId: 'T3-C04',
            waId: 'T3-C04-WA02',
            prompt:
              'Semasa memasang dan menamatkan kabel bekalan dari sesalur tegar ke kotak terminal motor 3-fasa yang bergetar, apakah jenis sambungan saluran akhir yang betul?',
            diagramType: 'motor_terminals',
            diagramLabel: 'Penamatan Konduit Fleksibel & Pembumian Rangka Motor',
            diagramHighlight: 'TERMINAL_BOX',
            options: [
              'Konduit fleksibel (flexible conduit) dengan gland kalis cecair bersama konduktor bumi berasingan ke skru pembumian badan motor',
              'Paip keluli tegar dipateri terus ke kotak terminal motor tanpa ruang getaran',
              'Kabel terdedah tanpa penyendal atau penutup kotak terminal',
              'Menggantung motor dengan kabel kuasanya sahaja',
            ],
            correctIndex: 0,
            explanation:
              'Konduit fleksibel menyerap getaran mekanikal motor agar lug dan penebat kabel tidak patah, manakala konduktor bumi berterusan menjamin keselamatan rangka motor.',
            points: 130,
          },
          {
            id: 'T3-C04-WA02-Q3',
            cuId: 'T3-C04',
            waId: 'T3-C04-WA02',
            prompt:
              'Apabila menamatkan 6 kabel (U1-V1-W1 dan U2-V2-W2) dari panel pemula Bintang-Delta ke kotak terminal motor 415V Delta, apakah kedudukan kepingan pautan tembaga asal di dalam kotak terminal motor?',
            diagramType: 'star_delta_starter',
            diagramLabel: 'Penamatan 6-Kabel Pemula Bintang-Delta ke Terminal Motor',
            diagramHighlight: 'STAR_DELTA_INTERLOCK',
            options: [
              'Tanggalkan kesemua kepingan pautan tembaga dari kotak terminal motor kerana pensuisan Star dan Delta dikawal sepenuhnya oleh penyentuh K2 dan K3 di dalam panel',
              'Kekalkan pautan Star bersama 6 kabel daripada panel',
              'Kekalkan pautan Delta bersama 6 kabel daripada panel',
              'Cantumkan keenam-enam terminal dengan satu plat tembaga besar',
            ],
            correctIndex: 0,
            explanation:
              'Jika kepingan pautan dibiarkan terpasang di terminal motor apabila 6 dawai disambung, litar pintas terus fasa-ke-fasa akan berlaku sebaik penyentuh ditutup!',
            points: 140,
          },
        ],
      },
      {
        id: 'T3-C04-WA03',
        cuId: 'T3-C04',
        code: 'WA 03',
        title: 'Pasang kawalan motor tiga fasa',
        subtitle: 'Pendawaian panel Mara-Songsang, saling kunci K1-K2, pemasa Star-Delta & OLR',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T3-C04-WA03-Q1',
            cuId: 'T3-C04',
            waId: 'T3-C04-WA03',
            prompt:
              'Dalam litar kawalan Pemula Mara-Songsang (Forward-Reverse), apakah fungsi sesentuh NC penyentuh K1 yang disambung bersiri dengan gegelung K2 (dan NC K2 ke gegelung K1)?',
            diagramType: 'forward_reverse',
            diagramLabel: 'Saling Kunci Elektrik (Electrical Interlock)',
            diagramHighlight: 'INTERLOCK_NC',
            options: [
              'Saling kunci elektrik (Electrical Interlock) untuk memastikan K1 dan K2 tidak bertenaga serentak bagi mengelakkan litar pintas fasa-ke-fasa 415V',
              'Supaya K1 dan K2 dapat ditutup serentak',
              'Menggantikan geganti beban lampau (OLR)',
              'Menyalakan lampu hijau ketika motor berhenti',
            ],
            correctIndex: 0,
            explanation:
              'Kerana K2 menukar dua fasa (cth. L1↔L3), mengaktifkan K1 dan K2 serentak akan menyambung terus L1 ke L3; saling kunci NC + mekanikal menghalangnya.',
            points: 140,
          },
          {
            id: 'T3-C04-WA03-Q2',
            cuId: 'T3-C04',
            waId: 'T3-C04-WA03',
            prompt:
              'Penyentuh manakah dalam pemasangan panel Pemula Bintang-Delta (K1 Main, K2 Delta, K3 Star) yang WAJIB disaling kunci secara elektrik dan mekanikal?',
            diagramType: 'star_delta_starter',
            diagramLabel: 'Saling Kunci Penyentuh Star (K3) & Delta (K2)',
            diagramHighlight: 'STAR_DELTA_INTERLOCK',
            options: [
              'Penyentuh Star (K3) dan Penyentuh Delta (K2) supaya kedua-duanya tidak tertutup serentak',
              'Penyentuh Utama (K1) dan Star (K3)',
              'Penyentuh Utama (K1) dan Delta (K2)',
              'Tiada saling kunci diperlukan',
            ],
            correctIndex: 0,
            explanation:
              'Menutup Star dan Delta serentak menyebabkan litar pintas 3-fasa terus pada jambatan Star.',
            points: 140,
          },
          {
            id: 'T3-C04-WA03-Q3',
            cuId: 'T3-C04',
            waId: 'T3-C04-WA03',
            prompt:
              'Pada panel kawalan motor Pemula Mara-Songsang, di manakah penukaran dua fasa dilakukan pada litar kuasa untuk menghasilkan putaran terbalik?',
            diagramType: 'forward_reverse',
            diagramLabel: 'Penukaran Dua Fasa pada Penyentuh Songsang (K2)',
            diagramHighlight: 'SWAP_PHASES',
            options: [
              'Menukarkan kedudukan mana-mana DUA daripada tiga fasa bekalan (contohnya L1 dan L3) pada penyentuh Songsang K2',
              'Menukar ketiga-tiga fasa secara pusingan (L1→L2→L3→L1)',
              'Menukar wayar bumi dan neutral pada lampu penunjuk',
              'Memotong satu fasa pada OLR',
            ],
            correctIndex: 0,
            explanation:
              'Menukar mana-mana dua fasa membalikkan urutan fasa serta arah medan magnet berputar stator motor 3-fasa.',
            points: 130,
          },
        ],
      },
      {
        id: 'T3-C04-WA04',
        cuId: 'T3-C04',
        code: 'WA 04',
        title: 'Uji fungsi motor dan kawalan motor',
        subtitle: 'Ujian penebatan belitan 500V, ujian tanpa beban, urutan Star→Delta & trip OLR',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T3-C04-WA04-Q1',
            cuId: 'T3-C04',
            waId: 'T3-C04-WA04',
            prompt:
              'Sebelum menghidupkan motor 3-fasa yang baru dipasang buat kali pertama, apakah ujian mati yang wajib dijalankan pada kotak terminal motor (dengan kabel kuasa & pautan ditanggalkan)?',
            diagramType: 'megger_test',
            diagramLabel: 'Ujian Rintangan Belitan & Penebatan Motor 3-Fasa',
            diagramHighlight: 'MEGGER_3P',
            options: [
              'Ujian rintangan kesemua tiga belitan (U1-U2 ≈ V1-V2 ≈ W1-W2 seimbang) dan ujian penebatan Megger 500V DC antara setiap fasa dan antara setiap belitan ke badan motor (≥ 1.0 MΩ)',
              'Hanya menutup pemutus litar dan mendengar jika ada letupan',
              'Menguji penebatan dengan bateri jam 1.5V',
              'Menyambung fasa L1 terus ke badan motor untuk menguji percikan api',
            ],
            correctIndex: 0,
            explanation:
              'Ketakseimbangan rintangan belitan menandakan sambungan putus/terpintas, manakala ujian Megger memastikan belitan bebas daripada lembapan atau bocor ke bumi.',
            points: 140,
          },
          {
            id: 'T3-C04-WA04-Q2',
            cuId: 'T3-C04',
            waId: 'T3-C04-WA04',
            prompt:
              'Semasa menguji fungsi jujukan litar kawalan Star-Delta secara kering (dengan pemutus kuasa motor dimatikan / fius kuasa dicabut), apakah urutan penyentuh yang sepatutnya diperhatikan?',
            diagramType: 'star_delta_starter',
            diagramLabel: 'Pengesahan Urutan Pensuisan Star → Delta',
            diagramHighlight: 'CURRENT_ONE_THIRD',
            options: [
              'Tekan Start: Penyentuh Star (K3) & Utama (K1) masuk bersama pemasa; selepas masa tunda (cth. 5–8s), K3 jatuh bebas dengan sela masa peralihan (~50 ms) sebelum Delta (K2) masuk',
              'K2 dan K3 masuk serentak sejak saat pertama',
              'K2 masuk dahulu selama 5 saat kemudian bertukar ke K3',
              'Tiada satu pun penyentuh berbunyi apabila Start ditekan',
            ],
            correctIndex: 0,
            explanation:
              'Menguji jujukan kawalan dahulu tanpa kuasa 415V pada motor mengelakkan risiko litar pintas sekiranya berlaku ralat pendawaian pemasa atau saling kunci.',
            points: 140,
          },
          {
            id: 'T3-C04-WA04-Q3',
            cuId: 'T3-C04',
            waId: 'T3-C04-WA04',
            prompt:
              'Ketika ujian larian motor 3-fasa beroperasi pada kelajuan penuh, juruteknik mengukur arus setiap fasa dengan Clamp Meter dan menekan butang "Test" pada OLR. Apakah pengesahan yang lulus?',
            diagramType: 'clamp_meter',
            diagramLabel: 'Pengukuran Arus Larian Seimbang & Ujian Trip OLR',
            diagramHighlight: 'UNBALANCED_LOAD',
            options: [
              'Arus L1, L2 dan L3 seimbang di bawah atau setara FLC, arah putaran betul, tiada gegaran luar biasa, dan butang Test OLR mematikan gegelung penyentuh serta menyalakan lampu Trip',
              'Arus L1 = 35A manakala L2 = 0A dianggap normal',
              'Motor terus berjalan apabila butang Test OLR ditekan',
              'Arah putaran tidak perlu disemak bagi pam atau kipas 3-fasa',
            ],
            correctIndex: 0,
            explanation:
              'Ujian larian mengesahkan kesimbangan arus 3 fasa, arah putaran mekanikal betul serta keberkesanan sesentuh 95–96 OLR memutuskan litar kawalan.',
            points: 140,
          },
        ],
      },
    ],
  },
  {
    id: 'T3-C05',
    levelId: 'T3',
    competencyCategory: 'Core',
    code: 'CU 05',
    nossCode: 'F432-005-3:2019-C05',
    title: 'Pengujian & Pentauliahan Pendawaian Tiga Fasa',
    englishTitle: 'THREE PHASE WIRING TESTING AND COMMISSIONING',
    summary:
      'Penyediaan keperluan pengujian & pentauliahan 3-fasa, pelaksanaan ujian mati & hidup (keterusan, penebatan 10 kombinasi, bumi, RCCB, urutan fasa), serta pentauliahan dan serahan sistem.',
    emblemImage: '/src/assets/images/cu_maintenance_emblem_1796001230634.jpg',
    workActivities: [
      {
        id: 'T3-C05-WA01',
        cuId: 'T3-C05',
        code: 'WA 01',
        title: 'Sediakan keperluan pengujian & pentauliahan',
        subtitle: 'Kalibrasi alat uji, borang ujian, pengasingan beban elektronik SPD/VFD & semakan visual',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T3-C05-WA01-Q1',
            cuId: 'T3-C05',
            waId: 'T3-C05-WA01',
            prompt:
              'Sebelum menjalankan ujian Megger 500V DC pada papan agihan 3-fasa yang dilengkapi SPD (Surge Protection Device), VFD dan pemasa digital, apakah langkah penyediaan wajib?',
            diagramType: 'megger_test',
            diagramLabel: 'Pengasingan Peranti Elektronik sebelum Ujian Penebatan',
            diagramHighlight: 'ISOLATE_ELECTRONICS',
            options: [
              'Memutuskan atau mengasingkan SPD, VFD dan peranti elektronik sensitif supaya tidak rosak serta tidak memberi bacaan rendah palsu',
              'Membiarkan semua beban elektronik kekal bersambung dan ON',
              'Menurunkan voltan ujian kepada 5V',
              'Menyambung fasa L1 dan L2 bersama',
            ],
            correctIndex: 0,
            explanation:
              'Komponen MOV di dalam SPD akan mengalirkan arus pada 500V DC menyebabkan bacaan seolah-olah gagal penebatan, selain merosakkan elektronik sensitif.',
            points: 130,
          },
          {
            id: 'T3-C05-WA01-Q2',
            cuId: 'T3-C05',
            waId: 'T3-C05-WA01',
            prompt:
              'Apakah set instrumen pengujian bertauliah yang perlu disediakan dan disemak tarikh penentukurannya (calibration) sebelum menguji pepasangan 3-fasa baharu?',
            diagramType: 'megger_test',
            diagramLabel: 'Instrumen Pengujian & Pentauliahan 3-Fasa',
            diagramHighlight: 'MEGGER_3P',
            options: [
              'Low-Resistance Ohmmeter (keterusan), Insulation Resistance Tester 500V/1000V DC, Earth Electrode Resistance Tester (3-punca), RCD/Loop Impedance Tester & Phase Sequence Meter',
              'Pena penguji neon dan pembaris keluli sahaja',
              'Hanya termometer badan',
              'Alat uji yang jarumnya patah dan tiada rekod kalibrasi',
            ],
            correctIndex: 0,
            explanation:
              'Kesemua lima instrumen piawai diperlukan untuk melaksanakan turutan ujian mati dan hidup yang sah mengikut MS IEC 60364 & Suruhanjaya Tenaga.',
            points: 130,
          },
          {
            id: 'T3-C05-WA01-Q3',
            cuId: 'T3-C05',
            waId: 'T3-C05-WA01',
            prompt:
              'Mengapakah pemeriksaan visual fizikal (Visual Inspection) wajib dijalankan dan direkodkan SEBELUM sebarang alat uji elektrik disambungkan kepada pendawaian?',
            diagramType: 'db_board',
            diagramLabel: 'Senarai Semak Pemeriksaan Visual Pra-Pengujian',
            diagramHighlight: 'MAIN_TO_MCB',
            options: [
              'Mengesan kecacatan ketara seperti kabel terkelupas, penamatan longgar, saiz kabel/MCB salah, ketiadaan penutup IP2X dan label litar sebelum ujian voltan tinggi atau pembekalan kuasa dijalankan',
              'Kerana pemeriksaan visual menggantikan semua ujian meter elektrik',
              'Sekadar melihat warna cat dinding bilik suis',
              'Supaya bekalan kuasa boleh dihidupkan tanpa ujian penebatan',
            ],
            correctIndex: 0,
            explanation:
              'MS IEC 60364 menetapkan urutan mutlak: Pemeriksaan Visual → Ujian Mati → Ujian Hidup bagi menjamin keselamatan penguji dan pepasangan.',
            points: 130,
          },
        ],
      },
      {
        id: 'T3-C05-WA02',
        cuId: 'T3-C05',
        code: 'WA 02',
        title: 'Laksanakan pengujian sistem',
        subtitle: 'Penebatan 10 kombinasi ≥ 1.0 MΩ, keterusan CPC, ujian elektrod 62% & RCCB',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T3-C05-WA02-Q1',
            cuId: 'T3-C05',
            waId: 'T3-C05-WA02',
            prompt:
              'Berapakah bilangan gabungan pasangan ujian rintangan penebatan penuh bagi kabel sub-main 3-fasa 5-konduktor (L1, L2, L3, N, E) dan apakah nilai minimum lulus mengikut MS IEC 60364?',
            diagramType: 'megger_test',
            diagramLabel: 'Ujian Penebatan 10 Kombinasi (≥ 1.0 MΩ)',
            diagramHighlight: 'MEGGER_3P',
            options: [
              '10 kombinasi pada voltan ujian 500V DC, dengan bacaan setiap pasangan mestilah ≥ 1.0 MΩ',
              '3 kombinasi sahaja dengan bacaan ≥ 0.1 MΩ',
              '2 kombinasi pada 12V DC',
              '1 kombinasi antara L1 dan N sahaja',
            ],
            correctIndex: 0,
            explanation:
              'Setiap pasangan daripada C(5,2) = 10 kombinasi (fasa-fasa, fasa-N, fasa-E dan N-E) mesti mencapai ≥ 1.0 MΩ pada 500V DC.',
            points: 130,
          },
          {
            id: 'T3-C05-WA02-Q2',
            cuId: 'T3-C05',
            waId: 'T3-C05-WA02',
            prompt:
              'Dalam Ujian Rintangan Elektrod Bumi kaedah 3-punca (E, P, C), di manakah pancang voltan (P) perlu ditanam sekiranya jarak antara elektrod bumi (E) dengan pancang arus (C) ialah 30 meter?',
            diagramType: 'megger_test',
            diagramLabel: 'Kaedah Fall-of-Potential 62% (E-P-C)',
            diagramHighlight: 'EARTH_TESTER',
            options: [
              '18.6 meter (62% jarak E–C), setelah pautan bumi utama diputuskan sementara, dan disemak pada ±10% jarak untuk pengesahan',
              '1.0 meter bersebelahan elektrod E',
              '30.0 meter di dalam lubang sama dengan C',
              'Tanpa memutuskan pautan bumi bangunan',
            ],
            correctIndex: 0,
            explanation:
              'Peraturan 62% menempatkan pancang P di kawasan rintangan mendatar bebas daripada pertindihan medan rintangan E dan C.',
            points: 140,
          },
          {
            id: 'T3-C05-WA02-Q3',
            cuId: 'T3-C05',
            waId: 'T3-C05-WA02',
            prompt:
              'Dalam ujian RCCB 4-kutub (30 mA / 100 mA) menggunakan RCD Tester, berapakah had masa pelantikan maksimum pada arus ujian berkadar 1× IΔn?',
            diagramType: 'rccb_test',
            diagramLabel: 'Ujian Masa Pelantikan RCCB 3-Fasa',
            diagramHighlight: 'RCCB_TIME',
            options: [
              '≤ 300 ms (0.3 saat) pada 1× IΔn (dan ≤ 40 ms pada 5× IΔn bagi jenis AC/A biasa)',
              '≤ 10 saat',
              '≤ 5000 ms',
              'RCCB tidak perlu trip pada 1× IΔn',
            ],
            correctIndex: 0,
            explanation:
              'Piawaian MS IEC menetapkan RCCB jenis am mesti trip dalam ≤ 300 ms pada 1× IΔn dan kekal TIDAK trip pada ujian separuh arus (0.5× IΔn).',
            points: 140,
          },
        ],
      },
      {
        id: 'T3-C05-WA03',
        cuId: 'T3-C05',
        code: 'WA 03',
        title: 'Laksanakan pentauliahan sistem',
        subtitle: 'Ujian hidup 415V/240V, urutan fasa L1-L2-L3, ujian beban & Borang H',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T3-C05-WA03-Q1',
            cuId: 'T3-C05',
            waId: 'T3-C05-WA03',
            prompt:
              'Mengapakah Ujian Urutan Fasa (Phase Sequence Test) wajib dilaksanakan semasa pentauliahan bekalan masuk 3-fasa sebelum menghidupkan beban bermotor?',
            diagramType: 'three_phase_supply',
            diagramLabel: 'Ujian Urutan Fasa L1 → L2 → L3',
            diagramHighlight: 'PHASE_SEQ',
            options: [
              'Memastikan arah urutan fasa mengikut arah jam yang betul (L1→L2→L3) agar pam, pemampat dan kipas tidak berpusing songsang',
              'Mengukur faktor kuasa kVAR',
              'Menukarkan voltan 415V ke 240V',
              'Menggantikan ujian keterusan bumi',
            ],
            correctIndex: 0,
            explanation:
              'Urutan fasa songsang menyebabkan kesemua motor 3-fasa berputar terbalik, berisiko merosakkan jentera dan proses.',
            points: 130,
          },
          {
            id: 'T3-C05-WA03-Q2',
            cuId: 'T3-C05',
            waId: 'T3-C05-WA03',
            prompt:
              'Apakah bacaan voltan normal antara L1–L2, L1–N, L1–E dan N–E ketika ujian pentauliahan hidup (Live Test) pada sistem 3-fasa 415V yang sihat?',
            diagramType: 'three_phase_supply',
            diagramLabel: 'Profil Voltan Pentauliahan 3-Fasa Sihat',
            diagramHighlight: 'VOLTAGE_415_240',
            options: [
              'L1–L2 ≈ 400–415V · L1–N & L1–E ≈ 230–240V · N–E menghampiri 0V (< 2–5V)',
              'L1–E = 415V dan N–E = 240V',
              'Semua bacaan ialah 0V',
              'N–E mesti melebihi 110V',
            ],
            correctIndex: 0,
            explanation:
              'Voltan talian-ke-talian ialah √3 × voltan fasa (~400–415V), manakala perbezaan voltan antara Neutral dan Bumi hampir sifar.',
            points: 130,
          },
          {
            id: 'T3-C05-WA03-Q3',
            cuId: 'T3-C05',
            waId: 'T3-C05-WA03',
            prompt:
              'Selepas semua ujian hidup, imbangan beban fasa dan ujian fungsi suis berjaya, apakah langkah pentauliahan terakhir sebelum sistem diserahkan kepada pemilik?',
            diagramType: 'layout_plan',
            diagramLabel: 'Dokumentasi Pentauliahan & Perakuan Ujian Borang H',
            diagramHighlight: 'FORM_GH',
            options: [
              'Lengkapkan rekod bacaan ujian dalam Borang Perakuan Ujian (Borang H / borang pentauliahan rasmi), sahkan oleh Orang Kompeten, dan adakan sesi tunjuk cara operasi bersama pemilik',
              'Tanggalkan semua label DB sebelum diserahkan',
              'Buang kesemua rekod ujian rintangan penebatan',
              'Biarkan pintu bilik suis tidak berkunci tanpa manual operasi',
            ],
            correctIndex: 0,
            explanation:
              'Pentauliahan lengkap memerlukan dokumentasi keputusan ujian bertulis yang sah dan taklimat pengendalian selamat kepada pengguna.',
            points: 130,
          },
        ],
      },
    ],
  },
  {
    id: 'T3-C06',
    levelId: 'T3',
    competencyCategory: 'Core',
    code: 'CU 06',
    nossCode: 'F432-005-3:2019-C06',
    title: 'Sistem Automasi Bangunan Elektrik (BAS)',
    englishTitle: 'ELECTRICAL BUILDING AUTOMATION SYSTEM INSTALLATION',
    summary:
      'Penyediaan keperluan BAS, penghasilan lukisan skematik pengawal DDC/penderia, pemasangan sistem BAS & pengasingan kabel, pengaturcaraan jadual/logik peranti BAS, serta ujian & pentauliahan BAS.',
    emblemImage: '/src/assets/images/cu_motor_emblem_1796001231135.jpg',
    workActivities: [
      {
        id: 'T3-C06-WA01',
        cuId: 'T3-C06',
        code: 'WA 01',
        title: 'Sediakan keperluan pemasangan BAS',
        subtitle: 'Senarai titik I/O (Points List), jenis penderia PIR/Lux/CO2 & perkakasan DDC',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T3-C06-WA01-Q1',
            cuId: 'T3-C06',
            waId: 'T3-C06-WA01',
            prompt:
              'Dalam menyediakan keperluan pemasangan Sistem Automasi Bangunan (BAS) bagi kawalan pencahayaan penjimatan tenaga, apakah perbezaan antara penderia PIR (Passive Infrared) dengan Penderia Foto (Photocell / Lux Sensor)?',
            diagramType: 'plc_vfd_solar',
            diagramLabel: 'Pemilihan Penderia Gerakan (PIR) vs Penderia Cahaya (Lux)',
            diagramHighlight: 'BAS_SENSORS',
            options: [
              'PIR mengesan perubahan sinaran haba pergerakan manusia (kehadiran), manakala Photocell mengukur keamatan cahaya persekitaran (Lux) untuk menghidupkan lampu ketika cahaya semula jadi kurang',
              'Kedua-duanya hanya berfungsi mengukur tekanan air paip',
              'PIR menghidupkan lampu berdasarkan suhu pemampat penyejuk sahaja',
              'Photocell hanya bertindak balas terhadap bunyi tapak kaki',
            ],
            correctIndex: 0,
            explanation:
              'Mengenal pasti fungsi penderia memastikan senarai bahan (Points Schedule) sepadan dengan matlamat automasi penghunian dan daylight harvesting.',
            points: 130,
          },
          {
            id: 'T3-C06-WA01-Q2',
            cuId: 'T3-C06',
            waId: 'T3-C06-WA01',
            prompt:
              'Apakah yang dimaksudkan dengan "BAS Points List" (Senarai Titik DI/DO/AI/AO) semasa menyediakan keperluan pengawal Direct Digital Control (DDC)?',
            diagramType: 'plc_vfd_solar',
            diagramLabel: 'Pengelasan Titik I/O Pengawal DDC BAS',
            diagramHighlight: 'BAS_HOA',
            options: [
              'Jadual yang menyenaraikan jumlah isyarat Input Digital (status suis/trip), Output Digital (arahan mula penyentuh), Input Analog (suhu/CO/Lux 4-20mA) dan Output Analog (injap/VFD 0-10V) bagi memilih kapasiti modul DDC',
              'Senarai nombor telefon kontraktor binaan',
              'Senarai markah peperiksaan pekerja tapak',
              'Pelan susun atur meja pejabat sahaja',
            ],
            correctIndex: 0,
            explanation:
              'Points List menentukan saiz panel DDC, jumlah kad modul I/O, bekalan kuasa 24V AC/DC dan jenis kabel isyarat yang perlu ditempah.',
            points: 130,
          },
          {
            id: 'T3-C06-WA01-Q3',
            cuId: 'T3-C06',
            waId: 'T3-C06-WA01',
            prompt:
              'Apakah jenis penderia medan yang perlu disediakan ke input digital (DI) pengawal BAS untuk mengesahkan sama ada kipas AHU atau pam benar-benar mengalirkan udara/air (bukan sekadar penyentuh tertutup)?',
            diagramType: 'acmv_control',
            diagramLabel: 'Penderia Pengesahan Status Aliran & Arus dalam BAS',
            diagramHighlight: 'AIRFLOW_SWITCH',
            options: [
              'Suis Perbezaan Tekanan Udara/Air (Differential Pressure Switch) atau Current Transducer (CT) Status Switch',
              'Lampu neon kecil di atas meja pengawal',
              'Suis pemanas air rumah',
              'Kapasitor permulaan motor',
            ],
            correctIndex: 0,
            explanation:
              'Penyentuh boleh tertutup walaupun tali sawat kipas putus; hanya DPS atau CT status switch membuktikan aliran atau beban sebenar.',
            points: 130,
          },
        ],
      },
      {
        id: 'T3-C06-WA02',
        cuId: 'T3-C06',
        code: 'WA 02',
        title: 'Hasilkan lukisan skematik BAS',
        subtitle: 'Skematik panel DDC, penyentuh pengantara kuasa, suis H-O-A & Fire Interlock',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T3-C06-WA02-Q1',
            cuId: 'T3-C06',
            waId: 'T3-C06-WA02',
            prompt:
              'Dalam lukisan skematik kawalan pencahayaan BAS, bagaimanakah Suis Pemasa Digital / keluaran geganti DDC berkadar 10A mesti dilukis untuk mengawal 40 lampu limpah berarus keseluruhan 32A?',
            diagramType: 'dol_ladder',
            diagramLabel: 'Skematik Antaramuka Pengawal BAS ke Penyentuh Kuasa',
            diagramHighlight: 'HOLD_ON_13_14',
            options: [
              'Keluaran pemasa/DDC memacu gegelung Penyentuh Magnet (Contactor 40A/63A) yang menukar bekalan kuasa lampu, bukannya mengalirkan 32A terus melalui sesentuh pemasa',
              'Lukiskan beban 32A terus melalui sesentuh 10A DDC',
              'Sambungkan wayar bumi terus ke gegelung pemasa',
              'Gunakan kabel 0.5 mm² untuk 32A',
            ],
            correctIndex: 0,
            explanation:
              'Penyentuh magnet mengasingkan arus kuasa besar daripada sesentuh elektronik DDC/pemasa yang berkadar rendah.',
            points: 130,
          },
          {
            id: 'T3-C06-WA02-Q2',
            cuId: 'T3-C06',
            waId: 'T3-C06-WA02',
            prompt:
              'Dalam lukisan skematik panel automasi bangunan komersial, apakah fungsi Suis Pemilih "AUTO – OFF – MANUAL (H-O-A)" pada litar kawalan?',
            diagramType: 'plc_vfd_solar',
            diagramLabel: 'Skematik Kawalan Mod H-O-A (Hand-Off-Auto) dalam BAS',
            diagramHighlight: 'BAS_HOA',
            options: [
              'AUTO membenarkan kawalan oleh pengawal BAS/pemasa; OFF mematikan litar untuk keselamatan; MANUAL (HAND) membolehkan operasi setempat ketika ujian atau kecemasan',
              'Untuk menukar bekalan daripada 415V ke 12V',
              'Untuk mematikan keseluruhan bekalan TNB seluruh bangunan',
              'Hanya sebagai suis lampu hiasan meja',
            ],
            correctIndex: 0,
            explanation:
              'Menyertakan suis H-O-A dalam skematik membenarkan operasi pintasan selamat atau penguncian setempat tanpa memprogramkan semula BAS.',
            points: 130,
          },
          {
            id: 'T3-C06-WA02-Q3',
            cuId: 'T3-C06',
            waId: 'T3-C06-WA02',
            prompt:
              'Bagaimanakah antaramuka keselamatan Panel Penggera Kebakaran (Fire Alarm Panel) mesti dilukis di dalam skematik kawalan AHU BAS?',
            diagramType: 'acmv_control',
            diagramLabel: 'Skematik Fire Trip Interlock pada BAS & AHU',
            diagramHighlight: 'FIRE_INTERLOCK',
            options: [
              'Sesentuh geganti Fire Alarm disambung bersiri (NC/Fail-Safe) dalam litar kawalan AHU untuk mematikan kipas bekalan secara automatik ketika penggera kebakaran aktif (walaupun dalam mod AUTO/HAND)',
              'AHU ditingkatkan kelajuannya ke tahap maksimum semasa kebakaran untuk meniup api',
              'Semua lampu kecemasan dipadamkan ketika penggera berbunyi',
              'Tiada sambungan antara penggera kebakaran dan sistem AHU',
            ],
            correctIndex: 0,
            explanation:
              'Fire Interlock mesti berkeutamaan tertinggi untuk menghalang kipas AHU menyebarkan asap melalui saluran udara bangunan.',
            points: 140,
          },
        ],
      },
      {
        id: 'T3-C06-WA03',
        cuId: 'T3-C06',
        code: 'WA 03',
        title: 'Pasang sistem BAS',
        subtitle: 'Pemasangan panel DDC, pengasingan kabel isyarat RS485/4-20mA (EMI) & penderia',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T3-C06-WA03-Q1',
            cuId: 'T3-C06',
            waId: 'T3-C06-WA03',
            prompt:
              'Semasa memasang pendawaian medan BAS, mengapakah kabel komunikasi RS-485 atau isyarat analog 4–20 mA / 0–10V TIDAK boleh ditarik di dalam konduit yang sama bersama kabel kuasa 415V?',
            diagramType: 'plc_vfd_solar',
            diagramLabel: 'Pengasingan Laluan Kabel Isyarat BAS vs Kabel Kuasa',
            diagramHighlight: 'EMC_SEPARATION',
            options: [
              'Untuk mengelakkan gangguan aruhan elektromagnetik (EMI) daripada kabel kuasa yang merosakkan isyarat data DDC serta mematuhi pengasingan keselamatan voltan (Band I vs Band II)',
              'Kerana kabel isyarat terlalu tebal untuk masuk ke dalam konduit',
              'Supaya kabel kuasa menjadi lebih panas',
              'Tiada sebab teknikal — hanya untuk mengikut warna dinding',
            ],
            correctIndex: 0,
            explanation:
              'Kabel voltan ekstra rendah (ELV/Band I) wajib diasingkan daripada kabel kuasa LV (Band II) mengikut MS IEC 60364.',
            points: 140,
          },
          {
            id: 'T3-C06-WA03-Q2',
            cuId: 'T3-C06',
            waId: 'T3-C06-WA03',
            prompt:
              'Bagaimanakah penyambungan lapisan skrin kerajang (shield drain wire) pada kabel komunikasi berskrin RS-485 BAS mesti ditamatkan untuk mengelakkan gelung bumi (ground loop)?',
            diagramType: 'plc_vfd_solar',
            diagramLabel: 'Pembumian Satu Hujung Skrin Kabel Data BAS',
            diagramHighlight: 'EMC_SEPARATION',
            options: [
              'Sambungkan drain wire skrin ke bumi di SATU hujung sahaja (lazimnya di panel DDC induk) dan tebatkan hujung satu lagi',
              'Sambungkan skrin terus ke fasa L1 240V',
              'Biarkan kabel tanpa skrin melintang di atas pemula VFD',
              'Sambungkan skrin pada kedua-dua hujung ke paip air dan fasa Neutral',
            ],
            correctIndex: 0,
            explanation:
              'Membumikan skrin pada satu hujung menyalurkan hingar EMI ke bumi tanpa mewujudkan arus gelung antara dua panel yang berbeza keupayaan bumi.',
            points: 140,
          },
          {
            id: 'T3-C06-WA03-Q3',
            cuId: 'T3-C06',
            waId: 'T3-C06-WA03',
            prompt:
              'Apakah kedudukan pemasangan penderia suhu bilik (Room Temperature Sensor) yang tepat semasa memasang peranti medan BAS?',
            diagramType: 'acmv_control',
            diagramLabel: 'Pemasangan Tepat Penderia Suhu Medan BAS',
            diagramHighlight: 'CO_SENSOR',
            options: [
              'Pada dinding dalaman pada ketinggian ~1.5 m dari lantai, jauh daripada pancaran matahari terus, tiupan terus diffuser penyaman udara atau peralatan pemanas',
              'Tepat di hadapan hembusan angin sejuk diffuser siling',
              'Di luar bangunan terdedah kepada hujan',
              'Di dalam kotak suis kuasa yang panas',
            ],
            correctIndex: 0,
            explanation:
              'Pemasangan di kawasan perwakilan suhu bilik mengelakkan bacaan palsu yang menyebabkan bilik terlalu sejuk atau panas.',
            points: 130,
          },
        ],
      },
      {
        id: 'T3-C06-WA04',
        cuId: 'T3-C06',
        code: 'WA 04',
        title: 'Atur cara peranti BAS',
        subtitle: 'Tetapan alamat BACnet/Modbus, jadual masa, titik set suhu (setpoint) & logik penggera',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T3-C06-WA04-Q1',
            cuId: 'T3-C06',
            waId: 'T3-C06-WA04',
            prompt:
              'Semasa mengatur cara rangkaian pengawal DDC BAS menggunakan bas komunikasi RS-485 (BACnet MS/TP atau Modbus RTU), apakah kesilapan konfigurasi yang menyebabkan komunikasi peranti terhenti/berlaga?',
            diagramType: 'plc_vfd_solar',
            diagramLabel: 'Konfigurasi Alamat Peranti & Baud Rate BAS',
            diagramHighlight: 'BAS_SENSORS',
            options: [
              'Memberikan nombor Alamat ID (Node ID / MAC Address) yang sama kepada dua pengawal di dalam bas yang sama atau ketidakpadanan Baud Rate',
              'Memberikan alamat ID unik (cth. ID 1, ID 2, ID 3) kepada setiap pengawal',
              'Menggunakan kabel twisted pair berskrin',
              'Memasang perintang penamat 120 Ω di hujung talian',
            ],
            correctIndex: 0,
            explanation:
              'Setiap peranti di dalam rangkaian komunikasi BAS wajib mempunyai alamat unik serta tetapan Baud Rate/Parity yang seragam.',
            points: 140,
          },
          {
            id: 'T3-C06-WA04-Q2',
            cuId: 'T3-C06',
            waId: 'T3-C06-WA04',
            prompt:
              'Apakah tujuan mengatur cara zon mati (Deadband / Hysteresis, cth. ±1.0°C) dan masa tunda minimum (Minimum Run/Off Time) pada kawalan penghidup/pemati peralatan BAS?',
            diagramType: 'acmv_control',
            diagramLabel: 'Pengaturcaraan Deadband & Anti-Short-Cycling BAS',
            diagramHighlight: 'AIRFLOW_LOCK',
            options: [
              'Mengelakkan peralatan seperti pemampat atau penyentuh lampu kerap berulang kali ON/OFF dengan cepat (Short Cycling / Chattering) apabila bacaan berlegar berhampiran titik set',
              'Supaya lampu berkedip-kedip setiap saat',
              'Untuk membakar gegelung penyentuh dengan cepat',
              'Menghapuskan jadual masa operasi bangunan',
            ],
            correctIndex: 0,
            explanation:
              'Deadband dan pemasa tunda melindungi motor, pemampat dan sesentuh penyentuh daripada kehausan mekanikal serta lonjakan arus mula berulang.',
            points: 140,
          },
          {
            id: 'T3-C06-WA04-Q3',
            cuId: 'T3-C06',
            waId: 'T3-C06-WA04',
            prompt:
              'Dalam pengaturcaraan jadual masa (Time Scheduling) dan pengurusan penggera BAS bagi bangunan pejabat, apakah ciri pengaturcaraan penjimatan tenaga yang standard?',
            diagramType: 'plc_vfd_solar',
            diagramLabel: 'Jadual Operasi, Cuti Umum & Penggera Status BAS',
            diagramHighlight: 'BAS_HOA',
            options: [
              'Menetapkan jadual hari bekerja, hujung minggu & cuti umum (Holiday Calendar), ciri Optimum Start/Stop, dan penggera ketidakpadanan (Command vs Status Mismatch Alarm)',
              'Menghidupkan kesemua AHU dan lampu 24 jam sehari termasuk hari cuti',
              'Mematikan semua penggera kerosakan supaya tiada amaran muncul di skrin',
              'Membenarkan lampu luar menyala pada pukul 12 tengah hari',
            ],
            correctIndex: 0,
            explanation:
              'Jadual hari cuti mengelakkan pembaziran tenaga dan penggera Command-vs-Status mengesan kegagalan tali sawat atau penyentuh dengan segera.',
            points: 130,
          },
        ],
      },
      {
        id: 'T3-C06-WA05',
        cuId: 'T3-C06',
        code: 'WA 05',
        title: 'Uji dan tauliah sistem BAS',
        subtitle: 'Ujian titik-ke-titik (Point-to-Point), simulasi penderia, ujian Fire Trip & FAT/SAT',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T3-C06-WA05-Q1',
            cuId: 'T3-C06',
            waId: 'T3-C06-WA05',
            prompt:
              'Apakah tujuan Ujian Titik-ke-Titik (Point-to-Point / Loop Check) semasa pentauliahan sistem BAS sebelum diserahkan kepada pemilik bangunan?',
            diagramType: 'plc_vfd_solar',
            diagramLabel: 'Ujian Point-to-Point I/O Medan ke Paparan BAS',
            diagramHighlight: 'BAS_SENSORS',
            options: [
              'Mengesahkan setiap penderia fizikal, suis dan penggerak di lapangan memaparkan alamat, nilai unit (cth. °C / Lux / ON-OFF) dan arah tindakan yang tepat pada skrin pengawas BAS',
              'Hanya memastikan skrin monitor komputer menyala tanpa menyemak penderia tapak',
              'Menggantikan ujian penebatan kabel kuasa 415V',
              'Menukar alamat IP semua telefon pekerja',
            ],
            correctIndex: 0,
            explanation:
              'Ujian Point-to-Point mengesan kabel tersilang alamat, penderia rosak atau penskalaan nilai analog yang salah sebelum operasi sebenar.',
            points: 140,
          },
          {
            id: 'T3-C06-WA05-Q2',
            cuId: 'T3-C06',
            waId: 'T3-C06-WA05',
            prompt:
              'Dalam ujian pentauliahan fungsian (Functional Performance Test) integrasi BAS, bagaimana ujian Penggera Kebakaran (Fire Interlock) dan kegagalan kuasa disahkan?',
            diagramType: 'acmv_control',
            diagramLabel: 'Ujian Simulasi Fire Trip & Pemulihan Kuasa BAS',
            diagramHighlight: 'FIRE_INTERLOCK',
            options: [
              'Simulasikan isyarat Fire Alarm dan sahkan semua AHU berkaitan berhenti serta-merta, dan uji pemulihan automatik jujukan BAS apabila kuasa dipulihkan',
              'Sekadar menandakan LULUS di atas kertas tanpa menguji litar',
              'Matikan suis penggera kebakaran buat selama-lamanya',
              'Lakukan ujian dengan memotong kabel kuasa utama',
            ],
            correctIndex: 0,
            explanation:
              'Pengujian simulasi sebenar membuktikan saling kunci kecemasan dan turutan mula semula selepas gangguan elektrik berfungsi tanpa kegagalan.',
            points: 140,
          },
          {
            id: 'T3-C06-WA05-Q3',
            cuId: 'T3-C06',
            waId: 'T3-C06-WA05',
            prompt:
              'Selepas sistem BAS berjaya ditauliahkan, apakah item dokumentasi dan latihan wajib sebelum penyerahan rasmi (Site Acceptance Test / SAT)?',
            diagramType: 'layout_plan',
            diagramLabel: 'Dokumentasi SAT, Backup Program & Latihan Pengguna BAS',
            diagramHighlight: 'AS_BUILT',
            options: [
              'Salinan sandaran program pengawal DDC terkini, jadual Points List As-Built, laporan ujian Point-to-Point bertandatangan, manual O&M serta latihan pengendalian kepada juruteknik fasiliti',
              'Memadamkan kata laluan pentadbir dan membuang salinan program DDC',
              'Menyerahkan panel tanpa sebarang skematik atau senarai titik I/O',
              'Tidak membenarkan pemilik mengetahui kedudukan pengawal DDC',
            ],
            correctIndex: 0,
            explanation:
              'Sandaran perisian dan As-Built Points List amat kritikal jika berlaku kerosakan pengawal atau pengubahsuaian bangunan pada masa hadapan.',
            points: 130,
          },
        ],
      },
    ],
  },
  {
    id: 'T3-C07',
    levelId: 'T3',
    competencyCategory: 'Core',
    code: 'CU 07',
    nossCode: 'F432-005-3:2019-C07',
    title: 'Penyeliaan Pemasangan & Penyelenggaraan Elektrik',
    englishTitle: 'ELECTRICAL INSTALLATION & MAINTENANCE SUPERVISORY',
    summary:
      'Penyediaan pengiraan kos projek elektrik (BQ, bahan, buruh, margin), penyeliaan keselamatan & kesihatan pekerjaan (OSHA, HIRARC, LOTO, Toolbox Talk), serta penyeliaan kemajuan dan kualiti kerja.',
    emblemImage: '/src/assets/images/cu_final_emblem_1796001230658.jpg',
    workActivities: [
      {
        id: 'T3-C07-WA01',
        cuId: 'T3-C07',
        code: 'WA 01',
        title: 'Sediakan pengiraan kos projek',
        subtitle: 'Senarai Kuantiti (BQ), kos bahan + pembaziran, kos buruh/alatan & margin keuntungan',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T3-C07-WA01-Q1',
            cuId: 'T3-C07',
            waId: 'T3-C07-WA01',
            prompt:
              'Apakah komponen kos teras yang wajib dimasukkan oleh penyelia apabila menyediakan pengiraan kos atau sebut harga bagi sesuatu projek pemasangan elektrik?',
            diagramType: 'layout_plan',
            diagramLabel: 'Struktur Pengiraan Kos Projek Elektrik (BQ)',
            diagramHighlight: 'PROJECT_GANTT',
            options: [
              'Kos bahan & kelengkapan (termasuk faktor pembaziran kabel ~5–10%), kos buruh langsung & penyeliaan, kos sewaan jentera/alat uji, kos overhed tapak (preliminaries/PPE/ujian) dan margin keuntungan',
              'Harga kabel semata-mata tanpa kos buruh, pengangkutan atau pengujian',
              'Meneka satu angka bulat tanpa mengambil ukuran dari lukisan',
              'Hanya mengira kos bil elektrik bulanan bangunan',
            ],
            correctIndex: 0,
            explanation:
              'Mengira kesemua elemen bahan, pembaziran, upah buruh, preliminaries dan keuntungan mengelakkan kontraktor mengalami kerugian akibat kos tersembunyi.',
            points: 130,
          },
          {
            id: 'T3-C07-WA01-Q2',
            cuId: 'T3-C07',
            waId: 'T3-C07-WA01',
            prompt:
              'Mengapakah penyelia menambah peratusan pembaziran (wastage allowance ~5–10%) apabila mengira kuantiti kabel, paip konduit dan sesalur dari ukuran garis lurus pelan susun atur?',
            diagramType: 'cable_calculation',
            diagramLabel: 'Pengiraan Pembaziran Bahan & Elaun Penamatan',
            diagramHighlight: 'SPACE_FACTOR',
            options: [
              'Untuk menampung kabel tambahan bagi turun-naik dinding (drop/riser), lengkungan selekoh, panjang lebihan penamatan dalam DB dan potongan hujung gulungan',
              'Untuk dijual semula secara haram oleh pekerja',
              'Kerana kabel elektrik sentiasa mengecut 50% selepas sebulan',
              'Supaya kabel dapat dibiarkan bergulung di atas lantai',
            ],
            correctIndex: 0,
            explanation:
              'Pelan 2D tidak menunjukkan turun-naik menegak dan lebihan ekor kabel untuk penamatan dalam suis/DB; tanpa elaun ini bahan akan tidak mencukupi.',
            points: 130,
          },
          {
            id: 'T3-C07-WA01-Q3',
            cuId: 'T3-C07',
            waId: 'T3-C07-WA01',
            prompt:
              'Dalam pengiraan kos kerja penyelenggaraan dan pembaikan projek, apakah kesan mengabaikan kos alat ganti kritikal serta masa henti ujian pentauliahan?',
            diagramType: 'layout_plan',
            diagramLabel: 'Kawalan Bajet Bahan & Kos Pengujian Projek',
            diagramHighlight: 'MATERIAL_QA',
            options: [
              'Menyebabkan belanjawan terlebih had (cost overrun), kelewatan perolehan komponen bertauliah SIRIM/ST dan pertikaian tuntutan bayaran kontrak',
              'Menurunkan kos keseluruhan kepada sifar',
              'Menjadikan kerja pentauliahan tidak perlu dijalankan',
              'Menghapuskan keperluan mengeluarkan bil atau invois',
            ],
            correctIndex: 0,
            explanation:
              'Perancangan BQ dan kos ujian/alat ganti yang tepat mengawal aliran tunai dan memastikan kualiti bahan tidak dikorbankan.',
            points: 130,
          },
        ],
      },
      {
        id: 'T3-C07-WA02',
        cuId: 'T3-C07',
        code: 'WA 02',
        title: 'Selia keselamatan dan kesihatan pekerjaan',
        subtitle: 'HIRARC, Toolbox Talk, PPE, pematuhan OSHA 1994 & larangan kerja hidup',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T3-C07-WA02-Q1',
            cuId: 'T3-C07',
            waId: 'T3-C07-WA02',
            prompt:
              'Apakah tujuan utama penyelia mengadakan "Toolbox Talk" selama 10 minit sebelum pasukan memulakan kerja pemasangan atau penyelenggaraan elektrik setiap pagi?',
            diagramType: 'loto_safety',
            diagramLabel: 'Taklimat Keselamatan Tapak (Toolbox Talk)',
            diagramHighlight: 'TOOLBOX_TALK',
            options: [
              'Mengenal pasti bahaya khusus tugas hari tersebut (HIRARC), menyemak pemakaian PPE, mengesahkan prosedur LOTO/PTW serta menetapkan peranan setiap pekerja',
              'Mengira jumlah bil elektrik bulan lepas',
              'Mengagihkan lukisan arkitek kepada orang awam',
              'Hanya mengisi masa lapang selepas waktu kerja tamat',
            ],
            correctIndex: 0,
            explanation:
              'Toolbox Talk memupuk kesedaran hazard harian, memastikan setiap juruelektrik memahami skop, LOTO, dan PPE sebelum memulakan tugasan.',
            points: 130,
          },
          {
            id: 'T3-C07-WA02-Q2',
            cuId: 'T3-C07',
            waId: 'T3-C07-WA02',
            prompt:
              'Semasa menyelia kerja penggantian MCCB rosak di Papan Suis Kecil, seorang pekerja bawahan ingin melakukan kerja secara "hidup" tanpa mengasingkan suis utama kerana mahu cepat. Apakah keputusan penyelia yang betul?',
            diagramType: 'loto_safety',
            diagramLabel: 'Kuasa Penyeliaan & Penguatkuasaan Kerja Mati (LOTO)',
            diagramHighlight: 'LOTO_LOCK',
            options: [
              'MELARANG KERAS kerja secara hidup (kecuali tiada pilihan di bawah permit khas orang kompeten); wajib jadualkan gangguan terancang, laksanakan LOTO dan uji mati 0V sebelum kerja',
              'Membenarkan pekerja meneruskan kerja hidup tanpa PPE untuk menjimatkan masa',
              'Menyuruh pekerja memakai sarung tangan kain biasa sahaja',
              'Meninggalkan tapak kerja supaya tidak bertanggungjawab',
            ],
            correctIndex: 0,
            explanation:
              'Peraturan keselamatan melarang kerja elektrik hidup melainkan mustahil dinyahcas dan diluluskan oleh orang kompeten dengan prosedur serta PPE Arc-Flash penuh.',
            points: 140,
          },
          {
            id: 'T3-C07-WA02-Q3',
            cuId: 'T3-C07',
            waId: 'T3-C07-WA02',
            prompt:
              'Apakah maksud analisis HIRARC yang perlu diselia oleh penyelia keselamatan tapak sebelum kerja pendawaian tinggi atau bilik suis dilaksanakan?',
            diagramType: 'loto_safety',
            diagramLabel: 'Penilaian Risiko HIRARC (OSHA)',
            diagramHighlight: 'SWITCHROOM_SAFETY',
            options: [
              'Hazard Identification, Risk Assessment and Risk Control — mengenal pasti bahaya (renjatan/jatuh/arka), menilai tahap risiko dan menetapkan langkah kawalan sebelum kerja bermula',
              'Hanya senarai nama alat tangan di dalam beg pekerja',
              'Kod warna kabel 3-fasa harmoni',
              'Jadual pembayaran gaji bulanan pekerja',
            ],
            correctIndex: 0,
            explanation:
              'HIRARC ialah keperluan teras pengurusan OSH untuk mengurangkan risiko kemalangan maut di tapak kerja elektrik.',
            points: 130,
          },
        ],
      },
      {
        id: 'T3-C07-WA03',
        cuId: 'T3-C07',
        code: 'WA 03',
        title: 'Selia kemajuan kerja',
        subtitle: 'Pemantauan jadual kerja, kawalan kualiti bahan & kekemasan DB serta buku log',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T3-C07-WA03-Q1',
            cuId: 'T3-C07',
            waId: 'T3-C07-WA03',
            prompt:
              'Semasa menyelia penerimaan bahan kabel dan kelengkapan di tapak sebelum pemasangan, apakah dokumen pengesahan kualiti asas yang perlu diperiksa oleh penyelia mengikut keperluan Suruhanjaya Tenaga (ST) & JKR?',
            diagramType: 'layout_plan',
            diagramLabel: 'Kawalan Mutu Bahan Tapak (SIRIM / ST CoA)',
            diagramHighlight: 'MATERIAL_QA',
            options: [
              'Sijil Kelulusan Suruhanjaya Tenaga (CoA), label pengesahan SIRIM pada kabel/MCCB/RCCB, dan kesesuaian spesifikasi saiz mengikut lukisan kontrak',
              'Hanya harga jualan paling murah tanpa label SIRIM',
              'Warna kotak pembungkusan yang menarik sahaja',
              'Resit kedai perkakasan tanpa jenama atau kadaran',
            ],
            correctIndex: 0,
            explanation:
              'Menggunakan kabel atau peranti perlindungan tanpa kelulusan SIRIM/ST adalah salah di sisi Peraturan Elektrik 1994 dan membahayakan keselamatan pepasangan.',
            points: 130,
          },
          {
            id: 'T3-C07-WA03-Q2',
            cuId: 'T3-C07',
            waId: 'T3-C07-WA03',
            prompt:
              'Apabila menyemak kemajuan kerja pendawaian DB dan mendapati penyambungan bertindih-tindih serta tiada label litar (circuit chart), apakah arahan penyeliaan yang tepat?',
            diagramType: 'db_board',
            diagramLabel: 'Kawalan Kekemasan & Penandaan DB Sebelum Ujian',
            diagramHighlight: 'MAIN_TO_MCB',
            options: [
              'Arahkan kerja dihentikan seketika untuk merapikan pendawaian (dressing), memastikan satu lug/terminal mengikut spesifikasi, dan melengkapkan carta litar DB sebelum ujian pentauliahan',
              'Tutup sahaja pintu DB supaya pemeriksa tidak nampak',
              'Biarkan tanpa label kerana juruelektrik boleh meneka litar',
              'Minta pelanggan menampal label sendiri selepas 5 tahun',
            ],
            correctIndex: 0,
            explanation:
              'Menyelia kualiti secara berperingkat mengelakkan kerja pembetulan besar (rework) pada penghujung projek dan menjamin pematuhan MS IEC 60364.',
            points: 130,
          },
          {
            id: 'T3-C07-WA03-Q3',
            cuId: 'T3-C07',
            waId: 'T3-C07-WA03',
            prompt:
              'Bagaimanakah penyelia memantau kemajuan fizikal kerja pemasangan berbanding sasaran tarikh siap serta melaporkan kelewatan di tapak?',
            diagramType: 'layout_plan',
            diagramLabel: 'Pemantauan Kemajuan Kerja (S-Curve & Diari Tapak)',
            diagramHighlight: 'PROJECT_GANTT',
            options: [
              'Merekod kemajuan harian dalam Diari Tapak, membandingkan peratus siap sebenar dengan jadual Gantt/S-Curve dalam mesyuarat tapak, dan melaras agihan tenaga kerja jika ada kelewatan',
              'Hanya menyemak tapak setahun sekali selepas tarikh tamat kontrak',
              'Menghantar invois penuh 100% walaupun kabel belum ditarik',
              'Membiarkan pekerja bekerja tanpa lukisan atau sasaran mingguan',
            ],
            correctIndex: 0,
            explanation:
              'Penilaian kemajuan berkala menggunakan Gantt Chart dan Diari Tapak membolehkan tindakan pemulihan awal (catch-up plan) diambil sebelum tarikh serahan.',
            points: 130,
          },
        ],
      },
    ],
  },
];

export const FINAL_CHALLENGE_T3_ID = 'FINAL-TAHAP3';

export const FINAL_CHALLENGE_T3: WorkActivity = {
  id: FINAL_CHALLENGE_T3_ID,
  cuId: 'T3-FINAL',
  code: 'CABARAN AKHIR',
  title: 'Peperiksaan Bersepadu Tahap 3 (F432-005-3:2019)',
  subtitle: 'Menggabungkan kesemua 7 Unit Kompetensi Teras (CU 01 – CU 07)',
  passThresholdPercent: 75,
  questions: [
    {
      id: 'FIN3-Q1',
      cuId: 'T3-FINAL',
      waId: FINAL_CHALLENGE_T3_ID,
      prompt:
        '[CU 01 · Lukisan Tiga Fasa] Sebuah pam industri 3-fasa 22 kW (415V, cos φ = 0.85, η = 0.90) beroperasi penuh. Berapakah arus talian input yang menghampiri nilai sebenar?',
      diagramType: 'cable_calculation',
      diagramLabel: 'Pengiraan Arus Input 3-Fasa dengan Kecekapan',
      diagramHighlight: 'THREE_PHASE_CALC',
      options: [
        '≈ 40.0 A (IL = 22,000 / (√3 × 415 × 0.85 × 0.90))',
        '≈ 22.0 A',
        '≈ 91.6 A',
        '≈ 12.5 A',
      ],
      correctIndex: 0,
      explanation:
        'Pin = 22,000 / 0.90 = 24,444 W; IL = 24,444 / (1.732 × 415 × 0.85) ≈ 40.01 A.',
      points: 220,
    },
    {
      id: 'FIN3-Q2',
      cuId: 'T3-FINAL',
      waId: FINAL_CHALLENGE_T3_ID,
      prompt:
        '[CU 01 · Lukisan Skematik] CT berkadar 150/5A pada palang bas L1 membaca arus primer 90A. Berapakah arus sekunder ke gegelung Ammeter?',
      diagramType: 'three_phase_supply',
      diagramLabel: 'Nisbah Pengubah Arus (CT 150/5A)',
      diagramHighlight: 'BUSBAR_RYBN',
      options: [
        '3.0 A (90 / 150 × 5A = 3.0 A)',
        '5.0 A',
        '15.0 A',
        '0.3 A',
      ],
      correctIndex: 0,
      explanation:
        'Nisbah CT 150/5A = 30:1; maka arus sekunder ialah 90 / 30 = 3.0 A.',
      points: 220,
    },
    {
      id: 'FIN3-Q3',
      cuId: 'T3-FINAL',
      waId: FINAL_CHALLENGE_T3_ID,
      prompt:
        '[CU 02 · Pendawaian Tiga Fasa] Semasa menamatkan kabel baharu (Coklat-Hitam-Kelabu-Biru) ke DB lama (Merah-Kuning-Biru-Hitam), warna kabel baharu apakah yang disambung ke palang Neutral?',
      diagramType: 'cable_colors',
      diagramLabel: 'Antara Muka Kod Warna Lama & Harmoni',
      diagramHighlight: 'THREE_PHASE_COLORS',
      options: [
        'Kabel Biru kabel baharu disambung ke Neutral (Hitam lama), manakala Hitam baharu ke Fasa L2 (Kuning lama) dengan penandaan jelas',
        'Kabel Hitam baharu disambung ke Neutral kerana warnanya sama',
        'Kabel Coklat baharu disambung ke Bar Bumi',
        'Kabel Biru disambung ke L3 (Biru lama)',
      ],
      correctIndex: 0,
      explanation:
        'Warna Hitam ialah Neutral lama tetapi L2 dalam sistem harmoni! Sentiasa semak fungsi konduktor dan pasang label amaran dua sistem.',
      points: 240,
    },
    {
      id: 'FIN3-Q4',
      cuId: 'T3-FINAL',
      waId: FINAL_CHALLENGE_T3_ID,
      prompt:
        '[CU 02 · Pendawaian Tiga Fasa] Dalam pemasangan sesalur logam GI industri, berapakah had faktor ruang maksimum dan syarat penyambungan cantuman sesalur?',
      diagramType: 'three_phase_supply',
      diagramLabel: 'Piawaian Sesalur Logam Industri',
      diagramHighlight: 'EARTH_BOND',
      options: [
        'Faktor ruang ≤ 45% dan setiap cantuman sesalur dipasang penyambung kuprum pembumian (copper earth link)',
        'Faktor ruang ≤ 85% tanpa sambungan bumi',
        'Faktor ruang 100% dan disambung ke Neutral',
        'Faktor ruang ≤ 10%',
      ],
      correctIndex: 0,
      explanation:
        'Faktor ruang 45% mengelakkan kabel panas dan sesalur logam wajib mempunyai keterusan pembumian di setiap cantuman.',
      points: 220,
    },
    {
      id: 'FIN3-Q5',
      cuId: 'T3-FINAL',
      waId: FINAL_CHALLENGE_T3_ID,
      prompt:
        '[CU 03 · Penyelenggaraan Sistem] Selepas kerja di suis utama, voltan di tingkat 1 jatuh ke ~145V manakala tingkat 2 melonjak ke ~310V sehingga membakar alat 1-fasa. Apakah punca kerosakan?',
      diagramType: 'fault_diagnosis',
      diagramLabel: 'Kerosakan Neutral Terapung (Open Neutral)',
      diagramHighlight: 'OPEN_NEUTRAL',
      options: [
        'Konduktor Neutral utama terputus atau longgar (Floating Neutral)',
        'Kabel bumi terlalu besar',
        'Faktor kuasa terlalu hampir ke 1.0',
        'Urutan fasa L1-L2-L3 arah jam',
      ],
      correctIndex: 0,
      explanation:
        'Neutral utama terbuka menyebabkan beban fasa ringan menerima voltan lampau sementara fasa berat jatuh voltan.',
      points: 240,
    },
    {
      id: 'FIN3-Q6',
      cuId: 'T3-FINAL',
      waId: FINAL_CHALLENGE_T3_ID,
      prompt:
        '[CU 03 · Penyelenggaraan Sistem] Termografi menunjukkan terminal Fasa L2 pada MCCB 100A bersuhu 94°C manakala L1 & L3 bersuhu 41°C. Apakah tindakan pembetulan selepas LOTO?',
      diagramType: 'db_board',
      diagramLabel: 'Pembetulan Hotspot MCCB 3-Fasa',
      diagramHighlight: 'LOOSE_HOTSPOT',
      options: [
        'Asingkan LOTO (sah 0V 10 pasangan), bersihkan/tukar lug kabel L2 yang teroksida, periksa sesentuh MCCB, dan ketatkan semula mengikut tork spesifikasi',
        'Sembur air ke atas MCCB semasa hidup',
        'Cat terminal tersebut dengan warna sejuk',
        'Tutup pintu DB tanpa memeriksa terminal',
      ],
      correctIndex: 0,
      explanation:
        'Hotspot fasa tunggal berpunca daripada rintangan sentuhan lug/terminal longgar atau sesentuh MCCB haus dan mesti dibaiki secara mati.',
      points: 230,
    },
    {
      id: 'FIN3-Q7',
      cuId: 'T3-FINAL',
      waId: FINAL_CHALLENGE_T3_ID,
      prompt:
        '[CU 04 · Sistem Motor] Dalam pemula Bintang-Delta (Star-Delta) automatik, motor bermula lancar dalam Star selama 5 saat tetapi MCCB terus trip sebaik bertukar ke Delta. Apakah punca bahaya?',
      diagramType: 'star_delta_starter',
      diagramLabel: 'Diagnosa Litar Pintas Penukaran Star → Delta',
      diagramHighlight: 'STAR_DELTA_INTERLOCK',
      options: [
        'Saling kunci Star–Delta gagal (kedua-dua penyentuh tertutup serentak) atau terminal U2-V2-W2 tersalah sambung menyebabkan fasa berlaga',
        'OLR dilaras pada 0.58 × FLC',
        'Butang Stop berwarna merah',
        'Motor menggunakan kabel 3-fasa 415V',
      ],
      correctIndex: 0,
      explanation:
        'Litar pintas tepat ketika peralihan Star→Delta berlaku apabila Star belum sempat terbuka sebelum Delta tutup atau fasa belitan bersilang.',
      points: 250,
    },
    {
      id: 'FIN3-Q8',
      cuId: 'T3-FINAL',
      waId: FINAL_CHALLENGE_T3_ID,
      prompt:
        '[CU 04 · Sistem Motor] Sebuah motor 415V mempunyai FLC talian = 20 A dengan pemula Star-Delta di mana OLR diletakkan di bawah penyentuh Utama. Berapakah pelarasan OLR yang tepat?',
      diagramType: 'star_delta_starter',
      diagramLabel: 'Pelarasan OLR Bintang-Delta',
      diagramHighlight: 'OLR_STAR_DELTA',
      options: [
        '11.5 A – 12.0 A (0.58 × 20 A ≈ 11.6 A)',
        '20.0 A',
        '34.6 A',
        '6.0 A',
      ],
      correctIndex: 0,
      explanation:
        'OLR dalam laluan belitan fasa membawa FLC / √3 = 20 / 1.732 = 11.55 A.',
      points: 240,
    },
    {
      id: 'FIN3-Q9',
      cuId: 'T3-FINAL',
      waId: FINAL_CHALLENGE_T3_ID,
      prompt:
        '[CU 05 · Pengujian & Pentauliahan] Bacaan Megger 500V DC bagi sub-main baharu menunjukkan L1-L2 = 250 MΩ, L2-L3 = 220 MΩ, tetapi L3-E = 0.25 MΩ. Apakah keputusan pentauliahan?',
      diagramType: 'megger_test',
      diagramLabel: 'Penilaian Ujian Penebatan Sub-Main',
      diagramHighlight: 'MEGGER_FAIL',
      options: [
        'GAGAL — jangan hidupkan bekalan; kesan dan baiki kebocoran L3-E sehingga kesemua 10 kombinasi mencapai ≥ 1.0 MΩ',
        'LULUS kerana purata melebihi 1.0 MΩ',
        'Potong kabel bumi supaya bacaan tinggi',
        'Hidupkan bekalan supaya haba mengeringkan kabel',
      ],
      correctIndex: 0,
      explanation:
        'Kesemua 10 kombinasi wajib mencapai ≥ 1.0 MΩ; bacaan 0.25 MΩ menandakan kerosakan penebat kritikal.',
      points: 230,
    },
    {
      id: 'FIN3-Q10',
      cuId: 'T3-FINAL',
      waId: FINAL_CHALLENGE_T3_ID,
      prompt:
        '[CU 05 · Pengujian & Pentauliahan] Penguji Urutan Fasa di Papan Suis Kecil menunjukkan putaran songsang (L1–L3–L2). Apakah pembetulan yang perlu dilakukan sebelum menghidupkan motor?',
      diagramType: 'three_phase_supply',
      diagramLabel: 'Pembetulan Urutan Fasa',
      diagramHighlight: 'PHASE_SEQ',
      options: [
        'Selepas pengasingan LOTO dan sah 0V, tukarkan mana-mana dua fasa (cth. L2 dan L3) di terminal masuk dan uji semula sehingga L1–L2–L3 arah jam',
        'Tukarkan kabel Neutral dan Bumi',
        'Pusingkan alat penguji secara terbalik',
        'Biarkan sahaja kerana motor akan membetulkan fasa sendiri',
      ],
      correctIndex: 0,
      explanation:
        'Menukar dua daripada tiga fasa membetulkan urutan fasa kepada L1–L2–L3 arah jam.',
      points: 230,
    },
    {
      id: 'FIN3-Q11',
      cuId: 'T3-FINAL',
      waId: FINAL_CHALLENGE_T3_ID,
      prompt:
        '[CU 06 · Automasi Bangunan] Mengapakah kabel isyarat DDC / RS-485 BAS diasingkan daripada laluan konduit kabel kuasa 415V, dan apakah tindak balas BAS terhadap AHU apabila penggera kebakaran aktif?',
      diagramType: 'plc_vfd_solar',
      diagramLabel: 'Integrasi Pengasingan Kabel & Fire Trip BAS',
      diagramHighlight: 'EMC_SEPARATION',
      options: [
        'Mengelakkan gangguan EMI/keselamatan voltan pada data DDC; apabila kebakaran aktif, geganti Fire Interlock wajib mematikan kipas bekalan AHU agar asap tidak merebak',
        'Boleh digabungkan dalam konduit yang sama dan AHU mesti dilajukan semasa kebakaran',
        'Kabel RS-485 perlu disambung terus ke fasa L1 415V',
        'Tiada kaitan antara BAS dan sistem penggera kebakaran',
      ],
      correctIndex: 0,
      explanation:
        'Pengasingan Band I/II mencegah gangguan data manakala Fire Interlock BAS menghentikan pengedaran asap melalui saluran AHU.',
      points: 240,
    },
    {
      id: 'FIN3-Q12',
      cuId: 'T3-FINAL',
      waId: FINAL_CHALLENGE_T3_ID,
      prompt:
        '[CU 06 · Automasi Bangunan] Bagaimana Suis Pemasa Digital 10A harus disambungkan untuk mengawal kumpulan lampu limpah 32A di dalam panel automasi bangunan?',
      diagramType: 'dol_ladder',
      diagramLabel: 'Antaramuka Time Switch ke Contactor Kuasa',
      diagramHighlight: 'HOLD_ON_13_14',
      options: [
        'Keluaran pemasa 10A memacu gegelung Penyentuh Magnet (Contactor 40A/63A) yang menukar arus beban 32A dengan suis pemilih H-O-A',
        'Sambungkan terus beban 32A melalui sesentuh 10A pemasa',
        'Gantikan pemasa dengan fius 2A',
        'Sambungkan beban merentasi kabel bumi dan neutral',
      ],
      correctIndex: 0,
      explanation:
        'Penyentuh magnet melindungi sesentuh pemasa elektronik daripada arus beban lampau.',
      points: 220,
    },
    {
      id: 'FIN3-Q13',
      cuId: 'T3-FINAL',
      waId: FINAL_CHALLENGE_T3_ID,
      prompt:
        '[CU 07 · Penyeliaan] Di tapak pembinaan, apakah dokumen pengesahan bahan elektrik wajib yang diperiksa oleh penyelia sebelum pemasangan dan mengapa kerja hidup di DB ditegah?',
      diagramType: 'loto_safety',
      diagramLabel: 'Kawalan Mutu Bahan SIRIM/ST & Etika Kerja Mati',
      diagramHighlight: 'LOTO_LOCK',
      options: [
        'Sijil kelulusan SIRIM & ST (CoA) wajib ada pada semua kabel/MCB/RCCB; kerja elektrik wajib dilaksanakan secara mati (LOTO + Prove-Test-Prove) bagi mengelakkan renjatan & arka',
        'Harga termurah sudah memadai dan kerja hidup dibenarkan tanpa PPE',
        'Hanya perlu memeriksa warna pembungkusan kotak',
        'Pekerja boleh menukar MCCB 415V semasa bertenaga dengan tangan kosong',
      ],
      correctIndex: 0,
      explanation:
        'Penyelia bertanggungjawab memastikan pematuhan peralatan bertauliah SIRIM/ST dan tatacara kerja selamat LOTO setiap masa.',
      points: 240,
    },
    {
      id: 'FIN3-Q14',
      cuId: 'T3-FINAL',
      waId: FINAL_CHALLENGE_T3_ID,
      prompt:
        '[CU 07 · Penyeliaan] Mengapakah jadual pengiraan kos (BQ + elaun pembaziran) dan pemantauan kemajuan kerja (Gantt Chart/S-Curve) penting dalam penyeliaan pemasangan 3-fasa?',
      diagramType: 'layout_plan',
      diagramLabel: 'Pengurusan Kos BQ & Kemajuan Kerja Projek',
      diagramHighlight: 'PROJECT_GANTT',
      options: [
        'Mengawal bajet bahan/buruh agar tiada kekurangan bahan atau kerugian, serta mengesan kelewatan berbanding jadual lebih awal untuk tindakan pemulihan',
        'Sekadar memenuhi ruang fail pejabat tanpa nilai teknikal',
        'Untuk menunggu projek tamat tempoh sebelum membeli kabel',
        'Supaya jadual kerja dapat dilambatkan',
      ],
      correctIndex: 0,
      explanation:
        'Kawalan kos BQ dan pemantauan kemajuan berkala merupakan teras penyeliaan projek pemasangan & penyelenggaraan elektrik.',
      points: 220,
    },
  ],
};
