import { CompetencyUnit, LearningLevel, LevelId, WorkActivity } from '../types/game';
import { FINAL_CHALLENGE_T3, TAHAP3_COMPETENCY_UNITS } from './curriculumLevel3';
import { FINAL_CHALLENGE_T4, TAHAP4_COMPETENCY_UNITS } from './curriculumLevel4';
import { FINAL_CHALLENGE_T5, TAHAP5_COMPETENCY_UNITS } from './curriculumLevel5';

export const HERO_ARENA_IMAGE = '/src/assets/images/hero_electrical_arena_1796001229083.jpg';
export const FINAL_CREST_IMAGE = '/src/assets/images/cu_final_emblem_1796001230658.jpg';

export const COMPETENCY_UNITS: CompetencyUnit[] = [
  {
    id: 'C01',
    levelId: 'T2',
    competencyCategory: 'Core',
    code: 'CU 01',
    nossCode: 'F432-005-2:2019-C01',
    title: 'Lukisan Satu Fasa',
    englishTitle: 'Single Phase Drawing',
    summary:
      'Penyediaan keperluan lukisan, lukisan skematik & susun atur elektrik, pengiraan bahan, dan cadangan kertas kerja mengikut piawaian IEE/MS.',
    emblemImage: '/src/assets/images/cu_drawing_emblem_1796001229315.jpg',
    workActivities: [
      {
        id: 'C01-WA01',
        cuId: 'C01',
        code: 'WA 01',
        title: 'Sediakan keperluan lukisan satu fasa',
        subtitle: 'Simbol piawai, skala pelan & blok tajuk',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'C01-WA01-Q1',
            cuId: 'C01',
            waId: 'C01-WA01',
            prompt:
              'Dalam lukisan susun atur elektrik domestik piawai MS IEC, apakah simbol yang diwakili oleh bulatan bersilang (X) yang dilukis pada pelan siling?',
            diagramType: 'schematic_symbols',
            diagramLabel: 'Simbol Piawai Pelan Susun Atur',
            diagramHighlight: 'LAMP_POINT',
            options: [
              'Titik lampu pendarfluor / lampu am',
              'Soket alir keluar 13A berpenutup',
              'Suis dua hala (Two-way switch)',
              'Kipas siling pengatur laju',
            ],
            correctIndex: 0,
            explanation:
              'Bulatan bersilang (atau pangkah pada titik sambungan) merupakan simbol piawai bagi titik lampu umum pada pelan susun atur elektrik satu fasa.',
            points: 100,
          },
          {
            id: 'C01-WA01-Q2',
            cuId: 'C01',
            waId: 'C01-WA01',
            prompt:
              'Apakah skala lukisan kejuruteraan yang paling lazim digunakan untuk menyediakan pelan susun atur pendawaian rumah kediaman satu fasa di atas kertas A3?',
            diagramType: 'layout_plan',
            diagramLabel: 'Skala Pelan Susun Atur Kediaman',
            diagramHighlight: 'SCALE_1_50',
            options: ['1 : 50 atau 1 : 100', '1 : 1 atau 1 : 2', '10 : 1', '1 : 5000'],
            correctIndex: 0,
            explanation:
              'Pelan susun atur bangunan kediaman menggunakan skala pengecilan 1:50 atau 1:100 supaya keseluruhan bilik, suis, dan soket muat jelas pada kertas A3.',
            points: 100,
          },
          {
            id: 'C01-WA01-Q3',
            cuId: 'C01',
            waId: 'C01-WA01',
            prompt:
              'Bahagian manakah pada lukisan elektrik yang wajib memaparkan nombor lukisan, skala, tarikh semakan, dan nama pelukis pelan?',
            diagramType: 'layout_plan',
            diagramLabel: 'Struktur Kertas Lukisan A3',
            diagramHighlight: 'TITLE_BLOCK',
            options: [
              'Blok Tajuk (Title Block) di penjuru bawah kanan',
              'Petunjuk arah utara sahaja',
              'Jadual faktor kuasa di sebelah kiri',
              'Garisan tersembunyi di tengah pelan',
            ],
            correctIndex: 0,
            explanation:
              'Title Block di penjuru bawah kanan wajib mengandungi tajuk projek, skala, tarikh, nama pelukis, dan nombor rujukan lukisan untuk pengesahan rasmi.',
            points: 100,
          },
          {
            id: 'C01-WA01-Q4',
            cuId: 'C01',
            waId: 'C01-WA01',
            prompt:
              'Mengapakah garisan putus-putus melengkung digunakan antara simbol suis dinding dengan simbol titik lampu pada pelan susun atur?',
            diagramType: 'schematic_symbols',
            diagramLabel: 'Hubungan Suis & Beban Lampu',
            diagramHighlight: 'SWITCH_LINK',
            options: [
              'Menunjukkan suis tersebut mengawal lampu berkenaan secara terus',
              'Menunjukkan kabel bumi ditanam di bawah lantai',
              'Menandakan kerosakan litar terbuka pada pelan',
              'Menunjukkan laluan paip air selari dengan konduit',
            ],
            correctIndex: 0,
            explanation:
              'Garisan putus-putus melengkung (control link) menghubungkan simbol suis dengan lampu atau kipas yang dikawalnya tanpa melukis laluan kabel sebenar.',
            points: 100,
          },
          {
            id: 'C01-WA01-Q5',
            cuId: 'C01',
            waId: 'C01-WA01',
            prompt:
              'Simbol segiempat dengan separuh bahagian berlorek hitam yang dilukis berhampiran pintu masuk rumah merujuk kepada komponen apakah?',
            diagramType: 'db_board',
            diagramLabel: 'Simbol Kotak Agihan (DB)',
            diagramHighlight: 'DB_SYMBOL',
            options: [
              'Kotak Fius Agihan (Distribution Board / DB)',
              'Pemanas air segera (Instant Water Heater)',
              'Loceng elektrik 12V AC',
              'Soket kuasa 15A penyaman udara',
            ],
            correctIndex: 0,
            explanation:
              'Kotak segiempat dengan separuh isian hitam (atau berpetak pepenjuru) ialah simbol piawai bagi Kotak Agihan (Distribution Board / DB) pada pelan susun atur.',
            points: 100,
          },
        ],
      },
      {
        id: 'C01-WA02',
        cuId: 'C01',
        code: 'WA 02',
        title: 'Hasilkan lukisan satu fasa',
        subtitle: 'Litar lampu, soket jejari/gelang & agihan DB',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'C01-WA02-Q1',
            cuId: 'C01',
            waId: 'C01-WA02',
            prompt:
              'Dalam gambar rajah skematik Kotak Agihan (DB) satu fasa, apakah urutan perlindungan yang betul dari bekalan masuk TNB hingga ke litar akhir?',
            diagramType: 'db_board',
            diagramLabel: 'Aliran Perlindungan DB Satu Fasa',
            diagramHighlight: 'MAIN_TO_MCB',
            options: [
              'Suis Utama (Isolator) → RCCB / ELCB → MCB Litar Akhir',
              'MCB Litar Akhir → Suis Utama → RCCB',
              'RCCB → Meter kWj → Suis Utama',
              'MCB → Fius Perkhidmatan TNB → Suis Utama',
            ],
            correctIndex: 0,
            explanation:
              'Bekalan daripada meter masuk ke Suis Utama (Double Pole Isolator), kemudian melalui RCCB (perlindungan arus bocor ke bumi), sebelum diagihkan kepada setiap MCB litar akhir.',
            points: 120,
          },
          {
            id: 'C01-WA02-Q2',
            cuId: 'C01',
            waId: 'C01-WA02',
            prompt:
              'Litar kawalan lampu tangga yang membolehkan satu lampu dihidupkan dari tingkat bawah dan dimatikan di tingkat atas memerlukan simbol suis jenis apakah?',
            diagramType: 'schematic_symbols',
            diagramLabel: 'Litar Kawalan Dua Kedudukan',
            diagramHighlight: 'TWO_WAY',
            options: [
              'Dua unit Suis Dua Hala (Two-way switch)',
              'Dua unit Suis Satu Hala bersiri',
              'Satu unit Suis Kutub Tunggal biasa',
              'Satu unit Pemutus Litar 32A',
            ],
            correctIndex: 0,
            explanation:
              'Kawalan lampu dari dua lokasi berasingan menggunakan sepasang Suis Dua Hala (2-Way Switch) yang disambung dengan dua dawai pengikat (strappers).',
            points: 120,
          },
          {
            id: 'C01-WA02-Q3',
            cuId: 'C01',
            waId: 'C01-WA02',
            prompt:
              'Dalam lukisan skematik DB, berapakah kadaran arus MCB piawai yang biasa dilabelkan untuk litar akhir lampu (1.5 mm²)?',
            diagramType: 'db_board',
            diagramLabel: 'Kadaran MCB Litar Lampu',
            diagramHighlight: 'MCB_6A',
            options: ['6A (Jenis B)', '32A (Jenis C)', '40A (Jenis D)', '63A'],
            correctIndex: 0,
            explanation:
              'Litar akhir lampu menggunakan kabel 1.5 mm² PVC dan dilindungi oleh MCB berkadaran 6A mengikut piawaian MS IEC 60364 / IEE.',
            points: 120,
          },
          {
            id: 'C01-WA02-Q4',
            cuId: 'C01',
            waId: 'C01-WA02',
            prompt:
              'Apakah perbezaan utama yang ditunjukkan pada lukisan skematik antara Litar Soket Gelang (Ring) dengan Litar Soket Jejari (Radial)?',
            diagramType: 'layout_plan',
            diagramLabel: 'Topologi Litar Gelang vs Jejari',
            diagramHighlight: 'RING_VS_RADIAL',
            options: [
              'Litar gelang bermula dan berakhir semula di terminal MCB 32A yang sama',
              'Litar gelang hanya menggunakan kabel saiz 1.0 mm²',
              'Litar jejari tidak memerlukan konduktor bumi (CPC)',
              'Litar gelang disambung tanpa melalui RCCB',
            ],
            correctIndex: 0,
            explanation:
              'Dalam Litar Gelang (Ring Final Circuit), kabel fasa, neutral, dan bumi membentuk gelung tertutup yang berpatah balik ke MCB 32A yang sama.',
            points: 120,
          },
          {
            id: 'C01-WA02-Q5',
            cuId: 'C01',
            waId: 'C01-WA02',
            prompt:
              'Pada lukisan skematik pemula litar penghawa dingin (Aircond 1.5 HP) atau pemanas air, apakah komponen suis pemencil yang wajib dilukis bersebelahan beban?',
            diagramType: 'schematic_symbols',
            diagramLabel: 'Pemencilan Beban Kuasa Tinggi',
            diagramHighlight: 'DP_SWITCH',
            options: [
              'Suis Dua Kutub (Double Pole Switch) 20A/32A dengan lampu penunjuk',
              'Suis loceng tekan sementara (Bell push)',
              'Suis malap (Dimmer) 400W',
              'Soket sambung 2-pin',
            ],
            correctIndex: 0,
            explanation:
              'Peralatan kuasa tinggi seperti unit penyaman udara dan pemanas air wajib dilukis dengan Suis Dua Kutub (DP Switch) 20A atau 32A untuk pemencilan fasa dan neutral serentak.',
            points: 120,
          },
        ],
      },
      {
        id: 'C01-WA03',
        cuId: 'C01',
        code: 'WA 03',
        title: 'Kira keperluan bahan',
        subtitle: 'Anggaran panjang kabel, saiz konduit & beban',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'C01-WA03-Q1',
            cuId: 'C01',
            waId: 'C01-WA03',
            prompt:
              'Sebuah rumah mempunyai 10 titik lampu 36W dan 4 kipas siling 75W pada 240V. Berapakah jumlah kuasa tersambung keseluruhan bagi litar pencahayaan ini?',
            diagramType: 'cable_calculation',
            diagramLabel: 'Pengiraan Jumlah Beban Tersambung',
            diagramHighlight: 'LOAD_CALC',
            options: ['660 W', '360 W', '900 W', '1200 W'],
            correctIndex: 0,
            explanation:
              'Jumlah kuasa = (10 × 36W) + (4 × 75W) = 360W + 300W = 660W. Arus anggaran = 660W / 240V = 2.75A, sesuai untuk satu litar MCB 6A.',
            points: 120,
          },
          {
            id: 'C01-WA03-Q2',
            cuId: 'C01',
            waId: 'C01-WA03',
            prompt:
              'Jika panjang laluan mendatar pelan ialah 8 meter dan terdapat 3 kali turun-naik dinding (setiap satu setinggi 2 meter), berapakah anggaran panjang kabel litar dengan tambahan 10% kelonggaran?',
            diagramType: 'cable_calculation',
            diagramLabel: 'Anggaran Panjang Kabel + Basi 10%',
            diagramHighlight: 'CABLE_LENGTH',
            options: ['15.4 meter', '10.0 meter', '8.8 meter', '22.0 meter'],
            correctIndex: 0,
            explanation:
              'Panjang asas = 8m + (3 × 2m) = 14m. Tambah 10% kelonggaran (basi sambungan & lengkungan) = 14m × 1.10 = 15.4 meter.',
            points: 120,
          },
          {
            id: 'C01-WA03-Q3',
            cuId: 'C01',
            waId: 'C01-WA03',
            prompt:
              'Mengapakah Faktor Kepelbagaian (Diversity Factor) diambil kira semasa mengira keperluan arus maksimum (Maximum Demand) di dalam jadual DB?',
            diagramType: 'cable_calculation',
            diagramLabel: 'Aplikasi Faktor Kepelbagaian (IEE)',
            diagramHighlight: 'DIVERSITY',
            options: [
              'Kerana tidak semua beban elektrik digunakan serentak pada beban penuh',
              'Untuk menaikkan bil elektrik pengguna secara automatik',
              'Kerana voltan TNB sentiasa turun kepada 110V',
              'Untuk mengelakkan penggunaan kabel bumi dalam rumah',
            ],
            correctIndex: 0,
            explanation:
              'Faktor kepelbagaian mengambil kira hakikat praktikal bahawa bukan semua peralatan dan soket beroperasi pada kapasiti penuh secara serentak.',
            points: 120,
          },
          {
            id: 'C01-WA03-Q4',
            cuId: 'C01',
            waId: 'C01-WA03',
            prompt:
              'Dalam jadual Bil Bahan (Bill of Materials - BOM), sekiranya satu litar akhir kuasa 16A/20A memerlukan kabel fasa, neutral, dan bumi sejauh 25m setiap konduktor, berapakah jumlah panjang kabel 2.5 mm² yang perlu ditempah?',
            diagramType: 'cable_calculation',
            diagramLabel: 'Jadual Bil Bahan (BOM) Kabel',
            diagramHighlight: 'THREE_CORE',
            options: ['75 meter (25m × 3 konduktor)', '25 meter sahaja', '50 meter', '100 meter'],
            correctIndex: 0,
            explanation:
              'Pendawaian konduit teras tunggal memerlukan 3 helai konduktor berasingan (Fasa, Neutral, Bumi), iaitu 25m × 3 = 75 meter kabel 2.5 mm².',
            points: 120,
          },
          {
            id: 'C01-WA03-Q5',
            cuId: 'C01',
            waId: 'C01-WA03',
            prompt:
              'Mengikut panduan faktor ruang konduit IEE (Space Factor 45%), mengapa bilangan kabel tidak boleh memenuhi 100% ruang dalam paip konduit?',
            diagramType: 'cable_calculation',
            diagramLabel: 'Faktor Ruang Konduit (Space Factor)',
            diagramHighlight: 'SPACE_FACTOR',
            options: [
              'Untuk pelesapan haba kabel dan memudahkan kerja penarikan kabel tanpa merosakkan penebat',
              'Supaya air hujan dapat mengalir melalui konduit dengan laju',
              'Untuk mengurangkan voltan bekalan daripada 240V ke 120V',
              'Supaya konduit lebih ringan ketika dicat',
            ],
            correctIndex: 0,
            explanation:
              'Ruang bebas sekurang-kurangnya 55% (pengisian maksimum 45%) diperlukan bagi membolehkan haba dilepaskan serta mengelakkan penebat terkoyak semasa penarikan kabel.',
            points: 120,
          },
        ],
      },
      {
        id: 'C01-WA04',
        cuId: 'C01',
        code: 'WA 04',
        title: 'Sediakan dokumen cadangan lukisan',
        subtitle: 'Semakan peraturan ST & dokumentasi teknikal',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'C01-WA04-Q1',
            cuId: 'C01',
            waId: 'C01-WA04',
            prompt:
              'Dokumen perundangan manakah yang menjadi rujukan utama keselamatan pemasangan elektrik satu fasa di Malaysia sebelum kertas kerja lukisan diluluskan?',
            diagramType: 'layout_plan',
            diagramLabel: 'Pematuhan Peraturan Elektrik Malaysia',
            diagramHighlight: 'REGULATION',
            options: [
              'Akta Bekalan Elektrik 1990 & Peraturan-Peraturan Elektrik 1994 (Suruhanjaya Tenaga)',
              'Akta Jalan, Parit dan Bangunan 1974 sahaja',
              'Kod Amalan Telekomunikasi 2001',
              'Garis Panduan Pengangkutan Maritim',
            ],
            correctIndex: 0,
            explanation:
              'Semua reka bentuk dan lukisan pendawaian di Malaysia mesti mematuhi Akta Bekalan Elektrik 1990, Peraturan-Peraturan Elektrik 1994, dan MS IEC 60364.',
            points: 120,
          },
          {
            id: 'C01-WA04-Q2',
            cuId: 'C01',
            waId: 'C01-WA04',
            prompt:
              'Semasa membentangkan kertas kerja cadangan lukisan kepada pelanggan, apakah item wajib yang mesti disertakan bersama pelan susun atur dan skematik?',
            diagramType: 'cable_calculation',
            diagramLabel: 'Kandungan Kertas Kerja Cadangan',
            diagramHighlight: 'PROPOSAL',
            options: [
              'Senarai Bil Bahan (BOM), jadual beban, dan anggaran kos pemasangan',
              'Sijil kelahiran juruelektrik',
              'Rekod cuaca tahunan kawasan perumahan',
              'Senarai harga perabot ruang tamu',
            ],
            correctIndex: 0,
            explanation:
              'Kertas kerja cadangan teknikal yang lengkap menggabungkan lukisan pelan, lukisan skematik DB, jadual pengiraan beban, Bil Bahan (BOM), dan anggaran kos.',
            points: 120,
          },
          {
            id: 'C01-WA04-Q3',
            cuId: 'C01',
            waId: 'C01-WA04',
            prompt:
              'Dalam semakan lukisan litar akhir soket alir keluar di bilik mandi atau berhampiran punca air, apakah kepekaan RCCB yang disyaratkan oleh peraturan?',
            diagramType: 'rccb_test',
            diagramLabel: 'Perlindungan RCCB Kawasan Lembap',
            diagramHighlight: 'RCCB_10MA',
            options: [
              '10 mA (kepekaan tinggi untuk pemanas air / bilik air)',
              '300 mA',
              '500 mA',
              '1000 mA',
            ],
            correctIndex: 0,
            explanation:
              'Mengikut Peraturan 36 Peraturan-Peraturan Elektrik 1994, litar di tempat hiburan awam atau litar pemanas air / bilik mandi memerlukan RCCB berkepekaan 10 mA.',
            points: 120,
          },
          {
            id: 'C01-WA04-Q4',
            cuId: 'C01',
            waId: 'C01-WA04',
            prompt:
              'Apakah tujuan utama Jadual Pengagihan Litar (Circuit Chart / Legend) diletakkan bersebelahan gambar rajah skematik?',
            diagramType: 'db_board',
            diagramLabel: 'Jadual Penandaan Litar DB',
            diagramHighlight: 'LEGEND',
            options: [
              'Menjelaskan nombor litar, saiz kabel, kadaran MCB, dan kawasan beban yang dikawal',
              'Menghias ruang kosong di atas kertas lukisan',
              'Menunjukkan nombor siri mesin pencetak pelan',
              'Menyenaraikan warna cat dinding bangunan',
            ],
            correctIndex: 0,
            explanation:
              'Jadual litar memudahkan juruelektrik dan pemeriksa mengenal pasti saiz kabel, kadaran MCB, serta bilik yang disambungkan pada setiap pemutus litar.',
            points: 120,
          },
          {
            id: 'C01-WA04-Q5',
            cuId: 'C01',
            waId: 'C01-WA04',
            prompt:
              'Jika semakan kertas kerja mendapati kejatuhan voltan (voltage drop) melebihi had 4% daripada voltan bekalan 240V, apakah langkah pembetulan dalam lukisan skematik?',
            diagramType: 'cable_calculation',
            diagramLabel: 'Kawalan Susutan Voltan (< 4%)',
            diagramHighlight: 'VDROP',
            options: [
              'Menaikkan saiz luas keratan rentas kabel (contohnya daripada 2.5 mm² kepada 4.0 mm²)',
              'Mengurangkan kadaran RCCB kepada 0 mA',
              'Menanggalkan konduktor bumi pada hujung litar',
              'Menggunakan kabel teras aluminium yang lebih nipis',
            ],
            correctIndex: 0,
            explanation:
              'Meningkatkan saiz keratan rentas kabel menurunkan rintangan konduktor (R = ρL/A), sekali gus mengurangkan susutan voltan supaya kekal dalam had maksimum 4%.',
            points: 120,
          },
        ],
      },
    ],
  },
  {
    id: 'C02',
    levelId: 'T2',
    competencyCategory: 'Core',
    code: 'CU 02',
    nossCode: 'F432-005-2:2019-C02',
    title: 'Pendawaian Satu Fasa',
    englishTitle: 'Single Phase Wiring',
    summary:
      'Penyediaan keperluan & PPE, pemasangan sistem pendawaian permukaan/konduit/trunking, serta pengujian dan pentauliahan mengikut peraturan.',
    emblemImage: '/src/assets/images/cu_wiring_emblem_1796001230165.jpg',
    workActivities: [
      {
        id: 'C02-WA01',
        cuId: 'C02',
        code: 'WA 01',
        title: 'Sediakan keperluan pendawaian',
        subtitle: 'PPE keselamatan, saiz kabel & kod warna MS IEC',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'C02-WA01-Q1',
            cuId: 'C02',
            waId: 'C02-WA01',
            prompt:
              'Mengikut piawaian kod warna kabel terkini di Malaysia (MS IEC / ST), apakah pasangan warna yang betul bagi konduktor Fasa (Live), Neutral, dan Bumi (Earth) satu fasa?',
            diagramType: 'cable_colors',
            diagramLabel: 'Kod Warna Kabel Piawai Malaysia',
            diagramHighlight: 'HARMONIZED',
            options: [
              'Fasa: Coklat · Neutral: Biru · Bumi: Hijau-Kuning',
              'Fasa: Biru · Neutral: Coklat · Bumi: Hitam',
              'Fasa: Hijau · Neutral: Merah · Bumi: Biru',
              'Fasa: Hitam · Neutral: Putih · Bumi: Coklat',
            ],
            correctIndex: 0,
            explanation:
              'Kod warna harmoni terkini untuk sistem satu fasa ialah Coklat (Live/Fasa), Biru (Neutral), dan jalur Hijau-Kuning (Protective Earth/Bumi).',
            points: 120,
          },
          {
            id: 'C02-WA01-Q2',
            cuId: 'C02',
            waId: 'C02-WA01',
            prompt:
              'Berapakah saiz luas keratan rentas minimum kabel kuprum bertebat PVC yang digunakan untuk litar akhir soket alir keluar 13A jenis jejari (MCB 20A)?',
            diagramType: 'cable_colors',
            diagramLabel: 'Pemilihan Saiz Kabel Litar Kuasa',
            diagramHighlight: 'SIZE_2_5',
            options: ['2.5 mm²', '1.0 mm²', '0.75 mm²', '1.5 mm²'],
            correctIndex: 0,
            explanation:
              'Litar akhir kuasa soket alir keluar 13A menggunakan kabel minimum 2.5 mm² bagi menampung keupayaan membawa arus 20A (jejari) atau 32A (gelang).',
            points: 120,
          },
          {
            id: 'C02-WA01-Q3',
            cuId: 'C02',
            waId: 'C02-WA01',
            prompt:
              'Peralatan Pelindung Diri (PPE) manakah yang wajib dipakai ketika menggerudi dinding konkrit untuk pemasangan konduit dan soket?',
            diagramType: 'loto_safety',
            diagramLabel: 'Pematuhan PPE Kerja Pendawaian',
            diagramHighlight: 'PPE_DRILL',
            options: [
              'Cermin mata keselamatan (safety goggles), topeng habuk, dan kasut keselamatan berpenebat',
              'Selipar getah nipis tanpa perlindungan mata',
              'Sarung tangan kapas basah',
              'Cermin mata hitam biasa',
            ],
            correctIndex: 0,
            explanation:
              'Menggerudi konkrit menghasilkan serpihan batu dan habuk halus; gogal keselamatan, pelindung pernafasan, dan kasut keselamatan penebat elektrik wajib digunakan.',
            points: 120,
          },
          {
            id: 'C02-WA01-Q4',
            cuId: 'C02',
            waId: 'C02-WA01',
            prompt:
              'Alatan tangan manakah yang paling sesuai digunakan untuk menanggalkan penebat luar kabel PVC tanpa mencederakan urat dawai kuprum di dalamnya?',
            diagramType: 'cable_colors',
            diagramLabel: 'Alatan Tangan Penyediaan Kabel',
            diagramHighlight: 'WIRE_STRIPPER',
            options: [
              'Penjalur kabel (Wire Stripper) mengikut saiz tolok',
              'Gergaji besi (Hacksaw)',
              'Pahat kayu rata',
              'Tukul besi',
            ],
            correctIndex: 0,
            explanation:
              'Wire stripper mempunyai takuk mengikut diameter konduktor (1.5/2.5/4.0 mm²) supaya penebat ditanggalkan bersih tanpa menggores urat kuprum.',
            points: 120,
          },
          {
            id: 'C02-WA01-Q5',
            cuId: 'C02',
            waId: 'C02-WA01',
            prompt:
              'Mengapakah kasut keselamatan juruelektrik tidak boleh mempunyai paku besi terdedah di tapak dan perlu memenuhi penarafan penebatan elektrik (EH)?',
            diagramType: 'loto_safety',
            diagramLabel: 'Keselamatan Penebat Elektrik Diri',
            diagramHighlight: 'EH_BOOTS',
            options: [
              'Untuk mengelakkan laluan arus bocor melalui badan ke bumi sekiranya tersentuh punca hidup',
              'Supaya lebih laju berlari di dalam bengkel',
              'Untuk menarik kabel dari siling dengan lebih kuat',
              'Agar tapak kasut bertindak sebagai konduktor pembumian',
            ],
            correctIndex: 0,
            explanation:
              'Tapak kasut berpenebat tinggi (Electrical Hazard) meningkatkan rintangan antara tubuh juruelektrik dengan lantai bumi bagi mengurangkan risiko renjatan.',
            points: 120,
          },
        ],
      },
      {
        id: 'C02-WA02',
        cuId: 'C02',
        code: 'WA 02',
        title: 'Laksanakan pendawaian satu fasa',
        subtitle: 'Permukaan, konduit, trunking & pemasangan DB',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'C02-WA02-Q1',
            cuId: 'C02',
            waId: 'C02-WA02',
            prompt:
              'Dalam pendawaian suis satu hala bagi litar lampu, konduktor manakah yang MESTI diputuskan oleh suis?',
            diagramType: 'db_board',
            diagramLabel: 'Pendawaian Suis & Pemegang Lampu',
            diagramHighlight: 'SWITCH_LIVE',
            options: [
              'Konduktor Fasa (Live) sahaja',
              'Konduktor Neutral sahaja',
              'Konduktor Bumi (CPC) sahaja',
              'Konduktor Neutral dan Bumi serentak',
            ],
            correctIndex: 0,
            explanation:
              'Mengikut peraturan kekutuban, suis kutub tunggal MESTI memutuskan konduktor Fasa (Live) supaya pemegang lampu tidak bervoltan apabila suis dimatikan.',
            points: 130,
          },
          {
            id: 'C02-WA02-Q2',
            cuId: 'C02',
            waId: 'C02-WA02',
            prompt:
              'Semasa memasang sistem pendawaian konduit GI (Galvanized Iron) yang terdedah kepada bahagian logam, apakah tindakan pembumian wajib terhadap konduit logam tersebut?',
            diagramType: 'cable_colors',
            diagramLabel: 'Pembumian Konduit Logam (GI)',
            diagramHighlight: 'GI_EARTH',
            options: [
              'Menyambungkan konduit logam ke Terminal Bumi Utama melalui konduktor pelindung',
              'Mengecat konduit supaya tidak perlu dibumikan',
              'Menyambungkan konduit ke bar Neutral di dalam DB',
              'Membiarkannya terasing tanpa sambungan bumi',
            ],
            correctIndex: 0,
            explanation:
              'Semua bahagian logam terdedah termasuk konduit GI dan trunking logam mesti dibumikan dengan berkesan untuk mengelakkan bahaya sentuhan tidak langsung.',
            points: 130,
          },
          {
            id: 'C02-WA02-Q3',
            cuId: 'C02',
            waId: 'C02-WA02',
            prompt:
              'Dalam pemasangan Kotak Agihan (DB), kepekaan RCCB piawai manakah yang digunakan untuk melindungi litar soket alir keluar 13A kegunaan am di kediaman?',
            diagramType: 'rccb_test',
            diagramLabel: 'Pemilihan Kepekaan RCCB Soket 13A',
            diagramHighlight: 'RCCB_30MA',
            options: ['30 mA', '100 mA', '300 mA', '500 mA'],
            correctIndex: 0,
            explanation:
              'Litar soket alir keluar 13A memerlukan perlindungan tambahan RCCB berkadaran 30 mA (0.03A) bagi melindungi pengguna daripada renjatan elektrik berbahaya.',
            points: 130,
          },
          {
            id: 'C02-WA02-Q4',
            cuId: 'C02',
            waId: 'C02-WA02',
            prompt:
              'Apakah jenis pendawaian yang menggunakan saluran logam atau PVC berpenutup boleh buka untuk laluan kabel berkapasiti banyak di bengkel atau bangunan komersial?',
            diagramType: 'layout_plan',
            diagramLabel: 'Sistem Pendawaian Saluran Berpenutup',
            diagramHighlight: 'TRUNKING',
            options: [
              'Pendawaian Sesalur (Trunking)',
              'Pendawaian Klip Timah Permukaan',
              'Pendawaian Tersembunyi Plaster',
              'Pendawaian Kabel Fleksibel',
            ],
            correctIndex: 0,
            explanation:
              'Trunking (sesalur) mempunyai penutup boleh tanggal yang memudahkan pemasangan, penambahan, dan penyelenggaraan bilangan kabel yang banyak.',
            points: 130,
          },
          {
            id: 'C02-WA02-Q5',
            cuId: 'C02',
            waId: 'C02-WA02',
            prompt:
              'Apabila menyambung soket alir keluar 13A mengikut pandangan belakang terminal, mengapakah terminal Fasa (L), Neutral (N), dan Bumi (E) mesti diketatkan tanpa tembaga terdedah keluar dari blok?',
            diagramType: 'db_board',
            diagramLabel: 'Terminasi Kemas Pada Soket 13A',
            diagramHighlight: 'TERMINATION',
            options: [
              'Mengelakkan sambungan longgar yang menghasilkan haba lampau serta risiko litar pintas',
              'Supaya soket dapat menerima voltan 415V tiga fasa',
              'Untuk memanjangkan jarak litar gelang',
              'Supaya suis soket dapat berfungsi tanpa fius palam',
            ],
            correctIndex: 0,
            explanation:
              'Sambungan longgar meningkatkan rintangan sentuhan yang menjana haba (punca kebakaran), manakala penebat yang betul mengelakkan litar pintas sesama terminal.',
            points: 130,
          },
        ],
      },
      {
        id: 'C02-WA03',
        cuId: 'C02',
        code: 'WA 03',
        title: 'Uji dan tauliah pendawaian',
        subtitle: 'Keterusan, Megger 500V, kekutuban & RCCB',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'C02-WA03-Q1',
            cuId: 'C02',
            waId: 'C02-WA03',
            prompt:
              'Mengikut urutan ujian mati (Dead Tests) sebelum bekalan dihidupkan, ujian apakah yang MESTI dijalankan terlebih dahulu?',
            diagramType: 'megger_test',
            diagramLabel: 'Urutan Ujian Pentauliahan IEE',
            diagramHighlight: 'CONTINUITY_FIRST',
            options: [
              'Ujian Keterusan (Continuity Test) termasuk konduktor perlindungan bumi',
              'Ujian Trip RCCB dengan bekalan 240V hidup',
              'Ujian Impedans Gelung Bumi hidup',
              'Ujian kecerahan lampu dengan bekalan TNB',
            ],
            correctIndex: 0,
            explanation:
              'Ujian Keterusan dijalankan terlebih dahulu dalam keadaan mati (tiada bekalan) untuk memastikan semua sambungan bumi dan gelang bersambung sempurna.',
            points: 140,
          },
          {
            id: 'C02-WA03-Q2',
            cuId: 'C02',
            waId: 'C02-WA03',
            prompt:
              'Berapakah voltan ujian DC dan nilai bacaan rintangan penebatan minimum yang diterima bagi sistem pendawaian satu fasa 240V menggunakan Insulation Tester (Megger)?',
            diagramType: 'megger_test',
            diagramLabel: 'Ujian Rintangan Penebatan (Megger)',
            diagramHighlight: 'MEGGER_500V',
            options: [
              '500V DC · Minimum ≥ 1.0 MΩ',
              '12V DC · Minimum ≥ 0.1 Ω',
              '240V AC · Maksimum ≤ 0.5 Ω',
              '1000V AC · Minimum ≥ 0.01 MΩ',
            ],
            correctIndex: 0,
            explanation:
              'Pendawaian 240V diuji pada 500V DC dan mestilah mencatat rintangan penebatan sekurang-kurangnya 1.0 MΩ antara konduktor hidup dengan neutral/bumi.',
            points: 140,
          },
          {
            id: 'C02-WA03-Q3',
            cuId: 'C02',
            waId: 'C02-WA03',
            prompt:
              'Sebelum menjalankan Ujian Rintangan Penebatan (500V DC) pada litar pendawaian, apakah tindakan wajib terhadap lampu, peralatan elektronik, dan suis kawalan?',
            diagramType: 'megger_test',
            diagramLabel: 'Persediaan Ujian 500V DC',
            diagramHighlight: 'ISOLATE_LOADS',
            options: [
              'Tanggalkan beban elektronik/lampu tetapi hidupkan (ON) semua suis dinding',
              'Biarkan komputer dan televisyen terpasang pada soket',
              'Matikan (OFF) suis utama dan biarkan lampu terpasang',
              'Sambungkan Fasa terus ke Bumi sebelum menekan butang TEST',
            ],
            correctIndex: 0,
            explanation:
              'Voltan tinggi 500V DC boleh merosakkan komponen elektronik/lampu, jadi beban ditanggalkan; semua suis di-ON-kan agar keseluruhan kabel fasa sehingga ke beban turut diuji.',
            points: 140,
          },
          {
            id: 'C02-WA03-Q4',
            cuId: 'C02',
            waId: 'C02-WA03',
            prompt:
              'Apakah objektif utama Ujian Kekutuban (Polarity Test) pada pemegang lampu jenis skru Edison dan soket alir keluar 13A?',
            diagramType: 'db_board',
            diagramLabel: 'Pengesahan Kekutuban Terminal',
            diagramHighlight: 'POLARITY',
            options: [
              'Memastikan sesentuh tengah skru Edison & terminal kanan soket disambung ke konduktor Fasa',
              'Mengukur suhu bilik suis utama',
              'Mengira jumlah kilowatt-jam meter TNB',
              'Menentukan panjang konduit PVC di siling',
            ],
            correctIndex: 0,
            explanation:
              'Kekutuban yang betul memastikan sesentuh tengah (center contact) lampu Edison dan pin kanan (pandangan hadapan soket) sentiasa disambung pada Fasa, bukan Neutral.',
            points: 140,
          },
          {
            id: 'C02-WA03-Q5',
            cuId: 'C02',
            waId: 'C02-WA03',
            prompt:
              'Semasa menguji RCCB 30 mA pada arus ujian berkadaran (1× IΔn = 30 mA), berapakah masa pelantikan (trip time) maksimum yang dibenarkan untuk lulus pentauliahan?',
            diagramType: 'rccb_test',
            diagramLabel: 'Masa Pelantikan RCCB (ms)',
            diagramHighlight: 'TRIP_TIME',
            options: [
              'Kurang atau sama dengan 300 ms (≤ 0.3 saat)',
              'Antara 2 hingga 5 saat',
              'Tepat 10 saat',
              'Tidak perlu trip pada 30 mA',
            ],
            correctIndex: 0,
            explanation:
              'Mengikut piawaian MS IEC 61008, RCCB jenis am pada arus 1× IΔn (30 mA) mesti terpelantik dalam tempoh ≤ 300 ms (dan ≤ 40 ms pada ujian 5× IΔn).',
            points: 140,
          },
        ],
      },
    ],
  },
  {
    id: 'C03',
    levelId: 'T2',
    competencyCategory: 'Core',
    code: 'CU 03',
    nossCode: 'F432-005-2:2019-C03',
    title: 'Penyelenggaraan Sistem Satu Fasa',
    englishTitle: 'Single Phase System Maintenance',
    summary:
      'Penyelenggaraan rutin, pembetulan kerosakan (litar pintas, terbuka, kerosakan bumi), dan penyelenggaraan pencegahan serta LOTO.',
    emblemImage: '/src/assets/images/cu_maintenance_emblem_1796001230634.jpg',
    workActivities: [
      {
        id: 'C03-WA01',
        cuId: 'C03',
        code: 'WA 01',
        title: 'Penyelenggaraan rutin',
        subtitle: 'Pemeriksaan visual, suhu terminal & ujian butang T',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'C03-WA01-Q1',
            cuId: 'C03',
            waId: 'C03-WA01',
            prompt:
              'Apakah fungsi butang bertanda "T" (Test) pada unit RCCB yang perlu ditekan secara berkala (sebulan sekali) semasa penyelenggaraan rutin?',
            diagramType: 'rccb_test',
            diagramLabel: 'Ujian Mekanikal Butang T RCCB',
            diagramHighlight: 'TEST_BUTTON',
            options: [
              'Mensimulasikan ketidakseimbangan arus kecil untuk memastikan mekanisme pelantikan berfungsi',
              'Menetapkan semula jam digital pada meter TNB',
              'Menambahkan voltan bekalan rumah kepada 415V',
              'Menukar kadaran MCB daripada 16A ke 32A',
            ],
            correctIndex: 0,
            explanation:
              'Menekan butang "T" mengalirkan arus ujian melalui perintang dalaman untuk membuktikan gegelung dan mekanisme mekanikal RCCB tidak tersangkut.',
            points: 120,
          },
          {
            id: 'C03-WA01-Q2',
            cuId: 'C03',
            waId: 'C03-WA01',
            prompt:
              'Semasa pemeriksaan visual berkala di dalam Kotak Agihan (DB), kesan hangus atau penebat kabel yang berubah warna perang di terminal MCB menunjukkan masalah apa?',
            diagramType: 'db_board',
            diagramLabel: 'Pemeriksaan Termal Terminal DB',
            diagramHighlight: 'LOOSE_HOTSPOT',
            options: [
              'Sambungan skru terminal longgar atau beban lampau berterusan (pemanasan setempat)',
              'Kabel tersebut terlalu berkualiti tinggi',
              'Voltan TNB terlalu rendah pada waktu malam',
              'Penutup DB diperbuat daripada plastik PVC',
            ],
            correctIndex: 0,
            explanation:
              'Skru terminal yang longgar menyebabkan arka mikro dan rintangan tinggi, menghasilkan kepanasan melampau yang menghanguskan penebat PVC.',
            points: 120,
          },
          {
            id: 'C03-WA01-Q3',
            cuId: 'C03',
            waId: 'C03-WA01',
            prompt:
              'Alat pengukur manakah yang membolehkan juruelektrik memeriksa arus beban litar yang sedang beroperasi di dalam DB tanpa perlu memotong atau membuka sambungan kabel?',
            diagramType: 'clamp_meter',
            diagramLabel: 'Pengukuran Arus Tanpa Putus Litar',
            diagramHighlight: 'CLAMP_CHECK',
            options: [
              'Meter Pengapit (Clamp Meter)',
              'Insulation Tester 1000V',
              'Pembaris keluli',
              'Penguji soket neon sahaja',
            ],
            correctIndex: 0,
            explanation:
              'Clamp meter mengepit satu konduktor fasa sahaja untuk mengukur arus AC secara induksi magnet tanpa mengganggu operasi litar.',
            points: 120,
          },
          {
            id: 'C03-WA01-Q4',
            cuId: 'C03',
            waId: 'C03-WA01',
            prompt:
              'Semasa penyelenggaraan rutin kotak elektrod bumi (Earth Chamber), apakah yang perlu diperiksa untuk memastikan sistem pembumian kekal selamat?',
            diagramType: 'megger_test',
            diagramLabel: 'Pemeriksaan Elektrod Pembumian',
            diagramHighlight: 'EARTH_CHAMBER',
            options: [
              'Pengapit tembaga bebas karat, sambungan ketat, dan nilai rintangan bumi rendah',
              'Elektrod bumi disalut dengan cat minyak kalis air sepenuhnya',
              'Kabel bumi dipotong bagi mengurangkan panjang',
              'Kotak bumi diisi dengan minyak pelincir enjin',
            ],
            correctIndex: 0,
            explanation:
              'Kakisan pada pengapit elektrod bumi meningkatkan rintangan ke bumi; pemeriksaan rutin memastikan sentuhan kuprum kekal bersih dan ketat.',
            points: 120,
          },
          {
            id: 'C03-WA01-Q5',
            cuId: 'C03',
            waId: 'C03-WA01',
            prompt:
              'Mengapakah label penandaan litar pada muka hadapan Kotak Agihan (DB) mesti dikemas kini setiap kali kerja penyelenggaraan atau pengubahsuaian dibuat?',
            diagramType: 'db_board',
            diagramLabel: 'Rekod & Pelabelan Semasa DB',
            diagramHighlight: 'DB_LABEL',
            options: [
              'Memudahkan pemencilan pantas litar yang betul semasa kecemasan atau kerja pembaikan akan datang',
              'Untuk menggantikan fungsi MCB secara kekal',
              'Supaya bil air bulanan berkurangan',
              'Untuk meningkatkan kepekaan RCCB secara automatik',
            ],
            correctIndex: 0,
            explanation:
              'Pelabelan DB yang tepat adalah syarat keselamatan kritikal supaya sesiapa sahaja dapat mematikan litar yang tepat dengan segera ketika kecemasan.',
            points: 120,
          },
        ],
      },
      {
        id: 'C03-WA02',
        cuId: 'C03',
        code: 'WA 02',
        title: 'Penyelenggaraan pembetulan (corrective)',
        subtitle: 'Diagnosa litar pintas, litar terbuka & kerosakan bumi',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'C03-WA02-Q1',
            cuId: 'C03',
            waId: 'C03-WA02',
            prompt:
              'Apabila soket alir keluar diuji dengan multimeter dalam keadaan mati dan didapati rintangan antara konduktor Fasa (L) dan Neutral (N) ialah hampir 0.2 Ω (dengan semua beban dicabut), apakah jenis kerosakan tersebut?',
            diagramType: 'fault_diagnosis',
            diagramLabel: 'Diagnosa Litar Pintas (Short Circuit)',
            diagramHighlight: 'SHORT_L_N',
            options: [
              'Litar Pintas (Short Circuit) antara Fasa dan Neutral',
              'Litar Terbuka (Open Circuit) pada kabel bumi',
              'Susutan voltan normal',
              'Bebanan seimbang sempurna',
            ],
            correctIndex: 0,
            explanation:
              'Apabila semua beban dicabut, rintangan L–N sepatutnya infiniti (OL / >1 MΩ). Bacaan ~0.2 Ω membuktikan Fasa dan Neutral bersentuhan langsung (litar pintas).',
            points: 140,
          },
          {
            id: 'C03-WA02-Q2',
            cuId: 'C03',
            waId: 'C03-WA02',
            prompt:
              'Jika pemutus litar RCCB terus terpelantik (trip) sejurus suis pemanas air dihidupkan walaupun MCB masih kekal ON, apakah punca kerosakan paling berkemungkinan?',
            diagramType: 'fault_diagnosis',
            diagramLabel: 'Pengasingan Kerosakan Bumi (Earth Fault)',
            diagramHighlight: 'EARTH_LEAK',
            options: [
              'Kebocoran arus ke bumi (Earth Leakage) di dalam elemen pemanas atau kabelnya',
              'Fius palam 13A terbakar',
              'Lampu bilik tidur mengalami litar terbuka',
              'Kekerapan bekalan TNB naik ke 60Hz',
            ],
            correctIndex: 0,
            explanation:
              'RCCB hanya trip apabila wujud perbezaan arus antara Fasa dan Neutral (kebocoran arus ke bumi). Elemen pemanas air yang bocor menyebabkan arus mengalir ke badan bumi.',
            points: 140,
          },
          {
            id: 'C03-WA02-Q3',
            cuId: 'C03',
            waId: 'C03-WA02',
            prompt:
              'Sebuah litar soket gelang (Ring) diuji di DB dan menunjukkan bacaan rintangan konduktor Fasa (r1) ialah infiniti (OL), walaupun setiap soket masih mendapat bekalan 240V. Apakah kerosakannya?',
            diagramType: 'fault_diagnosis',
            diagramLabel: 'Kerosakan Litar Gelang Terputus',
            diagramHighlight: 'BROKEN_RING',
            options: [
              'Gelung Fasa terputus (Open Circuit dalam gelang), menjadikan ia dua litar jejari berisiko beban lampau',
              'Kabel Fasa dan Bumi bersentuhan di DB',
              'MCB 32A rosak sepenuhnya',
              'Voltan rumah meningkat kepada 415V',
            ],
            correctIndex: 0,
            explanation:
              'Jika gelang terputus di satu titik, arus tetap sampai dari sebelah satu lagi tetapi kabel 2.5 mm² kini menanggung arus sehingga 32A pada satu cabang sahaja (bahaya terlalu panas).',
            points: 140,
          },
          {
            id: 'C03-WA02-Q4',
            cuId: 'C03',
            waId: 'C03-WA02',
            prompt:
              'Semasa mengesan kerosakan RCCB terpelantik tanpa beban tersambung, mengapa langkah pertama adalah mematikan semua MCB litar akhir sebelum mengujinya satu per satu?',
            diagramType: 'rccb_test',
            diagramLabel: 'Teknik Pecah Bahagi (Half-Split / Isolation)',
            diagramHighlight: 'ISOLATE_MCB',
            options: [
              'Untuk mengasingkan dan mengenal pasti litar akhir mana yang mempunyai kebocoran Fasa-Bumi atau Neutral-Bumi',
              'Supaya semua MCB menjadi lebih panas',
              'Untuk memadamkan bacaan meter kWj TNB',
              'Kerana suis utama hanya boleh ON jika semua MCB rosak',
            ],
            correctIndex: 0,
            explanation:
              'Dengan menutup semua MCB dan menaikkannya satu demi satu (atau memutuskan neutral bagi kerosakan N-E), litar yang bermasalah dapat dikesan dengan pantas.',
            points: 140,
          },
          {
            id: 'C03-WA02-Q5',
            cuId: 'C03',
            waId: 'C03-WA02',
            prompt:
              'Mengapakah kerosakan sambungan Neutral-ke-Bumi (N-E Fault) boleh menyebabkan RCCB terpelantik walaupun MCB bagi litar rosak itu sudah dimatikan (OFF)?',
            diagramType: 'fault_diagnosis',
            diagramLabel: 'Fenomena Kerosakan Neutral-Ke-Bumi',
            diagramHighlight: 'NEUTRAL_EARTH',
            options: [
              'Kerana MCB hanya memutuskan konduktor Fasa, manakala Neutral masih bersambung ke bar Neutral bersama litar lain',
              'Kerana kabel Neutral membawa voltan 500V DC',
              'Kerana MCB berkadaran terlalu kecil',
              'Kerana bumi membekalkan arus terus ke lampu',
            ],
            correctIndex: 0,
            explanation:
              'MCB kutub tunggal hanya memutuskan Fasa; oleh itu jika ada beban lain beroperasi, sebahagian arus pulang melalui bar Neutral dan bocor ke Bumi melalui kerosakan N-E tersebut.',
            points: 140,
          },
        ],
      },
      {
        id: 'C03-WA03',
        cuId: 'C03',
        code: 'WA 03',
        title: 'Penyelenggaraan pencegahan (preventive)',
        subtitle: 'Prosedur LOTO, jadual berkala & naik taraf keselamatan',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'C03-WA03-Q1',
            cuId: 'C03',
            waId: 'C03-WA03',
            prompt:
              'Apakah maksud dan tujuan prosedur LOTO (Lock-Out Tag-Out) sebelum memulakan kerja penyelenggaraan pencegahan pada papan suis?',
            diagramType: 'loto_safety',
            diagramLabel: 'Prosedur Keselamatan LOTO',
            diagramHighlight: 'LOTO_LOCK',
            options: [
              'Mengunci pemencil pada kedudukan OFF dan meletakkan tag amaran supaya bekalan tidak dihidupkan secara tidak sengaja',
              'Mengunci pintu stor peralatan selepas waktu kerja',
              'Menanda harga alat ganti di dalam kotak alatan',
              'Menguji RCCB dengan menjirus air pada kotak agihan',
            ],
            correctIndex: 0,
            explanation:
              'LOTO memastikan punca tenaga dipencilkan secara fizikal dengan mangga kunci peribadi juruelektrik dan kad amaran bagi mengelakkan renjatan maut.',
            points: 130,
          },
          {
            id: 'C03-WA03-Q2',
            cuId: 'C03',
            waId: 'C03-WA03',
            prompt:
              'Selepas mengunci suis pemencil dalam prosedur LOTO, apakah langkah kritikal seterusnya ("Prove Dead") sebelum menyentuh busbar atau terminal kabel?',
            diagramType: 'loto_safety',
            diagramLabel: 'Ujian Pengesahan Mati (Prove-Test-Prove)',
            diagramHighlight: 'PROVE_DEAD',
            options: [
              'Menguji penguji voltan pada sumber hidup diketahui, mengesahkan 0V pada litar kerja, dan menguji semula penguji voltan',
              'Menyentuh terus busbar dengan belakang tapak tangan',
              'Bertanya kepada rakan sekerja tanpa menggunakan meter',
              'Mematikan lampu bengkel sahaja',
            ],
            correctIndex: 0,
            explanation:
              'Kaedah Prove–Test–Prove dengan penguji voltan dua kutub (Voltage Indicator) mengesahkan alat penguji berfungsi dan litar benar-benar sifar volt.',
            points: 130,
          },
          {
            id: 'C03-WA03-Q3',
            cuId: 'C03',
            waId: 'C03-WA03',
            prompt:
              'Semasa penyelenggaraan pencegahan di sebuah bengkel lama, anda mendapati penebat kabel PVC telah menjadi keras, rapuh, dan mencatat bacaan Megger 0.4 MΩ. Apakah tindakan terbaik?',
            diagramType: 'megger_test',
            diagramLabel: 'Penilaian Penuaan Penebat (< 1.0 MΩ)',
            diagramHighlight: 'MEGGER_FAIL',
            options: [
              'Menggantikan kabel litar berkenaan (pendawaian semula) kerana penebatnya gagal had minimum 1.0 MΩ',
              'Membalut sedikit pita penebat di dalam DB dan membiarkannya',
              'Menukar MCB 16A kepada MCB 40A',
              'Mengabaikan bacaan selagi lampu masih menyala',
            ],
            correctIndex: 0,
            explanation:
              'Bacaan rintangan penebatan di bawah 1.0 MΩ menunjukkan kemerosotan penebat yang serius dan berisiko tinggi mengakibatkan kebocoran arus serta kebakaran.',
            points: 130,
          },
          {
            id: 'C03-WA03-Q4',
            cuId: 'C03',
            waId: 'C03-WA03',
            prompt:
              'Mengapakah penggunaan fius dawai boleh tukar (rewireable fuse) lama digalakkan dinaik taraf kepada MCB semasa penyelenggaraan pencegahan?',
            diagramType: 'db_board',
            diagramLabel: 'Naik Taraf Perlindungan Fius Ke MCB',
            diagramHighlight: 'MCB_UPGRADE',
            options: [
              'MCB mempunyai ciri pelantikan yang tepat, selamat ditetapkan semula, dan menghalang pengguna menukar dawai fius yang salah kadaran',
              'MCB tidak memerlukan wayar Neutral di dalam rumah',
              'MCB menggandakan voltan daripada 240V kepada 480V',
              'Fius lama tidak boleh mengalirkan arus ulang-alik',
            ],
            correctIndex: 0,
            explanation:
              'MCB bertindak lebih pantas dan tepat pada beban lampau serta litar pintas, selain mengelakkan bahaya orang awam menggantikan dawai fius dengan dawai kuprum tebal.',
            points: 130,
          },
          {
            id: 'C03-WA03-Q5',
            cuId: 'C03',
            waId: 'C03-WA03',
            prompt:
              'Apakah manfaat utama menyimpan Buku Log Penyelenggaraan Pencegahan (Preventive Maintenance Log) bagi setiap pemasangan elektrik?',
            diagramType: 'layout_plan',
            diagramLabel: 'Rekod Trend Kesihatan Sistem',
            diagramHighlight: 'LOGBOOK',
            options: [
              'Mengesan trend penurunan rintangan penebat atau kenaikan suhu sebelum kerosakan besar berlaku',
              'Untuk dijadikan dokumen iklan jualan rumah',
              'Menggantikan keperluan ujian Megger pada masa depan',
              'Membolehkan juruelektrik bekerja tanpa LOTO',
            ],
            correctIndex: 0,
            explanation:
              'Rekod sejarah bacaan rintangan penebatan, impedans bumi, dan masa trip RCCB membantu mengenal pasti kemerosotan awal sebelum kegagalan sistem berlaku.',
            points: 130,
          },
        ],
      },
    ],
  },
  {
    id: 'C04',
    levelId: 'T2',
    competencyCategory: 'Core',
    code: 'CU 04',
    nossCode: 'F432-005-2:2019-C04',
    title: 'Motor Satu Fasa & Kawalan Motor',
    englishTitle: 'Single Phase Motor & Motor Control',
    summary:
      'Penyediaan keperluan motor 1-fasa, pemasangan pemula DOL (penyentuh, OLR, punat tekan), serta pengujian & pentauliahan sistem motor.',
    emblemImage: '/src/assets/images/cu_motor_emblem_1796001231135.jpg',
    workActivities: [
      {
        id: 'C04-WA01',
        cuId: 'C04',
        code: 'WA 01',
        title: 'Sediakan keperluan pemasangan',
        subtitle: 'Jenis motor 1-fasa, plat nama & saiz pemula DOL',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'C04-WA01-Q1',
            cuId: 'C04',
            waId: 'C04-WA01',
            prompt:
              'Mengapakah motor aruhan satu fasa memerlukan belitan tambahan (starting winding) bersama kapasitor atau suis empar untuk mula berputar?',
            diagramType: 'motor_terminals',
            diagramLabel: 'Prinsip Permulaan Motor Satu Fasa',
            diagramHighlight: 'CAPACITOR_START',
            options: [
              'Bekalan satu fasa hanya menghasilkan medan magnet berdenyut, bukan medan magnet berputar secara semula jadi',
              'Untuk menukar bekalan AC menjadi DC di dalam stator',
              'Kerana pemutar (rotor) diperbuat daripada plastik',
              'Untuk mengurangkan kelajuan motor kepada 0 RPM',
            ],
            correctIndex: 0,
            explanation:
              'Satu belitan tunggal hanya mencipta medan berdenyut tanpa daya kilas mula; kapasitor mencipta anjakan fasa hampir 90° pada belitan mula untuk menghasilkan medan magnet berputar.',
            points: 130,
          },
          {
            id: 'C04-WA01-Q2',
            cuId: 'C04',
            waId: 'C04-WA01',
            prompt:
              'Pada plat nama (Nameplate) sebuah motor satu fasa tercatat: 240V, 50Hz, FLC = 8.5A. Apakah maksud "FLC = 8.5A" bagi menentukan pelarasan Geganti Beban Lampau (OLR)?',
            diagramType: 'motor_terminals',
            diagramLabel: 'Spesifikasi Plat Nama Motor (Nameplate)',
            diagramHighlight: 'NAMEPLATE_FLC',
            options: [
              'Full Load Current (Arus Beban Penuh), iaitu arus kendalian maksimum berterusan pada beban penuh',
              'Arus litar pintas sementara',
              'Kekerapan putaran aci dalam saat',
              'Voltan minimum gegelung penyentuh',
            ],
            correctIndex: 0,
            explanation:
              'FLC (Full Load Current) ialah rujukan utama untuk melaras julat arus trip Geganti Beban Lampau (Overload Relay) biasanya pada 100% hingga 105% FLC.',
            points: 130,
          },
          {
            id: 'C04-WA01-Q3',
            cuId: 'C04',
            waId: 'C04-WA01',
            prompt:
              'Dalam sistem penghidup terus pada talian (Direct-On-Line / DOL Starter), komponen manakah yang bertindak melindungi motor daripada arus lebihan berpanjangan (beban lampau mekanikal)?',
            diagramType: 'dol_ladder',
            diagramLabel: 'Fungsi Perlindungan Pemula DOL',
            diagramHighlight: 'OLR_FUNCTION',
            options: [
              'Geganti Beban Lampau Terma (Thermal Overload Relay / OLR)',
              'Suis Tekan Mula (Start Pushbutton NO)',
              'Lampu penunjuk hijau',
              'Kapasitor larian motor',
            ],
            correctIndex: 0,
            explanation:
              'OLR mengesan haba akibat arus beban lampau dan membuka sesentuh kawalan 95–96 (NC) untuk mematikan gegelung penyentuh sebelum belitan motor terbakar.',
            points: 130,
          },
          {
            id: 'C04-WA01-Q4',
            cuId: 'C04',
            waId: 'C04-WA01',
            prompt:
              'Antara jenis motor satu fasa berikut, yang manakah menghasilkan daya kilas permulaan (starting torque) paling tinggi untuk memacu pemampat atau pam berat?',
            diagramType: 'motor_terminals',
            diagramLabel: 'Perbandingan Daya Kilas Motor 1-Fasa',
            diagramHighlight: 'HIGH_TORQUE',
            options: [
              'Motor Mula Kapasitor-Larian Kapasitor (Capacitor-Start Capacitor-Run)',
              'Motor Kutub Teduh (Shaded Pole Motor)',
              'Motor Fasa Belah tanpa kapasitor',
              'Motor segerak jam dinding',
            ],
            correctIndex: 0,
            explanation:
              'Gabungan kapasitor mula bernilai tinggi (untuk daya kilas permulaan tinggi) dan kapasitor larian (untuk kecekapan semasa operasi) memberikan prestasi terbaik.',
            points: 130,
          },
          {
            id: 'C04-WA01-Q5',
            cuId: 'C04',
            waId: 'C04-WA01',
            prompt:
              'Apakah fungsi perlindungan No-Volt Release (Perlindungan Tanpa Voltan) yang disediakan oleh penyentuh magnet (Magnetic Contactor) dalam pemula DOL?',
            diagramType: 'dol_ladder',
            diagramLabel: 'Keselamatan Tanpa Voltan (No-Volt Release)',
            diagramHighlight: 'NO_VOLT',
            options: [
              'Memastikan motor kekal berhenti apabila bekalan elektrik pulih semula selepas terputus secara tiba-tiba',
              'Menghidupkan motor secara automatik tanpa menekan butang Start',
              'Mengurangkan voltan gegelung kepada 5V',
              'Menukarkan arah putaran motor apabila berlaku kilat',
            ],
            correctIndex: 0,
            explanation:
              'Apabila bekalan terputus, gegelung penyentuh hilang kemagnetan dan sesentuh pegang terbuka; motor tidak akan hidup sendiri secara mengejut apabila bekalan pulih.',
            points: 130,
          },
        ],
      },
      {
        id: 'C04-WA02',
        cuId: 'C04',
        code: 'WA 02',
        title: 'Pasang dan tamatkan motor serta kawalan motor',
        subtitle: 'Litar kawalan DOL, sesentuh pegang & terminal OLR',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'C04-WA02-Q1',
            cuId: 'C04',
            waId: 'C04-WA02',
            prompt:
              'Dalam gambar rajah litar kawalan DOL, nombor terminal apakah pada Geganti Beban Lampau (OLR) yang disambung secara bersiri dengan punat tekan Henti (Stop)?',
            diagramType: 'dol_ladder',
            diagramLabel: 'Litar Kawalan Pemula DOL',
            diagramHighlight: 'OLR_95_96',
            options: [
              '95 – 96 (Normally Closed / NC)',
              '97 – 98 (Normally Open / NO)',
              'A1 – A2 (Gegelung Penyentuh)',
              '13 – 14 (Sesentuh Pegang)',
            ],
            correctIndex: 0,
            explanation:
              'Terminal 95–96 ialah sesentuh Normally Closed (NC) pada OLR; apabila berlaku beban lampau, sesentuh 95–96 terbuka dan memutus arus ke gegelung A1–A2.',
            points: 140,
          },
          {
            id: 'C04-WA02-Q2',
            cuId: 'C04',
            waId: 'C04-WA02',
            prompt:
              'Bagaimana sesentuh tambahan Normally Open (13–14) pada penyentuh mesti disambungkan dalam litar kawalan DOL supaya motor terus berjalan selepas butang Start dilepaskan?',
            diagramType: 'dol_ladder',
            diagramLabel: 'Sambungan Sesentuh Pegang (Hold-On)',
            diagramHighlight: 'HOLD_ON_13_14',
            options: [
              'Secara selari dengan Suis Tekan Mula (Start Pushbutton NO)',
              'Secara bersiri dengan lampu penunjuk trip 97–98',
              'Terus merentasi bekalan Fasa dan Neutral tanpa gegelung',
              'Secara selari dengan Suis Tekan Henti (Stop NC)',
            ],
            correctIndex: 0,
            explanation:
              'Sesentuh 13–14 disambung selari (latching / hold-on) merentasi butang Start supaya arus terus mengalir ke gegelung A1 apabila jari dilepaskan daripada butang Start.',
            points: 140,
          },
          {
            id: 'C04-WA02-Q3',
            cuId: 'C04',
            waId: 'C04-WA02',
            prompt:
              'Apakah jenis sesentuh dan kod warna piawai bagi Suis Tekan Henti (Stop) serta Suis Tekan Mula (Start) pada panel kawalan pemula DOL?',
            diagramType: 'dol_ladder',
            diagramLabel: 'Piawaian Punat Tekan Kawalan Motor',
            diagramHighlight: 'PUSHBUTTONS',
            options: [
              'Henti: Merah (NC) · Mula: Hijau (NO)',
              'Henti: Hijau (NO) · Mula: Merah (NC)',
              'Henti: Kuning (NO) · Mula: Biru (NC)',
              'Kedua-duanya menggunakan sesentuh NO berwarna hitam',
            ],
            correctIndex: 0,
            explanation:
              'Butang Henti (Stop) sentiasa berwarna Merah menggunakan sesentuh Normally Closed (NC), manakala butang Mula (Start) berwarna Hijau menggunakan sesentuh Normally Open (NO).',
            points: 140,
          },
          {
            id: 'C04-WA02-Q4',
            cuId: 'C04',
            waId: 'C04-WA02',
            prompt:
              'Bagaimanakah cara menukar arah putaran (Mara/Songsang) sebuah motor aruhan satu fasa jenis kapasitor mula?',
            diagramType: 'motor_terminals',
            diagramLabel: 'Penukaran Arah Putaran Motor 1-Fasa',
            diagramHighlight: 'REVERSE_DIR',
            options: [
              'Menukar sambungan punca belitan mula (starting winding) berbanding belitan larian (running winding)',
              'Menukar sambungan kabel Fasa dan Neutral pada palam bekalan utama',
              'Menanggalkan wayar bumi daripada bingkai motor',
              'Menggantikan butang merah dengan butang hijau',
            ],
            correctIndex: 0,
            explanation:
              'Menukar kekutuban Fasa/Neutral bekalan AC tidak mengubah arah putaran motor 1-fasa; arah putaran hanya bertukar apabila sambungan sama ada belitan mula atau belitan larian diterbalikkan.',
            points: 140,
          },
          {
            id: 'C04-WA02-Q5',
            cuId: 'C04',
            waId: 'C04-WA02',
            prompt:
              'Apakah fungsi terminal 97–98 (NO) pada Geganti Beban Lampau (OLR) dalam pemasangan panel kawalan motor lengkap?',
            diagramType: 'dol_ladder',
            diagramLabel: 'Litar Penunjuk Amaran Beban Lampau',
            diagramHighlight: 'TRIP_LAMP_97_98',
            options: [
              'Menghidupkan lampu penunjuk amaran "Trip / Overload" berwarna amber/merah apabila OLR bertindak',
              'Membekalkan kuasa utama 240V kepada pemutar motor',
              'Mengawal kelajuan putaran motor secara automatik',
              'Menggantikan fungsi MCB litar kawalan',
            ],
            correctIndex: 0,
            explanation:
              'Apabila OLR mengalami trip, sesentuh 95–96 terbuka untuk menghentikan motor manakala sesentuh 97–98 tertutup untuk menyalakan lampu penunjuk amaran trip.',
            points: 140,
          },
        ],
      },
      {
        id: 'C04-WA03',
        cuId: 'C04',
        code: 'WA 03',
        title: 'Uji dan tauliah kawalan motor',
        subtitle: 'Penebatan belitan, arus mula/larian & ujian trip OLR',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'C04-WA03-Q1',
            cuId: 'C04',
            waId: 'C04-WA03',
            prompt:
              'Sebelum bekalan dihidupkan ke motor satu fasa baharu, ujian Megger 500V DC antara belitan stator (U1/Z1) dengan bingkai logam motor (Earth) perlu mencatat nilai sekurang-kurangnya berapa?',
            diagramType: 'megger_test',
            diagramLabel: 'Ujian Rintangan Penebatan Belitan Motor',
            diagramHighlight: 'MOTOR_MEGGER',
            options: [
              '≥ 1.0 MΩ',
              '0.05 Ω',
              '0.2 MΩ',
              '10 Ω',
            ],
            correctIndex: 0,
            explanation:
              'Sama seperti pendawaian 240V, rintangan penebatan antara belitan motor dengan badan logam pembumian mestilah ≥ 1.0 MΩ (biasanya jauh lebih tinggi untuk motor baharu).',
            points: 140,
          },
          {
            id: 'C04-WA03-Q2',
            cuId: 'C04',
            waId: 'C04-WA03',
            prompt:
              'Semasa mengukur rintangan belitan dengan multimeter sebelum menghidupkan motor, bagaimanakah cara membezakan Belitan Mula (Starting Winding) daripada Belitan Larian (Running Winding)?',
            diagramType: 'motor_terminals',
            diagramLabel: 'Pengenalan Belitan Mula vs Belitan Larian',
            diagramHighlight: 'WINDING_OHMS',
            options: [
              'Belitan Mula mempunyai rintangan (Ω) yang lebih tinggi berbanding Belitan Larian',
              'Belitan Larian mempunyai rintangan infiniti (OL)',
              'Belitan Mula sentiasa bersambung terus ke skru bumi hijau',
              'Kedua-dua belitan tidak mempunyai sebarang bacaan rintangan',
            ],
            correctIndex: 0,
            explanation:
              'Belitan Larian menggunakan dawai kuprum lebih tebal (rintangan lebih rendah), manakala Belitan Mula menggunakan dawai lebih halus dan lilitan lebih banyak (rintangan Ω lebih tinggi).',
            points: 140,
          },
          {
            id: 'C04-WA03-Q3',
            cuId: 'C04',
            waId: 'C04-WA03',
            prompt:
              'Apabila motor dihidupkan menggunakan pemula DOL, Clamp Meter merekodkan lonjakan arus seketika setinggi 4 hingga 6 kali ganda FLC selama ~1 saat sebelum turun ke arus larian normal. Adakah keadaan ini normal?',
            diagramType: 'clamp_meter',
            diagramLabel: 'Profil Arus Permulaan (Inrush Current)',
            diagramHighlight: 'INRUSH_CURRENT',
            options: [
              'Ya, normal — itu ialah arus permulaan (Locked-Rotor / Inrush Current) sebelum kelajuan stabil',
              'Tidak normal — bermakna motor terbakar serta-merta',
              'Ya, kerana MCB tidak boleh mengesan arus ulang-alik',
              'Tidak normal — mesti ditukar dengan kabel 0.5 mm²',
            ],
            correctIndex: 0,
            explanation:
              'Semasa pemula DOL diaktifkan dari keadaan pegun (tiada back-EMF), motor menarik arus permulaan tinggi selama beberapa saat. OLR direka dengan lengkung lewat masa (inverse time) supaya tidak trip ketika mula.',
            points: 140,
          },
          {
            id: 'C04-WA03-Q4',
            cuId: 'C04',
            waId: 'C04-WA03',
            prompt:
              'Bagaimanakah juruelektrik mengesahkan bahawa fungsi pelantikan Geganti Beban Lampau (OLR) berfungsi dengan betul semasa ujian pentauliahan panel kawalan?',
            diagramType: 'dol_ladder',
            diagramLabel: 'Ujian Simulasi Trip OLR',
            diagramHighlight: 'OLR_TEST',
            options: [
              'Menekan tuil ujian (Trip Test) pada OLR semasa motor berjalan dan mengesahkan motor berhenti serta lampu trip menyala',
              'Menghalang aci motor berputar dengan kayu selama 10 minit',
              'Menanggalkan kabel bumi ketika motor beroperasi',
              'Menutup bekalan TNB dari tiang jalan',
            ],
            correctIndex: 0,
            explanation:
              'Mengaktifkan mekanisme Test pada OLR menguji pembukaan sesentuh 95–96 (mematikan penyentuh) dan penutupan 97–98 (menyalakan lampu trip) dengan selamat.',
            points: 140,
          },
          {
            id: 'C04-WA03-Q5',
            cuId: 'C04',
            waId: 'C04-WA03',
            prompt:
              'Semasa ujian operasi motor satu fasa jenis kapasitor mula, motor hanya berdengung kuat tanpa berputar apabila butang Start ditekan. Apakah komponen utama yang perlu diperiksa terlebih dahulu?',
            diagramType: 'motor_terminals',
            diagramLabel: 'Diagnosa Motor Berdengung Tidak Berputar',
            diagramHighlight: 'HUMMING_FAULT',
            options: [
              'Kapasitor mula (starting capacitor) atau suis empar yang rosak/terbuka',
              'Lampu penunjuk hijau di pintu panel',
              'Warna cat penutup kipas motor',
              'Saiz skru tapak motor pada meja bengkel',
            ],
            correctIndex: 0,
            explanation:
              'Dengungan tanpa putaran menunjukkan belitan larian mendapat bekalan tetapi litar belitan mula gagal berfungsi (kapasitor kering/terbuka atau sesentuh suis empar terlekat terbuka).',
            points: 140,
          },
        ],
      },
    ],
  },
];

