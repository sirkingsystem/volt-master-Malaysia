import { CompetencyUnit, WorkActivity } from '../types/game';

export const TAHAP5_COMPETENCY_UNITS: CompetencyUnit[] = [
  {
    id: 'T5-C01',
    levelId: 'T5',
    competencyCategory: 'Core',
    code: 'CU 01',
    nossCode: 'F432-005-5:2019-C01',
    title: 'Pemasangan & Penyelenggaraan Peranti Perlindungan Voltan Rendah',
    englishTitle: 'LOW VOLTAGE PROTECTION DEVICES INSTALLATION AND MAINTENANCE',
    summary:
      'Perancangan, pemasangan dan penyelenggaraan peranti perlindungan LV: geganti OC (IDMT) & EF, keselamatan CT Shorting Link, ujian suntikan sekunder & diskriminasi pelantikan.',
    emblemImage: '/src/assets/images/cu_maintenance_emblem_1796001230634.jpg',
    workActivities: [
      {
        id: 'T5-C01-WA01',
        cuId: 'T5-C01',
        code: 'WA 01',
        title: 'Rancang pemasangan & penyelenggaraan',
        subtitle: 'Koordinasi lengkung IDMT (PSM/TMS), pengiraan nisbah CT & pelan diskriminasi',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T5-C01-WA01-Q1',
            cuId: 'T5-C01',
            waId: 'T5-C01-WA01',
            prompt:
              'Dalam merancang penentukuran geganti Arus Lebih lengkung IDMT (Inverse Definite Minimum Time), apakah kesan menurunkan Time Multiplier Setting (TMS) daripada 0.40 kepada 0.15?',
            diagramType: 'hv_substation',
            diagramLabel: 'Koordinasi Masa-Arus IDMT (PSM & TMS)',
            diagramHighlight: 'IDMT_CURVE',
            options: [
              'Masa pelantikan geganti menjadi lebih pantas secara berkadar terus bagi tahap arus rosak (PSM) yang sama untuk mencapai diskriminasi perlindungan',
              'Nilai arus pickup meningkat tiga kali ganda',
              'Geganti bertukar kepada masa tunda lebih perlahan',
              'Geganti berhenti mengesan kerosakan fasa-ke-fasa',
            ],
            correctIndex: 0,
            explanation:
              'Masa trip t berkadar terus dengan TMS; menurunkan TMS pada papan sub-agihan memastikan ia trip dahulu sebelum ACB utama MSB.',
            points: 150,
          },
          {
            id: 'T5-C01-WA01-Q2',
            cuId: 'T5-C01',
            waId: 'T5-C01-WA01',
            prompt:
              'Jika berlaku litar pintas di MCCB keluar 160A dan ACB utama 1600A MSB turut terpelantik hingga mematikan keseluruhan kilang, apakah punca kegagalan dalam pelan perlindungan?',
            diagramType: 'hv_substation',
            diagramLabel: 'Analisis Diskriminasi Perlindungan (Selectivity)',
            diagramHighlight: 'DISCRIMINATION',
            options: [
              'Kegagalan Diskriminasi / Selectivity — lengkung masa-arus (Short-Time Delay atau Instantaneous) ACB utama bertindih dengan MCCB hilir',
              'Kabel keluar MCCB 160A terlalu panjang',
              'Faktor kuasa bangunan terlalu tinggi (0.98)',
              'Warna pintu MSB terlalu cerah',
            ],
            correctIndex: 0,
            explanation:
              'Kajian penyelarasan perlindungan (Protection Coordination Study) wajib menetapkan margin masa 0.25–0.4s antara tahap hilir dan hulu.',
            points: 150,
          },
          {
            id: 'T5-C01-WA01-Q3',
            cuId: 'T5-C01',
            waId: 'T5-C01-WA01',
            prompt:
              'Apakah spesifikasi penting yang mesti ditentukan semasa merancang pemilihan Pengubah Arus (Protection CT) untuk geganti perlindungan OC/EF berbanding CT meter ammeter biasa?',
            diagramType: 'hv_substation',
            diagramLabel: 'Pemilihan Protection CT (Kelas 5P10 / 5P20 & Burden VA)',
            diagramHighlight: 'CT_SHORTING',
            options: [
              'Kelas ketepatan perlindungan (cth. 5P10 atau 5P20) supaya CT tidak tepu pada arus rosak tinggi, nisbah (cth. 1000/5A) dan kadaran beban (Burden VA) mencukupi',
              'Kelas meter 1.0 supaya tepu serta-merta bila berlaku litar pintas',
              'Hanya warna sarung plastik luaran CT',
              'CT berkapasiti 5A tanpa sebarang penebatan 660V',
            ],
            correctIndex: 0,
            explanation:
              'Protection CT kelas 5P20 kekal linear sehingga 20 kali arus berkadar supaya geganti IDMT menerima arus tepat semasa litar pintas.',
            points: 150,
          },
        ],
      },
      {
        id: 'T5-C01-WA02',
        cuId: 'T5-C01',
        code: 'WA 02',
        title: 'Pasang peranti perlindungan LV',
        subtitle: 'Sambungan baki 3-CT ke geganti EF, CT Shorting Link & pendawaian Shunt Trip',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T5-C01-WA02-Q1',
            cuId: 'T5-C01',
            waId: 'T5-C01-WA02',
            prompt:
              'Bagaimanakah tiga buah CT (L1, L2, L3) disambung secara baki (Residual Connection) kepada Geganti Rosak Bumi (EFR) pada panel perlindungan LV?',
            diagramType: 'hv_substation',
            diagramLabel: 'Sambungan Baki (Residual) 3-CT ke Geganti EF',
            diagramHighlight: 'RESIDUAL_EF',
            options: [
              'Ketiga-tiga terminal sekunder CT disambung selari (mengikut kekutuban P1/P2-S1/S2 sama) supaya hanya arus tidak seimbang akibat rosak bumi mengalir melalui gegelung EF',
              'Hanya satu CT pada L1 disambung ke wayar hijau bumi',
              'CT disambung terus ke palang bas 415V tanpa penebat',
              'EFR membaca voltan Neutral-ke-Bumi sahaja',
            ],
            correctIndex: 0,
            explanation:
              'Dalam beban seimbang atau pintas fasa-ke-fasa, jumlah vektor arus 3 fasa ialah sifar; arus baki hanya wujud apabila berlaku bocor ke bumi.',
            points: 150,
          },
          {
            id: 'T5-C01-WA02-Q2',
            cuId: 'T5-C01',
            waId: 'T5-C01-WA02',
            prompt:
              'Mengapakah pemasangan CT Test Terminal Block (Shorting Link) dan pembumian satu titik pada punca S2 sekunder CT WAJIB dibuat semasa memasang litar perlindungan MSB?',
            diagramType: 'hv_substation',
            diagramLabel: 'Pemasangan CT Shorting Link & Pembumian S2 CT',
            diagramHighlight: 'CT_SHORTING',
            options: [
              'Shorting link membolehkan sekunder CT dipintaskan selamat ketika menservis geganti, manakala pembumian satu titik S2 mengelak voltan tinggi berbahaya sekiranya penebat primer-sekunder bocor',
              'Untuk menaikkan arus sekunder CT kepada 500A',
              'Supaya geganti EF tidak berfungsi selama-lamanya',
              'Untuk memintas bekalan masuk TNB 415V ke bumi',
            ],
            correctIndex: 0,
            explanation:
              'Pembumian satu titik pada S2 (jangan bumi di dua tempat!) serta Shorting Link adalah amalan keselamatan standard bagi semua litar CT.',
            points: 150,
          },
          {
            id: 'T5-C01-WA02-Q3',
            cuId: 'T5-C01',
            waId: 'T5-C01-WA02',
            prompt:
              'Semasa memasang Earth Leakage Relay (ELR) jenis Core-Balance (ZCT) pada penyuap kabel 3-fasa 4-teras di MSB, konduktor manakah WAJIB melepasi teras gegelung ZCT dan konduktor manakah TIDAK BOLEH melalui ZCT?',
            diagramType: 'hv_substation',
            diagramLabel: 'Pemasangan Betul Teras ZCT untuk Geganti ELR',
            diagramHighlight: 'RESIDUAL_EF',
            options: [
              'Kesemua konduktor hidup (L1, L2, L3 dan Neutral) MESTI melalui gegelung ZCT bersama-sama; konduktor bumi (CPC/SWA armour ground strap) TIDAK BOLEH melaluinya',
              'Hanya L1 sahaja melalui ZCT manakala L2, L3 di luar',
              'Wayar bumi hijau wajib dimasukkan bersama fasa ke dalam ZCT',
              'Neutral mesti diletakkan di luar gegelung ZCT bagi sistem 4-wayar',
            ],
            correctIndex: 0,
            explanation:
              'Jika Neutral tertinggal di luar, beban 1-fasa mencipta ketidakseimbangan palsu; jika CPC masuk melalui ZCT, ia membatalkan arus rosak bumi sehingga ELR gagal trip!',
            points: 160,
          },
        ],
      },
      {
        id: 'T5-C01-WA03',
        cuId: 'T5-C01',
        code: 'WA 03',
        title: 'Selenggara peranti perlindungan LV',
        subtitle: 'Keselamatan CT Shorting Link, Ujian Suntikan Sekunder & pengesahan Shunt Trip',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T5-C01-WA03-Q1',
            cuId: 'T5-C01',
            waId: 'T5-C01-WA03',
            prompt:
              'Mengapakah litar sekunder Pengubah Arus (CT) WAJIB dipintaskan melalui CT Shorting Link sebelum menanggalkan geganti OC/EF atau ammeter ketika palang bas MSB bertenaga?',
            diagramType: 'hv_substation',
            diagramLabel: 'Keselamatan Litar Sekunder Pengubah Arus (CT)',
            diagramHighlight: 'CT_SHORTING',
            options: [
              'Sekunder CT yang terbuka menyebabkan ketepuan teras magnetik dan menjana voltan puncak ribuan volt (kV) pada terminal terbuka yang membahayakan nyawa serta meletupkan CT',
              'Untuk menaikkan voltan MSB daripada 415V ke 11kV',
              'Kerana ammeter akan rosak jika rintangan luaran hampir sifar',
              'CT sentiasa mengeluarkan 0V apabila sekundernya dibuka',
            ],
            correctIndex: 0,
            explanation:
              'CT ialah sumber arus; litar terbuka memaksa voltan melonjak amat tinggi. Pintaskan dahulu sekunder CT sebelum memutuskan beban geganti/meter.',
            points: 150,
          },
          {
            id: 'T5-C01-WA03-Q2',
            cuId: 'T5-C01',
            waId: 'T5-C01-WA03',
            prompt:
              'Apakah objektif utama Ujian Suntikan Sekunder (Secondary Injection Test) ke atas geganti perlindungan OC/EF semasa penyelenggaraan berkala MSB?',
            diagramType: 'megger_test',
            diagramLabel: 'Ujian Suntikan Sekunder Geganti Perlindungan',
            diagramHighlight: 'SECONDARY_INJECTION',
            options: [
              'Mengesahkan ketepatan nilai pickup, masa pelantikan lengkung IDMT (cth. pada 2× & 5× arus tetapan) dan memastikan isyarat trip benar-benar membuka pemutus litar ACB/MCCB',
              'Mengecas bateri pengawal genset melalui CT',
              'Menguji kekuatan dielektrik minyak pengubah',
              'Menentukan susutan voltan kabel lampu pejabat',
            ],
            correctIndex: 0,
            explanation:
              'Secondary injection mengesahkan keseluruhan gelung perlindungan berfungsi: geganti, bateri trip 30V/110V DC, gegelung shunt trip dan mekanisme ACB.',
            points: 150,
          },
          {
            id: 'T5-C01-WA03-Q3',
            cuId: 'T5-C01',
            waId: 'T5-C01-WA03',
            prompt:
              'Semasa menservis litar perlindungan MSB, mengapakah ujian butang "Trip Test" dan pengesahan voltan bekalan kuasa bantu (24V/110V DC Trip Supply Unit) amat kritikal untuk geganti berkuasa luaran?',
            diagramType: 'ups_battery',
            diagramLabel: 'Pemeriksaan Bateri Bekalan Trip & Gegelung Shunt Trip',
            diagramHighlight: 'FLOAT_BOOST',
            options: [
              'Jika bateri bekalan kuasa trip rosak/mati, geganti perlindungan tidak dapat mengetrip gegelung Shunt Trip ACB semasa berlaku litar pintas besar atau gangguan bekalan AC',
              'Untuk menghidupkan lampu hiasan bilik pengawal sahaja',
              'Kerana ACB mempunyai bateri AAA di dalam pemegang tangannya',
              'Voltan bekalan bantu tiada kaitan dengan pelantikan Shunt Trip',
            ],
            correctIndex: 0,
            explanation:
              'Kegagalan bateri/pengecas litar trip menyebabkan ACB gagal terbuka walaupun geganti mengesan kerosakan!',
            points: 150,
          },
        ],
      },
    ],
  },
  {
    id: 'T5-C02',
    levelId: 'T5',
    competencyCategory: 'Core',
    code: 'CU 02',
    nossCode: 'F432-005-5:2019-C02',
    title: 'Operasi & Penyelenggaraan Penjana Diesel LV',
    englishTitle: 'LOW VOLTAGE DIESEL GENERATOR OPERATION AND MAINTENANCE',
    summary:
      'Perancangan, pengendalian operasi (AVR, Governor 1500 RPM/50Hz, ATS saling kunci) dan penyelenggaraan Penjana Diesel LV termasuk bateri mula & ujian Load Bank.',
    emblemImage: '/src/assets/images/cu_wiring_emblem_1796001230165.jpg',
    workActivities: [
      {
        id: 'T5-C02-WA01',
        cuId: 'T5-C02',
        code: 'WA 01',
        title: 'Rancang operasi & penyelenggaraan',
        subtitle: 'Jadual PPM genset, pengiraan kapasiti diesel, pemeriksaan pra-mula & pelan Load Bank',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T5-C02-WA01-Q1',
            cuId: 'T5-C02',
            waId: 'T5-C02-WA01',
            prompt:
              'Apakah pemeriksaan pra-operasi (Pre-Start Inspection) yang wajib dirancang dalam senarai semak mingguan sebelum menghidupkan Penjana Diesel Tunggusedia?',
            diagramType: 'diesel_genset_sync',
            diagramLabel: 'Senarai Semak Pra-Operasi Penjana Diesel LV',
            diagramHighlight: 'AVR_GOV',
            options: [
              'Aras bahan api tangki harian, aras minyak pelincir enjin (dipstick), aras air penyejuk radiator, keadaan tali sawat kipas, voltan bateri mula + pengecas, dan tiada kebocoran paip',
              'Hanya membasuh bahagian luar penutup kanopi dengan sabun',
              'Menanggalkan penapis udara supaya angin lebih laju',
              'Menetapkan suis pemilih pada mod OFF selepas ujian',
            ],
            correctIndex: 0,
            explanation:
              'Semakan bendalir kritikal, ketegangan tali sawat serta voltan bateri mula mengelakkan kegagalan enjin atau kerosakan terma semasa beroperasi.',
            points: 140,
          },
          {
            id: 'T5-C02-WA01-Q2',
            cuId: 'T5-C02',
            waId: 'T5-C02-WA01',
            prompt:
              'Dalam merancang penyelenggaraan pencegahan (PPM) tahunan penjana diesel tunggusedia yang jarang menerima gangguan bekalan TNB, mengapakah ujian Load Bank mesti dijadualkan?',
            diagramType: 'diesel_genset_sync',
            diagramLabel: 'Perancangan Ujian Load Bank & Pencegahan Wet Stacking',
            diagramHighlight: 'LOAD_BANK',
            options: [
              'Menguji keupayaan sebenar genset menampung beban 75–100% serta membakar mendapan bahan api/karbon tak terbakar akibat operasi beban ringan ("Wet Stacking")',
              'Kerana enjin diesel tidak boleh berjalan dengan beban melebihi 30%',
              'Supaya tangki diesel cepat kosong',
              'Untuk menurunkan kecekapan penyejukan radiator',
            ],
            correctIndex: 0,
            explanation:
              'Operasi tanpa beban atau di bawah 30% menyebabkan wet stacking; ujian Load Bank berperingkat mengesahkan prestasi AVR, Governor dan sistem penyejukan.',
            points: 150,
          },
          {
            id: 'T5-C02-WA01-Q3',
            cuId: 'T5-C02',
            waId: 'T5-C02-WA01',
            prompt:
              'Apakah keperluan keselamatan pengurusan operasi sebelum memulakan kerja penyenggaraan mekanikal atau elektrik pada set Penjana Diesel Mod AUTO?',
            diagramType: 'loto_safety',
            diagramLabel: 'Pelan Pengasingan Selamat Genset Mod AUTO (LOTO)',
            diagramHighlight: 'LOTO_LOCK',
            options: [
              'Tukar pengawal AMF ke mod OFF/LOCKOUT, tekan/kunci E-Stop dan tanggalkan kabel negatif bateri penghidup (atau asingkan pemutus bateri) supaya genset tidak hidup secara automatik mengejut',
              'Biarkan pengawal AMF kekal pada mod AUTO semasa menukar tali sawat kipas',
              'Cukup sekadar menutup lampu bilik genset',
              'Buka suis TNB sahaja tanpa mematikan bateri mula genset',
            ],
            correctIndex: 0,
            explanation:
              'Genset dalam mod AUTO boleh mula secara automatik dalam beberapa saat jika bekalan TNB terputus; bateri mula wajib diasingkan sebelum servis enjin.',
            points: 150,
          },
        ],
      },
      {
        id: 'T5-C02-WA02',
        cuId: 'T5-C02',
        code: 'WA 02',
        title: 'Kendalikan operasi generator diesel LV',
        subtitle: 'Kawalan frekuensi Governor (1500 RPM/50Hz), voltan AVR, saling kunci ATS & tempoh sejuk',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T5-C02-WA02-Q1',
            cuId: 'T5-C02',
            waId: 'T5-C02-WA02',
            prompt:
              'Pada sebuah Penjana Diesel 4-kutub 50Hz di Malaysia, apakah perbezaan fungsi pengawalan antara Governor enjin dengan AVR (Automatic Voltage Regulator)?',
            diagramType: 'diesel_genset_sync',
            diagramLabel: 'Kawalan Frekuensi (Governor) vs Voltan (AVR) Genset',
            diagramHighlight: 'AVR_GOV',
            options: [
              'Governor mengawal suntikan bahan api untuk mengekalkan kelajuan enjin (1500 RPM) dan frekuensi 50 Hz; AVR mengawal arus ujaan medan pengulang-alik untuk mengekalkan voltan 415V',
              'AVR mengawal kelajuan enjin diesel manakala Governor mengawal aras minyak pelincir',
              'Kedua-duanya berfungsi menyejukkan radiator genset sahaja',
              'Governor hanya aktif apabila enjin dimatikan',
            ],
            correctIndex: 0,
            explanation:
              'Frekuensi ditentukan oleh kelajuan mekanikal ($f = pn/120$: 4 kutub pada 1500 RPM = 50 Hz) melalui Governor, manakala voltan dikawal oleh AVR.',
            points: 150,
          },
          {
            id: 'T5-C02-WA02-Q2',
            cuId: 'T5-C02',
            waId: 'T5-C02-WA02',
            prompt:
              'Dalam pengendalian Suis Pemindahan Automatik (ATS) antara bekalan TNB dan Penjana Tunggusedia, mengapakah pemutus TNB dan Genset WAJIB bersaling kunci mekanikal & elektrik (4-kutub)?',
            diagramType: 'plc_vfd_solar',
            diagramLabel: 'Saling Kunci ATS: TNB ↔ Penjana Tunggusedia',
            diagramHighlight: 'SOLAR_ATS',
            options: [
              'Menghalang kedua-dua sumber tersambung serentak tanpa penyegerakan yang akan merosakkan alternator genset serta menyuap voltan balik (backfeed) ke rangkaian TNB',
              'Supaya kuasa TNB dan Genset digabungkan sewenang-wenangnya tanpa meter',
              'Hanya untuk mematikan lampu bilik suis',
              'Untuk menaikkan voltan kepada 11kV',
            ],
            correctIndex: 0,
            explanation:
              'Suapan balik membahayakan pekerja utiliti TNB dan penyambungan tak segerak merosakkan aci serta belitan genset.',
            points: 150,
          },
          {
            id: 'T5-C02-WA02-Q3',
            cuId: 'T5-C02',
            waId: 'T5-C02-WA02',
            prompt:
              'Selepas bekalan TNB pulih dan ATS memindahkan beban kembali kepada TNB, mengapakah pengendali membiarkan Penjana Diesel berjalan tanpa beban selama 3–5 minit (Cooling-Down Run) sebelum berhenti?',
            diagramType: 'diesel_genset_sync',
            diagramLabel: 'Operasi Cooling-Down Enjin Diesel & Pengecas Alternator',
            diagramHighlight: 'AVR_GOV',
            options: [
              'Membenarkan minyak pelincir dan air penyejuk beredar menstabilkan suhu enjin serta menyejukkan pengecas turbo (turbocharger) secara beransur-ansur sebelum enjin berhenti',
              'Untuk memanaskan tangki diesel sehingga mendidih',
              'Supaya bateri penghidup dinyahcas hingga kosong',
              'Untuk menukar arah putaran enjin',
            ],
            correctIndex: 0,
            explanation:
              'Mematikan enjin turbo secara mengejut di bawah haba penuh menyebabkan minyak pelincir terbakar menjadi kok di galas turbocharger.',
            points: 140,
          },
        ],
      },
      {
        id: 'T5-C02-WA03',
        cuId: 'T5-C02',
        code: 'WA 03',
        title: 'Selenggara generator diesel LV',
        subtitle: 'Pencegahan Wet Stacking, bateri mula 12V/24V, pengecas trickle & ujian penggera enjin',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T5-C02-WA03-Q1',
            cuId: 'T5-C02',
            waId: 'T5-C02-WA03',
            prompt:
              'Apakah punca paling kerap menyebabkan Penjana Tunggusedia gagal menghidupkan enjin secara automatik semasa gangguan bekalan TNB?',
            diagramType: 'ups_battery',
            diagramLabel: 'Penyelenggaraan Bateri Mula & Pengecas Trickle Genset',
            diagramHighlight: 'BATTERY_START',
            options: [
              'Bateri penghidup (Starter Battery 12V/24V) lemah/rosak atau pengecas automatik (Trickle Charger) terpelantik, selain suis pemilih ditinggalkan pada OFF/MANUAL bukan AUTO',
              'Warna cat bilik genset pudar',
              'Voltan TNB terlalu tepat',
              'Kabel bumi utama terlalu besar',
            ],
            correctIndex: 0,
            explanation:
              'Penyelenggaraan mingguan mesti menguji voltan bateri ketika cranking, membersihkan terminal tersulfat dan memastikan suis kembali ke mod AUTO.',
            points: 140,
          },
          {
            id: 'T5-C02-WA03-Q2',
            cuId: 'T5-C02',
            waId: 'T5-C02-WA03',
            prompt:
              'Semasa penyelenggaraan berkala Penjana Diesel LV, apakah tiga penggera keselamatan enjin (Engine Safety Shutdowns) yang wajib disimulasikan dan diuji berfungsi?',
            diagramType: 'diesel_genset_sync',
            diagramLabel: 'Ujian Sensor Perlindungan Enjin & Panel AMF Genset',
            diagramHighlight: 'LOAD_BANK',
            options: [
              'Tekanan Minyak Pelincir Rendah (Low Oil Pressure), Suhu Air Penyejuk Tinggi (High Coolant Temp), dan Kelajuan Melampau (Overspeed) bersama butang E-Stop',
              'Tahap kecerahan lampu bilik rehat sahaja',
              'Kelajuan kipas siling pejabat luar',
              'Warna asap ekzos sahaja tanpa ujian sensor',
            ],
            correctIndex: 0,
            explanation:
              'Menguji suis tekanan minyak, suhu penyejuk dan overspeed melindungi enjin daripada jem atau pecah apabila beroperasi tanpa pengawasan.',
            points: 150,
          },
          {
            id: 'T5-C02-WA03-Q3',
            cuId: 'T5-C02',
            waId: 'T5-C02-WA03',
            prompt:
              'Mengapakah penapis bahan api (Fuel Filter & Water Separator) perlu disalirkan airnya serta penapis minyak/udara ditukar mengikut jam operasi (cth. setiap 250–500 jam atau setahun)?',
            diagramType: 'diesel_genset_sync',
            diagramLabel: 'Servis Penapis Bahan Api, Minyak & Udara Penjana',
            diagramHighlight: 'LOAD_BANK',
            options: [
              'Air dan mendapan dalam diesel merosakkan pemancit (injector) bertekanan tinggi dan menyumbat aliran bahan api, menyebabkan genset mati atau gagal menanggung beban penuh',
              'Supaya enjin menggunakan lebih banyak diesel',
              'Untuk menaikkan frekuensi kepada 65 Hz',
              'Kerana penapis udara hanya berfungsi apabila disumbat minyak',
            ],
            correctIndex: 0,
            explanation:
              'Pemeluwapan air dalam tangki diesel dan penapis minyak kotor menjejaskan kebolehpercayaan pemancit dan pelinciran enjin tunggusedia.',
            points: 140,
          },
        ],
      },
    ],
  },
  {
    id: 'T5-C03',
    levelId: 'T5',
    competencyCategory: 'Core',
    code: 'CU 03',
    nossCode: 'F432-005-5:2019-C03',
    title: 'Penyegerakan Penjana Voltan Rendah',
    englishTitle: 'LOW VOLTAGE GENERATOR SYNCHRONISING',
    summary:
      'Perancangan keperluan penyegerakan, pengendalian operasi penyegerakan & perkongsian beban kW/kVAR, serta penyelenggaraan sistem penyegerakan & Geganti Kuasa Songsang (ANSI 32).',
    emblemImage: '/src/assets/images/cu_final_emblem_1796001230658.jpg',
    workActivities: [
      {
        id: 'T5-C03-WA01',
        cuId: 'T5-C03',
        code: 'WA 01',
        title: 'Rancang keperluan penyegerakan',
        subtitle: '4 syarat mutlak penyegerakan, spesifikasi Synchroscope, Check Sync (25) & perlindungan ANSI 32',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T5-C03-WA01-Q1',
            cuId: 'T5-C03',
            waId: 'T5-C03-WA01',
            prompt:
              'Apakah EMPAT syarat mutlak yang wajib dirancang dan dipenuhi sebelum pemutus litar penyegerakan (Synchronising Breaker) sebuah Penjana Masuk ditutup ke palang bas hidup?',
            diagramType: 'diesel_genset_sync',
            diagramLabel: '4 Syarat Mutlak Penyegerakan Penjana',
            diagramHighlight: 'SYNC_4',
            options: [
              'Voltan sama (±1–2%), Frekuensi sama (sedikit laju ~0.1–0.2 Hz lebih tinggi), Urutan fasa sama (L1-L2-L3), dan Sudut fasa sefasa (0°)',
              'Kapasiti tangki diesel sama dan jenama penjana mesti sama',
              'Cukup sekadar urutan fasa sama walaupun sudut fasa ialah 180°',
              'Kedua-dua genset mesti mempunyai nombor siri berturutan',
            ],
            correctIndex: 0,
            explanation:
              'Menutup pemutus semasa tak sefasa (180°) mencetuskan voltan berganda serta tork kejutan mekanikal yang memusnahkan pengulang-alik dan coupling enjin.',
            points: 160,
          },
          {
            id: 'T5-C03-WA01-Q2',
            cuId: 'T5-C03',
            waId: 'T5-C03-WA01',
            prompt:
              'Dalam merancang papan suis penyegerakan berbilang penjana, apakah tujuan memasang Geganti Pemeriksa Penyegerakan (Synchro-Check Relay - ANSI 25) secara bersiri dengan litar tutup manual?',
            diagramType: 'diesel_genset_sync',
            diagramLabel: 'Fungsi Synchro-Check Relay (ANSI 25) Elak Out-of-Phase',
            diagramHighlight: 'SYNCHROSCOPE',
            options: [
              'Bertindak sebagai pengawal keselamatan yang menyekat perintah penutupan pemutus jika perbezaan voltan, gelinciran frekuensi atau sudut fasa melebihi had selamat akibat kesilapan operator',
              'Menggandakan keluaran voltan menjadi 830V',
              'Menghidupkan lampu kecemasan bilik pejabat',
              'Mematikan kedua-dua penjana setiap 30 minit',
            ],
            correctIndex: 0,
            explanation:
              'ANSI 25 menghalang penutupan breaker secara tak segerak (out-of-phase closing) walaupun operator tersalah tekan butang tutup pada pukul 6.',
            points: 150,
          },
          {
            id: 'T5-C03-WA01-Q3',
            cuId: 'T5-C03',
            waId: 'T5-C03-WA01',
            prompt:
              'Apakah kaedah penyambungan sistem pembumian Neutral yang mesti dirancang dengan teliti apabila dua atau lebih penjana LV beroperasi selari di atas palang bas yang sama?',
            diagramType: 'three_phase_supply',
            diagramLabel: 'Pengurusan Arus Beredar & Pembumian Neutral Penjana Selari',
            diagramHighlight: 'EARTH_ROD',
            options: [
              'Gunakan suis kontaktor/pengasing Neutral atau perintang pembumian neutral (atau pembumian satu titik neutral terpilih) mengikut spesifikasi lilitan bagi mengelakkan arus beredar harmonik ke-3 antara pengulang-alik',
              'Putuskan kesemua kabel Neutral daripada bangunan',
              'Sambungkan Fasa L1 Penjana 1 terus ke Neutral Penjana 2',
              'Tiada sebarang pertimbangan Neutral diperlukan untuk penjana selari',
            ],
            correctIndex: 0,
            explanation:
              'Penjana berbeza ciri harmonik atau jarak lilitan boleh menghasilkan arus beredar harmonik ke-3 yang tinggi melalui gelung neutral jika tidak dikawal.',
            points: 150,
          },
        ],
      },
      {
        id: 'T5-C03-WA02',
        cuId: 'T5-C03',
        code: 'WA 02',
        title: 'Kendalikan operasi penyegerakan generator',
        subtitle: 'Pengendalian Synchroscope pukul 12, pengagihan beban kW (Governor) & kVAR (AVR)',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T5-C03-WA02-Q1',
            cuId: 'T5-C03',
            waId: 'T5-C03-WA02',
            prompt:
              'Ketika mengendalikan alat Synchroscope manual sebelum menutup pemutus litar penjana masuk ke palang bas hidup, bagaimanakah pergerakan jarum yang ideal semasa menekan butang "Close"?',
            diagramType: 'diesel_genset_sync',
            diagramLabel: 'Pembacaan Jarum Synchroscope (Pukul 12 / 0°)',
            diagramHighlight: 'SYNCHROSCOPE',
            options: [
              'Jarum berputar PERLAHAN mengikut arah jam ("FAST") dan butang tutup ditekan sedikit sebelum jarum tepat pada kedudukan pukul 12 (0°)',
              'Jarum berputar amat laju lawan arah jam',
              'Butang tutup ditekan tepat pada kedudukan pukul 6 (180°)',
              'Jarum berhenti pegun tanpa bergerak pada pukul 9',
            ],
            correctIndex: 0,
            explanation:
              'Putaran perlahan arah jam menandakan frekuensi penjana masuk sedikit lebih tinggi supaya sebaik tersambung ia terus memikul beban aktif dan bukan menjadi motor.',
            points: 150,
          },
          {
            id: 'T5-C03-WA02-Q2',
            cuId: 'T5-C03',
            waId: 'T5-C03-WA02',
            prompt:
              'Setelah dua penjana diesel beroperasi secara selari di atas palang bas yang sama, apakah komponen yang perlu dilaraskan untuk mengagihkan perkongsian Beban Aktif (kW) berbanding Beban Reaktif (kVAR)?',
            diagramType: 'diesel_genset_sync',
            diagramLabel: 'Perkongsian Beban kW (Governor) vs kVAR (AVR)',
            diagramHighlight: 'LOAD_SHARING',
            options: [
              'Beban Aktif (kW) dikongsi dengan melaraskan Governor (kelajuan/bahan api); Beban Reaktif (kVAR) dikongsi dengan melaraskan AVR (arus ujaan medan)',
              'Beban Aktif (kW) dikawal oleh AVR sahaja',
              'Kedua-dua kW dan kVAR dikawal dengan menukar minyak pelincir',
              'Hanya suis utama bangunan menentukan perkongsian kW',
            ],
            correctIndex: 0,
            explanation:
              'Meningkatkan bahan api (Governor) menambah kW, manakala mengubah arus ujaan (AVR) mengagihkan kVAR serta menghapuskan arus beredar reaktif.',
            points: 150,
          },
          {
            id: 'T5-C03-WA02-Q3',
            cuId: 'T5-C03',
            waId: 'T5-C03-WA02',
            prompt:
              'Sebelum mengeluarkan salah satu daripada dua penjana yang sedang berjalan selari untuk diberhentikan (Unloading & De-synchronising), apakah urutan operasi yang betul?',
            diagramType: 'diesel_genset_sync',
            diagramLabel: 'Prosedur Pemindahan Beban Lembut (Soft Unloading) Penjana Selari',
            diagramHighlight: 'LOAD_SHARING',
            options: [
              'Pindahkan beban kW dan kVAR penjana tersebut secara beransur-ansur ke penjana lain (melalui Governor & AVR) sehingga arus/kWnya menghampiri ~5%, barulah buka pemutusnya dan jalankan tempoh sejuk',
              'Terus tekan E-Stop atau buka pemutus ketika penjana memikul beban 100%',
              'Matikan bekalan bahan api dahulu ketika pemutus penyegerakan masih tertutup',
              'Putuskan kabel pengukuran synchroscope semasa berbeban',
            ],
            correctIndex: 0,
            explanation:
              'Soft unloading mengelakkan kejutan voltan dan frekuensi pada palang bas serta mencegah pelantikan Reverse Power Relay sebelum breaker dibuka.',
            points: 150,
          },
        ],
      },
      {
        id: 'T5-C03-WA03',
        cuId: 'T5-C03',
        code: 'WA 03',
        title: 'Selenggara sistem penyegerakan',
        subtitle: 'Ujian Geganti Kuasa Songsang (ANSI 32), penentukuran Speed/Voltage Droop & Load Sharing',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T5-C03-WA03-Q1',
            cuId: 'T5-C03',
            waId: 'T5-C03-WA03',
            prompt:
              'Apakah peranan Geganti Kuasa Songsang (Reverse Power Relay - Kod ANSI 32) yang wajib diuji penentukurannya semasa penyelenggaraan papan penyegerakan?',
            diagramType: 'diesel_genset_sync',
            diagramLabel: 'Perlindungan Kuasa Songsang (ANSI 32) Genset Selari',
            diagramHighlight: 'REVERSE_POWER',
            options: [
              'Mengesan apabila sebuah enjin diesel gagal/kehilangan tork dan mula menyerap kuasa dari palang bas sebagai motor ("motoring"), lalu mengetrip pemutus penjana rosak itu tanpa menjatuhkan penjana lain',
              'Menggandakan keluaran kilowatt penjana secara automatik',
              'Menghidupkan lampu kecemasan bilik pejabat',
              'Mengawal kelajuan kipas radiator',
            ],
            correctIndex: 0,
            explanation:
              'ANSI 32 lazimnya ditetapkan pada ~5%–10% kuasa undur dengan masa tunda 2–5 saat untuk mengelak trip palsu semasa penyegerakan.',
            points: 160,
          },
          {
            id: 'T5-C03-WA03-Q2',
            cuId: 'T5-C03',
            waId: 'T5-C03-WA03',
            prompt:
              'Jika dua penjana beroperasi selari mengalami ayunan beban kW ke hadapan dan ke belakang secara berterusan ("Power Hunting"), apakah kerosakan sistem penyegerakan yang perlu diselenggara?',
            diagramType: 'diesel_genset_sync',
            diagramLabel: 'Diagnosa & Penalaan Sistem Perkongsian Beban (Load Sharing)',
            diagramHighlight: 'LOAD_SHARING',
            options: [
              'Ketidakstabilan gain/tindak balas pengawal Governor atau kabel komunikasi perkongsian beban (Load Sharing Lines / CANbus), atau penapis bahan api separa tersumbat pada satu enjin',
              'Warna jarum synchroscope pudar',
              'Kabel lampu bilik terlalu pendek',
              'Faktor kuasa beban tepat 1.00',
            ],
            correctIndex: 0,
            explanation:
              'Penalaan semula PID gain Governor, semakan sambungan talian perkongsian beban (load-share lines) dan servis sistem bahan api menghapuskan hunting.',
            points: 150,
          },
          {
            id: 'T5-C03-WA03-Q3',
            cuId: 'T5-C03',
            waId: 'T5-C03-WA03',
            prompt:
              'Mengapakah lampu penyegerakan (Synchronising Lamps — kaedah Dark atau Bright) dan Synchroscope perlu diuji kesahihan fasa (Phasing Check) selepas menservis atau menggantikan PT (Potential Transformer) bas?',
            diagramType: 'diesel_genset_sync',
            diagramLabel: 'Ujian Kesahihan Fasa Synchroscope & PT Penyegerakan',
            diagramHighlight: 'SYNCHROSCOPE',
            options: [
              'Untuk mengesahkan kekutuban sekunder PT dan rujukan fasa L1-L2-L3 kepada Synchroscope tepat pada 0° sebenar — kesilapan sambungan PT menyebabkan penutupan breaker pada sudut fasa berbahaya',
              'Hanya untuk memeriksa kecerahan mentol lampu panel',
              'Supaya synchroscope sentiasa menunjuk ke pukul 6',
              'Untuk menaikkan frekuensi palang bas kepada 60 Hz',
            ],
            correctIndex: 0,
            explanation:
              'Kesilapan kekutuban atau fasa pada PT pengukuran penyegerakan boleh mengelirukan operator serta Synchro-Check Relay ke arah penutupan 180° out-of-phase.',
            points: 150,
          },
        ],
      },
    ],
  },
  {
    id: 'T5-C04',
    levelId: 'T5',
    competencyCategory: 'Core',
    code: 'CU 04',
    nossCode: 'F432-005-5:2019-C04',
    title: 'Operasi & Penyelenggaraan Sistem Solar PV',
    englishTitle: 'PHOTOVOLTAIC SOLAR SYSTEM OPERATION AND MAINTENANCE',
    summary:
      'Operasi & penyelenggaraan sistem Solar PV: keselamatan DC True DC Isolator, pengendalian operasi inverter & Anti-Islanding/ATS Genset, penyelenggaraan pencegahan & pembaikan pembetulan.',
    emblemImage: '/src/assets/images/cu_drawing_emblem_1796001229315.jpg',
    workActivities: [
      {
        id: 'T5-C04-WA01',
        cuId: 'T5-C04',
        code: 'WA 01',
        title: 'Laksanakan operasi & penyelenggaraan solar PV',
        subtitle: 'Keselamatan voltan DC 600-1000V, True DC Isolator & larangan cabut MC4 berbeban',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T5-C04-WA01-Q1',
            cuId: 'T5-C04',
            waId: 'T5-C04-WA01',
            prompt:
              'Mengapakah rentetan panel Solar PV MESTI menggunakan Suis Pengasing DC Khas (True DC Isolator) dan tetap bervoltan berbahaya pada waktu siang walaupun MCB AC telah dimatikan?',
            diagramType: 'plc_vfd_solar',
            diagramLabel: 'Keselamatan DC Isolator & Bahaya Arka DC Solar PV',
            diagramHighlight: 'SOLAR_ATS',
            options: [
              'Sel PV terus menjana voltan DC tinggi (600–1000V DC) selagi ada cahaya matahari, dan arus DC tiada titik lintasan sifar menyebabkan arka DC sukar padam pada suis AC biasa',
              'Panel solar berhenti menjana voltan sebaik sahaja MCB AC dimatikan',
              'Kerana panel solar menghasilkan arus ulang-alik 415V 50Hz terus',
              'Suis DC hanyalah sekadar penutup plastik hiasan',
            ],
            correctIndex: 0,
            explanation:
              'Bahagian sisi DC solar kekal bertenaga selagi terdedah cahaya; sentiasa asingkan beban AC dahulu kemudian DC Isolator dan jangan cabut MC4 di bawah arus beban.',
            points: 150,
          },
          {
            id: 'T5-C04-WA01-Q2',
            cuId: 'T5-C04',
            waId: 'T5-C04-WA01',
            prompt:
              'Sebelum melaksanakan penyelenggaraan pada Penyongsang Solar PV (String/Central Inverter), berapakah tempoh menunggu wajib selepas mematikan AC Breaker dan DC Isolator sebelum penutup inverter dibuka?',
            diagramType: 'loto_safety',
            diagramLabel: 'Nyahcas Kapasitor DC Bus Inverter Solar PV',
            diagramHighlight: 'CAPACITOR_DISCHARGE',
            options: [
              'Tunggu sekurang-kurangnya 5–10 minit mengikut manual inverter untuk nyahcas kapasitor DC Link, kemudian ukur 0V DC dengan meter CAT III/IV 1000V DC sebelum menyentuh terminal',
              'Buka terus dalam 1 saat selepas menekan butang OFF',
              'Matikan suis AC sahaja dan biarkan DC Isolator ON',
              'Siram air ke atas heatsink inverter untuk menyahcasnya',
            ],
            correctIndex: 0,
            explanation:
              'Bank kapasitor DC Bus di dalam inverter menyimpan voltan DC tinggi walaupun suis luar telah dimatikan.',
            points: 150,
          },
          {
            id: 'T5-C04-WA01-Q3',
            cuId: 'T5-C04',
            waId: 'T5-C04-WA01',
            prompt:
              'Apakah keperluan PPE serta peralatan berpenebat minimum untuk juruteknik yang melaksanakan kerja operasi & penyelenggaraan di tatasusunan PV bumbung dan inverter 1000V DC?',
            diagramType: 'loto_safety',
            diagramLabel: 'PPE Kerja Bumbung, Arka DC & Pengukuran 1000V DC',
            diagramHighlight: 'LOTO_LOCK',
            options: [
              'Harness keselamatan bumbung, sarung tangan berpenebat Kelas 0 (1000V), pelindung muka/mata arka, alat tangan berpenebat 1000V IEC 60900 serta multimeter/clamp meter DC berkadaran ≥ 1000V CAT III/IV',
              'Selipar getah biasa dan pemutar skru tanpa penebat',
              'Multimeter 250V DC maksimum',
              'Tidak perlu harness jika bumbung landai',
            ],
            correctIndex: 0,
            explanation:
              'Voltan litar terbuka rentetan solar komersial boleh mencapai 800–1000V DC pada waktu pagi sejuk; kelengkapan kerja dan alat uji wajib berkadaran 1000V DC.',
            points: 140,
          },
        ],
      },
      {
        id: 'T5-C04-WA02',
        cuId: 'T5-C04',
        code: 'WA 02',
        title: 'Kendalikan operasi sistem solar PV',
        subtitle: 'Perlindungan Anti-Islanding, integrasi ATS Genset & pemantauan prestasi MPPT/PR',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T5-C04-WA02-Q1',
            cuId: 'T5-C04',
            waId: 'T5-C04-WA02',
            prompt:
              'Apakah fungsi wajib "Anti-Islanding" pada Penyongsang Solar PV Tersambung Grid dan bagaimanakah operasi pengasingannya di kilang yang mempunyai Standby Genset?',
            diagramType: 'plc_vfd_solar',
            diagramLabel: 'Anti-Islanding & Pengasingan Solar PV semasa Mod Genset',
            diagramHighlight: 'SOLAR_ATS',
            options: [
              'Inverter wajib padam automatik (< 2 saat) bila grid TNB terputus; Solar PV disambung di hulu ATS (sebelah TNB) supaya tidak menyuap kuasa songsang ke alternator Genset',
              'Inverter terus mengeksport elektrik ke tiang jalan semasa TNB membaiki talian',
              'Inverter disambung terus ke terminal bateri penghidup genset',
              'Genset tidak terjejas oleh kuasa songsang daripada Solar PV',
            ],
            correctIndex: 0,
            explanation:
              'Anti-Islanding melindungi pekerja utiliti TNB, manakala sambungan di hulu ATS (atau kawalan Zero-Export/interlock) melindungi Genset daripada reverse power.',
            points: 150,
          },
          {
            id: 'T5-C04-WA02-Q2',
            cuId: 'T5-C04',
            waId: 'T5-C04-WA02',
            prompt:
              'Apakah parameter utama operasi harian yang dipantau oleh pengendali melalui sistem pemantauan Inverter / SCADA Solar PV untuk mengesan kemerosotan hasil tenaga?',
            diagramType: 'plc_vfd_solar',
            diagramLabel: 'Pemantauan Operasi MPPT, Performance Ratio (PR) & Grid',
            diagramHighlight: 'SOLAR_STRING',
            options: [
              'Nisbah Prestasi (Performance Ratio - PR), arus & voltan setiap penjejak MPPT (membandingkan rentetan setara), eksport/import kWj NEM, serta log ralat grid (Overvoltage/Frequency Trip)',
              'Bilangan burung yang terbang di langit sahaja',
              'Suhu air tangki bilik air bangunan',
              'Ketebalan cat dinding bilik inverter',
            ],
            correctIndex: 0,
            explanation:
              'Membandingkan arus antara saluran MPPT yang sama orientasi pada waktu puncak mengesan peneduhan (shading), kegagalan rentetan atau penurunan prestasi segera.',
            points: 140,
          },
          {
            id: 'T5-C04-WA02-Q3',
            cuId: 'T5-C04',
            waId: 'T5-C04-WA02',
            prompt:
              'Apakah urutan betul untuk menghidupkan semula (Start-Up Sequence) sistem Solar PV Tersambung Grid selepas kerja penyenggaraan selesai?',
            diagramType: 'plc_vfd_solar',
            diagramLabel: 'Urutan Menghidupkan Selamat DC & AC Solar PV',
            diagramHighlight: 'SOLAR_ATS',
            options: [
              'Sahkan penebatan DC & kekutuban rentetan selamat dahulu → TUTUP (ON) Suis Pengasing DC → TUTUP (ON) Pemutus Litar AC ke grid, lalu pantau inverter menyegerak & eksport kuasa',
              'Cabut penyambung MC4 dahulu sebelum menutup pengasing DC',
              'Biarkan DC Isolator OFF selama-lamanya dan tutup AC sahaja',
              'Pintaskan fius rentetan DC dengan dawai tembaga',
            ],
            correctIndex: 0,
            explanation:
              'Mengikut jujukan suis pengeluar (tutup DC pada keadaan tiada arus AC, kemudian tutup AC supaya inverter memulakan ujian grid dan MPPT) menghalang arka pada suis.',
            points: 140,
          },
        ],
      },
      {
        id: 'T5-C04-WA03',
        cuId: 'T5-C04',
        code: 'WA 03',
        title: 'Selenggara pencegahan (preventive) solar PV',
        subtitle: 'Pembersihan modul selamat elak kejutan terma, imbasan termografi hotspot & semakan DC SPD',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T5-C04-WA03-Q1',
            cuId: 'T5-C04',
            waId: 'T5-C04-WA03',
            prompt:
              'Apakah amalan penyelenggaraan pencegahan (Preventive Maintenance) yang selamat bagi modul Solar PV di atas bumbung untuk mengekalkan hasil kWj tanpa merosakkan kaca panel?',
            diagramType: 'plc_vfd_solar',
            diagramLabel: 'Penyelenggaraan Pencegahan & Termografi Modul PV',
            diagramHighlight: 'SOLAR_ATS',
            options: [
              'Pembersihan habuk/najis burung dengan air lembut pada awal pagi/lewat petang (elak kejutan terma kaca panas), semakan termografi hotspot sel serta pemeriksaan DC SPD & pengudaraan inverter',
              'Mengikis permukaan kaca solar dengan berus dawai besi kasar',
              'Menyembur air paip sejuk pada tengah hari terik di atas kaca panel 70°C',
              'Mencabut penyambung MC4 semasa inverter mengeksport arus penuh',
            ],
            correctIndex: 0,
            explanation:
              'Menyembur air sejuk pada modul panas tengah hari boleh meretakkan kaca solar (thermal shock); semakan berkala DC SPD dan kipas inverter mencegah kebakaran.',
            points: 140,
          },
          {
            id: 'T5-C04-WA03-Q2',
            cuId: 'T5-C04',
            waId: 'T5-C04-WA03',
            prompt:
              'Mengapakah kamera termografi inframerah (Thermal Imaging) digunakan dalam jadual penyelenggaraan pencegahan ke atas tatasusunan panel Solar PV dan Combiner Box?',
            diagramType: 'plc_vfd_solar',
            diagramLabel: 'Pengesanan Hotspot Sel PV & Sambungan Combiner Box',
            diagramHighlight: 'SOLAR_STRING',
            options: [
              'Mengesan titik panas (hotspot) pada sel PV akibat retakan mikro/kotoran bertompok atau diod pintasan aktif, serta mengesan pemegang fius DC dan terminal MC4 longgar sebelum terbakar',
              'Mengukur kedalaman parit kabel bawah tanah',
              'Mengubah warna cahaya matahari',
              'Menggantikan ujian rintangan bumi',
            ],
            correctIndex: 0,
            explanation:
              'Hotspot pada sel PV dan sambungan MC4 yang tidak dikelim rapat merupakan punca utama kerosakan modul serta kebakaran arka DC.',
            points: 150,
          },
          {
            id: 'T5-C04-WA03-Q3',
            cuId: 'T5-C04',
            waId: 'T5-C04-WA03',
            prompt:
              'Apakah pemeriksaan berkala fizikal dan elektrik pada DC Combiner Box serta struktur penambat (mounting structure) Solar PV?',
            diagramType: 'three_phase_supply',
            diagramLabel: 'Pemeriksaan DC SPD, Fius gPV & Pembumian Struktur PV',
            diagramHighlight: 'EARTH_ROD',
            options: [
              'Periksa tetingkap penunjuk DC SPD (hijau = baik, merah = perlu ganti), tork sambungan terminal, pengedap kalis air (IP65), tiada sarang serangga dan keterusan ikatan bumi rangka aluminium modul',
              'Buka penutup combiner box dan tinggalkan terbuka ketika hujan',
              'Cabut wayar bumi rangka panel solar',
              'Ganti fius DC 1000V dengan fius kaca radio 250V',
            ],
            correctIndex: 0,
            explanation:
              'Rangka logam panel solar wajib kekal terikat ke bumi, dan DC SPD bertindak melindungi inverter daripada lonjakan kilat.',
            points: 140,
          },
        ],
      },
      {
        id: 'T5-C04-WA04',
        cuId: 'T5-C04',
        code: 'WA 04',
        title: 'Selenggara pembetulan (corrective) solar PV',
        subtitle: 'Ujian Voc/Isc rentetan, diagnosa kerosakan Isolation Fault (Riso) & penggantian fius gPV/MC4',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T5-C04-WA04-Q1',
            cuId: 'T5-C04',
            waId: 'T5-C04-WA04',
            prompt:
              'Semasa kerja pembetulan (Corrective Maintenance) rentetan PV yang merosot, bacaan Voltan Litar Terbuka (Voc) jatuh mendadak berbanding rentetan setara di bawah sinaran sama. Apakah punca paling berkemungkinan?',
            diagramType: 'plc_vfd_solar',
            diagramLabel: 'Ujian Voc, Isc & Diagnosa Rentetan Solar PV',
            diagramHighlight: 'SOLAR_STRING',
            options: [
              'Terdapat modul PV atau diod pintasan (bypass diode) yang terpintas/rosak, penyambung MC4 longgar terhakis, atau kekutuban satu modul tersalah sambung',
              'Kecerahan matahari terlalu tinggi',
              'Kabel bumi hijau terlalu tebal',
              'Inverter baru dibersihkan kipasnya',
            ],
            correctIndex: 0,
            explanation:
              'Setiap modul menyumbang kepada Voc bersiri; kejatuhan Voc sebanyak ~1/3 modul atau 1 modul menunjukkan kerosakan diod pintasan atau modul.',
            points: 150,
          },
          {
            id: 'T5-C04-WA04-Q2',
            cuId: 'T5-C04',
            waId: 'T5-C04-WA04',
            prompt:
              'Inverter Solar PV berhenti mengeksport kuasa pada waktu pagi lembap dan memaparkan ralat "Isolation Resistance Fault (Riso Low)". Apakah punca dan langkah ujian pembetulan?',
            diagramType: 'megger_test',
            diagramLabel: 'Diagnosa Ralat Riso Low / Earth Fault Rentetan Solar PV',
            diagramHighlight: 'MEGGER_FAIL',
            options: [
              'Kebocoran penebatan kabel DC (+/-) ke bumi atau kemasukan air pada penyambung MC4/kotak simpang modul; asingkan setiap rentetan dan uji rintangan penebatan (+ ke Bumi, - ke Bumi) dengan alat uji PV khas',
              'Matikan penggera ralat tanpa menguji sebarang kabel',
              'Cabut wayar bumi inverter supaya bacaan menjadi tinggi',
              'Siram air ke atas semua penyambung MC4',
            ],
            correctIndex: 0,
            explanation:
              'Riso Low menandakan kabel PV terluka atau MC4 dimasuki air menyentuh bumbung/rangka logam — berisiko tinggi mencetuskan arka bumi!',
            points: 160,
          },
          {
            id: 'T5-C04-WA04-Q3',
            cuId: 'T5-C04',
            waId: 'T5-C04-WA04',
            prompt:
              'Jika pemegang fius rentetan atau penyambung MC4 didapati cair terbakar pada satu rentetan PV, apakah peraturan pembaikan pembetulan yang wajib dipatuhi?',
            diagramType: 'plc_vfd_solar',
            diagramLabel: 'Penggantian Penyambung MC4 Serasi & Fius Khas gPV',
            diagramHighlight: 'SOLAR_STRING',
            options: [
              'Asingkan DC Isolator (arus = 0A), ganti penyambung menggunakan jenama/model MC4 yang PADAN SERASI dikelim dengan alat kelim khas (elak campur jenama berbeza) dan guna fius kelas gPV 1000V/1500V DC berkadaran betul',
              'Campurkan penyambung jenama berlainan dan lilit dengan pita pelekat biasa',
              'Pintaskan terus fius rentetan dengan batang kuprum',
              'Cabut penyambung rosak semasa matahari terik tanpa mematikan DC Isolator',
            ],
            correctIndex: 0,
            explanation:
              'Mencampurkan jenama MC4 tidak serasi (cross-mating) meningkatkan rintangan sentuhan yang menjadi punca utama kebakaran bumbung solar PV.',
            points: 150,
          },
        ],
      },
    ],
  },
  {
    id: 'T5-C05',
    levelId: 'T5',
    competencyCategory: 'Core',
    code: 'CU 05',
    nossCode: 'F432-005-5:2019-C05',
    title: 'Penyelenggaraan UPS & Pengecas Bateri',
    englishTitle: 'UNINTERRUPTABLE POWER SYSTEM (UPS) AND BATTERY CHARGER MAINTENANCE',
    summary:
      'Penyelenggaraan Sistem Kuasa Tanpa Gangguan (UPS Online Double-Conversion & Static/Maintenance Bypass), pengecas bateri industri (Float vs Boost Charge) & bank bateri VRLA/Ni-Cd.',
    emblemImage: '/src/assets/images/cu_maintenance_emblem_1796001230634.jpg',
    workActivities: [
      {
        id: 'T5-C05-WA01',
        cuId: 'T5-C05',
        code: 'WA 01',
        title: 'Selenggara UPS',
        subtitle: 'Senibina UPS Online 0 ms, Static Bypass, turutan Maintenance Bypass & semakan IGBT/kapasitor',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T5-C05-WA01-Q1',
            cuId: 'T5-C05',
            waId: 'T5-C05-WA01',
            prompt:
              'Apakah kelebihan utama UPS jenis Online Double-Conversion untuk beban kritikal seperti bilik bedah hospital dan pusat data berbanding UPS Offline/Standby?',
            diagramType: 'ups_battery',
            diagramLabel: 'Senibina UPS Online Double-Conversion (0 ms)',
            diagramHighlight: 'UPS_ONLINE',
            options: [
              'Beban sentiasa dibekalkan oleh Inverter secara berterusan (AC → DC → AC), memberikan masa pertukaran Sifar (0 ms) semasa bekalan terputus serta mengasingkan beban daripada gangguan voltan/frekuensi grid',
              'UPS Online mengambil masa 15 saat untuk bertukar ke bateri',
              'Ia hanya membekalkan kuasa pada waktu malam',
              'Ia tidak mempunyai inverter atau bateri',
            ],
            correctIndex: 0,
            explanation:
              'Kerana Inverter sentiasa memacu beban kritikal secara aktif, kegagalan bekalan AC masuk menyebabkan bateri mengambil alih DC Bus tanpa sebarang gangguan masa pensuisan.',
            points: 150,
          },
          {
            id: 'T5-C05-WA01-Q2',
            cuId: 'T5-C05',
            waId: 'T5-C05-WA01',
            prompt:
              'Sebelum memindahkan beban kritikal kepada Suis Pintasan Penyelenggaraan Mekanikal (External Maintenance Bypass Switch - Q3) untuk menservis UPS secara mati tanpa memutuskan beban, apakah syarat WAJIB terlebih dahulu?',
            diagramType: 'ups_battery',
            diagramLabel: 'Urutan Selamat ke Maintenance Bypass Switch UPS',
            diagramHighlight: 'UPS_BYPASS',
            options: [
              'Pastikan UPS berada dalam mod STATIC BYPASS dahulu (mengesahkan voltan & fasa output segerak dengan bekalan pintasan) sebelum menutup pemutus Maintenance Bypass, kemudian baru asingkan Rectifier/Inverter/Bateri',
              'Tutup terus pemutus Maintenance Bypass ketika Inverter tidak segerak dengan grid',
              'Matikan kesemua bekalan elektrik pusat data dahulu',
              'Cabut bateri ketika beban penuh masih melalui Inverter',
            ],
            correctIndex: 0,
            explanation:
              'Menutup Maintenance Bypass tanpa melalui Static Bypass berisiko menyambung dua sumber yang tidak segerak (out-of-sync), menyebabkan litar pintas besar merosakkan IGBT Inverter!',
            points: 160,
          },
          {
            id: 'T5-C05-WA01-Q3',
            cuId: 'T5-C05',
            waId: 'T5-C05-WA01',
            prompt:
              'Semasa penyelenggaraan pencegahan dalaman unit UPS kuasa tinggi (dalam mod Maintenance Bypass dan terasing), komponen manakah yang mempunyai jangka hayat terhad dan perlu pemeriksaan visual/termografi berkala?',
            diagramType: 'ups_battery',
            diagramLabel: 'Pemeriksaan Kapasitor DC/AC Filter & Kipas Penyejuk UPS',
            diagramHighlight: 'UPS_ONLINE',
            options: [
              'Kapasitor elektrolitik DC Bus & penapis AC (periksa kebocoran/penggembungan, ESR), kipas penyejuk (bearing & aliran udara) serta penapis habuk dan sambungan tork busbar IGBT',
              'Penutup plastik logo jenama di bahagian hadapan pintu kabinet sahaja',
              'Kabel gentian optik di luar bangunan',
              'Tingkap kaca bilik kawalan',
            ],
            correctIndex: 0,
            explanation:
              'Kapasitor DC Link dan kipas penyejuk biasanya berjangka hayat 5–7 tahun; kegagalan kipas menaikkan suhu modul IGBT dan mempercepatkan kerosakan kapasitor.',
            points: 140,
          },
        ],
      },
      {
        id: 'T5-C05-WA02',
        cuId: 'T5-C05',
        code: 'WA 02',
        title: 'Selenggara pengecas bateri',
        subtitle: 'Pengecasan Float vs Boost/Equalise, pampasan suhu, arus riak (ripple) & penggera pengecas',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T5-C05-WA02-Q1',
            cuId: 'T5-C05',
            waId: 'T5-C05-WA02',
            prompt:
              'Apakah perbezaan tujuan antara mod "Float Charge" dengan "Boost / Equalise Charge" pada Pengecas Bateri industri (seperti pengecas 110V DC papan suis MSB/HV)?',
            diagramType: 'ups_battery',
            diagramLabel: 'Mod Pengecas Bateri Industri (Float vs Boost Charge)',
            diagramHighlight: 'FLOAT_BOOST',
            options: [
              'Float Charge mengekalkan cas penuh bateri (cth. ~13.5–13.8V per blok 12V) bagi menampung nyahcas sendiri secara berterusan; Boost Charge menggunakan voltan lebih tinggi sementara untuk mengecas pantas selepas nyahcas penuh atau menyeimbangkan sel',
              'Float Charge digunakan untuk menyahcas bateri hingga 0V',
              'Boost Charge mesti dibiarkan hidup selama 365 hari tanpa henti',
              'Tiada perbezaan voltan antara Float dan Boost',
            ],
            correctIndex: 0,
            explanation:
              'Meninggalkan pengecas dalam mod Boost terlalu lama akan mengeringkan elektrolit dan menggembungkan sel VRLA akibat pengecasan berlebihan (overcharging).',
            points: 150,
          },
          {
            id: 'T5-C05-WA02-Q2',
            cuId: 'T5-C05',
            waId: 'T5-C05-WA02',
            prompt:
              'Semasa menservis pengecas bateri 110V DC papan suis utama, mengapakah bacaan voltan riak AC (AC Ripple Voltage/Current) dan fungsi "DC Earth Fault Alarm" pada pengecas wajib diuji?',
            diagramType: 'ups_battery',
            diagramLabel: 'Pengujian Ripple Pengecas & Pengesan Rosak Bumi DC',
            diagramHighlight: 'FLOAT_BOOST',
            options: [
              'Voltan riak AC berlebihan memanaskan sel bateri dan memendekkan hayatnya, manakala rosak bumi kutub DC (+ atau −) boleh menyebabkan trip palsu atau kegagalan geganti perlindungan beroperasi',
              'Voltan riak AC membantu menyejukkan bateri asid plumbum',
              'Sistem DC 110V tidak pernah menggunakan fius atau penggera rosak bumi',
              'Pengecas hanya menyalakan lampu hiasan panel',
            ],
            correctIndex: 0,
            explanation:
              'Kerosakan kapasitor penapis penerus (rectifier) meningkatkan riak AC ke dalam bateri, manakala dua rosak bumi DC serentak boleh memintas bekalan kawalan tripping ACB.',
            points: 150,
          },
          {
            id: 'T5-C05-WA02-Q3',
            cuId: 'T5-C05',
            waId: 'T5-C05-WA02',
            prompt:
              'Mengapakah sensor pampasan suhu (Temperature Compensation Sensor) dipasang pada rak bateri dan disambungkan ke papan kawalan pengecas bateri?',
            diagramType: 'ups_battery',
            diagramLabel: 'Pampasan Suhu Voltan Pengecasan Bateri',
            diagramHighlight: 'FLOAT_BOOST',
            options: [
              'Melaraskan voltan Float pengecas secara automatik (menurunkan voltan apabila suhu bilik meningkat dan menaikkan sedikit apabila sejuk) supaya bateri tidak mengalami thermal runaway',
              'Untuk menghidupkan penggera kebakaran apabila lampu padam',
              'Untuk menukar frekuensi bekalan AC dari 50 Hz ke 60 Hz',
              'Untuk mengawal kelajuan putaran kipas ekzos tandas',
            ],
            correctIndex: 0,
            explanation:
              'Peningkatan suhu ambien meningkatkan tindak balas kimia bateri; tanpa pampasan voltan negatif (~ −3 mV/°C/sel), arus float meningkat dan memusnahkan bateri VRLA.',
            points: 140,
          },
        ],
      },
      {
        id: 'T5-C05-WA03',
        cuId: 'T5-C05',
        code: 'WA 03',
        title: 'Selenggara bank bateri',
        subtitle: 'Ujian rintangan dalaman sel VRLA/Ni-Cd, ujian nyahcas beban, tork terminal & gas hidrogen',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T5-C05-WA03-Q1',
            cuId: 'T5-C05',
            waId: 'T5-C05-WA03',
            prompt:
              'Semasa memeriksa bank bateri VRLA (Sealed Lead-Acid) UPS yang mempunyai 32 blok bateri 12V bersiri, apakah petanda fizikal & ujian utama bahawa sesuatu blok bateri telah rosak dan membahayakan keseluruhan rentetan?',
            diagramType: 'ups_battery',
            diagramLabel: 'Pemeriksaan Bank Bateri & Rintangan Dalaman Sel',
            diagramHighlight: 'BATTERY_START',
            options: [
              'Selongsong bateri menggelembung/panas melampau, rintangan dalaman (Internal Impedance) melonjak tinggi, atau kejatuhan voltan sel ketara semasa Ujian Nyahcas (Load Discharge Test)',
              'Permukaan bateri sedikit berhabuk sahaja',
              'Voltan setiap blok membaca 13.6V dalam keadaan Float yang seimbang',
              'Bilik bateri bersuhu terkawal 22°C dengan pengudaraan baik',
            ],
            correctIndex: 0,
            explanation:
              'Satu sel rosak dalam sambungan siri menjatuhkan masa sandaran keseluruhan sistem UPS serta berisiko pecah ketika cas semula.',
            points: 150,
          },
          {
            id: 'T5-C05-WA03-Q2',
            cuId: 'T5-C05',
            waId: 'T5-C05-WA03',
            prompt:
              'Apakah langkah keselamatan WAJIB bagi juruteknik sebelum membersihkan kakisan terminal, mengetatkan tork penyambung (intercell link) atau menggantikan blok pada bank bateri voltan DC tinggi (cth. 384V DC)?',
            diagramType: 'loto_safety',
            diagramLabel: 'Keselamatan Bank Bateri: Gas Hidrogen & Alatan Berpenebat',
            diagramHighlight: 'BATTERY_START',
            options: [
              'Pastikan pengudaraan bilik bateri aktif (elak pengumpulan gas hidrogen mudah meletup), tanggalkan jam/cincin logam, asingkan pemutus DC rentetan, pakai PPE/sarung tangan berpenebat serta guna sepana tork berpenebat 1000V',
              'Gunakan sepana keluli tidak berpenebat untuk menyambung dua kutub bertentangan',
              'Merokok di dalam bilik bateri yang bertutup rapat',
              'Basuh terminal bateri hidup dengan air paip secara terus',
            ],
            correctIndex: 0,
            explanation:
              'Bank bateri mempunyai arus litar pintas DC sangat tinggi (beribu ampere) tanpa lintasan sifar; sepana logam biasa boleh cair serta-merta dan menyalakan gas hidrogen.',
            points: 160,
          },
          {
            id: 'T5-C05-WA03-Q3',
            cuId: 'T5-C05',
            waId: 'T5-C05-WA03',
            prompt:
              'Bagaimanakah kaedah paling tepat untuk mengesahkan kapasiti sebenar (Ampere-Hour / masa sandaran minit) sesuatu bank bateri industri berbanding hanya mengukur voltan litar terbuka/float?',
            diagramType: 'ups_battery',
            diagramLabel: 'Ujian Nyahcas Beban Terkawal (Capacity Load Bank Test)',
            diagramHighlight: 'BATTERY_START',
            options: [
              'Melaksanakan Ujian Nyahcas Beban Terkawal (Load Bank Capacity Test) pada kadar arus tertentu (cth. C10 atau profil beban UPS) sambil merekod voltan setiap blok hingga ke voltan potong (End-of-Discharge Voltage)',
              'Mengukur voltan float sekali setahun tanpa sebarang beban',
              'Mengetuk sisi bekas bateri dengan tukul besi',
              'Memeriksa warna pelekat pengilang sahaja',
            ],
            correctIndex: 0,
            explanation:
              'Bateri yang sudah kering atau bersulfat masih boleh menunjukkan voltan Float normal (~13.5V), namun voltannya jatuh menjunam sebaik sahaja beban sebenar dikenakan.',
            points: 150,
          },
        ],
      },
    ],
  },
  {
    id: 'T5-C06',
    levelId: 'T5',
    competencyCategory: 'Core',
    code: 'CU 06',
    nossCode: 'F432-005-5:2019-C06',
    title: 'Pengurusan Operasi Elektrik',
    englishTitle: 'ELECTRICAL OPERATION MANAGEMENT',
    summary:
      'Pengurusan operasi & pelaksanaan projek elektrik (F432-005-5:2019): analisis pelaksanaan projek, perancangan garis masa & sumber, pelaksanaan serta pemantauan kemajuan, dan diagnosis keberkesanan pelaksanaan.',
    emblemImage: '/src/assets/images/cu_final_emblem_1796001230658.jpg',
    workActivities: [
      {
        id: 'T5-C06-WA01',
        cuId: 'T5-C06',
        code: 'WA 01',
        title: 'Analisis pelaksanaan projek elektrik',
        subtitle: 'Analisis skop kontrak, kekompetenan ST, kebolehlaksanaan teknikal, risiko & HIRARC projek',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T5-C06-WA01-Q1',
            cuId: 'T5-C06',
            waId: 'T5-C06-WA01',
            prompt:
              'Mengikut Peraturan-Peraturan Elektrik 1994, semasa menganalisis keperluan sumber manusia untuk projek pemasangan & penyenggaraan voltan rendah yang melibatkan Penjana Tunggusedia dan Penyegerakan, kategori kekompetenan manakah WAJIB dilantik untuk mengendali pepasangan?',
            diagramType: 'hv_substation',
            diagramLabel: 'Analisis Keperluan Kekompetenan ST & Akta Bekalan Elektrik',
            diagramHighlight: 'COMPETENCY',
            options: [
              'Orang Kompeten berdaftar dengan Suruhanjaya Tenaga mengikut kategori & sekatan yang sah (seperti Penjaga Jentera A4 untuk sistem LV dengan penyegerakan penjana) serta berdaftar di bawah kontraktor/pepasangan berkenaan',
              'Sesiapa sahaja dari bahagian pentadbiran tanpa perakuan ST',
              'Pendawai 1-fasa (PW2) tanpa perakuan Penjaga Jentera',
              'Pelatih baru tanpa penyeliaan',
            ],
            correctIndex: 0,
            explanation:
              'Analisis awal projek mesti memastikan kelas kekompetenan Suruhanjaya Tenaga (PW4/A0/A1/A4) menepati had voltan dan kerumitan sistem yang dikendalikan.',
            points: 150,
          },
          {
            id: 'T5-C06-WA01-Q2',
            cuId: 'T5-C06',
            waId: 'T5-C06-WA01',
            prompt:
              'Apakah komponen kritikal yang perlu dinilai semasa peringkat "Analisis Pelaksanaan Projek Elektrik" bagi kerja menaiktaraf papan suis utama (MSB) di kilang yang sedang beroperasi 24 jam?',
            diagramType: 'layout_plan',
            diagramLabel: 'Analisis Kekangan Tapak, Risiko & Pelan Gangguan Bekalan',
            diagramHighlight: 'AS_BUILT',
            options: [
              'Semakan lukisan Reka Bentuk/Skematik As-Built sedia ada, skop Bil Bahan (BOQ), penilaian risiko HIRARC, kapasiti beban sementara (genset sandaran) dan tingkap masa henti tugas (shutdown window) yang dipersetujui',
              'Membeli kabel secara rawak tanpa menyemak gambarajah satu garisan (SLD)',
              'Memutuskan bekalan kilang secara mengejut tanpa memaklumkan pihak pengurusan',
              'Mengabaikan keperluan kelulusan lukisan oleh Jurutera Elektrik Profesional (PE)',
            ],
            correctIndex: 0,
            explanation:
              'Analisis awal yang teliti mengenal pasti halangan teknikal, keperluan bekalan sementara dan kelulusan berkanun sebelum kerja fizikal dimulakan.',
            points: 150,
          },
          {
            id: 'T5-C06-WA01-Q3',
            cuId: 'T5-C06',
            waId: 'T5-C06-WA01',
            prompt:
              'Mengapakah Analisis Kekritikal Aset (Asset Criticality) dan ketersediaan bahan jangka panjang (long-lead items) dimasukkan dalam fasa analisis pelaksanaan projek menaiktaraf sistem kuasa?',
            diagramType: 'layout_plan',
            diagramLabel: 'Analisis Risiko Rantaian Bekalan & Kekritikal Aset',
            diagramHighlight: 'AS_BUILT',
            options: [
              'Mengenal pasti komponen berimpak tinggi serta tempoh tempahan panjang (seperti ACB khas, transformer atau panel MSB bertempah) supaya pelan perolehan dan stok keselamatan tidak melengahkan projek',
              'Untuk memanjangkan tempoh projek secara sengaja',
              'Untuk menghapuskan semua lukisan elektrik',
              'Supaya semua kerja boleh dibuat tanpa ujian pentauliahan',
            ],
            correctIndex: 0,
            explanation:
              'Mengenal pasti peralatan long-lead dan risiko kerosakan pada sistem kritikal membolehkan pasukan merancang mitigasi kos, masa dan keselamatan.',
            points: 140,
          },
        ],
      },
      {
        id: 'T5-C06-WA02',
        cuId: 'T5-C06',
        code: 'WA 02',
        title: 'Rancang garis masa pelaksanaan projek',
        subtitle: 'WBS, Carta Gantt, Laluan Kritikal (CPM), jadual perolehan & penjadualan shutdown',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T5-C06-WA02-Q1',
            cuId: 'T5-C06',
            waId: 'T5-C06-WA02',
            prompt:
              'Dalam perancangan garis masa pelaksanaan projek elektrik menggunakan Kaedah Laluan Kritikal (Critical Path Method - CPM) dan Carta Gantt, apakah maksud tugasan di "Laluan Kritikal"?',
            diagramType: 'layout_plan',
            diagramLabel: 'Struktur Pecahan Kerja (WBS) & Laluan Kritikal (CPM)',
            diagramHighlight: 'AS_BUILT',
            options: [
              'Jujukan aktiviti tanpa masa apungan (zero float) — sebarang kelewatan pada aktiviti ini akan melewatkan tarikh siap keseluruhan projek secara langsung',
              'Aktiviti paling murah dalam Bil Bahan (BOQ)',
              'Aktiviti yang boleh ditangguh selama 6 bulan tanpa kesan jadual',
              'Kerja mengecat dinding bilik elektrik sahaja',
            ],
            correctIndex: 0,
            explanation:
              'Mengenal pasti laluan kritikal (seperti penghantaran panel MSB → pemasangan → ujian suntikan geganti → pentauliahan) membantu pengurus memberi tumpuan kepada aktiviti penentu tarikh siap.',
            points: 150,
          },
          {
            id: 'T5-C06-WA02-Q2',
            cuId: 'T5-C06',
            waId: 'T5-C06-WA02',
            prompt:
              'Mengapakah jadual perolehan bahan (Material Procurement Schedule), ujian kilang (Factory Acceptance Test - FAT) dan tempoh permohonan hentitugas TNB/PTW mesti disepadukan ke dalam garis masa projek?',
            diagramType: 'layout_plan',
            diagramLabel: 'Penyelarasan Jadual Perolehan, FAT & Tingkap Shutdown',
            diagramHighlight: 'AS_BUILT',
            options: [
              'Memastikan kelulusan lukisan pembinaan, ujian FAT di kilang panel dan bahan sampai di tapak tepat sebelum tingkap shutdown bermula supaya pasukan tapak tidak tergendala (idle)',
              'Supaya kabel dibeli selepas tarikh pentauliahan tamat',
              'Untuk mengelakkan penyelia mengetahui tarikh penghantaran bahan',
              'Kerana FAT hanya dilakukan selepas 5 tahun operasi',
            ],
            correctIndex: 0,
            explanation:
              'Penyelarasan tarikh akhir serahan bahan (lead time) dan prosedur utiliti menghalang pembaziran tenaga kerja serta penalti kelewatan (LAD).',
            points: 150,
          },
          {
            id: 'T5-C06-WA02-Q3',
            cuId: 'T5-C06',
            waId: 'T5-C06-WA02',
            prompt:
              'Semasa merancang garis masa kerja pertukaran papan suis (changeover shutdown) pada hujung minggu, apakah elemen wajib yang mesti dimasukkan dalam pelan tindakan jadual tersebut?',
            diagramType: 'loto_safety',
            diagramLabel: 'Jadual Terperinci Changeover, PTW & Pelan Kontingensi',
            diagramHighlight: 'PTW_SYSTEM',
            options: [
              'Jujukan langkah jam demi jam (pengasingan, PTW, pembongkaran, pemasangan baru, ujian rintangan penebatan/fasa/fungsi, pembatalan PTW & penyalaan semula) serta pelan kontingensi (rollback plan) jika berlaku kelewatan',
              'Hanya tulis "buat sampai siap" tanpa had masa',
              'Jadual rehat tanpa menetapkan masa ujian keselamatan',
              'Menghidupkan bekalan dahulu baru menguji kekutuban dan penebatan',
            ],
            correctIndex: 0,
            explanation:
              'Kerja shutdown berisiko tinggi memerlukan garis masa terperinci dengan masa penampan (buffer) dan pelan kembali asal sekiranya operasi kritikal perlu disambung mengikut jadual.',
            points: 140,
          },
        ],
      },
      {
        id: 'T5-C06-WA03',
        cuId: 'T5-C06',
        code: 'WA 03',
        title: 'Laksana dan pantau kemajuan projek',
        subtitle: 'Kawalan Permit Untuk Bekerja (PTW), pemantauan S-Curve (SPI/CPI), QA/QC & keselamatan tapak',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T5-C06-WA03-Q1',
            cuId: 'T5-C06',
            waId: 'T5-C06-WA03',
            prompt:
              'Apakah peranan teras Permit Untuk Bekerja (PTW) bertulis semasa melaksanakan dan memantau kerja penyelenggaraan atau pemasangan pada papan suis utama MSB bertenaga tinggi?',
            diagramType: 'loto_safety',
            diagramLabel: 'Pengurusan Operasi & Kawalan Permit Untuk Bekerja (PTW)',
            diagramHighlight: 'PTW_SYSTEM',
            options: [
              'Menetapkan skop kerja & sempadan litar yang telah diasingkan, dikunci, disahkan mati (0V) dan dibumikan serta memastikan tiada pengaktifan semula selagi semua pekerja belum menandatangani pembatalan PTW',
              'Sebagai surat lantikan kerja lebih masa tanpa kawalan pengasingan',
              'Untuk membenarkan kerja dilakukan tanpa PPE',
              'PTW hanya dikeluarkan selepas bekalan elektrik dihidupkan semula',
            ],
            correctIndex: 0,
            explanation:
              'PTW ialah mekanisme kawalan rasmi pengurusan operasi bagi menyelaraskan pengasingan berbilang pasukan dan mengelak kemalangan pengaktifan pramatang.',
            points: 150,
          },
          {
            id: 'T5-C06-WA03-Q2',
            cuId: 'T5-C06',
            waId: 'T5-C06-WA03',
            prompt:
              'Semasa memantau kemajuan projek melalui Lengkungan-S (S-Curve), graf kemajuan fizikal sebenar berada 15% di bawah garis perancangan asas (baseline). Apakah tindakan pemantauan pengurus projek?',
            diagramType: 'layout_plan',
            diagramLabel: 'Pemantauan Kemajuan Fizikal vs Baseline (S-Curve)',
            diagramHighlight: 'AS_BUILT',
            options: [
              'Mengenal pasti punca kesesakan pada aktiviti laluan kritikal, menyusun pelan pemulihan jadual (seperti kerja selari/crashing sumber yang selamat) dan memantau prestasi mingguan sehingga kembali ke sasaran',
              'Mengubah graf sasaran secara senyap supaya nampak siap 100%',
              'Mengabaikan mesyuarat tapak sehingga tarikh akhir projek tiba',
              'Memotong ujian keselamatan bagi mengejar masa',
            ],
            correctIndex: 0,
            explanation:
              'S-Curve memberi amaran awal varians jadual (Schedule Variance); pemulihan mesti dibuat melalui penyusunan sumber yang tidak menjejaskan kualiti QA/QC atau keselamatan.',
            points: 150,
          },
          {
            id: 'T5-C06-WA03-Q3',
            cuId: 'T5-C06',
            waId: 'T5-C06-WA03',
            prompt:
              'Apakah tujuan pemeriksaan QA/QC tapak menggunakan Borang Pemeriksaan Kerja & Ujian (Inspection & Test Plan - ITP) sepanjang fasa pelaksanaan projek elektrik?',
            diagramType: 'megger_test',
            diagramLabel: 'Kawalan Kualiti Pemasangan (ITP & Witness Test)',
            diagramHighlight: 'MEGGER_3P',
            options: [
              'Memastikan setiap peringkat kerja (seperti galian kabel bawah tanah sebelum ditimbus, tork busbar, penamatan kabel & ujian pra-pentauliahan) disemak dan disahkan sebelum kerja seterusnya menutup komponen tersebut',
              'Hanya diisi oleh pekerja am tanpa semakan penyelia atau klien',
              'Untuk menambah beban kertas tanpa sebarang pemeriksaan fizikal',
              'Dilakukan setahun selepas bangunan diduduki',
            ],
            correctIndex: 0,
            explanation:
              'ITP (Hold Point & Witness Point) mencegah kecacatan tersembunyi (seperti sambungan kabel bawah tanah atau tork busbar tidak betul) yang sangat mahal jika dibaiki selepas siap.',
            points: 140,
          },
        ],
      },
      {
        id: 'T5-C06-WA04',
        cuId: 'T5-C06',
        code: 'WA 04',
        title: 'Diagnosis keberkesanan pelaksanaan projek',
        subtitle: 'Penilaian pasca-pelaksanaan (PIR), Root Cause Analysis (RCA), pelaporan insiden & penutupan projek',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T5-C06-WA04-Q1',
            cuId: 'T5-C06',
            waId: 'T5-C06-WA04',
            prompt:
              'Jika berlaku kemalangan renjatan elektrik serius atau kegagalan besar peralatan semasa atau selepas pelaksanaan projek, apakah tanggungjawab perundangan dan langkah diagnosis segera selepas menyelamatkan mangsa dengan selamat?',
            diagramType: 'loto_safety',
            diagramLabel: 'Siasatan RCA & Pelaporan Kemalangan Elektrik (ST/DOSH)',
            diagramHighlight: 'SWITCHROOM_SAFETY',
            options: [
              'Asingkan bekalan sebelum menyentuh mangsa, beri bantuan CPR/kecemasan & hubungi ambulans/bomba, kawal lokasi untuk siasatan Root Cause Analysis (RCA), dan laporkan mengikut keperluan Suruhanjaya Tenaga / DOSH',
              'Sembunyikan kejadian dan buang peralatan rosak sebelum pihak berkuasa tiba',
              'Sentuh mangsa dengan tangan basah ketika mangsa masih memegang kabel hidup',
              'Hidupkan semula pemutus litar serta-merta tanpa siasatan punca',
            ],
            correctIndex: 0,
            explanation:
              'Seksyen 33 Akta Bekalan Elektrik 1990 mewajibkan pelaporan insiden elektrik serius; siasatan RCA mencari punca akar (manusia/prosedur/peralatan) bagi mencegah kejadian berulang.',
            points: 150,
          },
          {
            id: 'T5-C06-WA04-Q2',
            cuId: 'T5-C06',
            waId: 'T5-C06-WA04',
            prompt:
              'Selepas projek pemasangan elektrik siap ditauliahkan, apakah metrik utama yang dinilai dalam Diagnosis Keberkesanan Pelaksanaan Projek (Post-Implementation Review - PIR)?',
            diagramType: 'layout_plan',
            diagramLabel: 'Penilaian Prestasi Projek: Kos, Masa, Kualiti & Kebolehpercayaan',
            diagramHighlight: 'AS_BUILT',
            options: [
              'Perbandingan kos sebenar berbanding bajet (CPI), pematuhan jadual siap (SPI), bilangan NCR/kecacatan sifar, prestasi kestabilan operasi sistem selepas serahan serta kepuasan pelanggan',
              'Warna baju pekerja tapak semasa hari perasmian',
              'Bilangan cawan kopi yang digunakan di pejabat tapak',
              'Harga jualan bahan buangan pejabat sahaja',
            ],
            correctIndex: 0,
            explanation:
              'Diagnosis pasca-projek menilai sama ada objektif teknikal, keselamatan, kos dan kebolehpercayaan jangka panjang tercapai serta merekod "Lessons Learned".',
            points: 150,
          },
          {
            id: 'T5-C06-WA04-Q3',
            cuId: 'T5-C06',
            waId: 'T5-C06-WA04',
            prompt:
              'Apakah dokumen penutupan (Project Close-Out Dossier) yang wajib diserahkan dan disahkan lengkap sebelum projek elektrik dianggap berkesan serta sedia untuk fasa operasi & penyelenggaraan (O&M)?',
            diagramType: 'layout_plan',
            diagramLabel: 'Serahan Dokumen As-Built, Laporan Ujian & Manual O&M',
            diagramHighlight: 'AS_BUILT',
            options: [
              'Lukisan Terbina (As-Built Drawings), semua sijil & laporan ujian pentauliahan (Borang G & H / ujian geganti / Megger), manual Operasi & Penyelenggaraan (O&M), senarai alat ganti & latihan pengendali',
              'Hanya resit bayaran parkir kenderaan kontraktor',
              'Lukisan lakaran pensel asal yang tidak dikemaskini',
              'Senarai pekerja yang berhenti pertengahan jalan',
            ],
            correctIndex: 0,
            explanation:
              'Tanpa Lukisan As-Built dan rekod ujian lengkap, pasukan penyelenggaraan operasi akan menghadapi kesukaran besar untuk mengesan kerosakan dan memohon kelulusan ST pada masa hadapan.',
            points: 140,
          },
        ],
      },
    ],
  },
  {
    id: 'T5-C07',
    levelId: 'T5',
    competencyCategory: 'Core',
    code: 'CU 07',
    nossCode: 'F432-005-5:2019-C07',
    title: 'Operasi Pengurusan Tenaga',
    englishTitle: 'ENERGY MANAGEMENT OPERATION',
    summary:
      'Operasi pengurusan tenaga elektrik (ISO 50001 / EMEER): analisis strategi operasi pemacu mesin & sistem elektrik, pelaksanaan pengurusan tenaga & ROI, serta pemantauan prestasi EnPI.',
    emblemImage: '/src/assets/images/cu_drawing_emblem_1796001229315.jpg',
    workActivities: [
      {
        id: 'T5-C07-WA01',
        cuId: 'T5-C07',
        code: 'WA 01',
        title: 'Analisis strategi operasi pemacu mesin',
        subtitle: 'Hukum Afiniti VFD (P ∝ N³), kecekapan motor IE3/IE4, profil tork & kerugian mekanikal pam/kipas',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T5-C07-WA01-Q1',
            cuId: 'T5-C07',
            waId: 'T5-C07-WA01',
            prompt:
              'Mengikut Hukum Afiniti Pam/Kipas Empar ($P \\propto N^3$), jika kelajuan kipas menara penyejuk 30 kW dikurangkan kepada 70% menggunakan VFD pada waktu malam, berapakah anggaran penggunaan kuasanya?',
            diagramType: 'plc_vfd_solar',
            diagramLabel: 'Penjimatan Tenaga Pemacu VFD melalui Hukum Afiniti (P ∝ N³)',
            diagramHighlight: 'VFD_DRIVE',
            options: [
              '≈ 10.3 kW (30 × 0.7³ = 10.29 kW — penjimatan hampir 66%!)',
              '21.0 kW (30 × 0.7)',
              '30.0 kW',
              '42.8 kW',
            ],
            correctIndex: 0,
            explanation:
              'Kuasa berubah mengikut kuasa tiga kelajuan; pengurangan kelajuan kecil menghasilkan penjimatan kWj dan kos bil elektrik yang amat besar berbanding kawalan injap pendikit (throttling).',
            points: 160,
          },
          {
            id: 'T5-C07-WA01-Q2',
            cuId: 'T5-C07',
            waId: 'T5-C07-WA01',
            prompt:
              'Semasa menganalisis strategi operasi motor pemacu mesin industri (cth. pam air & pemampat udara) yang beroperasi 24 jam, mengapakah motor bersaiz berlebihan (oversized, beban < 40%) dan motor lama kelas IE1 disyorkan diganti dengan motor IE3/IE4 bersaiz tepat?',
            diagramType: 'motor_terminals',
            diagramLabel: 'Analisis Kecekapan Motor Pemacu & Beban Separa',
            diagramHighlight: 'THREE_PHASE',
            options: [
              'Motor yang terlalu besar beroperasi pada kecekapan serta faktor kuasa yang jauh lebih rendah akibat kerugian teras tetap; motor IE3/IE4 bersaiz tepat mengurangkan kerugian kuprum dan besi secara berterusan',
              'Motor lebih besar menggunakan arus kosong yang sifar',
              'Motor IE1 mempunyai kecekapan lebih tinggi daripada IE4',
              'Faktor kuasa motor meningkat kepada 1.00 apabila tiada beban',
            ],
            correctIndex: 0,
            explanation:
              'Motor aruhan mencapai kecekapan puncak sekitar 75%–100% beban berkadaran; operasi di bawah 40% beban membazirkan kVAR dan tenaga teras.',
            points: 150,
          },
          {
            id: 'T5-C07-WA01-Q3',
            cuId: 'T5-C07',
            waId: 'T5-C07-WA01',
            prompt:
              'Dalam analisis pemacu sistem udara termampat dan penghantar (conveyor), langkah operasi manakah yang memberikan pengurangan pembaziran tenaga segera tanpa menjejaskan output pengeluaran?',
            diagramType: 'plc_vfd_solar',
            diagramLabel: 'Optimasi Pemacu Pemampat Udara (VSD) & Pengesanan Kebocoran',
            diagramHighlight: 'VFD_DRIVE',
            options: [
              'Menghapuskan pemalasan tanpa beban (idle running) melalui pemasaan/penderia auto-stop, membaiki kebocoran udara termampat, menurunkan tekanan bekalan ke paras optimum dan menggunakan pemacu VSD',
              'Membuka injap buangan udara pemampat sepanjang hari supaya tidak berhenti',
              'Meninggikan tekanan sistem daripada 6 bar ke 10 bar tanpa keperluan',
              'Membiarkan tali sawat penghantar berjalan kosong semasa rehat tengah hari',
            ],
            correctIndex: 0,
            explanation:
              'Setiap penurunan 1 bar tekanan pemampat udara menjimatkan ~7% tenaga elektrik, manakala kawalan henti-automatik menghapuskan kerugian tanpa beban.',
            points: 140,
          },
        ],
      },
      {
        id: 'T5-C07-WA02',
        cuId: 'T5-C07',
        code: 'WA 02',
        title: 'Analisis strategi operasi elektrik',
        subtitle: 'Analisis profil MD 30-minit, faktor beban (Load Factor), harmonik Triplen & pengurusan kuasa reaktif',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T5-C07-WA02-Q1',
            cuId: 'T5-C07',
            waId: 'T5-C07-WA02',
            prompt:
              'Dalam analisis bil tarif komersial/industri yang mengenakan Caj Kehendak Maksimum (Maximum Demand - RM/kW dalam tempoh puncak), apakah strategi operasi elektrik terbaik untuk merendahkan caj MD?',
            diagramType: 'power_factor',
            diagramLabel: 'Analisis Profil Kehendak Maksimum (Peak Shaving & Load Shifting)',
            diagramHighlight: 'PEAK_SHAVING',
            options: [
              'Meratakan profil beban (Load Shifting & Peak Shaving) — menjadualkan penghidupan mesin berkuasa tinggi secara berperingkat atau ke waktu luar puncak supaya puncak tetingkap 30-minit tidak melonjak serentak',
              'Menghidupkan kesemua chiller, pemampat dan relau pemanas secara serentak pada jam 11:00 pagi',
              'Menurunkan faktor kuasa kepada 0.65',
              'Membuka pintu bilik sejuk sepanjang hari',
            ],
            correctIndex: 0,
            explanation:
              'Caj MD dikira berdasarkan permintaan kW purata 30-minit tertinggi dalam sebulan; meratakan puncak beban meningkatkan Faktor Beban (Load Factor) dan menjimatkan ribuan ringgit.',
            points: 150,
          },
          {
            id: 'T5-C07-WA02-Q2',
            cuId: 'T5-C07',
            waId: 'T5-C07-WA02',
            prompt:
              'Semasa menganalisis kualiti kuasa elektrik bangunan pejabat pintar, anda mendapati konduktor Neutral panas melampau (arus Neutral melebihi arus fasa) walaupun arus fasa L1, L2 dan L3 seimbang. Apakah punca strategi elektriknya?',
            diagramType: 'power_factor',
            diagramLabel: 'Analisis Harmonik Triplen & Penapis Aktif (AHF)',
            diagramHighlight: 'HARMONICS_THD',
            options: [
              'Arus Harmonik Triplen (ke-3, ke-9, ke-15) daripada beban elektronik tidak linear menjumlah secara sefasa di Neutral; analisis mengesyorkan Penapis Harmonik Aktif (AHF) atau pengasingan fasa/Neutral saiz penuh',
              'Gelombang asas 50 Hz terlalu stabil',
              'Faktor kuasa terlalu hampir kepada 1.00',
              'Kabel fasa L1 lebih panjang 1 meter',
            ],
            correctIndex: 0,
            explanation:
              'Harmonik triplen bersudut sefasa (zero-sequence) dalam ketiga-tiga fasa lalu bercampur di Neutral sehingga boleh mencecah 1.73× arus fasa dan membebankan pengubah.',
            points: 160,
          },
          {
            id: 'T5-C07-WA02-Q3',
            cuId: 'T5-C07',
            waId: 'T5-C07-WA02',
            prompt:
              'Mengapakah analisis pengagihan beban dua buah Transformer Selari serta tahap Faktor Kuasa (Power Factor < 0.85) penting dalam strategi operasi pengurusan elektrik?',
            diagramType: 'power_factor',
            diagramLabel: 'Optimasi Faktor Kuasa & Kecekapan Pengubah Agihan',
            diagramHighlight: 'POWER_TRIANGLE',
            options: [
              'Faktor kuasa rendah dikenakan surcaj TNB dan meningkatkan arus kVA (kerugian I²R kabel/pengubah); mengekalkan PF ≥ 0.90–0.95 dan mengoperasikan pengubah berdekatan kecekapan optimum (~50% beban) meminimumkan kerugian',
              'Faktor kuasa 0.50 mengurangkan saiz kabel kepada separuh',
              'Transformer paling cekap apabila dibiarkan tanpa beban 0% sepanjang tahun',
              'Surcaj faktor kuasa TNB hanya dikenakan jika PF = 0.99',
            ],
            correctIndex: 0,
            explanation:
              'Mengurangkan arus reaktif (kVAR) membebaskan kapasiti kVA pada transformer/kabel sedia ada dan menghapuskan penalti bil elektrik TNB.',
            points: 150,
          },
        ],
      },
      {
        id: 'T5-C07-WA03',
        cuId: 'T5-C07',
        code: 'WA 03',
        title: 'Laksanakan operasi pengurusan tenaga',
        subtitle: 'Pelaksanaan penjimatan tenaga (LED/VFD/APFC/AHF), kawalan beban automatik & penilaian ROI',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T5-C07-WA03-Q1',
            cuId: 'T5-C07',
            waId: 'T5-C07-WA03',
            prompt:
              'Jika cadangan pelaksanaan kecekapan tenaga (penukaran pencahayaan LED + panel APFC) memerlukan kos pelaburan RM 120,000 dan menjana penjimatan bil elektrik RM 5,000 sebulan, berapakah Tempoh Pulangan Modal Ringkas (Simple Payback Period)?',
            diagramType: 'power_factor',
            diagramLabel: 'Penilaian Kewangan Pelaksanaan Pengurusan Tenaga (ROI)',
            diagramHighlight: 'POWER_TRIANGLE',
            options: [
              '2.0 tahun / 24 bulan (RM 120,000 ÷ RM 60,000 setahun = 2.0 tahun)',
              '10.0 tahun',
              '0.5 tahun',
              '24.0 tahun',
            ],
            correctIndex: 0,
            explanation:
              'Simple Payback = Kos Pelaburan Awal / Penjimatan Tahunan = RM 120,000 / (RM 5,000 × 12) = 2.0 tahun — metrik utama sebelum melaksanakan projek penjimatan tenaga.',
            points: 140,
          },
          {
            id: 'T5-C07-WA03-Q2',
            cuId: 'T5-C07',
            waId: 'T5-C07-WA03',
            prompt:
              'Semasa melaksanakan operasi kawalan beban automatik (Automated Demand Control / Load Shedding) di kilang, beban manakah yang sesuai diputuskan sementara atau diperlahankan apabila amaran MD menghampiri had sasaran?',
            diagramType: 'power_factor',
            diagramLabel: 'Pelaksanaan Pengagihan Beban & Kawalan MD Automatik',
            diagramHighlight: 'PEAK_SHAVING',
            options: [
              'Beban tidak kritikal atau beban bertampan terma (seperti pam penggalak tangki air, unit AHU zon lobi, pengecas kenderaan/forklift & mesin kitaran tidak mendesak) — BUKAN beban keselamatan nyawa',
              'Lampu kecemasan, sistem penggera kebakaran dan pam bomba',
              'Pelayan pusat data dan peralatan sokongan hayat hospital',
              'Pemutus litar utama MSB seluruh kilang secara mengejut',
            ],
            correctIndex: 0,
            explanation:
              'Load shedding mesti mematuhi keutamaan (Load Priority Matrix) agar kesinambungan proses kritikal dan keselamatan bangunan tidak terjejas.',
            points: 150,
          },
          {
            id: 'T5-C07-WA03-Q3',
            cuId: 'T5-C07',
            waId: 'T5-C07-WA03',
            prompt:
              'Di bawah Peraturan Pengurusan Tenaga Elektrik secara Cekap (EMEER 2008 / Akta Kecekapan & Pemuliharaan Tenaga), apakah tindakan pelaksanaan operasi di premis pengguna tenaga tinggi (≥ 3,000,000 kWj dalam 6 bulan berturut-turut)?',
            diagramType: 'layout_plan',
            diagramLabel: 'Pematuhan Pengurus Tenaga Berdaftar & Pelaksanaan EMEER',
            diagramHighlight: 'AS_BUILT',
            options: [
              'Melantik Pengurus Tenaga Elektrik Berdaftar (REM), memasang sub-meter bagi Sistem Penggunaan Tenaga Ketara (SEU) dan mengemukakan laporan pelaksanaan kecekapan tenaga secara berkala kepada Suruhanjaya Tenaga',
              'Mematikan semua meter kWj TNB supaya bacaan sifar',
              'Menggantikan semua lampu LED dengan lampu filamen pijar',
              'Menghentikan sebarang rekod penggunaan elektrik tahunan',
            ],
            correctIndex: 0,
            explanation:
              'Pelaksanaan berstruktur di bawah REM dan sub-metering membolehkan pengurusan mengenal pasti SEU utama (seperti HVAC/chiller dan pemampat) serta mengekalkan penjimatan.',
            points: 150,
          },
        ],
      },
      {
        id: 'T5-C07-WA04',
        cuId: 'T5-C07',
        code: 'WA 04',
        title: 'Pantau prestasi pengurusan tenaga',
        subtitle: 'Garis Asas Tenaga (EnB), Petunjuk Prestasi Tenaga (EnPI / BEI), ISO 50001 & Pengesahan M&V',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T5-C07-WA04-Q1',
            cuId: 'T5-C07',
            waId: 'T5-C07-WA04',
            prompt:
              'Dalam piawaian ISO 50001, mengapakah pemantauan prestasi tenaga menggunakan Petunjuk Prestasi Tenaga (EnPI) yang dinormalkan (cth. kWj/tan produk atau Indeks Tenaga Bangunan - BEI kWj/m²/tahun) lebih tepat daripada membandingkan bil RM semata-mata?',
            diagramType: 'power_factor',
            diagramLabel: 'Pemantauan Prestasi ISO 50001: EnPI, EnB & BEI',
            diagramHighlight: 'POWER_TRIANGLE',
            options: [
              'Kerana bil RM dipengaruhi perubahan tarif serta jumlah pengeluaran/penghunian; EnPI ternormal mengukur kecekapan tenaga sebenar per unit output berbanding Garis Asas Tenaga (Energy Baseline - EnB)',
              'Kerana nilai RM sentiasa tetap selama 50 tahun',
              'Kerana meter kWj tidak boleh mengukur tenaga elektrik',
              'Supaya pengurus tidak perlu tahu jumlah kWj kilang',
            ],
            correctIndex: 0,
            explanation:
              'Jika pengeluaran kilang naik 30%, jumlah kWj mungkin naik 20%, namun EnPI (kWj/unit) sebenarnya bertambah baik — EnPI mendedahkan prestasi kecekapan sebenar.',
            points: 160,
          },
          {
            id: 'T5-C07-WA04-Q2',
            cuId: 'T5-C07',
            waId: 'T5-C07-WA04',
            prompt:
              'Selepas pemasangan VFD dan Penapis Harmonik Aktif siap dijalankan, apakah tujuan melaksanakan Pengukuran & Pengesahan (Measurement & Verification - M&V mengikut protokol IPMVP)?',
            diagramType: 'power_factor',
            diagramLabel: 'Pengukuran & Pengesahan Penjimatan Tenaga (M&V / IPMVP)',
            diagramHighlight: 'HARMONICS_THD',
            options: [
              'Membuktikan penjimatan kWj dan pengurangan kW MD sebenar secara objektif dengan membandingkan penggunaan sebelum dan selepas pelarasan pembolehubah bebas (cuaca/pengeluaran)',
              'Untuk meneka jumlah penjimatan tanpa membaca data meter',
              'Untuk menanggalkan semua meter sub-agihan selepas pemasangan',
              'Untuk membatalkan jaminan pengilang VFD',
            ],
            correctIndex: 0,
            explanation:
              'M&V mengesahkan sama ada projek kecekapan tenaga benar-benar mencapai ROI yang dijanjikan dan mengesan sebarang hanyutan prestasi (performance drift).',
            points: 150,
          },
          {
            id: 'T5-C07-WA04-Q3',
            cuId: 'T5-C07',
            waId: 'T5-C07-WA04',
            prompt:
              'Semasa memantau papan pemuka Sistem Pengurusan Tenaga (EMS), anda mendapati beban asas waktu tengah malam (Baseload jam 2:00 pagi ketika kilang tutup) meningkat mendadak sebanyak 45 kW selama seminggu. Apakah tindakan pemantauan yang betul?',
            diagramType: 'power_factor',
            diagramLabel: 'Analisis Hanyutan Baseload & Anomali Penggunaan Tenaga (EMS)',
            diagramHighlight: 'PEAK_SHAVING',
            options: [
              'Semak data sub-meter mengikut zon/pemacu untuk mengesan peralatan yang tertinggal hidup, pemasa BMS rosak atau kebocoran sistem, kemudian laksanakan pembetulan sebelum bil bulanan melonjak',
              'Biarkan sahaja kerana waktu malam adalah tempoh luar puncak',
              'Padamkan carta graf EMS supaya anomali tidak kelihatan',
              'Tutup bekalan kuasa ke bilik pelayan keselamatan',
            ],
            correctIndex: 0,
            explanation:
              'Pemantauan baseload luar waktu operasi adalah cara terpantas mengesan pembaziran tersembunyi seperti injap chiller tersangkut, pemasa lampu rosak atau pemampat bocor.',
            points: 150,
          },
        ],
      },
    ],
  },
  {
    id: 'T5-E01',
    levelId: 'T5',
    competencyCategory: 'Elektif',
    code: 'EL 01',
    nossCode: 'F432-005-5:2019-E01',
    title: 'Pemasangan Penjana Voltan Rendah (Elektif)',
    englishTitle: 'LOW VOLTAGE GENERATOR INSTALLATION',
    summary:
      'Elektif: Pemasangan set Penjana Voltan Rendah mengikut NOSS — perancangan tapak/plinth & saiz pengudaraan, pemasangan mekanikal-elektrikal & pembumian neutral, dan pengujian fungsi lengkap.',
    emblemImage: '/src/assets/images/cu_wiring_emblem_1796001230165.jpg',
    workActivities: [
      {
        id: 'T5-E01-WA01',
        cuId: 'T5-E01',
        code: 'WA 01',
        title: 'Rancang pemasangan generator LV',
        subtitle: 'Pengiraan kapasiti kVA & derating, reka bentuk bilik genset, tapak plinth & sistem ekzos/bahan api',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T5-E01-WA01-Q1',
            cuId: 'T5-E01',
            waId: 'T5-E01-WA01',
            prompt:
              'Dalam fasa merancang pemasangan Penjana Diesel LV di dalam bangunan, apakah pertimbangan utama kelegaan ruang (clearance), tapak plinth dan laluan pengudaraan bilik genset?',
            diagramType: 'diesel_genset_sync',
            diagramLabel: 'Perancangan Susun Atur Bilik Penjana, Plinth & Aliran Udara',
            diagramHighlight: 'GENSET_INSTALL',
            options: [
              'Plinth konkrit bertetulang lebih tinggi & lebar daripada skid genset, kelegaan minimum ≥ 1 m di sekeliling untuk servis penapis/radiator, serta luas louver udara masuk bersih sekurang-kurangnya menyamai atau melebihi luas teras radiator',
              'Letakkan genset rapat melekat pada keempat-empat dinding tanpa tingkap udara',
              'Pasang terus di atas lantai jubin tanpa plinth atau penyerap getaran',
              'Halakan gas ekzos beracun terus ke dalam bilik suis utama (MSB)',
            ],
            correctIndex: 0,
            explanation:
              'Perancangan susun atur dan pengiraan luas louver kemasukan udara segar menentukan kecekapan penyejukan serta keselamatan akses penyenggaraan sepanjang hayat genset.',
            points: 150,
          },
          {
            id: 'T5-E01-WA01-Q2',
            cuId: 'T5-E01',
            waId: 'T5-E01-WA01',
            prompt:
              'Apakah kesan langsung jika saluran pelepasan udara panas radiator (Radiator Discharge Duct) dalam pelan pemasangan bilik penjana direka terlalu kecil atau berbelok tajam dengan rintangan statik tinggi?',
            diagramType: 'diesel_genset_sync',
            diagramLabel: 'Pengiraan Aliran Udara Radiator & Saluran Ekzos Penjana',
            diagramHighlight: 'GENSET_INSTALL',
            options: [
              'Udara panas beredar semula di dalam bilik (recirculation) atau aliran tersekat, menyebabkan enjin diesel mengalami lampau panas (Overtemperature Shutdown) dan ketumpatan udara pembakaran merosot',
              'Enjin menjadi terlalu sejuk dan beku',
              'Frekuensi keluaran naik ke 100 Hz',
              'Kapasiti tangki diesel bertambah secara automatik',
            ],
            correctIndex: 0,
            explanation:
              'Tekanan balik udara radiator dan ekzos yang melebihi had pengeluar menurunkan keupayaan kuasa kW genset serta memicu trip suhu tinggi.',
            points: 140,
          },
          {
            id: 'T5-E01-WA01-Q3',
            cuId: 'T5-E01',
            waId: 'T5-E01-WA01',
            prompt:
              'Mengapakah semasa merancang saiz penjana (kVA) bagi bangunan yang mempunyai motor lif besar atau pam bomba DOL, jurutera dan pengurus projek tidak hanya menjumlahkan kW berjalan biasa?',
            diagramType: 'diesel_genset_sync',
            diagramLabel: 'Perancangan Saiz kVA Penjana & Beban Permulaan Motor',
            diagramHighlight: 'AVR_GOV',
            options: [
              'Kerana arus permulaan motor (Locked Rotor Current 5–7×) menyebabkan kejatuhan voltan sementara (transient voltage dip); penjana perlu dipilih berdasarkan kVA permulaan blok terbesar serta jujukan pemula berperingkat',
              'Kerana motor elektrik tidak menggunakan sebarang arus ketika mula hidup',
              'Kerana penjana diesel boleh menjana 500% kuasa lebih tanpa had',
              'Supaya tangki bahan api boleh diisi dengan air',
            ],
            correctIndex: 0,
            explanation:
              'Kejutan kVA permulaan (SKVA) yang terlalu besar berbanding keupayaan pengulang-alik boleh menjatuhkan voltan melebihi 20% dan menyebabkan kontaktor ATS/motor terpelantik.',
            points: 150,
          },
        ],
      },
      {
        id: 'T5-E01-WA02',
        cuId: 'T5-E01',
        code: 'WA 02',
        title: 'Pasang generator LV',
        subtitle: 'Pemasangan penyerap getaran, saluran ekzos/bahan api, kabel kuasa berperisai & pembumian Neutral',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T5-E01-WA02-Q1',
            cuId: 'T5-E01',
            waId: 'T5-E01-WA02',
            prompt:
              'Mengapakah semasa memasang Penjana Diesel LV di atas tapak konkrit (plinth), unit wajib dipasang dengan Penyerap Getaran (Anti-Vibration Mountings) serta penyambung fleksibel pada saluran ekzos dan kabel kuasa?',
            diagramType: 'diesel_genset_sync',
            diagramLabel: 'Pemasangan Tapak Plinth, Ekzos & Pengasingan Getaran',
            diagramHighlight: 'GENSET_INSTALL',
            options: [
              'Mengurangkan pemindahan getaran enjin ke struktur bangunan dan mengelakkan keretakan paip ekzos/bahan api serta kelonggaran skru tamatan kabel kuasa',
              'Supaya genset boleh bergerak mengelilingi bilik apabila hidup',
              'Untuk menaikkan voltan pengulang-alik daripada 415V ke 600V',
              'Kerana kabel berperisai tidak boleh disokong pada dulang kabel',
            ],
            correctIndex: 0,
            explanation:
              'Getaran enjin diesel berkuasa tinggi mampu meretakkan paip tegar dan melonggarkan tamatan busbar/kabel jika tiada sambungan fleksibel dan pengasing getaran.',
            points: 140,
          },
          {
            id: 'T5-E01-WA02-Q2',
            cuId: 'T5-E01',
            waId: 'T5-E01-WA02',
            prompt:
              'Semasa memasang kabel kuasa dan sistem pembumian bagi Penjana Tunggusedia LV yang membekalkan bangunan melalui ATS 4-Kutub, bagaimanakah sambungan pembumian titik bintang Neutral (Star Point) pengulang-alik dilakukan?',
            diagramType: 'three_phase_supply',
            diagramLabel: 'Pemasangan Pembumian Titik Neutral & Rangka Penjana LV',
            diagramHighlight: 'EARTH_ROD',
            options: [
              'Titik bintang Neutral penjana dan rangka logam penjana dibumikan dengan kukuh ke elektrod/sistem bumi berintangan rendah (mengikut skim pembumian TT/TN-S supaya perlindungan rosak bumi berfungsi semasa mod penjana)',
              'Titik Neutral penjana dibiarkan terapung tanpa sebarang sambungan bumi atau neutral ATS',
              'Rangka logam penjana disambung ke paip bahan api diesel sahaja',
              'Fasa L1 penjana disambung terus ke rod bumi',
            ],
            correctIndex: 0,
            explanation:
              'Apabila ATS 4-kutub memutuskan punca Neutral TNB, bangunan bergantung sepenuhnya kepada rujukan bumi-neutral penjana agar voltan fasa stabil dan perlindungan rosak bumi kekal bertindak.',
            points: 150,
          },
          {
            id: 'T5-E01-WA02-Q3',
            cuId: 'T5-E01',
            waId: 'T5-E01-WA02',
            prompt:
              'Dalam pemasangan kabel kuasa teras tunggal berperisai (Single-Core Armoured Cable AWA) daripada terminal alternator penjana ke panel ATS/MSB, apakah peraturan pemasangan kelenjar (gland) & plat pembuka (gland plate) yang wajib dipatuhi?',
            diagramType: 'cable_calculation',
            diagramLabel: 'Pemasangan Kabel Kuasa Penjana & Gland Plate Bukan Ferus',
            diagramHighlight: 'GLAND_NON_FERROUS',
            options: [
              'Gunakan Aluminium Wire Armoured (AWA) dan tebuk lubang pada Gland Plate bahan BUKAN FERUS (aluminium/loyang) tanpa celah keluli tertutup antara fasa bagi mengelakkan pemanasan arus pusar (eddy current)',
              'Gunakan kabel SWA keluli tunggal melalui plat keluli berasingan setiap fasa',
              'Biarkan kabel berayun di udara tanpa cleat penyokong',
              'Pintaskan fasa R, Y dan B pada gland plate yang sama',
            ],
            correctIndex: 0,
            explanation:
              'Arus AC besar pada kabel teras tunggal mengaruh medan magnet mengelilingi setiap konduktor; bahan ferus mengelilinginya akan menjadi panas melampau akibat arus pusar.',
            points: 160,
          },
        ],
      },
      {
        id: 'T5-E01-WA03',
        cuId: 'T5-E01',
        code: 'WA 03',
        title: 'Uji fungsi pemasangan generator LV',
        subtitle: 'Pemeriksaan pra-pentauliahan (asing AVR sebelum Megger), ujian tanpa beban & ujian Load Bank / ATS',
        passThresholdPercent: 80,
        questions: [
          {
            id: 'T5-E01-WA03-Q1',
            cuId: 'T5-E01',
            waId: 'T5-E01-WA03',
            prompt:
              'Apakah langkah pemeriksaan pra-pentauliahan (Pre-Commissioning) yang WAJIB dilakukan sebelum memulakan enjin Penjana LV yang baru dipasang buat kali pertama?',
            diagramType: 'megger_test',
            diagramLabel: 'Senarai Semak Pra-Pentauliahan Pemasangan Penjana',
            diagramHighlight: 'MEGGER_3P',
            options: [
              'Ujian penebatan belitan stator & kabel kuasa (asingkan AVR dahulu!), pengesahan aras minyak enjin/air penyejuk/elektrolit bateri, tork semua lug kabel, ujian urutan fasa & butang E-Stop',
              'Terus menekan Start pada beban 100% tanpa memeriksa minyak enjin atau penebatan kabel',
              'Menjalankan ujian Megger 1000V DC terus ke papan litar elektronik AVR',
              'Menanggalkan penapis udara dan ekzos semasa ujian',
            ],
            correctIndex: 0,
            explanation:
              'Mengasingkan AVR sebelum ujian Megger mengelakkan kerosakan elektronik penjana, manakala semakan bendalir dan perlindungan E-Stop menjamin permulaan pertama yang selamat.',
            points: 150,
          },
          {
            id: 'T5-E01-WA03-Q2',
            cuId: 'T5-E01',
            waId: 'T5-E01-WA03',
            prompt:
              'Semasa ujian fungsi tanpa beban (No-Load Functional Test) dan pengesahan urutan fasa penjana yang baru dipasang sebelum disambungkan ke bangunan melalui ATS, apakah bacaan yang mesti sepadan dengan bekalan TNB?',
            diagramType: 'diesel_genset_sync',
            diagramLabel: 'Ujian Urutan Fasa, Voltan 415V & Frekuensi 50 Hz Penjana',
            diagramHighlight: 'SYNC_4',
            options: [
              'Urutan fasa (Phase Sequence R-Y-B / L1-L2-L3) sama dengan bekalan TNB, voltan talian stabil ~415V (240V fasa-neutral), frekuensi tepat 50.0 Hz (1500 RPM) serta semua keselamatan amaran/hentian (Low Oil Pressure, High Coolant Temp, Overspeed) bertindak betul',
              'Urutan fasa terbalik supaya semua motor pam bangunan berputar songsang',
              'Frekuensi 60 Hz dan voltan 300V sudah mencukupi',
              'Tidak perlu menguji fungsi hentian kecemasan atau urutan fasa',
            ],
            correctIndex: 0,
            explanation:
              'Urutan fasa penjana yang bercanggah dengan TNB akan menyebabkan motor lif, chiller dan pam tiga fasa rosak atau berpusing songsang sebaik ATS menukar bekalan.',
            points: 150,
          },
          {
            id: 'T5-E01-WA03-Q3',
            cuId: 'T5-E01',
            waId: 'T5-E01-WA03',
            prompt:
              'Apakah tujuan ujian beban berperingkat (Step Load Bank Test 25% → 50% → 75% → 100% / 110%) dan ujian simulasi kegagalan bekalan utama (Mains Failure ATS Test) semasa pentauliahan akhir pemasangan generator LV?',
            diagramType: 'diesel_genset_sync',
            diagramLabel: 'Ujian Load Bank Berperingkat & Simulasi Failover ATS',
            diagramHighlight: 'AVR_GOV',
            options: [
              'Mengesahkan kestabilan tindak balas Governor/AVR terhadap kejutan beban, tiada kebocoran ekzos/penyejuk/bahan api pada suhu operasi penuh, serta mengesahkan ATS memulakan genset dan memindahkan beban automatik dalam had masa ditetapkan',
              'Untuk merosakkan pengulang-alik pada hari pertama pemasangan',
              'Untuk membuang diesel tangki simpanan ke dalam longkang',
              'Ujian ATS hanya dilakukan tanpa menyambungkan kabel kawalan',
            ],
            correctIndex: 0,
            explanation:
              'Ujian Load Bank dan simulasi blackout membuktikan pemasangan penjana bukan sekadar mampu hidup tanpa beban, malah berupaya menampung beban penuh kritikal dengan selamat.',
            points: 150,
          },
        ],
      },
    ],
  },
];

