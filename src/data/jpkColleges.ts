export type JpkCollegeCategory =
  | 'ILJTM (ILP / ADTEC / JMTI / CIAST)'
  | 'ILKBS (IKBN / IKTBN)'
  | 'Kolej Vokasional (KV KPM)'
  | 'TVET MARA (IKM / KKTM / MJII / GIATMARA)'
  | 'Kolej Komuniti (KPT)'
  | 'Politeknik (KPT)'
  | 'ABM / Kemahiran Negeri / Swasta JPK';

export interface JpkCollegeEntry {
  id: string;
  name: string;
  category: JpkCollegeCategory;
  state: string;
}

export function slugifyCollegeId(name: string): string {
  const ascii = name
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 56);
  if (ascii.length >= 2) {
    return ascii;
  }
  return `kolej-${Math.abs(
    Array.from(name).reduce((acc, ch) => (acc * 31 + ch.charCodeAt(0)) | 0, 7)
  )}`;
}

const RAW_JPK_COLLEGES: ReadonlyArray<readonly [string, JpkCollegeCategory, string]> = [
  // =========================================================================
  // 1. ILJTM (JTM / KESUMA) — ILP, ADTEC, JMTI & CIAST
  // =========================================================================
  ['CIAST Shah Alam', 'ILJTM (ILP / ADTEC / JMTI / CIAST)', 'Selangor'],
  ['JMTI Bukit Minyak (Institut Teknikal Jepun-Malaysia)', 'ILJTM (ILP / ADTEC / JMTI / CIAST)', 'Pulau Pinang'],
  ['ADTEC Shah Alam', 'ILJTM (ILP / ADTEC / JMTI / CIAST)', 'Selangor'],
  ['ADTEC Batu Pahat', 'ILJTM (ILP / ADTEC / JMTI / CIAST)', 'Johor'],
  ['ADTEC Kulim', 'ILJTM (ILP / ADTEC / JMTI / CIAST)', 'Kedah'],
  ['ADTEC Melaka', 'ILJTM (ILP / ADTEC / JMTI / CIAST)', 'Melaka'],
  ['ADTEC Kemaman', 'ILJTM (ILP / ADTEC / JMTI / CIAST)', 'Terengganu'],
  ['ADTEC Taiping', 'ILJTM (ILP / ADTEC / JMTI / CIAST)', 'Perak'],
  ['ADTEC Bintulu', 'ILJTM (ILP / ADTEC / JMTI / CIAST)', 'Sarawak'],
  ['ADTEC Jerantut', 'ILJTM (ILP / ADTEC / JMTI / CIAST)', 'Pahang'],
  ['ILP Kuala Lumpur', 'ILJTM (ILP / ADTEC / JMTI / CIAST)', 'W.P. Kuala Lumpur'],
  ['ILP Perai', 'ILJTM (ILP / ADTEC / JMTI / CIAST)', 'Pulau Pinang'],
  ['ILP Pasir Gudang', 'ILJTM (ILP / ADTEC / JMTI / CIAST)', 'Johor'],
  ['ILP Kuala Terengganu', 'ILJTM (ILP / ADTEC / JMTI / CIAST)', 'Terengganu'],
  ['ILP Labuan', 'ILJTM (ILP / ADTEC / JMTI / CIAST)', 'W.P. Labuan'],
  ['ILP Ipoh', 'ILJTM (ILP / ADTEC / JMTI / CIAST)', 'Perak'],
  ['ILP Kuantan', 'ILJTM (ILP / ADTEC / JMTI / CIAST)', 'Pahang'],
  ['ILP Melaka (Bukit Katil)', 'ILJTM (ILP / ADTEC / JMTI / CIAST)', 'Melaka'],
  ['ILP Jitra', 'ILJTM (ILP / ADTEC / JMTI / CIAST)', 'Kedah'],
  ['ILP Kota Bharu', 'ILJTM (ILP / ADTEC / JMTI / CIAST)', 'Kelantan'],
  ['ILP Ledang (Tangkak)', 'ILJTM (ILP / ADTEC / JMTI / CIAST)', 'Johor'],
  ['ILP Pedas', 'ILJTM (ILP / ADTEC / JMTI / CIAST)', 'Negeri Sembilan'],
  ['ILP Kangar', 'ILJTM (ILP / ADTEC / JMTI / CIAST)', 'Perlis'],
  ['ILP Kota Samarahan', 'ILJTM (ILP / ADTEC / JMTI / CIAST)', 'Sarawak'],
  ['ILP Kota Kinabalu', 'ILJTM (ILP / ADTEC / JMTI / CIAST)', 'Sabah'],
  ['ILP Selandar', 'ILJTM (ILP / ADTEC / JMTI / CIAST)', 'Melaka'],
  ['ILP Kuala Langat', 'ILJTM (ILP / ADTEC / JMTI / CIAST)', 'Selangor'],
  ['ILP Kepala Batas', 'ILJTM (ILP / ADTEC / JMTI / CIAST)', 'Pulau Pinang'],
  ['ILP Nibong Tebal (Arumugam Pillai)', 'ILJTM (ILP / ADTEC / JMTI / CIAST)', 'Pulau Pinang'],
  ['ILP Mersing', 'ILJTM (ILP / ADTEC / JMTI / CIAST)', 'Johor'],
  ['ILP Sandakan', 'ILJTM (ILP / ADTEC / JMTI / CIAST)', 'Sabah'],
  ['ILP Miri', 'ILJTM (ILP / ADTEC / JMTI / CIAST)', 'Sarawak'],
  ['ILP Marang', 'ILJTM (ILP / ADTEC / JMTI / CIAST)', 'Terengganu'],

  // =========================================================================
  // 2. ILKBS (KBS) — IKTBN & IKBN
  // =========================================================================
  ['IKTBN Sepang', 'ILKBS (IKBN / IKTBN)', 'Selangor'],
  ['IKTBN Dusun Tua', 'ILKBS (IKBN / IKTBN)', 'Selangor'],
  ['IKTBN Chembong', 'ILKBS (IKBN / IKTBN)', 'Negeri Sembilan'],
  ['IKTBN Alor Gajah', 'ILKBS (IKBN / IKTBN)', 'Melaka'],
  ['IKTBN Bukit Mertajam', 'ILKBS (IKBN / IKTBN)', 'Pulau Pinang'],
  ['IKTBN Temerloh', 'ILKBS (IKBN / IKTBN)', 'Pahang'],
  ['IKTBN Bachok', 'ILKBS (IKBN / IKTBN)', 'Kelantan'],
  ['IKTBN Pagoh', 'ILKBS (IKBN / IKTBN)', 'Johor'],
  ['IKBN Peretak', 'ILKBS (IKBN / IKTBN)', 'Selangor'],
  ['IKBN Kuala Langat', 'ILKBS (IKBN / IKTBN)', 'Selangor'],
  ['IKBN Jitra', 'ILKBS (IKBN / IKTBN)', 'Kedah'],
  ['IKBN Naka', 'ILKBS (IKBN / IKTBN)', 'Kedah'],
  ['IKBN Kuala Perlis', 'ILKBS (IKBN / IKTBN)', 'Perlis'],
  ['IKBN Seri Iskandar', 'ILKBS (IKBN / IKTBN)', 'Perak'],
  ['IKBN Wakaf Tapai', 'ILKBS (IKBN / IKTBN)', 'Terengganu'],
  ['IKBN Kemasik', 'ILKBS (IKBN / IKTBN)', 'Terengganu'],
  ['IKBN Pekan', 'ILKBS (IKBN / IKTBN)', 'Pahang'],
  ['IKBN Bandar Penawar', 'ILKBS (IKBN / IKTBN)', 'Johor'],
  ['IKBN Tanah Merah', 'ILKBS (IKBN / IKTBN)', 'Kelantan'],
  ['IKBN Kinarut', 'ILKBS (IKBN / IKTBN)', 'Sabah'],
  ['IKBN Miri', 'ILKBS (IKBN / IKTBN)', 'Sarawak'],

  // =========================================================================
  // 3. TVET MARA — IKM, KKTM, MJII & GIATMARA
  // =========================================================================
  ['MJII Beranang (MARA-Japan Industrial Institute)', 'TVET MARA (IKM / KKTM / MJII / GIATMARA)', 'Selangor'],
  ['KKTM Petaling Jaya', 'TVET MARA (IKM / KKTM / MJII / GIATMARA)', 'Selangor'],
  ['KKTM Balik Pulau', 'TVET MARA (IKM / KKTM / MJII / GIATMARA)', 'Pulau Pinang'],
  ['KKTM Sri Gading (Parit Raja)', 'TVET MARA (IKM / KKTM / MJII / GIATMARA)', 'Johor'],
  ['KKTM Rembau', 'TVET MARA (IKM / KKTM / MJII / GIATMARA)', 'Negeri Sembilan'],
  ['KKTM Pasir Mas', 'TVET MARA (IKM / KKTM / MJII / GIATMARA)', 'Kelantan'],
  ['KKTM Kuantan', 'TVET MARA (IKM / KKTM / MJII / GIATMARA)', 'Pahang'],
  ['KKTM Masjid Tanah', 'TVET MARA (IKM / KKTM / MJII / GIATMARA)', 'Melaka'],
  ['KKTM Kemaman', 'TVET MARA (IKM / KKTM / MJII / GIATMARA)', 'Terengganu'],
  ['KKTM Ledang', 'TVET MARA (IKM / KKTM / MJII / GIATMARA)', 'Johor'],
  ['KKTM Lenggong', 'TVET MARA (IKM / KKTM / MJII / GIATMARA)', 'Perak'],
  ['IKM Beseri', 'TVET MARA (IKM / KKTM / MJII / GIATMARA)', 'Perlis'],
  ['IKM Alor Setar', 'TVET MARA (IKM / KKTM / MJII / GIATMARA)', 'Kedah'],
  ['IKM Sik', 'TVET MARA (IKM / KKTM / MJII / GIATMARA)', 'Kedah'],
  ['IKM Sungai Petani', 'TVET MARA (IKM / KKTM / MJII / GIATMARA)', 'Kedah'],
  ['IKM Seberang Perai Utara', 'TVET MARA (IKM / KKTM / MJII / GIATMARA)', 'Pulau Pinang'],
  ['IKM Lumut', 'TVET MARA (IKM / KKTM / MJII / GIATMARA)', 'Perak'],
  ['IKM Kuala Lumpur', 'TVET MARA (IKM / KKTM / MJII / GIATMARA)', 'W.P. Kuala Lumpur'],
  ['IKM Tan Sri Yahaya Ahmad (Pekan)', 'TVET MARA (IKM / KKTM / MJII / GIATMARA)', 'Pahang'],
  ['IKM Besut', 'TVET MARA (IKM / KKTM / MJII / GIATMARA)', 'Terengganu'],
  ['IKM Jasin', 'TVET MARA (IKM / KKTM / MJII / GIATMARA)', 'Melaka'],
  ['IKM Johor Bahru', 'TVET MARA (IKM / KKTM / MJII / GIATMARA)', 'Johor'],
  ['IKM Kuching', 'TVET MARA (IKM / KKTM / MJII / GIATMARA)', 'Sarawak'],
  ['IKM Bintulu', 'TVET MARA (IKM / KKTM / MJII / GIATMARA)', 'Sarawak'],
  ['IKM Kota Kinabalu', 'TVET MARA (IKM / KKTM / MJII / GIATMARA)', 'Sabah'],
  ['GIATMARA Kangar', 'TVET MARA (IKM / KKTM / MJII / GIATMARA)', 'Perlis'],
  ['GIATMARA Alor Setar', 'TVET MARA (IKM / KKTM / MJII / GIATMARA)', 'Kedah'],
  ['GIATMARA Prima Tasek Gelugor', 'TVET MARA (IKM / KKTM / MJII / GIATMARA)', 'Pulau Pinang'],
  ['GIATMARA Ipoh Barat', 'TVET MARA (IKM / KKTM / MJII / GIATMARA)', 'Perak'],
  ['GIATMARA Shah Alam', 'TVET MARA (IKM / KKTM / MJII / GIATMARA)', 'Selangor'],
  ['GIATMARA Kuala Lumpur (Setapak)', 'TVET MARA (IKM / KKTM / MJII / GIATMARA)', 'W.P. Kuala Lumpur'],
  ['GIATMARA Seremban', 'TVET MARA (IKM / KKTM / MJII / GIATMARA)', 'Negeri Sembilan'],
  ['GIATMARA Masjid Tanah', 'TVET MARA (IKM / KKTM / MJII / GIATMARA)', 'Melaka'],
  ['GIATMARA Kluang', 'TVET MARA (IKM / KKTM / MJII / GIATMARA)', 'Johor'],
  ['GIATMARA Johor Bahru', 'TVET MARA (IKM / KKTM / MJII / GIATMARA)', 'Johor'],
  ['GIATMARA Kuantan', 'TVET MARA (IKM / KKTM / MJII / GIATMARA)', 'Pahang'],
  ['GIATMARA Kuala Terengganu', 'TVET MARA (IKM / KKTM / MJII / GIATMARA)', 'Terengganu'],
  ['GIATMARA Tanah Merah', 'TVET MARA (IKM / KKTM / MJII / GIATMARA)', 'Kelantan'],
  ['GIATMARA Kota Kinabalu', 'TVET MARA (IKM / KKTM / MJII / GIATMARA)', 'Sabah'],
  ['GIATMARA Kuching', 'TVET MARA (IKM / KKTM / MJII / GIATMARA)', 'Sarawak'],

  // =========================================================================
  // 4. KOLEJ VOKASIONAL KPM (86 KOLEJ SELURUH MALAYSIA)
  // =========================================================================
  // Perlis (2)
  ['Kolej Vokasional Arau', 'Kolej Vokasional (KV KPM)', 'Perlis'],
  ['Kolej Vokasional Kangar', 'Kolej Vokasional (KV KPM)', 'Perlis'],
  // Kedah (5)
  ['Kolej Vokasional Alor Setar', 'Kolej Vokasional (KV KPM)', 'Kedah'],
  ['Kolej Vokasional Kulim', 'Kolej Vokasional (KV KPM)', 'Kedah'],
  ['Kolej Vokasional Pulau Langkawi', 'Kolej Vokasional (KV KPM)', 'Kedah'],
  ['Kolej Vokasional Sungai Petani 1', 'Kolej Vokasional (KV KPM)', 'Kedah'],
  ['Kolej Vokasional Sungai Petani 2', 'Kolej Vokasional (KV KPM)', 'Kedah'],
  // Pulau Pinang (5)
  ['Kolej Vokasional Balik Pulau', 'Kolej Vokasional (KV KPM)', 'Pulau Pinang'],
  ['Kolej Vokasional Batu Lanchang', 'Kolej Vokasional (KV KPM)', 'Pulau Pinang'],
  ['Kolej Vokasional Butterworth', 'Kolej Vokasional (KV KPM)', 'Pulau Pinang'],
  ['Kolej Vokasional Nibong Tebal', 'Kolej Vokasional (KV KPM)', 'Pulau Pinang'],
  ['Kolej Vokasional Seberang Perai', 'Kolej Vokasional (KV KPM)', 'Pulau Pinang'],
  // Perak (10)
  ['Kolej Vokasional Gerik', 'Kolej Vokasional (KV KPM)', 'Perak'],
  ['Kolej Vokasional Ipoh', 'Kolej Vokasional (KV KPM)', 'Perak'],
  ['Kolej Vokasional Kerian', 'Kolej Vokasional (KV KPM)', 'Perak'],
  ['Kolej Vokasional Kuala Kangsar', 'Kolej Vokasional (KV KPM)', 'Perak'],
  ['Kolej Vokasional Lebuh Cator', 'Kolej Vokasional (KV KPM)', 'Perak'],
  ['Kolej Vokasional Seri Iskandar', 'Kolej Vokasional (KV KPM)', 'Perak'],
  ['Kolej Vokasional Seri Manjung', 'Kolej Vokasional (KV KPM)', 'Perak'],
  ['Kolej Vokasional Slim River', 'Kolej Vokasional (KV KPM)', 'Perak'],
  ['Kolej Vokasional Taiping', 'Kolej Vokasional (KV KPM)', 'Perak'],
  ['Kolej Vokasional (Pertanian) Teluk Intan', 'Kolej Vokasional (KV KPM)', 'Perak'],
  // Selangor (8)
  ['Kolej Vokasional Gombak', 'Kolej Vokasional (KV KPM)', 'Selangor'],
  ['Kolej Vokasional Kajang', 'Kolej Vokasional (KV KPM)', 'Selangor'],
  ['Kolej Vokasional Klang', 'Kolej Vokasional (KV KPM)', 'Selangor'],
  ['Kolej Vokasional Kuala Selangor', 'Kolej Vokasional (KV KPM)', 'Selangor'],
  ['Kolej Vokasional Sepang', 'Kolej Vokasional (KV KPM)', 'Selangor'],
  ['Kolej Vokasional Shah Alam', 'Kolej Vokasional (KV KPM)', 'Selangor'],
  ['Kolej Vokasional Sultan Abdul Samad (Banting)', 'Kolej Vokasional (KV KPM)', 'Selangor'],
  ['Kolej Vokasional Sungai Buloh', 'Kolej Vokasional (KV KPM)', 'Selangor'],
  // W.P. Kuala Lumpur & Labuan (3)
  ['Kolej Vokasional ERT Setapak', 'Kolej Vokasional (KV KPM)', 'W.P. Kuala Lumpur'],
  ['Kolej Vokasional Setapak', 'Kolej Vokasional (KV KPM)', 'W.P. Kuala Lumpur'],
  ['Kolej Vokasional Labuan', 'Kolej Vokasional (KV KPM)', 'W.P. Labuan'],
  // Negeri Sembilan (6)
  ['Kolej Vokasional Ampangan', 'Kolej Vokasional (KV KPM)', 'Negeri Sembilan'],
  ["Kolej Vokasional Dato' Lela Maharaja (Rembau)", 'Kolej Vokasional (KV KPM)', 'Negeri Sembilan'],
  ["Kolej Vokasional Dato' Undang Hj. Muhamad Sharip", 'Kolej Vokasional (KV KPM)', 'Negeri Sembilan'],
  ['Kolej Vokasional Juasseh', 'Kolej Vokasional (KV KPM)', 'Negeri Sembilan'],
  ['Kolej Vokasional Kuala Klawang', 'Kolej Vokasional (KV KPM)', 'Negeri Sembilan'],
  ['Kolej Vokasional Port Dickson', 'Kolej Vokasional (KV KPM)', 'Negeri Sembilan'],
  // Melaka (3)
  ['Kolej Vokasional Datuk Seri Abu Zahar Isnin (Jasin)', 'Kolej Vokasional (KV KPM)', 'Melaka'],
  ['Kolej Vokasional Datuk Seri Mohd Zin (Alor Gajah)', 'Kolej Vokasional (KV KPM)', 'Melaka'],
  ['Kolej Vokasional Melaka Tengah', 'Kolej Vokasional (KV KPM)', 'Melaka'],
  // Johor (11)
  ['Kolej Vokasional (ERT) Azizah (Johor Bahru)', 'Kolej Vokasional (KV KPM)', 'Johor'],
  ['Kolej Vokasional Batu Pahat', 'Kolej Vokasional (KV KPM)', 'Johor'],
  ['Kolej Vokasional Kluang', 'Kolej Vokasional (KV KPM)', 'Johor'],
  ['Kolej Vokasional Kota Tinggi', 'Kolej Vokasional (KV KPM)', 'Johor'],
  ['Kolej Vokasional Muar', 'Kolej Vokasional (KV KPM)', 'Johor'],
  ['Kolej Vokasional Pagoh', 'Kolej Vokasional (KV KPM)', 'Johor'],
  ['Kolej Vokasional Pasir Gudang', 'Kolej Vokasional (KV KPM)', 'Johor'],
  ['Kolej Vokasional Perdagangan Johor Bahru', 'Kolej Vokasional (KV KPM)', 'Johor'],
  ['Kolej Vokasional Segamat', 'Kolej Vokasional (KV KPM)', 'Johor'],
  ['Kolej Vokasional Tanjung Piai', 'Kolej Vokasional (KV KPM)', 'Johor'],
  ['Kolej Vokasional Tanjung Puteri', 'Kolej Vokasional (KV KPM)', 'Johor'],
  // Pahang (8)
  ['Kolej Vokasional (Pertanian) Chenor', 'Kolej Vokasional (KV KPM)', 'Pahang'],
  ['Kolej Vokasional Kuantan', 'Kolej Vokasional (KV KPM)', 'Pahang'],
  ['Kolej Vokasional Muadzam Shah', 'Kolej Vokasional (KV KPM)', 'Pahang'],
  ['Kolej Vokasional Puteri (Temerloh)', 'Kolej Vokasional (KV KPM)', 'Pahang'],
  ['Kolej Vokasional Sultan Ahmad Shah (Rompin)', 'Kolej Vokasional (KV KPM)', 'Pahang'],
  ['Kolej Vokasional Sultan Hj. Ahmad Shah (Kuala Lipis)', 'Kolej Vokasional (KV KPM)', 'Pahang'],
  ['Kolej Vokasional Temerloh', 'Kolej Vokasional (KV KPM)', 'Pahang'],
  ['Kolej Vokasional Tengku Ampuan Afzan (Bentong)', 'Kolej Vokasional (KV KPM)', 'Pahang'],
  // Terengganu (5)
  ['Kolej Vokasional Besut', 'Kolej Vokasional (KV KPM)', 'Terengganu'],
  ['Kolej Vokasional Dungun', 'Kolej Vokasional (KV KPM)', 'Terengganu'],
  ['Kolej Vokasional Kemaman', 'Kolej Vokasional (KV KPM)', 'Terengganu'],
  ['Kolej Vokasional Kuala Berang', 'Kolej Vokasional (KV KPM)', 'Terengganu'],
  ['Kolej Vokasional Wakaf Tembesu', 'Kolej Vokasional (KV KPM)', 'Terengganu'],
  // Kelantan (6)
  ['Kolej Vokasional Bachok', 'Kolej Vokasional (KV KPM)', 'Kelantan'],
  ['Kolej Vokasional Kuala Krai', 'Kolej Vokasional (KV KPM)', 'Kelantan'],
  ['Kolej Vokasional Pasir Mas', 'Kolej Vokasional (KV KPM)', 'Kelantan'],
  ['Kolej Vokasional Pasir Puteh', 'Kolej Vokasional (KV KPM)', 'Kelantan'],
  ['Kolej Vokasional Pengkalan Chepa', 'Kolej Vokasional (KV KPM)', 'Kelantan'],
  ['Kolej Vokasional Tanah Merah', 'Kolej Vokasional (KV KPM)', 'Kelantan'],
  // Sabah (8)
  ['Kolej Vokasional Beaufort', 'Kolej Vokasional (KV KPM)', 'Sabah'],
  ['Kolej Vokasional Keningau', 'Kolej Vokasional (KV KPM)', 'Sabah'],
  ['Kolej Vokasional Kudat', 'Kolej Vokasional (KV KPM)', 'Sabah'],
  ['Kolej Vokasional Lahad Datu', 'Kolej Vokasional (KV KPM)', 'Sabah'],
  ['Kolej Vokasional Likas', 'Kolej Vokasional (KV KPM)', 'Sabah'],
  ['Kolej Vokasional Sandakan', 'Kolej Vokasional (KV KPM)', 'Sabah'],
  ['Kolej Vokasional Sandakan 2', 'Kolej Vokasional (KV KPM)', 'Sabah'],
  ['Kolej Vokasional Tawau', 'Kolej Vokasional (KV KPM)', 'Sabah'],
  // Sarawak (6)
  ['Kolej Vokasional Betong', 'Kolej Vokasional (KV KPM)', 'Sarawak'],
  ['Kolej Vokasional Bintulu', 'Kolej Vokasional (KV KPM)', 'Sarawak'],
  ['Kolej Vokasional Kuching', 'Kolej Vokasional (KV KPM)', 'Sarawak'],
  ['Kolej Vokasional Matang', 'Kolej Vokasional (KV KPM)', 'Sarawak'],
  ['Kolej Vokasional Miri', 'Kolej Vokasional (KV KPM)', 'Sarawak'],
  ['Kolej Vokasional Sibu', 'Kolej Vokasional (KV KPM)', 'Sarawak'],

  // =========================================================================
  // 5. KOLEJ KOMUNITI (KPT) — SELURUH MALAYSIA
  // =========================================================================
  ['Kolej Komuniti Arau', 'Kolej Komuniti (KPT)', 'Perlis'],
  ['Kolej Komuniti Bandar Darulaman', 'Kolej Komuniti (KPT)', 'Kedah'],
  ['Kolej Komuniti Baling', 'Kolej Komuniti (KPT)', 'Kedah'],
  ['Kolej Komuniti Bandar Baharu', 'Kolej Komuniti (KPT)', 'Kedah'],
  ['Kolej Komuniti Jerai', 'Kolej Komuniti (KPT)', 'Kedah'],
  ['Kolej Komuniti Kulim', 'Kolej Komuniti (KPT)', 'Kedah'],
  ['Kolej Komuniti Langkawi', 'Kolej Komuniti (KPT)', 'Kedah'],
  ['Kolej Komuniti Padang Terap', 'Kolej Komuniti (KPT)', 'Kedah'],
  ['Kolej Komuniti Sik', 'Kolej Komuniti (KPT)', 'Kedah'],
  ['Kolej Komuniti Sungai Petani', 'Kolej Komuniti (KPT)', 'Kedah'],
  ['Kolej Komuniti Bayan Baru', 'Kolej Komuniti (KPT)', 'Pulau Pinang'],
  ['Kolej Komuniti Bukit Mertajam', 'Kolej Komuniti (KPT)', 'Pulau Pinang'],
  ['Kolej Komuniti Kepala Batas', 'Kolej Komuniti (KPT)', 'Pulau Pinang'],
  ['Kolej Komuniti Nibong Tebal', 'Kolej Komuniti (KPT)', 'Pulau Pinang'],
  ['Kolej Komuniti Seberang Jaya', 'Kolej Komuniti (KPT)', 'Pulau Pinang'],
  ['Kolej Komuniti Tasek Gelugor', 'Kolej Komuniti (KPT)', 'Pulau Pinang'],
  ['Kolej Komuniti Bagan Serai', 'Kolej Komuniti (KPT)', 'Perak'],
  ['Kolej Komuniti Batu Gajah', 'Kolej Komuniti (KPT)', 'Perak'],
  ['Kolej Komuniti Chenderoh', 'Kolej Komuniti (KPT)', 'Perak'],
  ['Kolej Komuniti Gerik', 'Kolej Komuniti (KPT)', 'Perak'],
  ['Kolej Komuniti Kuala Kangsar', 'Kolej Komuniti (KPT)', 'Perak'],
  ['Kolej Komuniti Pasir Salak', 'Kolej Komuniti (KPT)', 'Perak'],
  ['Kolej Komuniti Sungai Siput', 'Kolej Komuniti (KPT)', 'Perak'],
  ['Kolej Komuniti Taiping', 'Kolej Komuniti (KPT)', 'Perak'],
  ['Kolej Komuniti Tapah', 'Kolej Komuniti (KPT)', 'Perak'],
  ['Kolej Komuniti Teluk Intan', 'Kolej Komuniti (KPT)', 'Perak'],
  ['Kolej Komuniti Ampang', 'Kolej Komuniti (KPT)', 'Selangor'],
  ['Kolej Komuniti Hulu Langat', 'Kolej Komuniti (KPT)', 'Selangor'],
  ['Kolej Komuniti Hulu Selangor', 'Kolej Komuniti (KPT)', 'Selangor'],
  ['Kolej Komuniti Kelana Jaya', 'Kolej Komuniti (KPT)', 'Selangor'],
  ['Kolej Komuniti Klang', 'Kolej Komuniti (KPT)', 'Selangor'],
  ['Kolej Komuniti Kuala Langat', 'Kolej Komuniti (KPT)', 'Selangor'],
  ['Kolej Komuniti Sabak Bernam', 'Kolej Komuniti (KPT)', 'Selangor'],
  ['Kolej Komuniti Selayang', 'Kolej Komuniti (KPT)', 'Selangor'],
  ['Kolej Komuniti Shah Alam', 'Kolej Komuniti (KPT)', 'Selangor'],
  ['Kolej Komuniti Tanjong Karang', 'Kolej Komuniti (KPT)', 'Selangor'],
  ['Kolej Komuniti Segambut', 'Kolej Komuniti (KPT)', 'W.P. Kuala Lumpur'],
  ['Kolej Komuniti Wangsa Maju', 'Kolej Komuniti (KPT)', 'W.P. Kuala Lumpur'],
  ['Kolej Komuniti Jelebu', 'Kolej Komuniti (KPT)', 'Negeri Sembilan'],
  ['Kolej Komuniti Jempol', 'Kolej Komuniti (KPT)', 'Negeri Sembilan'],
  ['Kolej Komuniti Kuala Pilah', 'Kolej Komuniti (KPT)', 'Negeri Sembilan'],
  ['Kolej Komuniti Rembau', 'Kolej Komuniti (KPT)', 'Negeri Sembilan'],
  ['Kolej Komuniti Tampin', 'Kolej Komuniti (KPT)', 'Negeri Sembilan'],
  ['Kolej Komuniti Bukit Beruang', 'Kolej Komuniti (KPT)', 'Melaka'],
  ['Kolej Komuniti Jasin', 'Kolej Komuniti (KPT)', 'Melaka'],
  ['Kolej Komuniti Kota Melaka', 'Kolej Komuniti (KPT)', 'Melaka'],
  ['Kolej Komuniti Masjid Tanah', 'Kolej Komuniti (KPT)', 'Melaka'],
  ['Kolej Komuniti Selandar', 'Kolej Komuniti (KPT)', 'Melaka'],
  ['Kolej Komuniti Bandar Penawar', 'Kolej Komuniti (KPT)', 'Johor'],
  ['Kolej Komuniti Batu Pahat', 'Kolej Komuniti (KPT)', 'Johor'],
  ['Kolej Komuniti Kluang', 'Kolej Komuniti (KPT)', 'Johor'],
  ['Kolej Komuniti Kota Tinggi', 'Kolej Komuniti (KPT)', 'Johor'],
  ['Kolej Komuniti Ledang', 'Kolej Komuniti (KPT)', 'Johor'],
  ['Kolej Komuniti Muar', 'Kolej Komuniti (KPT)', 'Johor'],
  ['Kolej Komuniti Pagoh', 'Kolej Komuniti (KPT)', 'Johor'],
  ['Kolej Komuniti Pasir Gudang', 'Kolej Komuniti (KPT)', 'Johor'],
  ['Kolej Komuniti Segamat', 'Kolej Komuniti (KPT)', 'Johor'],
  ['Kolej Komuniti Segamat 2', 'Kolej Komuniti (KPT)', 'Johor'],
  ['Kolej Komuniti Tanjung Piai', 'Kolej Komuniti (KPT)', 'Johor'],
  ['Kolej Komuniti Bentong', 'Kolej Komuniti (KPT)', 'Pahang'],
  ['Kolej Komuniti Kuantan', 'Kolej Komuniti (KPT)', 'Pahang'],
  ['Kolej Komuniti Mentakab', 'Kolej Komuniti (KPT)', 'Pahang'],
  ['Kolej Komuniti Paya Besar', 'Kolej Komuniti (KPT)', 'Pahang'],
  ['Kolej Komuniti Raub', 'Kolej Komuniti (KPT)', 'Pahang'],
  ['Kolej Komuniti Rompin', 'Kolej Komuniti (KPT)', 'Pahang'],
  ['Kolej Komuniti Temerloh', 'Kolej Komuniti (KPT)', 'Pahang'],
  ['Kolej Komuniti Besut', 'Kolej Komuniti (KPT)', 'Terengganu'],
  ['Kolej Komuniti Dungun', 'Kolej Komuniti (KPT)', 'Terengganu'],
  ['Kolej Komuniti Kemaman', 'Kolej Komuniti (KPT)', 'Terengganu'],
  ['Kolej Komuniti Kuala Terengganu', 'Kolej Komuniti (KPT)', 'Terengganu'],
  ['Kolej Komuniti Bachok', 'Kolej Komuniti (KPT)', 'Kelantan'],
  ['Kolej Komuniti Jeli', 'Kolej Komuniti (KPT)', 'Kelantan'],
  ['Kolej Komuniti Kok Lanas', 'Kolej Komuniti (KPT)', 'Kelantan'],
  ['Kolej Komuniti Kota Bharu', 'Kolej Komuniti (KPT)', 'Kelantan'],
  ['Kolej Komuniti Pasir Mas', 'Kolej Komuniti (KPT)', 'Kelantan'],
  ['Kolej Komuniti Tumpat', 'Kolej Komuniti (KPT)', 'Kelantan'],
  ['Kolej Komuniti Beaufort', 'Kolej Komuniti (KPT)', 'Sabah'],
  ['Kolej Komuniti Kota Marudu', 'Kolej Komuniti (KPT)', 'Sabah'],
  ['Kolej Komuniti Lahad Datu', 'Kolej Komuniti (KPT)', 'Sabah'],
  ['Kolej Komuniti Penampang', 'Kolej Komuniti (KPT)', 'Sabah'],
  ['Kolej Komuniti Sandakan', 'Kolej Komuniti (KPT)', 'Sabah'],
  ['Kolej Komuniti Semporna', 'Kolej Komuniti (KPT)', 'Sabah'],
  ['Kolej Komuniti Tambunan', 'Kolej Komuniti (KPT)', 'Sabah'],
  ['Kolej Komuniti Tawau', 'Kolej Komuniti (KPT)', 'Sabah'],
  ['Kolej Komuniti Betong', 'Kolej Komuniti (KPT)', 'Sarawak'],
  ['Kolej Komuniti Kuching', 'Kolej Komuniti (KPT)', 'Sarawak'],
  ['Kolej Komuniti Mas Gading', 'Kolej Komuniti (KPT)', 'Sarawak'],
  ['Kolej Komuniti Miri', 'Kolej Komuniti (KPT)', 'Sarawak'],
  ['Kolej Komuniti Santubong', 'Kolej Komuniti (KPT)', 'Sarawak'],
  ['Kolej Komuniti Sarikei', 'Kolej Komuniti (KPT)', 'Sarawak'],

  // =========================================================================
  // 6. POLITEKNIK MALAYSIA (KPT)
  // =========================================================================
  ['Politeknik Tuanku Syed Sirajuddin (PTSS)', 'Politeknik (KPT)', 'Perlis'],
  ['Politeknik Sultan Abdul Halim Muadzam Shah (POLIMAS)', 'Politeknik (KPT)', 'Kedah'],
  ['Politeknik Tuanku Sultanah Bahiyah (PTSB)', 'Politeknik (KPT)', 'Kedah'],
  ['Politeknik Seberang Perai (PSP)', 'Politeknik (KPT)', 'Pulau Pinang'],
  ['Politeknik Balik Pulau (PBU)', 'Politeknik (KPT)', 'Pulau Pinang'],
  ['Politeknik METrO Tasek Gelugor', 'Politeknik (KPT)', 'Pulau Pinang'],
  ['Politeknik Ungku Omar (PUO)', 'Politeknik (KPT)', 'Perak'],
  ['Politeknik Sultan Azlan Shah (PSAS)', 'Politeknik (KPT)', 'Perak'],
  ['Politeknik Bagan Datuk', 'Politeknik (KPT)', 'Perak'],
  ['Politeknik Sultan Salahuddin Abdul Aziz Shah (PSA)', 'Politeknik (KPT)', 'Selangor'],
  ['Politeknik Sultan Idris Shah (PSIS)', 'Politeknik (KPT)', 'Selangor'],
  ['Politeknik Banting Selangor (PBS)', 'Politeknik (KPT)', 'Selangor'],
  ['Politeknik METrO Kuala Lumpur', 'Politeknik (KPT)', 'W.P. Kuala Lumpur'],
  ['Politeknik Port Dickson (PPD)', 'Politeknik (KPT)', 'Negeri Sembilan'],
  ['Politeknik Nilai (PNS)', 'Politeknik (KPT)', 'Negeri Sembilan'],
  ['Politeknik Merlimau Melaka (PMM)', 'Politeknik (KPT)', 'Melaka'],
  ['Politeknik Melaka (PMK)', 'Politeknik (KPT)', 'Melaka'],
  ['Politeknik Ibrahim Sultan (PIS)', 'Politeknik (KPT)', 'Johor'],
  ['Politeknik Mersing (PMJ)', 'Politeknik (KPT)', 'Johor'],
  ['Politeknik Tun Syed Nasir Syed Ismail (PTSN)', 'Politeknik (KPT)', 'Johor'],
  ['Politeknik METrO Johor Bahru', 'Politeknik (KPT)', 'Johor'],
  ['Politeknik Sultan Haji Ahmad Shah (POLISAS)', 'Politeknik (KPT)', 'Pahang'],
  ['Politeknik Muadzam Shah (PMS)', 'Politeknik (KPT)', 'Pahang'],
  ['Politeknik METrO Kuantan', 'Politeknik (KPT)', 'Pahang'],
  ['Politeknik Sultan Mizan Zainal Abidin (PSMZA)', 'Politeknik (KPT)', 'Terengganu'],
  ['Politeknik Kuala Terengganu (PKT)', 'Politeknik (KPT)', 'Terengganu'],
  ['Politeknik Hulu Terengganu (PHT)', 'Politeknik (KPT)', 'Terengganu'],
  ['Politeknik Kota Bharu (PKB)', 'Politeknik (KPT)', 'Kelantan'],
  ['Politeknik Jeli (PJK)', 'Politeknik (KPT)', 'Kelantan'],
  ['Politeknik Kota Kinabalu (PKK)', 'Politeknik (KPT)', 'Sabah'],
  ['Politeknik Sandakan Sabah (PSS)', 'Politeknik (KPT)', 'Sabah'],
  ['Politeknik Tawau Sabah (PTS)', 'Politeknik (KPT)', 'Sabah'],
  ['Politeknik Kuching Sarawak (PKS)', 'Politeknik (KPT)', 'Sarawak'],
  ['Politeknik Mukah Sarawak (PMU)', 'Politeknik (KPT)', 'Sarawak'],
  ['Politeknik METrO Betong Sarawak', 'Politeknik (KPT)', 'Sarawak'],

  // =========================================================================
  // 7. ABM (CIDB), PUSAT KEMAHIRAN NEGERI, GLC & PUSAT BERTAULIAH SWASTA JPK
  // =========================================================================
  ['ABM Wilayah Tengah (Kuala Lumpur)', 'ABM / Kemahiran Negeri / Swasta JPK', 'W.P. Kuala Lumpur'],
  ['ABM Wilayah Utara (Sintok, Kedah)', 'ABM / Kemahiran Negeri / Swasta JPK', 'Kedah'],
  ['ABM Wilayah Selatan (Johor Bahru)', 'ABM / Kemahiran Negeri / Swasta JPK', 'Johor'],
  ['ABM Wilayah Timur (Kuala Berang)', 'ABM / Kemahiran Negeri / Swasta JPK', 'Terengganu'],
  ['ABM Wilayah Sabah (Kinarut)', 'ABM / Kemahiran Negeri / Swasta JPK', 'Sabah'],
  ['ABM Wilayah Sarawak (Kuching)', 'ABM / Kemahiran Negeri / Swasta JPK', 'Sarawak'],
  ['TNB ILSAS (Institut Latihan Sultan Ahmad Shah)', 'ABM / Kemahiran Negeri / Swasta JPK', 'Selangor'],
  ['STDC (Selangor Technical Skills Development Centre)', 'ABM / Kemahiran Negeri / Swasta JPK', 'Selangor'],
  ['SHRDC (Selangor Human Resource Development Centre)', 'ABM / Kemahiran Negeri / Swasta JPK', 'Selangor'],
  ['PSDC / Futuretech Academy (Pulau Pinang)', 'ABM / Kemahiran Negeri / Swasta JPK', 'Pulau Pinang'],
  ['KISMEC (Kedah Industrial Skills Centre)', 'ABM / Kemahiran Negeri / Swasta JPK', 'Kedah'],
  ['NSSDC (Pusat Pembangunan Kemahiran Negeri Sembilan)', 'ABM / Kemahiran Negeri / Swasta JPK', 'Negeri Sembilan'],
  ['Johor Skills Development Centre', 'ABM / Kemahiran Negeri / Swasta JPK', 'Johor'],
  ['Melaka Skills Development Centre', 'ABM / Kemahiran Negeri / Swasta JPK', 'Melaka'],
  ['Perak Skills (PHCDC)', 'ABM / Kemahiran Negeri / Swasta JPK', 'Perak'],
  ['Pahang Skills Development Centre', 'ABM / Kemahiran Negeri / Swasta JPK', 'Pahang'],
  ['TESDEC (Terengganu Skills Development Centre)', 'ABM / Kemahiran Negeri / Swasta JPK', 'Terengganu'],
  ['KSDC (Kelantan Skills Development Centre)', 'ABM / Kemahiran Negeri / Swasta JPK', 'Kelantan'],
  ['Sarawak Skills / PPKS (Kuching)', 'ABM / Kemahiran Negeri / Swasta JPK', 'Sarawak'],
  ['Kolej Teknologi Yayasan Sabah (KTYS)', 'ABM / Kemahiran Negeri / Swasta JPK', 'Sabah'],
  ['FMM Institute (Persekutuan Pekilang Malaysia)', 'ABM / Kemahiran Negeri / Swasta JPK', 'Selangor'],
  ['WISDEC (Wood Industry Skills Development Centre)', 'ABM / Kemahiran Negeri / Swasta JPK', 'Selangor'],
  ['YP Advanced Skills (Pahang)', 'ABM / Kemahiran Negeri / Swasta JPK', 'Pahang'],
  ['Kolej Breyer (Kuala Lumpur / Gombak)', 'ABM / Kemahiran Negeri / Swasta JPK', 'W.P. Kuala Lumpur'],
  ['Institut Delta Semarak (Kuala Lumpur)', 'ABM / Kemahiran Negeri / Swasta JPK', 'W.P. Kuala Lumpur'],
  ['Bestskill TVET College (Perak)', 'ABM / Kemahiran Negeri / Swasta JPK', 'Perak'],
  ['Kolej JSJ', 'ABM / Kemahiran Negeri / Swasta JPK', 'Selangor'],
  ['ADMAL Aviation College', 'ABM / Kemahiran Negeri / Swasta JPK', 'Selangor'],
  ['Top Speed College (Shah Alam)', 'ABM / Kemahiran Negeri / Swasta JPK', 'Selangor'],
  ['TOC Automotive College', 'ABM / Kemahiran Negeri / Swasta JPK', 'Selangor'],
  ['Ranaco Education & Training Institute (RETI)', 'ABM / Kemahiran Negeri / Swasta JPK', 'Terengganu'],
];

const seenIds = new Set<string>();

export const JPK_MALAYSIA_COLLEGES: JpkCollegeEntry[] = RAW_JPK_COLLEGES.map(
  ([name, category, state]) => {
    const safeName = name.slice(0, 80);
    let id = slugifyCollegeId(safeName);
    if (seenIds.has(id)) {
      let counter = 2;
      while (seenIds.has(`${id}-${counter}`)) {
        counter += 1;
      }
      id = `${id}-${counter}`.slice(0, 64);
    }
    seenIds.add(id);
    return {
      id,
      name: safeName,
      category,
      state,
    };
  }
);

export const JPK_COLLEGE_CATEGORIES: JpkCollegeCategory[] = [
  'ILJTM (ILP / ADTEC / JMTI / CIAST)',
  'ILKBS (IKBN / IKTBN)',
  'Kolej Vokasional (KV KPM)',
  'TVET MARA (IKM / KKTM / MJII / GIATMARA)',
  'Kolej Komuniti (KPT)',
  'Politeknik (KPT)',
  'ABM / Kemahiran Negeri / Swasta JPK',
];