export const ALL_WORK_ACTIVITIES: WorkActivity[] = COMPETENCY_UNITS.flatMap(
  (cu) => cu.workActivities
);

export const FINAL_CHALLENGE_ID = 'FINAL-TAHAP2';

export const FINAL_CHALLENGE: WorkActivity = {
  id: FINAL_CHALLENGE_ID,
  cuId: 'FINAL',
  code: 'CABARAN AKHIR',
  title: 'Peperiksaan Bersepadu Tahap 2 (F432-005-2)',
  subtitle: 'Menggabungkan cabaran CU 01, CU 02, CU 03 & CU 04',
  passThresholdPercent: 75,
  questions: [
    {
      id: 'FIN-Q1',
      cuId: 'FINAL',
      waId: FINAL_CHALLENGE_ID,
      prompt:
        '[CU 01 · Lukisan] Anda melukis pelan susun atur untuk 2 unit penyaman udara 1.5 HP dan 6 titik soket 13A. Apakah konfigurasi MCB dan saiz kabel yang mesti dilabel pada gambar rajah skematik DB?',
      diagramType: 'db_board',
      diagramLabel: 'Integrasi Lukisan Skematik DB Tahap 2',
      diagramHighlight: 'MAIN_TO_MCB',
      options: [
        'Setiap unit penyaman udara: MCB 20A + kabel 2.5/4.0 mm² + Suis DP · Soket 13A: MCB 32A (Gelang 2.5 mm²) melalui RCCB 30 mA',
        'Semua beban digabungkan ke dalam satu MCB 6A dengan kabel 1.0 mm²',
        'Unit penyaman udara disambung terus selepas lampu dengan MCB 6A',
        'Soket 13A dilukis tanpa melalui RCCB atau konduktor bumi',
      ],
      correctIndex: 0,
      explanation:
        'Peralatan khusus seperti penyaman udara memerlukan litar khusus MCB 20A + Suis DP, manakala litar soket gelang 13A menggunakan MCB 32A di bawah perlindungan RCCB 30 mA.',
      points: 200,
    },
    {
      id: 'FIN-Q2',
      cuId: 'FINAL',
      waId: FINAL_CHALLENGE_ID,
      prompt:
        '[CU 01 · Pengiraan Bahan] Sebuah bengkel mempunyai litar akhir pemanas 3.0 kW (240V, kos φ = 1.0). Berapakah arus reka bentuk (Ib) dan kadaran MCB paling sesuai?',
      diagramType: 'cable_calculation',
      diagramLabel: 'Pengiraan Arus Reka Bentuk (I = P / V)',
      diagramHighlight: 'LOAD_CALC',
      options: [
        'Ib = 12.5 A → Pilih MCB 16A atau 20A bersama kabel ≥ 2.5 mm²',
        'Ib = 2.5 A → Pilih MCB 6A dengan kabel 1.5 mm²',
        'Ib = 35.0 A → Pilih MCB 63A dengan kabel 1.5 mm²',
        'Ib = 0.8 A → Tidak memerlukan MCB',
      ],
      correctIndex: 0,
      explanation:
        'Ib = 3000 W / 240 V = 12.5 A. Mengikut syarat In ≥ Ib, kadaran MCB piawai seterusnya ialah 16A (atau 20A) dengan kabel minimum 2.5 mm² serta RCCB 10 mA jika pemanas air.',
      points: 200,
    },
    {
      id: 'FIN-Q3',
      cuId: 'FINAL',
      waId: FINAL_CHALLENGE_ID,
      prompt:
        '[CU 01 · Skematik] Pada gambar rajah skematik kawalan lampu tiga lokasi berbeza (contohnya dewan atau koridor panjang), gabungan suis apakah yang diperlukan?',
      diagramType: 'schematic_symbols',
      diagramLabel: 'Kawalan Pencahayaan Berbilang Lokasi',
      diagramHighlight: 'TWO_WAY',
      options: [
        '2 unit Suis Dua Hala (Two-way) di hujung dan 1 unit Suis Perantaraan (Intermediate) di tengah',
        '3 unit Suis Satu Hala dipasang selari',
        '1 unit Suis Dua Hala dan 2 unit Soket 13A',
        '3 unit Pemutus Litar MCB 6A',
      ],
      correctIndex: 0,
      explanation:
        'Untuk mengawal satu lampu dari 3 atau lebih tempat, dua suis hujung mestilah Suis Dua Hala dan setiap suis tambahan di tengah ialah Suis Perantaraan (Intermediate Switch).',
      points: 200,
    },
    {
      id: 'FIN-Q4',
      cuId: 'FINAL',
      waId: FINAL_CHALLENGE_ID,
      prompt:
        '[CU 02 · Pendawaian] Dalam pemasangan litar soket gelang (Ring Final) yang lengkap, mengapakah ujian keterusan hujung-ke-hujung (r1, rn, r2) mesti dicatat sebelum melakukan ujian silang (Figure-of-Eight)?',
      diagramType: 'megger_test',
      diagramLabel: 'Ujian Litar Soket Gelang (r1, rn, r2)',
      diagramHighlight: 'CONTINUITY_FIRST',
      options: [
        'Untuk membuktikan setiap konduktor Fasa, Neutral, dan Bumi membentuk gelung berterusan dan mengesan sambungan silang salah',
        'Untuk memanaskan kabel sebelum disumbat ke dalam soket',
        'Untuk menguji kelajuan putaran meter kWj',
        'Untuk memastikan voltan turun di bawah 100V',
      ],
      correctIndex: 0,
      explanation:
        'Bacaan r1, rn, dan r2 memastikan tiada litar terbuka dalam gelung; kemudian sambungan silang (R1+R2)/4 mengesahkan tiada jambatan palsu (spur tidak sah) pada setiap soket.',
      points: 220,
    },
    {
      id: 'FIN-Q5',
      cuId: 'FINAL',
      waId: FINAL_CHALLENGE_ID,
      prompt:
        '[CU 02 · Pengujian] Anda menjalankan ujian rintangan penebatan 500V DC pada 4 litar akhir: Litar 1 = 45 MΩ, Litar 2 = 12 MΩ, Litar 3 = 0.65 MΩ, Litar 4 = >200 MΩ. Litar manakah yang GAGAL pentauliahan?',
      diagramType: 'megger_test',
      diagramLabel: 'Analisis Keputusan Megger 500V DC',
      diagramHighlight: 'MEGGER_FAIL',
      options: [
        'Litar 3 (0.65 MΩ) kerana berada di bawah had minimum 1.0 MΩ',
        'Litar 4 (>200 MΩ) kerana bacaannya terlalu tinggi',
        'Litar 1 (45 MΩ) kerana tidak menghampiri sifar',
        'Semua litar lulus tanpa pengecualian',
      ],
      correctIndex: 0,
      explanation:
        'Mengikut MS IEC 60364, rintangan penebatan minimum bagi litar 240V ialah 1.0 MΩ. Litar 3 dengan bacaan 0.65 MΩ gagal dan mesti disiasat sebelum bekalan disambungkan.',
      points: 220,
    },
    {
      id: 'FIN-Q6',
      cuId: 'FINAL',
      waId: FINAL_CHALLENGE_ID,
      prompt:
        '[CU 02 · Keselamatan Pendawaian] Semasa menamatkan kabel masuk pada suis utama (Main Switch) DB, urutan kod warna harmoni dari terminal kiri ke kanan bagi sistem satu fasa ialah:',
      diagramType: 'cable_colors',
      diagramLabel: 'Terminasi Kod Warna Di Suis Utama & Bar Bumi',
      diagramHighlight: 'HARMONIZED',
      options: [
        'Coklat ke Terminal Fasa (L), Biru ke Terminal Neutral (N), dan Hijau-Kuning terus ke Bar Bumi (E)',
        'Biru ke Terminal Fasa (L), Coklat ke Bar Bumi (E)',
        'Hijau-Kuning ke MCB 32A, Biru ke Bar Bumi',
        'Semua konduktor disambung ke Bar Neutral',
      ],
      correctIndex: 0,
      explanation:
        'Coklat ialah konduktor Fasa (Live), Biru ialah Neutral, dan Hijau-Kuning sentiasa disambungkan ke Terminal/Bar Bumi (tidak pernah diputuskan oleh suis).',
      points: 220,
    },
    {
      id: 'FIN-Q7',
      cuId: 'FINAL',
      waId: FINAL_CHALLENGE_ID,
      prompt:
        '[CU 03 · Diagnosa Kerosakan] Sebuah premis mengalami masalah RCCB terpelantik serta-merta walaupun semua MCB litar akhir telah dimatikan (OFF). Di manakah lokasi kerosakan yang paling tepat?',
      diagramType: 'fault_diagnosis',
      diagramLabel: 'Analisis Kerosakan Ketika Semua MCB OFF',
      diagramHighlight: 'NEUTRAL_EARTH',
      options: [
        'Kebocoran antara konduktor Neutral dan Bumi (N–E Fault) pada salah satu litar akhir atau pada penyambungan bar Neutral',
        'Mentol lampu ruang tamu terbakar',
        'Suis Tekan Mula motor tersekat terbuka',
        'Bateri multimeter penguji hampir habis',
      ],
      correctIndex: 0,
      explanation:
        'Apabila semua MCB berada pada kedudukan OFF, tiada Fasa yang disambung ke litar akhir; jika RCCB masih trip, punca paling kerap ialah sentuhan Neutral-ke-Bumi yang memintas gegelung RCCB.',
      points: 240,
    },
    {
      id: 'FIN-Q8',
      cuId: 'FINAL',
      waId: FINAL_CHALLENGE_ID,
      prompt:
        '[CU 03 · Prosedur LOTO] Semasa melakukan penyelenggaraan pembetulan di papan agihan, rakan sekerja meminta anda menghidupkan semula suis utama sebelum kunci LOTO juruelektrik lain dibuka. Apakah tindakan yang betul?',
      diagramType: 'loto_safety',
      diagramLabel: 'Etika & Undang-Undang Prosedur LOTO',
      diagramHighlight: 'LOTO_LOCK',
      options: [
        'Dilarang keras; hanya pemilik kunci LOTO tersebut sendiri yang berhak menanggalkan mangga dan tagnya selepas kerja disahkan selamat',
        'Memotong mangga kunci dengan pemotong besi segera',
        'Menghidupkan bekalan dari luar bangunan tanpa memberitahu sesiapa',
        'Menggunakan kunci pendua rakan tanpa pengesahan',
      ],
      correctIndex: 0,
      explanation:
        'Prinsip teras keselamatan LOTO: "Satu Orang, Satu Kunci". Hanya juruelektrik yang memasang kunci keselamatan peribadi boleh membukanya setelah semua kakitangan selamat.',
      points: 240,
    },
    {
      id: 'FIN-Q9',
      cuId: 'FINAL',
      waId: FINAL_CHALLENGE_ID,
      prompt:
        '[CU 03 · Penyelenggaraan] Semasa pemeriksaan pengesanan haba (Thermal Check), suhu terminal keluar MCB 20A mencatat 88°C manakala MCB lain sekitar 36°C. Apakah tindakan pembetulan yang tepat selepas LOTO?',
      diagramType: 'db_board',
      diagramLabel: 'Pembetulan Titik Panas (Hotspot) DB',
      diagramHighlight: 'LOOSE_HOTSPOT',
      options: [
        'Memeriksa arus beban dengan Clamp Meter, memotong hujung kuprum teroksida, mengetatkan semula skru terminal mengikut tork sesuai, dan memeriksa keadaan MCB',
        'Menyembur air sejuk terus ke atas MCB yang masih hidup',
        'Menutup pintu DB supaya haba tidak kelihatan',
        'Menampal pelekat plastik di atas terminal panas',
      ],
      correctIndex: 0,
      explanation:
        'Hotspot 88°C berpunca daripada rintangan sentuhan tinggi atau beban lebih. Selepas LOTO, bersihkan/potong hujung kabel teroksida, ketatkan terminal, dan sahkan arus beban tidak melebihi kadaran.',
      points: 240,
    },
    {
      id: 'FIN-Q10',
      cuId: 'FINAL',
      waId: FINAL_CHALLENGE_ID,
      prompt:
        '[CU 04 · Kawalan Motor] Anda membina pemula DOL satu fasa. Apabila punat Start ditekan, motor hidup tetapi mati serta-merta sebaik sahaja jari dilepaskan daripada butang Start. Apakah punca kesilapan pendawaian?',
      diagramType: 'dol_ladder',
      diagramLabel: 'Diagnosa Litar Kawalan Pemula DOL',
      diagramHighlight: 'HOLD_ON_13_14',
      options: [
        'Sesentuh pegang (Hold-on Contact 13–14) tidak disambung selari dengan butang Start atau sambungannya terbuka',
        'OLR dilaras terlalu tinggi',
        'Arah putaran motor terbalik',
        'Kabel bumi terlalu besar',
      ],
      correctIndex: 0,
      explanation:
        'Kegagalan litar kekal bertenaga (jogging sahaja apabila Start ditekan) menunjukkan laluan penguncian diri melalui sesentuh tambahan NO (13–14) terputus atau tersalah sambung.',
      points: 250,
    },
    {
      id: 'FIN-Q11',
      cuId: 'FINAL',
      waId: FINAL_CHALLENGE_ID,
      prompt:
        '[CU 04 · Pemasangan Motor] Sebuah motor pam air satu fasa mempunyai FLC 6.0A. Jika geganti beban lampau (OLR) mempunyai julat pelarasan 4.0A hingga 8.0A, berapakah nilai pelarasan OLR yang disyorkan?',
      diagramType: 'motor_terminals',
      diagramLabel: 'Penentukuran Dial OLR Mengikut FLC',
      diagramHighlight: 'NAMEPLATE_FLC',
      options: [
        '6.0 A – 6.3 A (100% – 105% daripada FLC)',
        '4.0 A (66% daripada FLC)',
        '8.0 A (133% daripada FLC)',
        '25.0 A',
      ],
      correctIndex: 0,
      explanation:
        'OLR perlu dilaras tepat pada arus beban penuh (FLC) atau maksimum 105% (6.0A–6.3A) untuk melindungi belitan motor tanpa menyebabkan trip palsu.',
      points: 250,
    },
    {
      id: 'FIN-Q12',
      cuId: 'FINAL',
      waId: FINAL_CHALLENGE_ID,
      prompt:
        '[CU 04 · Pentauliahan Motor] Semasa menguji panel kawalan DOL sebelum disambungkan ke motor, anda menekan butang Trip Test pada OLR tetapi gegelung penyentuh masih kekal bertutup (ON). Apakah kesalahan pada litar kawalan?',
      diagramType: 'dol_ladder',
      diagramLabel: 'Semakan Akhir Keselamatan Litar OLR',
      diagramHighlight: 'OLR_95_96',
      options: [
        'Terminal OLR 95–96 (NC) tidak dimasukkan secara bersiri dalam laluan gegelung penyentuh A1–A2 (atau tersalah guna 97–98)',
        'Suis Utama mempunyai 2 kutub',
        'Lampu hijau terlalu terang',
        'Voltan bekalan ialah 240V 50Hz',
      ],
      correctIndex: 0,
      explanation:
        'Kesilapan memintas terminal 95–96 menyebabkan OLR gagal mematikan penyentuh apabila beban lampau berlaku — bahaya kritikal yang wajib dibaiki sebelum pentauliahan.',
      points: 250,
    },
  ],
};

