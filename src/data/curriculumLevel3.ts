import { CompetencyUnit, WorkActivity } from '../types/game';

export const TAHAP3_COMPETENCY_UNITS: CompetencyUnit[] = [
  {
    id: 'T3-C01',
    levelId: 'T3',
    code: 'CU 01',
    nossCode: 'F432-005-3:2019-C01',
    title: 'Lukisan & Pengiraan Tiga Fasa',
    englishTitle: 'Three-Phase Drawing & Load Calculation',
    summary:
      'Penyediaan lukisan skematik Papan Suis Kecil (SSB), pengiraan beban seimbang 3-fasa, faktor kepelbagaian, dan pemilihan kabel berperisai mengikut MS IEC 60364.',
    emblemImage: '/src/assets/images/cu_drawing_emblem_1796001229315.jpg',
    workActivities: [
      {
        id: 'T3-C01-WA01',
        cuId: 'T3-C01',
        code: 'WA 01',
        title: 'Lukisan Skematik Papan Suis Kecil (SSB)',
        subtitle: 'Simbol MCCB, Pengubah Arus (CT) & palang bas R-Y-B-N',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T3-C01-WA01-Q1',
            cuId: 'T3-C01',
            waId: 'T3-C01-WA01',
            prompt:
              'Dalam lukisan skematik satu garisan (Single Line Diagram) Papan Suis Kecil 3-fasa, apakah fungsi Suis Pemilih Ammeter (Ammeter Selector Switch - ASS) yang disambung bersama Pengubah Arus (CT)?',
            diagramType: 'three_phase_supply',
            diagramLabel: 'Skematik Pengukuran Arus 3-Fasa (CT + ASS)',
            diagramHighlight: 'BUSBAR_RYBN',
            options: [
              'Membenarkan satu meter Ammeter membaca arus bagi setiap fasa R, Y, B dan kedudukan OFF secara bergilir',
              'Menukarkan voltan 415V kepada 12V DC untuk lampu kecemasan',
              'Memutuskan litar utama secara automatik apabila berlaku kilat',
              'Menyukat rintangan penebatan kabel antara fasa Merah dan Bumi',
            ],
            correctIndex: 0,
            explanation:
              'Suis Pemilih Ammeter (ASS) membolehkan satu meter Ammeter panel memaparkan bacaan arus daripada Pengubah Arus (CT) pada fasa Merah (L1), Kuning (L2), Biru (L3), atau kedudukan OFF.',
            points: 120,
          },
          {
            id: 'T3-C01-WA01-Q2',
            cuId: 'T3-C01',
            waId: 'T3-C01-WA01',
            prompt:
              'Mengapakah lukisan skematik bekalan masuk 3-fasa melabelkan Pemutus Litar Kes Teracu (MCCB) sebagai peranti pemutus utama bagi beban melebihi 100A berbanding MCB biasa?',
            diagramType: 'three_phase_supply',
            diagramLabel: 'Perbandingan Kadaran MCCB vs MCB pada SSB',
            diagramHighlight: 'MCCB_MAIN',
            options: [
              'MCCB mempunyai keupayaan pemutusan litar pintas (kA) lebih tinggi dan tetapan arus trip boleh laras untuk perlindungan 3-kutub/4-kutub',
              'MCCB tidak mempunyai mekanisme pelantikan haba atau magnetik',
              'MCB hanya boleh digunakan pada litar arus terus (DC) sahaja',
              'MCCB lebih murah dan tidak memerlukan pembumian panel',
            ],
            correctIndex: 0,
            explanation:
              'MCCB direka untuk arus beban tinggi (lazimnya 100A–1600A) dengan kapasiti pemutusan (breaking capacity) tinggi seperti 25kA–50kA serta boleh dilaras mengikut koordinasi perlindungan.',
            points: 120,
          },
          {
            id: 'T3-C01-WA01-Q3',
            cuId: 'T3-C01',
            waId: 'T3-C01-WA01',
            prompt:
              'Pada lukisan skematik Papan Suis Kecil (SSB), apakah nisbah voltan piawai yang diukur oleh Voltmeter dengan Suis Pemilih Voltmeter (VSS) antara dua fasa (L1–L2) berbanding antara fasa ke neutral (L1–N)?',
            diagramType: 'three_phase_supply',
            diagramLabel: 'Voltan Talian (VL) vs Voltan Fasa (VP) Malaysia',
            diagramHighlight: 'VOLTAGE_415_240',
            options: [
              'Talian-ke-Talian (L1–L2): ~415V (400V) · Fasa-ke-Neutral (L1–N): ~240V (230V)',
              'Talian-ke-Talian: 240V · Fasa-ke-Neutral: 415V',
              'Talian-ke-Talian: 110V · Fasa-ke-Neutral: 240V',
              'Kedua-duanya sentiasa membaca tepat 415V',
            ],
            correctIndex: 0,
            explanation:
              'Dalam sistem 3-fasa 4-dawai sambungan Bintang (Star) di Malaysia, voltan talian VL = √3 × VP; maka jika VP = 240V, VL ≈ 415V (piawaian terkini harmonisasi MS IEC: 230V/400V ±10%/+5%).',
            points: 120,
          },
          {
            id: 'T3-C01-WA01-Q4',
            cuId: 'T3-C01',
            waId: 'T3-C01-WA01',
            prompt:
              'Dalam jadual beban (Load Schedule) pada lukisan elektrik 3-fasa, apakah tujuan utama mengagihkan litar akhir 1-fasa secara sama rata merentas fasa R (L1), Y (L2) dan B (L3)?',
            diagramType: 'three_phase_supply',
            diagramLabel: 'Pengimbangan Beban Fasa L1, L2 & L3',
            diagramHighlight: 'PHASE_BALANCE',
            options: [
              'Mengurangkan arus kembali di konduktor Neutral dan mengelakkan beban lampau pada satu fasa sahaja',
              'Menghapuskan keperluan memasang suis utama dan RCCB',
              'Meningkatkan frekuensi bekalan TNB daripada 50Hz kepada 150Hz',
              'Supaya semua lampu menyala pada voltan 415V',
            ],
            correctIndex: 0,
            explanation:
              'Apabila beban L1, L2 dan L3 seimbang, arus vektor pada konduktor Neutral hampir sifar, susutan voltan berkurang, dan tiada fasa yang terpelantik awal akibat ketidakseimbangan.',
            points: 120,
          },
        ],
      },
      {
        id: 'T3-C01-WA02',
        cuId: 'T3-C01',
        code: 'WA 02',
        title: 'Pengiraan Beban & Arus Tiga Fasa',
        subtitle: 'Formula P = √3 × VL × IL × cos φ & faktor kepelbagaian',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T3-C01-WA02-Q1',
            cuId: 'T3-C01',
            waId: 'T3-C01-WA02',
            prompt:
              'Sebuah mesin pemampat udara 3-fasa mempunyai kuasa keluaran/input aktif 15 kW pada bekalan 415V dengan faktor kuasa (cos φ) = 0.85. Hitung arus talian (IL) yang ditarik oleh beban tersebut.',
            diagramType: 'cable_calculation',
            diagramLabel: 'Pengiraan Arus Talian Tiga Fasa',
            diagramHighlight: 'THREE_PHASE_CALC',
            options: [
              '≈ 24.55 A (menggunakan IL = P / (√3 × VL × cos φ))',
              '≈ 42.50 A (menggunakan I = P / VL sahaja)',
              '≈ 73.50 A (menggunakan I = P / 240V)',
              '≈ 8.15 A',
            ],
            correctIndex: 0,
            explanation:
              'IL = 15,000 / (1.732 × 415 × 0.85) = 15,000 / 610.96 ≈ 24.55 A. Sentiasa sertakan pemalar √3 (1.732) dan faktor kuasa untuk litar 3-fasa.',
            points: 130,
          },
          {
            id: 'T3-C01-WA02-Q2',
            cuId: 'T3-C01',
            waId: 'T3-C01-WA02',
            prompt:
              'Mengapakah Faktor Kepelbagaian (Diversity Factor) dibenarkan dalam pengiraan Kehendak Maksimum (Maximum Demand) bagi bangunan komersial berbilang litar?',
            diagramType: 'cable_calculation',
            diagramLabel: 'Anggaran Kehendak Maksimum & Kepelbagaian',
            diagramHighlight: 'DIVERSITY',
            options: [
              'Kerana tidak semua peralatan dan litar akhir beroperasi pada beban penuh secara serentak pada satu masa yang sama',
              'Untuk membolehkan kabel kecil digunakan pada motor yang berjalan berterusan 24 jam',
              'Supaya bil elektrik dikira separuh daripada bacaan meter sebenar',
              'Untuk menaikkan voltan bekalan daripada 415V kepada 600V',
            ],
            correctIndex: 0,
            explanation:
              'Faktor kepelbagaian mengambil kira kebarangkalian penggunaan serentak beban seperti lampu, soket dan pemanas untuk mengelakkan saiz kabel utama dan suisgear terlebih besar (oversized).',
            points: 130,
          },
          {
            id: 'T3-C01-WA02-Q3',
            cuId: 'T3-C01',
            waId: 'T3-C01-WA02',
            prompt:
              'Sebuah beban pemanas industri seimbang 3-fasa disambung secara Bintang (Star). Jika arus talian (IL) ialah 30A, berapakah nilai arus fasa (IP) yang mengalir melalui setiap elemen pemanas?',
            diagramType: 'three_phase_supply',
            diagramLabel: 'Hubungan Arus & Voltan Sambungan Star vs Delta',
            diagramHighlight: 'STAR_DELTA_REL',
            options: [
              '30 A (dalam sambungan Star, IL = IP)',
              '17.32 A (30 / √3)',
              '51.96 A (30 × √3)',
              '10 A (30 / 3)',
            ],
            correctIndex: 0,
            explanation:
              'Dalam sambungan Bintang (Star), arus talian adalah sama dengan arus fasa (IL = IP), manakala voltan talian ialah √3 × voltan fasa (VL = √3 × VP).',
            points: 130,
          },
          {
            id: 'T3-C01-WA02-Q4',
            cuId: 'T3-C01',
            waId: 'T3-C01-WA02',
            prompt:
              'Jika beban seimbang yang sama disambung semula secara Delta (Δ) pada bekalan 415V dan arus fasa (IP) pada setiap belitan ialah 20A, berapakah arus talian (IL) pada kabel bekalan?',
            diagramType: 'three_phase_supply',
            diagramLabel: 'Hubungan Arus Sambungan Delta (IL = √3 × IP)',
            diagramHighlight: 'STAR_DELTA_REL',
            options: [
              '≈ 34.64 A (kerana dalam Delta, IL = √3 × IP)',
              '20 A (sama seperti arus fasa)',
              '11.55 A (20 / √3)',
              '60 A (20 × 3)',
            ],
            correctIndex: 0,
            explanation:
              'Dalam sambungan Delta, voltan talian sama dengan voltan fasa (VL = VP = 415V), manakala arus talian ialah IL = √3 × IP = 1.732 × 20 = 34.64 A.',
            points: 130,
          },
        ],
      },
      {
        id: 'T3-C01-WA03',
        cuId: 'T3-C01',
        code: 'WA 03',
        title: 'Pemilihan Kabel Berperisai & Susutan Voltan',
        subtitle: 'Kabel PVC/SWA/PVC, jadual keupayaan arus & had 4% 3-fasa',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T3-C01-WA03-Q1',
            cuId: 'T3-C01',
            waId: 'T3-C01-WA03',
            prompt:
              'Mengapakah kabel jenis PVC/SWA/PVC (Steel Wire Armoured) dipilih untuk laluan sub-main bawah tanah atau kawasan mekanikal kilang?',
            diagramType: 'three_phase_supply',
            diagramLabel: 'Binaan Kabel Berperisai 4-Teras PVC/SWA/PVC',
            diagramHighlight: 'SWA_CABLE',
            options: [
              'Dawai perisai keluli (SWA) memberikan perlindungan mekanikal terhadap hentakan serta boleh bertindak sebagai konduktor pelindung litar (CPC) apabila ditamatkan dengan gland yang betul',
              'Kerana kabel SWA tidak mengandungi sebarang penebat PVC',
              'Supaya kabel boleh dipasang tanpa pemutus litar MCCB',
              'Untuk menggandakan voltan bekalan dari 415V kepada 830V',
            ],
            correctIndex: 0,
            explanation:
              'Lapisan dawai keluli bergalvani (SWA) melindungi teras kuprum daripada kerosakan fizikal/himpitan tanah dan bersambung ke bumi melalui brass cable gland dan earth tag.',
            points: 130,
          },
          {
            id: 'T3-C01-WA03-Q2',
            cuId: 'T3-C01',
            waId: 'T3-C01-WA03',
            prompt:
              'Mengikut MS IEC 60364, berapakah had susutan voltan maksimum yang dibenarkan bagi litar pencahayaan dan litar kuasa lain (termasuk 3-fasa 415V) dari punca bekalan pengguna?',
            diagramType: 'cable_calculation',
            diagramLabel: 'Pengiraan Susutan Voltan 3-Fasa (Vd = √3 × I × L × mV/A/m)',
            diagramHighlight: 'VOLT_DROP_3P',
            options: [
              'Pencahayaan: ≤ 3% (12.45V @ 415V) · Kuasa lain: ≤ 5% (atau ≤ 4% mengikut amalan piawai ST/IEE)',
              'Pencahayaan: ≤ 15% · Kuasa lain: ≤ 25%',
              'Semua litar dibenarkan susutan sehingga 100V',
              'Susutan voltan tidak perlu dikira untuk sistem 3-fasa',
            ],
            correctIndex: 0,
            explanation:
              'Piawaian MS IEC 60364 menetapkan had 3% untuk pencahayaan dan 5% untuk kegunaan lain (peraturan klasik IEE menggunakan 4% untuk keseluruhan litar dari punca).',
            points: 130,
          },
          {
            id: 'T3-C01-WA03-Q3',
            cuId: 'T3-C01',
            waId: 'T3-C01-WA03',
            prompt:
              'Apakah kesan faktor pembetulan berkumpulan (Grouping Factor, Cg) apabila 4 litar kabel 3-fasa dipasang bersebelahan di dalam sesalur logam (trunking) yang sama?',
            diagramType: 'cable_calculation',
            diagramLabel: 'Faktor Pembetulan Suhu (Ca) & Berkumpulan (Cg)',
            diagramHighlight: 'DERATING',
            options: [
              'Keupayaan membawa arus berkesan kabel (Iz) berkurang akibat pelesapan haba bersama, memerlukan saiz keratan rentas kabel lebih besar',
              'Keupayaan membawa arus kabel bertambah dua kali ganda',
              'Kabel tidak lagi memerlukan penebatan luar PVC',
              'Susutan voltan menjadi sifar secara automatik',
            ],
            correctIndex: 0,
            explanation:
              'Kabel yang dikumpulkan menghasilkan haba kumulatif. Nilai Iz = It × Ca × Cg; kerana Cg < 1.0, saiz kabel perlu dinaikkan supaya penebat tidak rosak akibat lampau panas.',
            points: 130,
          },
          {
            id: 'T3-C01-WA03-Q4',
            cuId: 'T3-C01',
            waId: 'T3-C01-WA03',
            prompt:
              'Sebuah litar sub-main 3-fasa menggunakan kabel 16 mm² 4-teras sepanjang 50m dengan arus 45A dan nilai jadual susutan voltan (mV/A/m) 3-fasa ialah 2.4 mV/A/m. Hitung susutan voltan (Vd).',
            diagramType: 'cable_calculation',
            diagramLabel: 'Pengiraan Susutan Voltan Tepat',
            diagramHighlight: 'VOLT_DROP_3P',
            options: [
              '5.40 V (Vd = 2.4 × 45 × 50 / 1000 = 5.4V, iaitu 1.3% daripada 415V — Lulus)',
              '54.0 V (13% — Gagal)',
              '0.54 V',
              '22.5 V',
            ],
            correctIndex: 0,
            explanation:
              'Nilai mV/A/m dalam jadual kabel 3-fasa telah mengambil kira faktor √3 (3-phase balanced); maka Vd = (2.4 × 45 × 50) / 1000 = 5.4 V (≈ 1.3%, jauh di bawah had 4%/5%).',
            points: 140,
          },
        ],
      },
    ],
  },
  {
    id: 'T3-C02',
    levelId: 'T3',
    code: 'CU 02',
    nossCode: 'F432-005-3:2019-C02',
    title: 'Pendawaian & Papan Agihan Tiga Fasa',
    englishTitle: 'Three-Phase Wiring & DB Installation',
    summary:
      'Pemasangan sistem sesalur logam, dulang kabel, papan agihan 3-fasa, pembahagian fasa R-Y-B, penamatan gland kabel SWA dan sistem pembumian komersial.',
    emblemImage: '/src/assets/images/cu_wiring_emblem_1796001230165.jpg',
    workActivities: [
      {
        id: 'T3-C02-WA01',
        cuId: 'T3-C02',
        code: 'WA 01',
        title: 'Pemasangan Sesalur Logam & Dulang Kabel',
        subtitle: 'Trunking GI, Cable Tray, ikatan bumi & faktor ruang 45%',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T3-C02-WA01-Q1',
            cuId: 'T3-C02',
            waId: 'T3-C02-WA01',
            prompt:
              'Apabila menyambung dua bahagian sesalur logam bergalvani (GI Trunking) menggunakan penyambung logam (coupler), mengapakah jalur penyambung kuprum (Copper Earth Strap / Link) perlu dipasang merentasi sambungan tersebut?',
            diagramType: 'three_phase_supply',
            diagramLabel: 'Keterusan Pembumian Sesalur Logam (GI Trunking)',
            diagramHighlight: 'EARTH_BOND',
            options: [
              'Untuk menjamin keterusan elektrik pembumian (Earth Continuity) yang rendah rintangan sekiranya cat atau skru sambungan berkarat/longgar',
              'Untuk mengalirkan arus neutral beban lampu ke siling',
              'Supaya sesalur boleh digunakan sebagai rel bas 415V',
              'Hanya untuk tujuan hiasan luaran bangunan',
            ],
            correctIndex: 0,
            explanation:
              'Sesalur logam ialah bahagian pengalir terdedah. Penyambung tembaga merentasi setiap cantuman memastikan laluan arus rosak bumi kekal berterusan dan tidak terputus.',
            points: 120,
          },
          {
            id: 'T3-C02-WA01-Q2',
            cuId: 'T3-C02',
            waId: 'T3-C02-WA01',
            prompt:
              'Berapakah faktor ruang maksimum (Space Factor) yang dibenarkan bagi kabel-kabel di dalam sesalur logam (trunking) supaya pengudaraan haba dan penarikan kabel selamat?',
            diagramType: 'cable_calculation',
            diagramLabel: 'Faktor Ruang Kabel dalam Sesalur Logam',
            diagramHighlight: 'SPACE_FACTOR',
            options: [
              '45% daripada luas keratan rentas dalaman sesalur (55% ruang udara)',
              '90% penuh padat dengan kabel',
              '10% sahaja',
              '75% jika menggunakan kabel hijau',
            ],
            correctIndex: 0,
            explanation:
              'Peraturan MS IEC / IEE mengehadkan jumlah keratan rentas keseluruhan kabel (termasuk penebat) kepada maksimum 45% daripada luas dalaman sesalur bagi mengelakkan haba terperangkap.',
            points: 120,
          },
          {
            id: 'T3-C02-WA01-Q3',
            cuId: 'T3-C02',
            waId: 'T3-C02-WA01',
            prompt:
              'Apakah langkah keselamatan mekanikal yang wajib dilakukan apabila kabel PVC melintasi lubang tebukan pada kepingan besi papan agihan atau sesalur?',
            diagramType: 'three_phase_supply',
            diagramLabel: 'Perlindungan Tepi Tajam pada Logam',
            diagramHighlight: 'GROMMET',
            options: [
              'Memasang sesendal getah (Rubber Grommet) atau bush pelindung untuk mengelakkan tepi logam tajam menghiris penebat kabel',
              'Membungkus kabel dengan kertas surat khabar',
              'Mengetuk logam dengan tukul tanpa sesendal',
              'Menyapu minyak pelincir pada penebat PVC',
            ],
            correctIndex: 0,
            explanation:
              'Tepi kepingan keluli yang tajam boleh memotong penebat PVC akibat getaran dan menyebabkan litar pintas ke badan logam; rubber grommet atau brass bush adalah wajib.',
            points: 120,
          },
          {
            id: 'T3-C02-WA01-Q4',
            cuId: 'T3-C02',
            waId: 'T3-C02-WA01',
            prompt:
              'Apabila memasang dulang kabel (Cable Tray) yang menembusi dinding pemisah api (fire barrier wall) antara dua bilik suis, apakah tindakan tambahan yang diwajibkan?',
            diagramType: 'layout_plan',
            diagramLabel: 'Pengedap Penghalang Api (Fire Stopping)',
            diagramHighlight: 'FIRE_STOP',
            options: [
              'Menutup ruang bukaan dinding sekeliling dulang kabel dengan bahan pengedap kalis api (Fire-rated sealant / fire barrier pillow)',
              'Membiarkan lubang terbuka luas untuk aliran udara',
              'Memotong dulang kabel sehingga putus di tengah dinding',
              'Mengisi bukaan dengan buih sabun',
            ],
            correctIndex: 0,
            explanation:
              'Bukaaan penembusan kabel mesti dimeterai dengan sistem penghadang api bertauliah bagi menghalang api dan asap merebak antara zon bangunan sekiranya berlaku kebakaran.',
            points: 130,
          },
        ],
      },
      {
        id: 'T3-C02-WA02',
        cuId: 'T3-C02',
        code: 'WA 02',
        title: 'Pemasangan Papan Agihan (DB) Tiga Fasa',
        subtitle: 'Kod warna harmoni L1-L2-L3, pengasing 4-kutub & gland SWA',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T3-C02-WA02-Q1',
            cuId: 'T3-C02',
            waId: 'T3-C02-WA02',
            prompt:
              'Mengikut piawaian kod warna harmoni MS IEC 60446 (yang menggantikan kod lama Merah-Kuning-Biru) bagi sistem 3-fasa 4-dawai di Malaysia, apakah warna kabel bagi L1, L2, L3, Neutral dan Bumi?',
            diagramType: 'cable_colors',
            diagramLabel: 'Kod Warna Kabel 3-Fasa Harmoni vs Lama',
            diagramHighlight: 'THREE_PHASE_COLORS',
            options: [
              'L1: Coklat · L2: Hitam · L3: Kelabu · N: Biru · E: Hijau-Kuning',
              'L1: Biru · L2: Hijau · L3: Putih · N: Coklat · E: Hitam',
              'L1: Merah · L2: Biru · L3: Hijau · N: Kuning · E: Kelabu',
              'Semua fasa menggunakan warna Biru dan Neutral menggunakan Merah',
            ],
            correctIndex: 0,
            explanation:
              'Kod warna harmoni MS IEC ialah Coklat (L1), Hitam (L2), Kelabu (L3), Biru (Neutral), dan Hijau-Kuning (Bumi). Nota: Pemasangan lama menggunakan Merah-Kuning-Biru dan Hitam untuk Neutral.',
            points: 130,
          },
          {
            id: 'T3-C02-WA02-Q2',
            cuId: 'T3-C02',
            waId: 'T3-C02-WA02',
            prompt:
              'Apabila menggabungkan litar daripada pemasangan kod warna lama (R-Y-B-Hitam) dengan sambungan baharu kod warna harmoni (Coklat-Hitam-Kelabu-Biru), apakah tindakan wajib pada kotak simpang atau DB?',
            diagramType: 'cable_colors',
            diagramLabel: 'Penandaan Antara Muka Kod Warna Lama & Baharu',
            diagramHighlight: 'INTERFACE_LABEL',
            options: [
              'Memasang label amaran kekal pada DB serta menandakan pengalir dengan sarung/gelang penanda fasa (L1, L2, L3, N) yang jelas di tempat sambungan',
              'Menanggalkan kabel Neutral supaya tidak keliru antara Hitam lama dan Hitam L2',
              'Mengecat keseluruhan DB dengan warna merah sahaja',
              'Tiada sebarang tanda diperlukan kerana semua warna sama',
            ],
            correctIndex: 0,
            explanation:
              'Warna Hitam adalah Neutral dalam sistem lama tetapi L2 dalam sistem harmoni! Oleh itu label amaran dua sistem warna dan penandaan terminal L1/L2/L3/N di muka sambungan adalah wajib.',
            points: 130,
          },
          {
            id: 'T3-C02-WA02-Q3',
            cuId: 'T3-C02',
            waId: 'T3-C02-WA02',
            prompt:
              'Pada papan agihan 3-fasa, mengapakah pemutus litar 3-kutub (TP MCB) untuk litar motor tidak digalakkan diganti dengan tiga buah MCB 1-kutub (SP MCB) yang berasingan?',
            diagramType: 'db_board',
            diagramLabel: 'Pemutus Litar 3-Kutub Bersepadu vs 1-Kutub',
            diagramHighlight: 'TP_MCB',
            options: [
              'Jika satu fasa terpelantik, MCB berasingan menyebabkan keadaan "Single-Phasing" (2 fasa masih hidup) yang membakar belitan motor 3-fasa',
              'Tiga MCB 1-kutub tidak muat pada rel DIN',
              'MCB 3-kutub mempunyai wayar neutral yang lebih panjang',
              'MCB 1-kutub hanya berfungsi untuk arus terus',
            ],
            correctIndex: 0,
            explanation:
              'Pemutus litar 3-kutub mempunyai palang penyambung dalaman (common trip) supaya kesemua tiga fasa terputus serentak apabila satu fasa mengalami lebihan arus atau pintas.',
            points: 130,
          },
          {
            id: 'T3-C02-WA02-Q4',
            cuId: 'T3-C02',
            waId: 'T3-C02-WA02',
            prompt:
              'Semasa menamatkan kabel PVC/SWA/PVC ke dalam kotak suis keluli menggunakan Brass Cable Gland jenis CW/BW, apakah fungsi gelang bumi (Banjo / Earth Tag) pada gland tersebut?',
            diagramType: 'three_phase_supply',
            diagramLabel: 'Penamatan Gland Kabel SWA & Banjo Earth Tag',
            diagramHighlight: 'SWA_CABLE',
            options: [
              'Menyambungkan perisai dawai keluli (SWA) secara elektrik yang kukuh ke bar bumi utama atau selongsong logam panel',
              'Mengikat kabel kuprum Fasa L1 terus ke badan keluli panel',
              'Melindungi skru gland daripada terkena cat merah',
              'Berfungsi sebagai fius 13A terbina dalam',
            ],
            correctIndex: 0,
            explanation:
              'Earth tag (banjo) diapit oleh nat pengunci gland dan disambung dengan kabel kuprum ke bar bumi supaya perisai keluli (SWA) dibumikan dengan selamat dan berkesan.',
            points: 130,
          },
        ],
      },
      {
        id: 'T3-C02-WA03',
        cuId: 'T3-C02',
        code: 'WA 03',
        title: 'Sistem Pembumian & Perlindungan Kilat',
        subtitle: 'Elektrod bumi tembaga, ujian rintangan bumi & Zs',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T3-C02-WA03-Q1',
            cuId: 'T3-C02',
            waId: 'T3-C02-WA03',
            prompt:
              'Bagaimanakah susunan pancang ujian (Test Spikes E, P, C) semasa menjalankan Ujian Rintangan Elektrod Bumi menggunakan Earth Resistance Tester kaedah Fall-of-Potential (3-Punca)?',
            diagramType: 'megger_test',
            diagramLabel: 'Ujian Rintangan Elektrod Bumi (Kaedah E-P-C)',
            diagramHighlight: 'EARTH_TESTER',
            options: [
              'Elektrod Bumi diuji (E) diputuskan daripada DB; pancang arus (C) ditanam jauh (cth. 20–40m) dan pancang voltan (P) pada 62% jarak E–C',
              'Semua wayar E, P, dan C disambung pada skru yang sama di papan agihan',
              'Pancang P ditanam lebih jauh daripada pancang C dan bekalan 415V dibiarkan ON',
              'Menggunakan Clamp Meter arus pada paip air plastik',
            ],
            correctIndex: 0,
            explanation:
              'Memutuskan sambungan pembumian utama memastikan bacaan tulen elektrod diuji sahaja; peraturan 62% (P pada 62% jarak E–C) menempatkan kuar voltan di zon rintangan rata.',
            points: 140,
          },
          {
            id: 'T3-C02-WA03-Q2',
            cuId: 'T3-C02',
            waId: 'T3-C02-WA03',
            prompt:
              'Jika rintangan elektrod bumi yang diukur terlalu tinggi (contohnya 18 Ω bagi premis komersial sistem TT), apakah kaedah kejuruteraan yang berkesan untuk menurunkannya?',
            diagramType: 'three_phase_supply',
            diagramLabel: 'Kaedah Menurunkan Rintangan Elektrod Bumi (Ra)',
            diagramHighlight: 'EARTH_ROD',
            options: [
              'Menambah rod kuprum lebih dalam atau memasang berbilang rod bumi secara selari pada jarak ≥ panjang rod serta menggunakan bahan penambah baik tanah (bentonite/marconite)',
              'Menuang minyak diesel ke dalam lubang pemeriksaan bumi',
              'Memutuskan wayar bumi hijau daripada semua soket',
              'Menukarkan rod tembaga kepada paip PVC',
            ],
            correctIndex: 0,
            explanation:
              'Rod tambahan yang disambung secara selari (pada jarak minimum sama dengan kedalaman rod supaya zon rintangan tidak bertindih) atau tanah konduktif merendahkan nilai Ra dengan berkesan.',
            points: 140,
          },
          {
            id: 'T3-C02-WA03-Q3',
            cuId: 'T3-C02',
            waId: 'T3-C02-WA03',
            prompt:
              'Apakah fungsi utama Pengikat Ekuipotensi Utama (Main Equipotential Bonding) yang menyambungkan paip air logam, paip gas dan rangka keluli bangunan ke Terminal Pembumian Utama (MET)?',
            diagramType: 'three_phase_supply',
            diagramLabel: 'Ikatan Ekuipotensi Utama (Main Bonding)',
            diagramHighlight: 'EARTH_BOND',
            options: [
              'Menyamakan keupayaan voltan antara semua bahagian pengalir luaran semasa kerosakan bumi bagi mencegah voltan sentuh berbahaya',
              'Mengalirkan arus beban penyaman udara melalui paip air',
              'Menggantikan keperluan memasang RCCB dan MCB',
              'Mencegah paip air daripada berkarat secara kimia',
            ],
            correctIndex: 0,
            explanation:
              'Ikatan ekuipotensi memastikan tiada perbezaan keupayaan (voltan sentuh) berbahaya wujud apabila seseorang menyentuh serentak selongsong peralatan rosak dan paip logam bangunan.',
            points: 140,
          },
          {
            id: 'T3-C02-WA03-Q4',
            cuId: 'T3-C02',
            waId: 'T3-C02-WA03',
            prompt:
              'Dalam sistem perlindungan kilat mengikut MS IEC 62305, mengapa sistem pembumian penangkap kilat (Lightning Protection System) mesti diikat ke terminal bumi utama bangunan di paras bumi?',
            diagramType: 'loto_safety',
            diagramLabel: 'Koordinasi Pembumian Kilat & Sistem Elektrik',
            diagramHighlight: 'LIGHTNING_BOND',
            options: [
              'Untuk mengelakkan perbezaan keupayaan melampau (kilatan sisi / side-flash) antara struktur kilat dengan pendawaian elektrik bangunan semasa sambaran kilat',
              'Supaya arus kilat mengalir melalui mentol lampu bilik',
              'Untuk mengecas bateri kereta secara percuma',
              'Untuk meningkatkan bacaan rintangan bumi melebihi 100 Ω',
            ],
            correctIndex: 0,
            explanation:
              'Tanpa ikatan ekuipotensi pada paras bumi (dan SPD di papan agihan), lonjakan voltan kilat akan menyebabkan perbezaan keupayaan ribuan volt yang merosakkan peralatan dan membahayakan penghuni.',
            points: 140,
          },
        ],
      },
    ],
  },
  {
    id: 'T3-C03',
    levelId: 'T3',
    code: 'CU 03',
    nossCode: 'F432-005-3:2019-C03',
    title: 'Pengujian & Penyelenggaraan Tiga Fasa',
    englishTitle: 'Three-Phase Testing & Maintenance',
    summary:
      'Ujian urutan fasa, ujian penebatan 1000V DC antara fasa, pengukuran imbangan arus/voltan 415V, kesan neutral terputus dan penyelenggaraan LOTO 3-fasa.',
    emblemImage: '/src/assets/images/cu_maintenance_emblem_1796001230634.jpg',
    workActivities: [
      {
        id: 'T3-C03-WA01',
        cuId: 'T3-C03',
        code: 'WA 01',
        title: 'Ujian Urutan Fasa & Penebatan 1000V DC',
        subtitle: 'Phase Rotation Meter (L1-L2-L3) & Megger antara fasa',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T3-C03-WA01-Q1',
            cuId: 'T3-C03',
            waId: 'T3-C03-WA01',
            prompt:
              'Mengapakah Ujian Urutan Fasa (Phase Sequence Test) wajib dilakukan pada bekalan masuk 3-fasa sebelum menyambungkan pam, pemampat atau lif bermotor 3-fasa?',
            diagramType: 'three_phase_supply',
            diagramLabel: 'Penguji Urutan Fasa (Phase Rotation Tester)',
            diagramHighlight: 'PHASE_SEQ',
            options: [
              'Untuk memastikan urutan fasa mengikut arah jam yang betul (L1→L2→L3 / R→Y→B) supaya motor dan pam tidak berputar terbalik yang boleh merosakkan peralatan mekanikal',
              'Untuk mengira jumlah bil elektrik bulanan kilang',
              'Untuk menukarkan arus ulang-alik kepada arus terus',
              'Untuk melaraskan frekuensi bekalan kepada 60Hz',
            ],
            correctIndex: 0,
            explanation:
              'Urutan fasa songsang menyebabkan kesemua motor 3-fasa berputar ke arah bertentangan, yang berisiko merosakkan pam empar, pemampat skru atau sistem keselamatan mekanikal.',
            points: 130,
          },
          {
            id: 'T3-C03-WA01-Q2',
            cuId: 'T3-C03',
            waId: 'T3-C03-WA01',
            prompt:
              'Bagi litar 3-fasa 415V (voltan antara fasa > 250V hingga 500V), berapakah voltan ujian penguji penebatan (Megger) dan nilai rintangan penebatan minimum mengikut MS IEC 60364?',
            diagramType: 'megger_test',
            diagramLabel: 'Ujian Rintangan Penebatan 3-Fasa (L1-L2-L3-N-E)',
            diagramHighlight: 'MEGGER_3P',
            options: [
              'Voltan ujian: 500V DC (atau 1000V DC untuk kelengkapan 500V–1000V) · Nilai minimum lulus: ≥ 1.0 MΩ bagi setiap kombinasi Fasa-Fasa, Fasa-N & Fasa-Bumi',
              'Voltan ujian: 12V DC · Nilai minimum: 0.05 Ω',
              'Voltan ujian: 500V DC · Nilai minimum: 0.1 MΩ',
              'Hanya perlu diuji antara Fasa L1 dan Neutral sahaja',
            ],
            correctIndex: 0,
            explanation:
              'Menurut Jadual 61A MS IEC 60364, litar SELV/PELV diuji pada 250V (≥0.5 MΩ), litar sehingga 500V (termasuk 230/400V & 240/415V) diuji pada 500V DC (≥1.0 MΩ), dan >500V–1000V pada 1000V DC.',
            points: 130,
          },
          {
            id: 'T3-C03-WA01-Q3',
            cuId: 'T3-C03',
            waId: 'T3-C03-WA01',
            prompt:
              'Sebelum menekan butang "TEST" 500V/1000V DC pada Megger di papan agihan 3-fasa yang mempunyai pemacu VFD, PLC atau Peranti Perlindungan Lonjakan (SPD), apakah langkah persediaan wajib?',
            diagramType: 'megger_test',
            diagramLabel: 'Langkah Perlindungan Elektronik Semasa Ujian Megger',
            diagramHighlight: 'ISOLATE_ELECTRONICS',
            options: [
              'Memutuskan sambungan atau mengasingkan beban elektronik sensitif (VFD, PLC, SPD, pengatur APFC) supaya tidak rosak disambar voltan tinggi DC ujian',
              'Membiarkan semua PLC dan VFD dalam keadaan ON supaya bacaan lebih tinggi',
              'Menyambung fasa L1 dan L2 bersama-sama semasa bekalan TNB hidup',
              'Merendam probe Megger ke dalam air sebelum menguji',
            ],
            correctIndex: 0,
            explanation:
              'Voltan ujian 500V–1000V DC boleh merosakkan komponen semikonduktor dalam VFD, PLC dan memberi bacaan rintangan rendah palsu melalui MOV dalam SPD.',
            points: 130,
          },
          {
            id: 'T3-C03-WA01-Q4',
            cuId: 'T3-C03',
            waId: 'T3-C03-WA01',
            prompt:
              'Berapakah jumlah gabungan pasangan ujian rintangan penebatan penuh yang mesti direkodkan bagi kabel sub-main 3-fasa 4-teras + bumi (L1, L2, L3, N, E)?',
            diagramType: 'three_phase_supply',
            diagramLabel: '10 Kombinasi Penuh Ujian Penebatan 5-Konduktor',
            diagramHighlight: 'COMBINATIONS_10',
            options: [
              '10 kombinasi: (L1-L2, L1-L3, L2-L3, L1-N, L2-N, L3-N, L1-E, L2-E, L3-E, N-E)',
              '3 kombinasi sahaja (L1-E, L2-E, L3-E)',
              '2 kombinasi (L1-N dan N-E)',
              '1 kombinasi sahaja antara besi sesalur dan dinding',
            ],
            correctIndex: 0,
            explanation:
              'Untuk 5 konduktor berasingan (L1, L2, L3, N, E), formula C(5,2) = 10 kombinasi penuh wajib diuji bagi mengesan kebocoran antara fasa mahupun ke bumi.',
            points: 140,
          },
        ],
      },
      {
        id: 'T3-C03-WA02',
        cuId: 'T3-C03',
        code: 'WA 02',
        title: 'Pengukuran Imbangan Beban & Diagnosa Neutral',
        subtitle: 'Clamp meter 3-fasa, ketidakseimbangan & bahaya Open Neutral',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T3-C03-WA02-Q1',
            cuId: 'T3-C03',
            waId: 'T3-C03-WA02',
            prompt:
              'Semasa menyemak papan agihan 3-fasa dengan Clamp Meter, anda mendapati L1 = 82A, L2 = 18A, L3 = 20A, dan konduktor Neutral membaca arus tinggi ~63A. Apakah masalah utama yang berlaku?',
            diagramType: 'clamp_meter',
            diagramLabel: 'Ketidakseimbangan Beban Fasa Tinggi',
            diagramHighlight: 'UNBALANCED_LOAD',
            options: [
              'Ketidakseimbangan beban yang ketara pada fasa L1 menyebabkan arus pulangan tinggi mengalir melalui konduktor Neutral',
              'Fasa L2 dan L3 mempunyai kuasa berlebihan yang baik',
              'Clamp meter rosak kerana arus neutral sepatutnya sentiasa 1000A',
              'Voltan TNB telah bertukar menjadi arus terus',
            ],
            correctIndex: 0,
            explanation:
              'Dalam sistem 3-fasa 4-dawai, arus tidak seimbang antara fasa akan mengalir kembali melalui konduktor Neutral. Litar 1-fasa perlu diagih semula dari L1 ke L2/L3 supaya lebih seimbang.',
            points: 130,
          },
          {
            id: 'T3-C03-WA02-Q2',
            cuId: 'T3-C03',
            waId: 'T3-C03-WA02',
            prompt:
              'Apakah kesan paling berbahaya kepada peralatan 1-fasa di dalam bangunan 3-fasa sekiranya sambungan Neutral utama di papan suis terputus atau longgar (Floating / Open Neutral) ketika beban tidak seimbang?',
            diagramType: 'fault_diagnosis',
            diagramLabel: 'Kerosakan Neutral Terapung (Floating Neutral)',
            diagramHighlight: 'OPEN_NEUTRAL',
            options: [
              'Voltan pada fasa berbeban ringan akan melonjak tinggi menghampiri 300V–400V dan membakar peralatan elektrik, manakala fasa berbeban berat mengalami voltan rendah',
              'Semua lampu akan mati dengan selamat tanpa sebarang kerosakan alat',
              'Voltan semua fasa menjadi stabil tepat pada 240V',
              'Motor 3-fasa berputar dua kali lebih laju tanpa bunyi',
            ],
            correctIndex: 0,
            explanation:
              'Apabila Neutral utama terbuka, beban 1-fasa pada fasa berbeza membentuk pembahagi voltan bersiri merentasi bekalan 415V; fasa berbeban ringan menerima voltan lampau yang merosakkan alatan.',
            points: 140,
          },
          {
            id: 'T3-C03-WA02-Q3',
            cuId: 'T3-C03',
            waId: 'T3-C03-WA02',
            prompt:
              'Apakah bacaan voltan yang dijangkakan jika anda menggunakan multimeter digital (DMM) untuk mengukur L1–E, L2–E, L3–E dan N–E pada papan agihan 3-fasa yang sihat (sistem TN/TT)?',
            diagramType: 'three_phase_supply',
            diagramLabel: 'Semakan Profil Voltan Sihat (L-L, L-N, N-E)',
            diagramHighlight: 'VOLTAGE_415_240',
            options: [
              'L1–E ≈ L2–E ≈ L3–E ≈ 230–240V, dan N–E menghampiri 0V (< 2–5V)',
              'L1–E = 415V dan N–E = 240V',
              'Semua bacaan L1–E, L2–E, L3–E ialah 0V',
              'N–E mesti melebihi 120V AC',
            ],
            correctIndex: 0,
            explanation:
              'Oleh sebab Neutral dibumikan di pencawang (atau dihubungkan ke bumi sistem), bacaan N–E yang normal hampir 0V, manakala setiap fasa ke bumi sepadan dengan voltan fasa (~240V).',
            points: 130,
          },
          {
            id: 'T3-C03-WA02-Q4',
            cuId: 'T3-C03',
            waId: 'T3-C03-WA02',
            prompt:
              'Apabila Clamp Meter dikepit merangkumi kesemua 4 kabel sekaligus (L1 + L2 + L3 + N) bagi kabel sub-main 3-fasa, apakah yang sebenarnya diukur oleh meter tersebut?',
            diagramType: 'clamp_meter',
            diagramLabel: 'Pengukuran Arus Bocor Baki (Residual Leakage)',
            diagramHighlight: 'LEAKAGE_CLAMP',
            options: [
              'Arus bocor ke bumi (Earth Leakage Current); jika tiada kebocoran, hasil tambah vektor kesemua 4 konduktor ialah ≈ 0 A',
              'Jumlah kuasa kVA keseluruhan bangunan',
              'Arus fasa L1 sahaja',
              'Voltan talian 415V',
            ],
            correctIndex: 0,
            explanation:
              'Mengikut Hukum Kirchhoff, jumlah vektor arus pergi dan balik melalui L1+L2+L3+N ialah sifar kecuali terdapat arus bocor ke bumi. Teknik ini digunakan dengan Leakage Clamp Meter untuk mengesan kebocoran!',
            points: 140,
          },
        ],
      },
      {
        id: 'T3-C03-WA03',
        cuId: 'T3-C03',
        code: 'WA 03',
        title: 'Penyelenggaraan Papan Suis Kecil & LOTO 3-Fasa',
        subtitle: 'Servis palang bas, tork sambungan & pemeriksaan termografi',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T3-C03-WA03-Q1',
            cuId: 'T3-C03',
            waId: 'T3-C03-WA03',
            prompt:
              'Semasa prosedur ujian pengasingan selamat (Prove–Test–Prove) pada litar 3-fasa 415V selepas pengasing utama dikunci LOTO, berapakah kombinasi voltan yang wajib diuji dengan penguji voltan bertauliah (GS38) untuk mengesahkan 0V?',
            diagramType: 'loto_safety',
            diagramLabel: 'Semakan Mati (Dead Testing) 10 Pasangan pada 3-Fasa',
            diagramHighlight: 'DEAD_TEST_3P',
            options: [
              'Kesemua 10 kombinasi antara L1, L2, L3, N dan E (L1-L2, L1-L3, L2-L3, setiap fasa ke N, setiap fasa ke E, dan N-E)',
              'Hanya antara L1 dan N sahaja',
              'Cukup sekadar melihat lampu penunjuk pintu panel padam',
              'Menggunakan pena penguji neon satu kutub sahaja',
            ],
            correctIndex: 0,
            explanation:
              'Lampu penunjuk boleh terbakar atau satu kutub suis boleh tersekat tertutup (welded contact). Menguji kesemua 10 pasangan antara fasa, neutral dan bumi menjamin litar benar-benar mati.',
            points: 140,
          },
          {
            id: 'T3-C03-WA03-Q2',
            cuId: 'T3-C03',
            waId: 'T3-C03-WA03',
            prompt:
              'Semasa penyelenggaraan pencegahan Papan Suis Kecil, alat apakah digunakan untuk mengetatkan semula bolt palang bas kuprum (busbar) dan terminal MCCB mengikut spesifikasi pengeluar?',
            diagramType: 'three_phase_supply',
            diagramLabel: 'Penyelenggaraan Tork Sambungan Palang Bas',
            diagramHighlight: 'TORQUE_WRENCH',
            options: [
              'Perengkuh Tork Berpenebat (Insulated Torque Wrench) diikuti penandaan garisan cat tork (Torque Seal)',
              'Sepana paip tanpa mengukur tork',
              'Playar gabung biasa dengan mengetuk tukul',
              'Pemutar skru ujian kecil',
            ],
            correctIndex: 0,
            explanation:
              'Sambungan yang terlalu longgar menghasilkan rintangan tinggi & hotspot, manakala terlebih ketat merosakkan bebenang/penebat. Torque wrench + tanda cat memastikan tork tepat dan mudah diperiksa secara visual.',
            points: 130,
          },
          {
            id: 'T3-C03-WA03-Q3',
            cuId: 'T3-C03',
            waId: 'T3-C03-WA03',
            prompt:
              'Kamera termografi inframerah mengesan satu daripada tiga fasa (Fasa L2) pada terminal keluar MCCB 100A bersuhu 94°C sedangkan L1 dan L3 sekitar 41°C pada arus beban sama. Apakah punca paling berkemungkinan?',
            diagramType: 'db_board',
            diagramLabel: 'Diagnosa Hotspot Fasa Tunggal pada MCCB',
            diagramHighlight: 'LOOSE_HOTSPOT',
            options: [
              'Sentuhan lug kabel atau skru terminal pada fasa L2 longgar/teroksida ataupun sesentuh dalaman kutub L2 MCCB telah haus',
              'Kabel L2 berwarna hitam menyebabkan ia menyerap cahaya bilik',
              'Fasa L2 membekalkan frekuensi 100Hz',
              'Suhu 94°C adalah normal untuk semua terminal kuprum',
            ],
            correctIndex: 0,
            explanation:
              'Perbezaan suhu ketara (ΔT > 15–30°C) antara fasa yang membawa arus hampir sama menandakan rintangan sentuhan tinggi pada lug, skru longgar atau sesentuh kutub MCCB rosak.',
            points: 140,
          },
          {
            id: 'T3-C03-WA03-Q4',
            cuId: 'T3-C03',
            waId: 'T3-C03-WA03',
            prompt:
              'Mengapakah skru pengunci pintu papan agihan dan sesendal penutup lubang kosong (blanking plates) pada slot MCB yang tidak digunakan wajib dipasang semula selepas penyelenggaraan?',
            diagramType: 'db_board',
            diagramLabel: 'Integriti Penutup & Penarafan IP Papan Suis',
            diagramHighlight: 'MAIN_TO_MCB',
            options: [
              'Menghalang sentuhan langsung jari ke palang bas hidup 415V, mencegah kemasukan serangga/habuk (IP rating), serta menahan percikan arka',
              'Supaya orang luar tidak melihat jenama MCB yang digunakan',
              'Untuk menyejukkan bilik suis dengan menakung udara',
              'Tiada kaitan dengan keselamatan elektrik',
            ],
            correctIndex: 0,
            explanation:
              'Lubang terbuka pada penutup DB mendedahkan bahagian hidup 415V (melanggar tahap perlindungan IP2X/IP4X) dan membolehkan tikus/cicak mencetuskan litar pintas letupan arka.',
            points: 130,
          },
        ],
      },
    ],
  },
  {
    id: 'T3-C04',
    levelId: 'T3',
    code: 'CU 04',
    nossCode: 'F432-005-3:2019-C04',
    title: 'Pemula & Kawalan Motor Tiga Fasa',
    englishTitle: 'Three-Phase Motor Control & Starters',
    summary:
      'Pemasangan, penyambungan dan pengujian motor aruhan 3-fasa, pemula Mara-Songsang (Forward-Reverse), saling kunci elektrik, dan pemula Bintang-Delta (Star-Delta).',
    emblemImage: '/src/assets/images/cu_motor_emblem_1796001231135.jpg',
    workActivities: [
      {
        id: 'T3-C04-WA01',
        cuId: 'T3-C04',
        code: 'WA 01',
        title: 'Motor Aruhan Sangkar Tupai 3-Fasa',
        subtitle: 'Terminal U1-V1-W1/U2-V2-W2, sambungan Star/Delta & tukar arah',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T3-C04-WA01-Q1',
            cuId: 'T3-C04',
            waId: 'T3-C04-WA01',
            prompt:
              'Pada papan nama (nameplate) sebuah motor aruhan 3-fasa tertera "240V / 415V · Δ / Y". Jika bekalan di bengkel ialah 3-fasa 415V (talian-ke-talian), bagaimanakah kepingan penyambung tembaga pada kotak terminal motor mesti dipasang untuk operasi berterusan DOL?',
            diagramType: 'star_delta_starter',
            diagramLabel: 'Sambungan Terminal Motor 415V Bintang (Star) vs Delta',
            diagramHighlight: 'MOTOR_STAR_LINK',
            options: [
              'Sambungan Bintang (Y / Star): Pautkan W2–U2–V2 bersama-sama dan bekalkan L1, L2, L3 pada U1, V1, W1',
              'Sambungan Delta (Δ): Pautkan U1–W2, V1–U2, W1–V2 untuk bekalan 415V',
              'Tanggalkan semua penyambung tembaga dan sambung satu fasa sahaja',
              'Sambungkan U1 terus ke bingkai logam motor',
            ],
            correctIndex: 0,
            explanation:
              'Label "240/415V Δ/Y" bermaksud setiap belitan motor berkadar 240V! Pada bekalan 415V, ia MESTI disambung secara Star (Y) supaya setiap fasa belitan menerima 415/√3 = 240V. (Motor berlabel "415/720V Δ/Y" atau "400/690V" baru disambung secara Delta pada 415V).',
            points: 140,
          },
          {
            id: 'T3-C04-WA01-Q2',
            cuId: 'T3-C04',
            waId: 'T3-C04-WA01',
            prompt:
              'Bagaimana cara paling mudah dan standard untuk menukar arah putaran sebuah motor aruhan 3-fasa sangkar tupai?',
            diagramType: 'forward_reverse',
            diagramLabel: 'Penukaran Arah Putaran Medan Magnet Berputar',
            diagramHighlight: 'SWAP_PHASES',
            options: [
              'Menukarkan kedudukan mana-mana DUA daripada tiga konduktor fasa bekalan (contohnya L1 dan L3)',
              'Menukarkan ketiga-tiga fasa secara pusingan serentak (L1→L2→L3→L1)',
              'Menukar wayar bumi dengan wayar neutral',
              'Memusingkan aci motor dengan tangan sebelum menekan butang Start',
            ],
            correctIndex: 0,
            explanation:
              'Menukar mana-mana dua fasa membalikkan urutan fasa (cth. L1-L2-L3 menjadi L3-L2-L1), sekali gus menterbalikkan arah medan magnet berputar stator dan putaran rotor.',
            points: 130,
          },
          {
            id: 'T3-C04-WA01-Q3',
            cuId: 'T3-C04',
            waId: 'T3-C04-WA01',
            prompt:
              'Sebelum menghidupkan motor 3-fasa 6-terminal yang sudah terputus penandanya, anda menggunakan multimeter julat Ohm (Ω) untuk menguji keterusan pasangan belitan. Apakah pasangan pasangan terminal yang betul bagi motor sihat?',
            diagramType: 'star_delta_starter',
            diagramLabel: 'Ujian Keterusan & Imbangan Rintangan 3 Belitan Stator',
            diagramHighlight: 'WINDING_PAIRS',
            options: [
              'Tiga pasangan berasingan dengan bacaan Ω hampir sama antara: (U1–U2), (V1–V2), dan (W1–W2), serta tiada keterusan ke bumi',
              'Kesemua 6 terminal bersambung sesama sendiri ke badan motor',
              'U1 bersambung dengan V2 dengan bacaan 0 Ω sementara semua pautan dibuka',
              'Setiap belitan mesti menunjukkan bacaan infiniti (OL)',
            ],
            correctIndex: 0,
            explanation:
              'Apabila link tembaga dibuka, tiga belitan fasa stator terasing antara satu sama lain dan mesti mempunyai nilai rintangan rendah yang seimbang serta ≥ 1 MΩ ke badan motor.',
            points: 130,
          },
          {
            id: 'T3-C04-WA01-Q4',
            cuId: 'T3-C04',
            waId: 'T3-C04-WA01',
            prompt:
              'Apakah yang akan berlaku kepada sebuah motor 3-fasa yang sedang beroperasi jika salah satu daripada tiga fasa bekalan terputus (Single-Phasing) kerana fius terbakar?',
            diagramType: 'fault_diagnosis',
            diagramLabel: 'Kesan Kehilangan Satu Fasa (Single-Phasing)',
            diagramHighlight: 'SINGLE_PHASING',
            options: [
              'Motor terus berjalan dengan bunyi berdengung/bergetar dan menarik arus tinggi (~1.73× ganda) pada dua fasa berbaki sehingga boleh membakar belitan jika tiada OLR sensitif fasa',
              'Motor serta-merta berpusing ke arah terbalik dengan kelajuan separuh',
              'Motor berhenti sejuk dan arus turun menjadi 0 A serta-merta',
              'Kelajuan motor berganda menjadi 3000 RPM',
            ],
            correctIndex: 0,
            explanation:
              'Kehilangan satu fasa semasa berjalan menyebabkan motor mengekalkan tork melalui 2 fasa yang tinggal dengan arus lampau tinggi, mengakibatkan kepanasan melampau jika perlindungan kehilangan fasa/OLR gagal.',
            points: 140,
          },
        ],
      },
      {
        id: 'T3-C04-WA02',
        cuId: 'T3-C04',
        code: 'WA 02',
        title: 'Pemula Mara-Songsang (Forward-Reverse)',
        subtitle: 'Litar kuasa tukar fasa & saling kunci (Interlock) elektrik/mekanikal',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T3-C04-WA02-Q1',
            cuId: 'T3-C04',
            waId: 'T3-C04-WA02',
            prompt:
              'Dalam litar kawalan pemula Mara-Songsang (Forward-Reverse), apakah fungsi kritikal sesentuh tambahan Normally Closed (NC) penyentuh K1 yang disambung secara bersiri dengan gegelung penyentuh K2 (dan sebaliknya)?',
            diagramType: 'forward_reverse',
            diagramLabel: 'Saling Kunci Elektrik (Electrical Interlock NC)',
            diagramHighlight: 'INTERLOCK_NC',
            options: [
              'Saling kunci elektrik (Electrical Interlock) untuk memastikan K1 dan K2 tidak boleh bertenaga serentak yang akan menyebabkan litar pintas fasa-ke-fasa 415V',
              'Untuk menghidupkan kedua-dua K1 dan K2 pada masa yang sama supaya motor lebih laju',
              'Untuk menyalakan lampu merah apabila bekalan dimatikan',
              'Untuk menggantikan peranan Geganti Beban Lampau (OLR)',
            ],
            correctIndex: 0,
            explanation:
              'Oleh sebab penyentuh K2 menukar sambungan dua fasa (contohnya L1 dengan L3), menutup K1 dan K2 serentak akan menyambung terus L1 ke L3 (litar pintas 415V!). Saling kunci NC + mekanikal menghalang kejadian ini.',
            points: 140,
          },
          {
            id: 'T3-C04-WA02-Q2',
            cuId: 'T3-C04',
            waId: 'T3-C04-WA02',
            prompt:
              'Selain saling kunci elektrik menggunakan sesentuh NC, apakah lapisan keselamatan kedua yang wajib dipasang di antara badan penyentuh K1 (Mara) dan K2 (Songsang)?',
            diagramType: 'forward_reverse',
            diagramLabel: 'Saling Kunci Mekanikal + Elektrik',
            diagramHighlight: 'MECH_INTERLOCK',
            options: [
              'Penyekat Saling Kunci Mekanikal (Mechanical Interlock) yang menghalang secara fizikal kedua-dua angker penyentuh daripada tertarik serentak',
              'Sekeping pita penebat hitam di atas butang Start',
              'Kapasitor 40 µF di antara L1 dan L2',
              'Suis apung tangki air',
            ],
            correctIndex: 0,
            explanation:
              'Saling kunci mekanikal menghalang penyentuh kedua tertutup walaupun seseorang menekan angker secara manual atau berlaku kerosakan mekanikal pada sesentuh.',
            points: 130,
          },
          {
            id: 'T3-C04-WA02-Q3',
            cuId: 'T3-C04',
            waId: 'T3-C04-WA02',
            prompt:
              'Dalam pengendalian pemula Mara-Songsang konvensional (tanpa interlock pushbutton), apakah langkah selamat sebelum menekan butang Songsang (Reverse) ketika motor sedang berputar ke arah Mara (Forward)?',
            diagramType: 'forward_reverse',
            diagramLabel: 'Turutan Operasi Selamat Mara → Henti → Songsang',
            diagramHighlight: 'STOP_FIRST',
            options: [
              'Tekan butang HENTI (Stop) dan tunggu motor berhenti berputar sepenuhnya sebelum menekan butang Songsang bagi mengelakkan arus kejutan dan kerosakan mekanikal aci',
              'Tekan butang Forward dan Reverse serentak dengan kedua-dua tangan',
              'Matikan suis utama TNB di bilik pencawang dahulu',
              'Tanggalkan dawai OLR 95–96 sebelum menukar arah',
            ],
            correctIndex: 0,
            explanation:
              'Membalikkan arah secara mengejut ketika rotor masih berpusing laju (plugging) menghasilkan arus lonjakan melampau dan daya kilas hentaman yang boleh mematahkan aci atau gear mesin.',
            points: 130,
          },
          {
            id: 'T3-C04-WA02-Q4',
            cuId: 'T3-C04',
            waId: 'T3-C04-WA02',
            prompt:
              'Jika dalam litar kawalan Mara-Songsang anda mendapati fasa L1 disambung ke penyentuh Forward (L1-L2-L3 → U1-V1-W1), apakah sambungan fasa keluar penyentuh Reverse ke motor yang tepat?',
            diagramType: 'forward_reverse',
            diagramLabel: 'Pendawaian Litar Kuasa Mara-Songsang',
            diagramHighlight: 'SWAP_PHASES',
            options: [
              'L3 ke U1, L2 kekal ke V1, dan L1 ke W1 (menukar 2 fasa sahaja)',
              'L2 ke U1, L3 ke V1, dan L1 ke W1 (menukar ketiga-tiga fasa)',
              'L1 ke U1, L2 ke V1, dan L3 ke W1 (tiada pertukaran)',
              'L1 ke U1, N ke V1, E ke W1',
            ],
            correctIndex: 0,
            explanation:
              'Menukar L1 dan L3 sambil mengekalkan L2 membalikkan urutan fasa dengan bersih. Menukar pusingan kesemua 3 fasa (L2-L3-L1) mengekalkan urutan arah yang sama!',
            points: 140,
          },
        ],
      },
      {
        id: 'T3-C04-WA03',
        cuId: 'T3-C04',
        code: 'WA 03',
        title: 'Pemula Bintang-Delta (Star-Delta) & Auto-Transformer',
        subtitle: 'Pengurangan arus mula 1/3, 3 penyentuh, pemasa & pelarasan OLR',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T3-C04-WA03-Q1',
            cuId: 'T3-C04',
            waId: 'T3-C04-WA03',
            prompt:
              'Mengapakah Pemula Bintang-Delta (Star-Delta Starter) digunakan untuk menghidupkan motor 3-fasa berkuasa sederhana/besar (cth. > 3 HP / 7.5 kW) berbanding pemula DOL?',
            diagramType: 'star_delta_starter',
            diagramLabel: 'Kelebihan Pemula Bintang-Delta (Arus Mula 1/3 DOL)',
            diagramHighlight: 'CURRENT_ONE_THIRD',
            options: [
              'Kerana semasa permulaan dalam sambungan Star, voltan setiap belitan turun kepada VP = VL/√3 (240V), mengurangkan arus permulaan dan daya kilas permulaan kepada 1/3 (33%) daripada nilai DOL',
              'Kerana pemula Star-Delta hanya memerlukan 2 kabel bekalan sahaja',
              'Untuk menggandakan arus permulaan kepada 18 kali ganda FLC',
              'Supaya motor boleh berjalan menggunakan bekalan 1-fasa 240V',
            ],
            correctIndex: 0,
            explanation:
              'Sambungan Star menghadkan voltan merentasi setiap belitan kepada 58% (1/√3), yang mengurangkan arus talian mula dan daya kilas mula kepada satu pertiga (1/3) daripada sambungan Delta/DOL.',
            points: 140,
          },
          {
            id: 'T3-C04-WA03-Q2',
            cuId: 'T3-C04',
            waId: 'T3-C04-WA03',
            prompt:
              'Dalam Pemula Bintang-Delta automatik yang menggunakan tiga penyentuh — Utama (K1/Main), Delta (K2/Delta), dan Bintang (K3/Star) — penyentuh manakah yang MESTI mempunyai saling kunci (interlock) antara satu sama lain?',
            diagramType: 'star_delta_starter',
            diagramLabel: 'Urutan Penyentuh Utama, Star & Delta + Pemasa',
            diagramHighlight: 'STAR_DELTA_INTERLOCK',
            options: [
              'Penyentuh Bintang (K3) dan Penyentuh Delta (K2) mesti disaling kunci secara elektrik & mekanikal supaya tidak tertutup serentak',
              'Penyentuh Utama (K1) dan Penyentuh Bintang (K3) tidak boleh tertutup serentak',
              'Penyentuh Utama (K1) dan Penyentuh Delta (K2) mesti diputuskan serentak semasa larian',
              'Tiada saling kunci diperlukan dalam pemula Star-Delta',
            ],
            correctIndex: 0,
            explanation:
              'Semasa mula: K1 + K3 tutup. Selepas masa pemasa (timer) tamat (75–85% kelajuan penuh): K3 terbuka dahulu, kemudian K2 tutup (K1 + K2 tutup). Jika K3 dan K2 tutup serentak, litar pintas 3-fasa berlaku pada penyambung Star!',
            points: 140,
          },
          {
            id: 'T3-C04-WA03-Q3',
            cuId: 'T3-C04',
            waId: 'T3-C04-WA03',
            prompt:
              'Sebuah motor 15 kW mempunyai Arus Beban Penuh (FLC) talian sebanyak 28 A. Dalam pemula Bintang-Delta, jika OLR dipasang di bawah Penyentuh Utama (K1) yang membawa arus fasa belitan (bukan di talian masuk utama), berapakah nilai pelarasan OLR yang tepat?',
            diagramType: 'star_delta_starter',
            diagramLabel: 'Penentuan Pelarasan OLR pada Litar Star-Delta (0.58 × FLC)',
            diagramHighlight: 'OLR_STAR_DELTA',
            options: [
              '≈ 16.2 A (kerana arus dalam cabang belitan Delta ialah 0.58 × FLC = 28 / √3)',
              '28.0 A (100% daripada FLC talian)',
              '48.5 A (1.732 × FLC)',
              '5.0 A',
            ],
            correctIndex: 0,
            explanation:
              'Apabila OLR diletakkan selepas penyentuh Utama dalam laluan belitan fasa (bukan di bahagian masuk utama sebelum cabang Delta), ia hanya membawa arus fasa = FLC / √3 ≈ 0.58 × 28 A = 16.24 A!',
            points: 150,
          },
          {
            id: 'T3-C04-WA03-Q4',
            cuId: 'T3-C04',
            waId: 'T3-C04-WA03',
            prompt:
              'Apakah syarat utama papan nama motor supaya ia boleh disambung dengan Pemula Bintang-Delta di Malaysia (bekalan 415V)?',
            diagramType: 'star_delta_starter',
            diagramLabel: 'Spesifikasi Motor 6-Terminal untuk Star-Delta 415V',
            diagramHighlight: 'MOTOR_STAR_LINK',
            options: [
              'Motor mesti mempunyai 6 terminal keluar (U1,V1,W1,U2,V2,W2) dan berkadar Delta pada 415V (cth. tertera "415V Δ / 720V Y" atau "400V Δ / 690V Y")',
              'Motor hanya mempunyai 3 terminal sahaja dan berkadar 240V 1-fasa',
              'Motor berkadar "240V Δ / 415V Y" boleh dijalankan dalam Delta pada 415V',
              'Sebarang motor DC berus karbon boleh menggunakan Star-Delta',
            ],
            correctIndex: 0,
            explanation:
              'Oleh sebab larian penuh berlaku dalam sambungan Delta (415V terus merentasi setiap belitan), setiap belitan motor wajib berkadar untuk menahan 415V (iaitu 400/690V atau 415/720V).',
            points: 140,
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
  title: 'Peperiksaan Bersepadu Tahap 3 (F432-005-3)',
  subtitle: 'Menggabungkan cabaran CU 01, CU 02, CU 03 & CU 04 Tiga Fasa',
  passThresholdPercent: 75,
  questions: [
    {
      id: 'FIN3-Q1',
      cuId: 'T3-FINAL',
      waId: FINAL_CHALLENGE_T3_ID,
      prompt:
        '[T3-CU 01 · Pengiraan 3-Fasa] Sebuah motor pam industri 3-fasa 22 kW (415V, cos φ = 0.85, kecekapan η = 0.90) beroperasi secara berterusan. Berapakah arus talian input yang menghampiri nilai sebenar?',
      diagramType: 'cable_calculation',
      diagramLabel: 'Pengiraan Arus Input Tiga Fasa dengan Kecekapan',
      diagramHighlight: 'THREE_PHASE_CALC',
      options: [
        '≈ 40.0 A (IL = 22,000 / (√3 × 415 × 0.85 × 0.90))',
        '≈ 22.0 A',
        '≈ 91.6 A',
        '≈ 12.5 A',
      ],
      correctIndex: 0,
      explanation:
        'Kuasa input Pin = Pout / η = 22,000 / 0.90 = 24,444 W. Maka IL = 24,444 / (1.732 × 415 × 0.85) = 24,444 / 610.96 ≈ 40.01 A.',
      points: 220,
    },
    {
      id: 'FIN3-Q2',
      cuId: 'T3-FINAL',
      waId: FINAL_CHALLENGE_T3_ID,
      prompt:
        '[T3-CU 01 · Skematik SSB] Dalam lukisan Papan Suis Kecil (SSB), simbol Pengubah Arus (CT) bertanda "150/5A" disambung ke Ammeter panel. Jika arus sebenar pada palang bas L1 ialah 90A, berapakah arus sekunder yang mengalir ke gegelung Ammeter?',
      diagramType: 'three_phase_supply',
      diagramLabel: 'Nisbah Pengubah Arus (CT Ratio 150/5A)',
      diagramHighlight: 'BUSBAR_RYBN',
      options: [
        '3.0 A (mengikut nisbah 90 / 150 × 5A = 3A)',
        '5.0 A',
        '15.0 A',
        '0.3 A',
      ],
      correctIndex: 0,
      explanation:
        'CT berkadar 150/5A menurunkan arus dengan nisbah 30:1. Oleh itu apabila arus primer 90A, arus sekunder ialah 90 / 30 = 3.0 A.',
      points: 220,
    },
    {
      id: 'FIN3-Q3',
      cuId: 'T3-FINAL',
      waId: FINAL_CHALLENGE_T3_ID,
      prompt:
        '[T3-CU 01 · Pemilihan Kabel] Anda mengira arus reka bentuk 3-fasa Ib = 48 A, menggunakan MCCB In = 63 A. Jika faktor pembetulan suhu Ca = 0.87 dan faktor berkumpulan Cg = 0.80, berapakah keupayaan arus jadual minimum (It) kabel yang mesti dipilih?',
      diagramType: 'cable_calculation',
      diagramLabel: 'Formula Saiz Kabel: It ≥ In / (Ca × Cg)',
      diagramHighlight: 'DERATING',
      options: [
        'It ≥ 90.5 A (kerana 63 / (0.87 × 0.80) = 63 / 0.696 = 90.52 A)',
        'It ≥ 43.8 A (63 × 0.696)',
        'It ≥ 48.0 A',
        'It ≥ 200.0 A',
      ],
      correctIndex: 0,
      explanation:
        'Keupayaan arus jadual kabel It mesti dibahagikan dengan semua faktor pembetulan: It ≥ In / (Ca × Cg) = 63 / 0.696 ≈ 90.5 A sebelum memilih saiz kabel daripada jadual MS IEC.',
      points: 240,
    },
    {
      id: 'FIN3-Q4',
      cuId: 'T3-FINAL',
      waId: FINAL_CHALLENGE_T3_ID,
      prompt:
        '[T3-CU 02 · Pendawaian 3-Fasa] Semasa menyambung litar tambahan dari DB lama (kod warna Merah-Kuning-Biru-Hitam) menggunakan kabel baharu (kod warna Coklat-Hitam-Kelabu-Biru), konduktor warna apakah dari kabel baharu disambung ke palang Neutral?',
      diagramType: 'cable_colors',
      diagramLabel: 'Antara Muka Kod Warna Lama & Harmoni',
      diagramHighlight: 'INTERFACE_LABEL',
      options: [
        'Kabel Biru kabel baharu disambung ke Neutral (Hitam lama), dan kabel Hitam kabel baharu disambung ke Fasa L2 (Kuning lama) dengan penandaan jelas',
        'Kabel Hitam kabel baharu disambung ke Neutral kerana warnanya sama',
        'Kabel Coklat kabel baharu disambung ke Bar Bumi',
        'Kabel Biru disambung ke Fasa L3 (Biru lama)',
      ],
      correctIndex: 0,
      explanation:
        'Kesilapan klasik berbahaya ialah menyambung Hitam (L2 harmoni) ke Hitam (Neutral lama) atau Biru (N harmoni) ke Biru (L3 lama)! Sentiasa rujuk fungsi konduktor L1-L2-L3-N.',
      points: 240,
    },
    {
      id: 'FIN3-Q5',
      cuId: 'T3-FINAL',
      waId: FINAL_CHALLENGE_T3_ID,
      prompt:
        '[T3-CU 02 · Sesalur & Gland] Di dalam ruang mekanikal kilang, sesalur logam GI menyalurkan kabel PVC kuprum tunggal sepanjang 30m. Apakah nisbah luas maksimum kabel yang dibenarkan dan keperluan pembumian sesalur tersebut?',
      diagramType: 'three_phase_supply',
      diagramLabel: 'Piawaian Pemasangan Sesalur Logam Industri',
      diagramHighlight: 'EARTH_BOND',
      options: [
        'Faktor ruang ≤ 45% dan setiap sambungan sesalur dipasang penyambung kuprum pembumian (copper link) ke terminal bumi',
        'Faktor ruang ≤ 85% dan sesalur tidak perlu dibumikan jika dicat tebal',
        'Faktor ruang 100% dan disambung ke bar Neutral',
        'Faktor ruang ≤ 15% menggunakan sesalur plastik tanpa penutup',
      ],
      correctIndex: 0,
      explanation:
        'Sesalur logam mesti mematuhi faktor ruang ≤ 45% untuk pelesapan haba dan diikat secara elektrik merentasi setiap cantuman untuk keterusan pembumian.',
      points: 220,
    },
    {
      id: 'FIN3-Q6',
      cuId: 'T3-FINAL',
      waId: FINAL_CHALLENGE_T3_ID,
      prompt:
        '[T3-CU 02 · Pembumian] Dalam ujian elektrod bumi 3-punca (E, P, C), jarak antara elektrod diuji E dengan pancang arus C ialah 30 meter. Pada jarak berapakah dari E pancang voltan P perlu ditanam (dan digerakkan ±10% untuk pengesahan)?',
      diagramType: 'megger_test',
      diagramLabel: 'Peraturan 62% Ujian Rintangan Elektrod Bumi',
      diagramHighlight: 'EARTH_TESTER',
      options: [
        '18.6 meter (62% daripada 30m), kemudian disemak pada 15.6m dan 21.6m untuk mengesahkan bacaan konsisten',
        '1.0 meter di sebelah E',
        '30.0 meter di lubang yang sama dengan C',
        '5.0 meter secara menegak ke udara',
      ],
      correctIndex: 0,
      explanation:
        'Mengikut kaedah Fall-of-Potential 62%, 0.62 × 30m = 18.6 m. Pengujian pada 52%, 62% dan 72% mengesahkan bacaan berada di kawasan dataran mendatar (plateau) yang tepat.',
      points: 240,
    },
    {
      id: 'FIN3-Q7',
      cuId: 'T3-FINAL',
      waId: FINAL_CHALLENGE_T3_ID,
      prompt:
        '[T3-CU 03 · Ujian Pentauliahan] Anda menjalankan ujian urutan fasa di terminal masuk Papan Suis Kecil dan alat Phase Rotation Meter menunjukkan putaran lawan arah jam (L1–L3–L2) berbanding arah jam yang dikehendaki. Apakah pembetulan yang perlu dibuat?',
      diagramType: 'three_phase_supply',
      diagramLabel: 'Pembetulan Urutan Fasa Terbalik',
      diagramHighlight: 'PHASE_SEQ',
      options: [
        'Selepas pengasingan LOTO disahkan 0V, tukarkan mana-mana dua fasa (contohnya L2 dan L3) pada terminal masuk dan uji semula urutan fasa sehingga arah jam (L1–L2–L3)',
        'Tukarkan kabel Neutral dan Kabel Bumi',
        'Biarkan sahaja kerana urutan fasa tidak menjejaskan motor 3-fasa',
        'Pusingkan alat Phase Rotation Meter secara terbalik',
      ],
      correctIndex: 0,
      explanation:
        'Menukar dua daripada tiga konduktor fasa akan memulihkan urutan fasa kepada L1–L2–L3 sebelum semua motor dan beban 3-fasa ditauliahkan.',
      points: 230,
    },
    {
      id: 'FIN3-Q8',
      cuId: 'T3-FINAL',
      waId: FINAL_CHALLENGE_T3_ID,
      prompt:
        '[T3-CU 03 · Diagnosa Kerosakan] Selepas ribut atau kerja penyelenggaraan di suis utama, penyewa melaporkan lampu di tingkat 1 sangat malap (~145V) manakala lampu dan komputer di tingkat 2 terbakar (~310V). Apakah punca kerosakan utama yang perlu diperiksa segera?',
      diagramType: 'fault_diagnosis',
      diagramLabel: 'Analisis Voltan Tak Seimbang Melampau',
      diagramHighlight: 'OPEN_NEUTRAL',
      options: [
        'Konduktor Neutral utama (atau terminal Neutral pada suis pengasing 4-kutub) terputus / longgar mengakibatkan kesan Floating Neutral',
        'Penebat kabel bumi terlalu tebal',
        'Faktor kuasa bangunan terlalu hampir kepada 1.0',
        'Kabel bumi bersambung ke rod tembaga',
      ],
      correctIndex: 0,
      explanation:
        'Gabungan voltan jatuh pada satu fasa dan melonjak melebihi 260V–320V pada fasa lain ialah simptom klasik Neutral Utama terputus (Open/Floating Neutral) dalam sistem 3-fasa.',
      points: 250,
    },
    {
      id: 'FIN3-Q9',
      cuId: 'T3-FINAL',
      waId: FINAL_CHALLENGE_T3_ID,
      prompt:
        '[T3-CU 03 · Ujian Penebatan] Ketika menguji penebatan 500V DC kabel sub-main 3-fasa baharu, bacaan L1–L2 = 250 MΩ, L2–L3 = 220 MΩ, L1–E = 180 MΩ, tetapi bacaan L3–E hanya 0.25 MΩ. Apakah tindakan tepat juruelektrik?',
      diagramType: 'megger_test',
      diagramLabel: 'Keputusan Ujian Penebatan Kabel Sub-Main',
      diagramHighlight: 'MEGGER_FAIL',
      options: [
        'JANGAN hidupkan bekalan; kesan dan baiki kerosakan penebatan antara fasa L3 dan Bumi (contohnya penebat terhimpit gland atau lembap) sehingga melepasi ≥ 1.0 MΩ',
        'Hidupkan bekalan terus kerana purata semua bacaan melebihi 1 MΩ',
        'Potong kabel Bumi supaya bacaan L3–E menjadi infiniti',
        'Gantikan penguji Megger dengan bateri lebih lemah',
      ],
      correctIndex: 0,
      explanation:
        'Setiap satu pasangan daripada 10 kombinasi penebatan wajib mencapai ≥ 1.0 MΩ. Bacaan 0.25 MΩ pada L3–E menunjukkan kerosakan penebatan/kelembapan yang mesti dibaiki sebelum pengaktifan.',
      points: 230,
    },
    {
      id: 'FIN3-Q10',
      cuId: 'T3-FINAL',
      waId: FINAL_CHALLENGE_T3_ID,
      prompt:
        '[T3-CU 04 · Kawalan Motor] Anda membina pemula Star-Delta automatik. Sebaik sahaja butang Start ditekan, motor bermula lancar dalam sambungan Star selama 5 saat, namun sebaik sahaja pemasa bertukar ke Delta, MCCB utama terus terpelantik dengan bunyi letupan kecil. Apakah kesilapan paling bahaya yang berlaku?',
      diagramType: 'star_delta_starter',
      diagramLabel: 'Diagnosa Litar Pintas Semasa Penukaran Star → Delta',
      diagramHighlight: 'STAR_DELTA_INTERLOCK',
      options: [
        'Saling kunci antara Penyentuh Star dan Penyentuh Delta gagal (atau sesentuh Star terlekat/tiada masa sela mati) menyebabkan Star & Delta tertutup serentak atau urutan fasa U1-V1-W1 dengan W2-U2-V2 terbalik',
        'Butang Stop dipasang menggunakan warna merah',
        'OLR dilaras kepada 0.58 × FLC',
        'Wayar lampu penunjuk hijau terlalu panjang',
      ],
      correctIndex: 0,
      explanation:
        'Litar pintas tepat ketika peralihan Star→Delta berpunca sama ada daripada penyentuh Star tidak sempat terbuka sebelum Delta tertutup (tiada interlock/transition delay) atau pasangan terminal U2-V2-W2 tersalah sambung menyebabkan fasa berlaga.',
      points: 260,
    },
    {
      id: 'FIN3-Q11',
      cuId: 'T3-FINAL',
      waId: FINAL_CHALLENGE_T3_ID,
      prompt:
        '[T3-CU 04 · Pemula Mara-Songsang] Dalam panel kawalan Mara-Songsang, butang Mara berfungsi normal, tetapi apabila butang Songsang ditekan, penyentuh K2 langsung tidak bertenaga walaupun K1 sedang berhenti. Di manakah punca paling lazim?',
      diagramType: 'forward_reverse',
      diagramLabel: 'Diagnosa Litar Kawalan Mara-Songsang',
      diagramHighlight: 'INTERLOCK_NC',
      options: [
        'Sesentuh saling kunci NC penyentuh K1 (laluan ke gegelung K2) terbuka/rosak, atau kabel ke gegelung K2 (A1–A2) terputus',
        'Kabel bumi motor terlampau besar',
        'Motor berada di aras lantai konkrit',
        'Voltan L1 dan L2 terlalu seimbang',
      ],
      correctIndex: 0,
      explanation:
        'Laluan kawalan gegelung K2 melalui sesentuh NC milik K1 dan butang Songsang NO. Jika sesentuh NC K1 kotor/terbuka atau sambungan A1–A2 K2 terputus, K2 tidak dapat diaktifkan.',
      points: 240,
    },
    {
      id: 'FIN3-Q12',
      cuId: 'T3-FINAL',
      waId: FINAL_CHALLENGE_T3_ID,
      prompt:
        '[T3-CU 04 · Penentukuran Motor] Sebuah motor 3-fasa 415V mempunyai FLC talian = 20 A dan menggunakan Pemula Bintang-Delta dengan OLR dipasang pada laluan arus fasa belitan (di bawah Penyentuh Utama). Berapakah julat pelarasan OLR yang tepat?',
      diagramType: 'star_delta_starter',
      diagramLabel: 'Semakan Akhir Pelarasan OLR Bintang-Delta',
      diagramHighlight: 'OLR_STAR_DELTA',
      options: [
        '11.5 A – 12.0 A (iaitu 0.58 × 20 A ≈ 11.6 A)',
        '20.0 A – 21.0 A',
        '34.6 A (1.732 × 20 A)',
        '6.0 A',
      ],
      correctIndex: 0,
      explanation:
        'Oleh sebab OLR berada dalam cabang belitan fasa Delta (bukan di punca talian utama), arus yang melaluinya ialah FLC / √3 = 20 / 1.732 = 11.55 A (~11.6 A). Melarasnya kepada 20 A akan menyebabkan motor tiada perlindungan beban lampau!',
      points: 260,
    },
  ],
};