export const FINAL_CHALLENGE_T5_ID = 'FINAL-TAHAP5';

export const FINAL_CHALLENGE_T5: WorkActivity = {
  id: FINAL_CHALLENGE_T5_ID,
  cuId: 'T5-FINAL',
  code: 'CABARAN AKHIR',
  title: 'Peperiksaan Bersepadu Tahap 5 (F432-005-5:2019)',
  subtitle: 'Menggabungkan kesemua 8 Unit Kompetensi (7 Core + 1 Elektif)',
  passThresholdPercent: 75,
  questions: [
    {
      id: 'FIN5-Q1',
      cuId: 'T5-FINAL',
      waId: FINAL_CHALLENGE_T5_ID,
      prompt:
        '[CU 01 · Peranti Perlindungan LV] Semasa menanggalkan ammeter dari panel MSB bertenaga, apakah tindakan wajib pada CT Shorting Link dan kesan menurunkan TMS geganti IDMT?',
      diagramType: 'hv_substation',
      diagramLabel: 'Keselamatan CT & Penyelarasan IDMT',
      diagramHighlight: 'CT_SHORTING',
      options: [
        'Pintaskan sekunder CT melalui Shorting Link terlebih dahulu untuk mengelak voltan puncak maut; menurunkan TMS memendekkan masa trip geganti secara berkadar terus',
        'Biarkan sekunder CT terbuka untuk mengukur voltan tinggi; menurunkan TMS melambatkan masa trip',
        'CT Shorting Link hanya digunakan pada bekalan DC 12V',
        'Geganti Rosak Bumi (EF) menggunakan sambungan bersiri tanpa 3-CT',
      ],
      correctIndex: 0,
      explanation:
        'Sekunder CT terbuka menjana voltan berbahaya kV, manakala TMS menentukan kecekapan diskriminasi masa trip IDMT.',
      points: 250,
    },
    {
      id: 'FIN5-Q2',
      cuId: 'T5-FINAL',
      waId: FINAL_CHALLENGE_T5_ID,
      prompt:
        '[CU 01 · Peranti Perlindungan LV] Apakah tujuan Ujian Suntikan Sekunder (Secondary Injection Test) ke atas geganti perlindungan OC dan EF di MSB?',
      diagramType: 'megger_test',
      diagramLabel: 'Pentauliahan Geganti Perlindungan LV',
      diagramHighlight: 'SECONDARY_INJECTION',
      options: [
        'Mengesahkan ketepatan lengkung masa-arus geganti (pickup & masa trip) serta mengesahkan isyarat trip membuka pemutus litar ACB/MCCB dengan betul',
        'Menguji kelajuan putaran enjin diesel',
        'Menukar nisbah CT dari 1000/5A kepada 100/5A',
        'Mengukur keamatan cahaya matahari pada bumbung',
      ],
      correctIndex: 0,
      explanation:
        'Secondary injection menguji prestasi sebenar keseluruhan rantaian geganti perlindungan dan litar shunt trip ACB.',
      points: 240,
    },
    {
      id: 'FIN5-Q3',
      cuId: 'T5-FINAL',
      waId: FINAL_CHALLENGE_T5_ID,
      prompt:
        '[CU 02 · Penjana Diesel LV] Pada genset 4-kutub 50Hz, komponen manakah mengawal frekuensi berbanding voltan, dan mengapakah ujian Load Bank berkala penting?',
      diagramType: 'diesel_genset_sync',
      diagramLabel: 'Kawalan AVR/Governor & Pencegahan Wet Stacking',
      diagramHighlight: 'AVR_GOV',
      options: [
        'Governor mengawal kelajuan (1500 RPM / 50Hz), AVR mengawal voltan (415V); Load Bank menghalang Wet Stacking dan mengesahkan keupayaan menanggung beban penuh',
        'AVR mengawal frekuensi 50Hz dan Governor mengawal voltan 415V',
        'Load Bank hanya digunakan untuk mengecas bateri penghidup 12V',
        'Genset paling selamat dijalankan pada beban 5% selama 10 jam setiap hari',
      ],
      correctIndex: 0,
      explanation:
        'Governor menstabilkan RPM/Hz dan AVR mengawal ujaan medan/voltan; beban rendah berpanjangan menyebabkan Wet Stacking.',
      points: 250,
    },
    {
      id: 'FIN5-Q4',
      cuId: 'T5-FINAL',
      waId: FINAL_CHALLENGE_T5_ID,
      prompt:
        '[CU 03 · Penyegerakan Penjana LV] Apakah 4 syarat penyegerakan sebelum menutup breaker penjana selari, dan fungsi Geganti Kuasa Songsang (ANSI 32)?',
      diagramType: 'diesel_genset_sync',
      diagramLabel: 'Syarat Penyegerakan & Perlindungan Reverse Power',
      diagramHighlight: 'SYNC_4',
      options: [
        'Voltan sama, Frekuensi sama, Urutan Fasa sama & Sudut Fasa 0° (pukul 12 synchroscope); Reverse Power Relay mengetrip penjana yang kehilangan tork supaya tidak menjadi beban motor',
        'Penutupan boleh dibuat pada sudut fasa 180° asalkan voltan sama',
        'Beban aktif kW antara penjana selari dikawal menggunakan AVR sahaja',
        'Reverse Power Relay mematikan grid TNB setiap jam',
      ],
      correctIndex: 0,
      explanation:
        'Keempat-empat syarat mengelak kejutan arus/tork ketika penutupan breaker, manakala ANSI 32 melindungi sistem daripada kegagalan satu enjin.',
      points: 260,
    },
    {
      id: 'FIN5-Q5',
      cuId: 'T5-FINAL',
      waId: FINAL_CHALLENGE_T5_ID,
      prompt:
        '[CU 03 · Penyegerakan Penjana LV] Selepas dua penjana disegerakkan di atas palang bas yang sama, apakah pelarasan untuk meningkatkan perkongsian beban kW pada Penjana 2 berbanding beban kVAR?',
      diagramType: 'diesel_genset_sync',
      diagramLabel: 'Pengagihan Beban Penjana Selari (kW vs kVAR)',
      diagramHighlight: 'LOAD_SHARING',
      options: [
        'Naikkan tetapan Governor Penjana 2 (dan turunkan Penjana 1 sedikit) untuk perkongsian kW; laras AVR untuk mengagihkan kVAR / menghapuskan arus beredar',
        'Laras AVR sahaja untuk menukar perkongsian kilowatt (kW)',
        'Tutup terus pemutus litar penjana pertama tanpa penyegerakan',
        'Tukar urutan fasa L1 dan L3',
      ],
      correctIndex: 0,
      explanation:
        'Perubahan bahan api melalui Governor mengawal kW, manakala ujaan medan melalui AVR mengawal faktor kuasa dan kVAR.',
      points: 250,
    },
    {
      id: 'FIN5-Q6',
      cuId: 'T5-FINAL',
      waId: FINAL_CHALLENGE_T5_ID,
      prompt:
        '[CU 04 · Sistem Solar PV] Mengapakah sistem Solar PV mesti mempunyai True DC Isolator serta Anti-Islanding, dan di manakah titik sambungannya jika bangunan mempunyai Standby Genset?',
      diagramType: 'plc_vfd_solar',
      diagramLabel: 'Integrasi Selamat Solar PV & Standby Genset',
      diagramHighlight: 'SOLAR_ATS',
      options: [
        'Arus DC tiada titik lintasan sifar (risiko arka berterusan); Anti-Islanding mematikan inverter bila grid terputus dan PV disambung di hulu ATS (sebelah TNB) untuk mengelak reverse power ke Genset',
        'Solar PV boleh disambung terus ke terminal genset tanpa kawalan kuasa songsang',
        'Suis AC rumah biasa selamat memutus beban rentetan 800V DC',
        'Panel solar menghasilkan 0V pada waktu tengah hari jika suis AC dimatikan',
      ],
      correctIndex: 0,
      explanation:
        'Keselamatan DC dan pencegahan reverse power ke atas alternator genset merupakan syarat kritikal sistem PV komersial.',
      points: 260,
    },
    {
      id: 'FIN5-Q7',
      cuId: 'T5-FINAL',
      waId: FINAL_CHALLENGE_T5_ID,
      prompt:
        '[CU 05 · UPS & Pengecas Bateri] Sebelum menukar UPS Online kepada External Maintenance Bypass Switch untuk kerja servis dalaman, apakah turutan wajib bagi mengelakkan kerosakan Inverter?',
      diagramType: 'ups_battery',
      diagramLabel: 'Prosedur Maintenance Bypass & Penjagaan Bank Bateri',
      diagramHighlight: 'UPS_BYPASS',
      options: [
        'Alihkan UPS ke mod Static Bypass dahulu (mengesahkan penyegerakan voltan/fasa) sebelum menutup Maintenance Bypass, kemudian barulah asingkan bekalan masukan & bank bateri UPS',
        'Tutup Maintenance Bypass ketika Inverter berjalan tak segerak dengan grid',
        'Biarkan pengecas bateri kekal dalam mod Boost Charge berterusan selama setahun',
        'Gantikan bateri VRLA menggelembung tanpa mematikan suis pengasing bateri',
      ],
      correctIndex: 0,
      explanation:
        'Static Bypass memastikan punca pintasan dan beban sefasa sepenuhnya sebelum sambungan pintasan mekanikal dibuat.',
      points: 260,
    },
    {
      id: 'FIN5-Q8',
      cuId: 'T5-FINAL',
      waId: FINAL_CHALLENGE_T5_ID,
      prompt:
        '[CU 05 · UPS & Pengecas Bateri] Apakah fungsi pengecasan "Float Charge" berbanding "Boost Charge" pada pengecas bateri 110V DC bilik suis?',
      diagramType: 'ups_battery',
      diagramLabel: 'Pengurusan Pengecasan Bateri Industri',
      diagramHighlight: 'FLOAT_BOOST',
      options: [
        'Float Charge mengekalkan cas 100% berterusan secara selamat tanpa overcharging, manakala Boost Charge digunakan sementara untuk pemulihan cas pantas atau penyamaan sel selepas nyahcas',
        'Float Charge membuang keseluruhan cas bateri ke bumi',
        'Boost Charge menurunkan voltan bateri kepada 0V',
        'Bateri VRLA tidak memerlukan pengudaraan bilik atau pemeriksaan rintangan dalaman',
      ],
      correctIndex: 0,
      explanation:
        'Tetapan Float yang tepat memanjangkan jangka hayat bank bateri trip 110V DC yang kritikal bagi operasi perlindungan geganti.',
      points: 240,
    },
    {
      id: 'FIN5-Q9',
      cuId: 'T5-FINAL',
      waId: FINAL_CHALLENGE_T5_ID,
      prompt:
        '[CU 06 · Pengurusan Operasi] Di bawah Akta Bekalan Elektrik 1990 & Peraturan 1994, apakah tanggungjawab pengurus operasi terhadap Permit Untuk Bekerja (PTW) dan kejadian kemalangan elektrik serius?',
      diagramType: 'loto_safety',
      diagramLabel: 'Pengurusan Operasi PTW & Pelaporan Insiden ST',
      diagramHighlight: 'PTW_SYSTEM',
      options: [
        'Menguatkuasakan PTW + LOTO + pembumian sebelum kerja MSB/berisiko tinggi, dan wajib melaporkan kemalangan/kebakaran elektrik serius kepada Suruhanjaya Tenaga sambil mengekalkan bukti siasatan RCA',
        'Membenarkan kerja pensuisan dilakukan tanpa buku log atau PTW',
        'Membuang komponen terbakar sebelum siasatan kecemasan dibuat',
        'Menyerahkan operasi penyegerakan genset kepada staf bukan kompeten',
      ],
      correctIndex: 0,
      explanation:
        'Pematuhan undang-undang ST, PTW dan analisis punca insiden (RCA) menjamin keselamatan organisasi secara menyeluruh.',
      points: 250,
    },
    {
      id: 'FIN5-Q10',
      cuId: 'T5-FINAL',
      waId: FINAL_CHALLENGE_T5_ID,
      prompt:
        '[CU 07 · Pengurusan Tenaga] Sebuah projek kecekapan tenaga bernilai RM 120,000 menjimatkan bil elektrik RM 5,000/bulan melalui pemangkasan MD puncak dan pemasangan VFD pada pam 30 kW (kelajuan 70%). Apakah kesimpulan kejuruteraan?',
      diagramType: 'power_factor',
      diagramLabel: 'Analisis Pengurusan Tenaga, Hukum Afiniti & ROI',
      diagramHighlight: 'PEAK_SHAVING',
      options: [
        'Tempoh pulangan modal ialah 2.0 tahun, dan kuasa pam turun ke ~10.3 kW ($30 \\times 0.7^3$) selain mengelak lonjakan puncak kW 30-minit caj MD',
        'Tempoh pulangan modal ialah 20 tahun dan kuasa pam kekal 30 kW',
        'Peak shaving menaikkan bil elektrik bulanan',
        'Penapis Harmonik Aktif (AHF) menambah arus harmonik triplen pada Neutral',
      ],
      correctIndex: 0,
      explanation:
        'Gabungan kawalan MD, VFD mengikut Hukum Afiniti ($P \\propto N^3$) dan pengiraan ROI 2 tahun menjadikan projek pengurusan tenaga amat berdaya maju.',
      points: 260,
    },
    {
      id: 'FIN5-Q11',
      cuId: 'T5-FINAL',
      waId: FINAL_CHALLENGE_T5_ID,
      prompt:
        '[CU 07 · Kualiti Kuasa] Mengapakah Penapis Harmonik Aktif (Active Harmonic Filter - AHF) dipasang apabila arus Neutral menjadi panas dan THD-I tinggi di bangunan moden?',
      diagramType: 'power_factor',
      diagramLabel: 'Penindasan Harmonik oleh Penapis Harmonik Aktif',
      diagramHighlight: 'HARMONICS_THD',
      options: [
        'AHF menyuntik arus pampasan berfasa bertentangan secara masa nyata bagi meneutralkan arus harmonik (termasuk harmonik triplen ke-3/9/15) sebelum sampai ke Neutral & pengubah',
        'AHF memutuskan keseluruhan bekalan elektrik bangunan setiap jam',
        'Untuk menukarkan frekuensi bekalan kepada arus terus',
        'Supaya semua komputer pejabat dimatikan serentak',
      ],
      correctIndex: 0,
      explanation:
        'AHF mengekalkan bentuk gelombang arus punca hampir sinusoidal dan melindungi Neutral serta pengubah daripada kepanasan harmonik.',
      points: 250,
    },
    {
      id: 'FIN5-Q12',
      cuId: 'T5-FINAL',
      waId: FINAL_CHALLENGE_T5_ID,
      prompt:
        '[EL 01 · Pemasangan Penjana LV] Apakah keperluan kritikal semasa memasang penjana diesel LV baharu di bilik genset (mekanikal, pengudaraan, pembumian neutral & pra-pentauliahan)?',
      diagramType: 'diesel_genset_sync',
      diagramLabel: 'Pemasangan Lengkap & Pra-Pentauliahan Penjana LV',
      diagramHighlight: 'GENSET_INSTALL',
      options: [
        'Pasang di atas plinth dengan anti-vibration mount & penyambung fleksibel ekzos/kabel, salur udara radiator cukup tanpa recirculation, bumikan titik Neutral & rangka penjana, serta asingkan AVR sebelum ujian Megger',
        'Jalankan ujian Megger 1000V DC terus ke papan elektronik AVR tanpa mengasingkannya',
        'Pasang ekzos tegar tanpa pengasing getaran dan biarkan Neutral penjana terapung semasa ATS 4-kutub aktif',
        'Tutup semua louver kemasukan udara bilik genset',
      ],
      correctIndex: 0,
      explanation:
        'Keselamatan mekanikal, pengudaraan radiator, pembumian sistem 4-kutub serta pengasingan AVR semasa ujian Megger menjamin pentauliahan penjana baharu yang selamat.',
      points: 260,
    },
  ],
};