export const LEARNING_LEVELS: LearningLevel[] = [
  {
    id: 'T2',
    levelNumber: 2,
    shortLabel: 'Tahap 2',
    nossCode: 'F432-005-2:2019',
    title: 'Pemasangan & Penyelenggaraan Elektrik Satu Fasa',
    subtitle: 'Lukisan, pendawaian domestik 240V, ujian keselamatan & pemula motor DOL 1-fasa.',
    voltageSystemLabel: '240V · 50Hz · 1-FASA',
    competencyUnits: COMPETENCY_UNITS,
    finalChallenge: FINAL_CHALLENGE,
  },
  {
    id: 'T3',
    levelNumber: 3,
    shortLabel: 'Tahap 3',
    nossCode: 'F432-005-3:2019',
    title: 'Pemasangan dan Penyelenggaraan Elektrik Tiga Fasa',
    subtitle: 'Lukisan & pendawaian 3-fasa, penyelenggaraan sistem, motor 3-fasa, pengujian, automasi bangunan & penyeliaan.',
    voltageSystemLabel: '415V · 50Hz · 3-FASA',
    competencyUnits: TAHAP3_COMPETENCY_UNITS,
    finalChallenge: FINAL_CHALLENGE_T3,
  },
  {
    id: 'T4',
    levelNumber: 4,
    shortLabel: 'Tahap 4',
    nossCode: 'F432-005-4:2019',
    title: 'Pemasangan dan Penyelenggaraan Elektrik Voltan Rendah',
    subtitle: 'MSB LV, pengubah agihan, kabel bawah tanah, talian atas, ACMV, Soft Starter, penyeliaan projek, PLC, pembumian & Motor DC (Elektif).',
    voltageSystemLabel: '415V VOLTAN RENDAH · TAHAP 4',
    competencyUnits: TAHAP4_COMPETENCY_UNITS,
    finalChallenge: FINAL_CHALLENGE_T4,
  },
  {
    id: 'T5',
    levelNumber: 5,
    shortLabel: 'Tahap 5',
    nossCode: 'F432-005-5:2019',
    title: 'Sistem Pengagihan Dan Penjanaan Tenaga Elektrik Voltan Rendah',
    subtitle: 'Peranti perlindungan OC/EF, penjana diesel & penyegerakan, Solar PV, UPS/bateri, pengurusan operasi & tenaga, serta pemasangan penjana (Elektif).',
    voltageSystemLabel: '415V AGIHAN & PENJANAAN · TAHAP 5',
    competencyUnits: TAHAP5_COMPETENCY_UNITS,
    finalChallenge: FINAL_CHALLENGE_T5,
  },
];

export const ALL_COMPETENCY_UNITS: CompetencyUnit[] = LEARNING_LEVELS.flatMap(
  (lvl) => lvl.competencyUnits
);

export const ALL_WORK_ACTIVITIES_ALL_LEVELS: WorkActivity[] = ALL_COMPETENCY_UNITS.flatMap(
  (cu) => cu.workActivities
);

export const ALL_FINAL_CHALLENGES: WorkActivity[] = LEARNING_LEVELS.map(
  (lvl) => lvl.finalChallenge
);

export const FINAL_CHALLENGE_BY_ID: Record<string, LevelId> = Object.fromEntries(
  LEARNING_LEVELS.map((lvl) => [lvl.finalChallenge.id, lvl.id])
) as Record<string, LevelId>;

