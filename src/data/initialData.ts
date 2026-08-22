import {
  MosqueProfile,
  FinancialRecord,
  DonationCampaign,
  DonationTransaction,
  JamaahMember,
  EventItem,
  FridaySchedule,
  Announcement,
  PhotoGalleryItem,
  BroadcastNotification,
  DKMStaff
} from '../types';

export const INITIAL_MOSQUE_PROFILE: MosqueProfile = {
  name: 'Masjid Baitussalam',
  tagline: 'Pusat Ibadah, Pembinaan Ummat & Kemandirian Sosial',
  subTitle: 'Sudipayung, Kendal - Terbuka, Transparan & Berkeadaban',
  address: 'Desa Sudipayung, RT 02 / RW 01, Kec. Ngampel',
  rtRw: 'RT 02 / RW 01',
  kelurahan: 'Sudipayung',
  kecamatan: 'Kec. Ngampel',
  kota: 'Kabupaten Kendal, Jawa Tengah',
  kodePos: '51357',
  email: 'masjidbaitussalamsudipayung@gmail.com',
  whatsapp: '+6281234567890',
  youtubeUrl: 'https://youtube.com/@masjidbaitussalamsudipayung',
  instagramUrl: 'https://instagram.com/masjidbaitussalam.sudipayung',
  coordinates: { lat: -6.9585, lng: 110.2052 },
  capacity: 1200,
  establishedYear: 1994,
  facilities: [
    'Ruang Shalat Utama Ber-AC',
    'Tempat Wudhu Modern & Bersih (Ikhwan & Akhwat)',
    'Akses Ramah Disabilitas & Kursi Roda',
    'Perpustakaan Islam & Pojok Baca Digital',
    'Gedung Serbaguna & Aula Kajian',
    'Layanan Mobil Ambulance Ummat 24 Jam',
    'Parkir Luas & Keamanan CCTV 24 Jam',
    'Studio Live Streaming & Sound System Akustik',
    'Dapur Umum & Posko Tanggap Bencana'
  ],
  bankAccounts: [
    {
      id: 'acc-1',
      bankName: 'Bank Syariah Indonesia (BSI)',
      accountNumber: '7145009988',
      accountHolder: 'Masjid Baitussalam Sudipayung',
      category: 'Kas Utama'
    },
    {
      id: 'acc-2',
      bankName: 'Bank Central Asia (BCA)',
      accountNumber: '2468135790',
      accountHolder: 'DKM Baitussalam Sudipayung',
      category: 'Pembangunan'
    },
    {
      id: 'acc-3',
      bankName: 'Bank Mandiri',
      accountNumber: '1370098765432',
      accountHolder: 'Masjid Baitussalam Sudipayung',
      category: 'Zakat & Yatim'
    },
    {
      id: 'acc-4',
      bankName: 'Bank Rakyat Indonesia (BRI)',
      accountNumber: '0123-01-004455-50-8',
      accountHolder: 'Masjid Baitussalam',
      category: 'Ambulance'
    }
  ],
  qris: {
    merchantName: 'MASJID BAITUSSALAM SUDIPAYUNG',
    nmid: 'ID1020038891044',
    imageUrl: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=600&auto=format&fit=crop&q=80',
    description: 'Mendukung semua pembayaran e-wallet (GoPay, OVO, Dana, ShopeePay, LinkAja) & M-Banking (BSI, BCA, Mandiri, BRI, BNI, Jago, dll).'
  },
  prayerSettings: {
    timezone: 7, // WIB (UTC+7)
    ihtiyatMinutes: 2,
    fajrAngle: 20.0,
    ishaAngle: 18.0,
    locationLabel: 'Sudipayung, Kec. Ngampel, Kab. Kendal (WIB)'
  }
};

export const INITIAL_DKM_STAFF: DKMStaff[] = [
  {
    id: 'dkm-1',
    name: 'H. Ahmad Syukron, S.Ag., M.Pd.I.',
    title: 'Ketua Umum DKM',
    roleType: 'Ketua',
    phone: '+6281234567891',
    imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
    term: '2024 - 2029'
  },
  {
    id: 'dkm-2',
    name: 'Drs. H. M. Ridwan Hamidi',
    title: 'Wakil Ketua DKM',
    roleType: 'Wakil',
    phone: '+6281234567892',
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80',
    term: '2024 - 2029'
  },
  {
    id: 'dkm-3',
    name: 'Ir. Hendra Setiawan, M.T.',
    title: 'Sekretaris Jenderal',
    roleType: 'Sekretaris',
    phone: '+6281234567893',
    imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop&q=80',
    term: '2024 - 2029'
  },
  {
    id: 'dkm-4',
    name: 'H. Bambang Trihatmojo, S.E., Ak.',
    title: 'Bendahara Utama',
    roleType: 'Bendahara',
    phone: '+6281234567894',
    imageUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&auto=format&fit=crop&q=80',
    term: '2024 - 2029'
  },
  {
    id: 'dkm-5',
    name: 'Ustadz Wildan Firdaus, Lc.',
    title: 'Koordinator Dakwah & Peribadatan',
    roleType: 'Seksi Dakwah',
    phone: '+6281234567895',
    imageUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&auto=format&fit=crop&q=80',
    term: '2024 - 2029'
  },
  {
    id: 'dkm-6',
    name: 'Pak Sugiyono',
    title: 'Kepala Marbot & Pemeliharaan Sarana',
    roleType: 'Marbot',
    phone: '+6281234567896',
    imageUrl: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=400&auto=format&fit=crop&q=80',
    term: '2024 - 2029'
  }
];

export const INITIAL_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'ann-1',
    title: 'Pendaftaran Program Tahfidz & TPA Angkatan 2026/2027 Dibuka',
    content: 'Pendaftaran santri baru TPA Baitussalam untuk usia 5-15 tahun telah dibuka. Kuota terbatas 60 santri dengan kurikulum metode Ummi dan pembinaan akhlak berkarakter.',
    category: 'Penting',
    date: '2026-08-20',
    isPinned: true,
    author: 'Bidang Pendidikan DKM',
    actionText: 'Daftar Santri',
    actionUrl: '#kegiatan'
  },
  {
    id: 'ann-2',
    title: 'Laporan Penyaluran Santunan 45 Anak Yatim & Dhuafa Sudipayung',
    content: 'Alhamdulillah, telah disalurkan santunan uang tunai dan paket sembako senilai Rp 22.500.000 kepada 45 anak yatim dan dhuafa binaan di lingkungan RW 01 - RW 06 Sudipayung.',
    category: 'Laporan',
    date: '2026-08-18',
    isPinned: false,
    author: 'Bendahara Sosial',
    actionText: 'Lihat Detail Kas',
    actionUrl: '#keuangan'
  },
  {
    id: 'ann-3',
    title: 'Gotong Royong Perapihan Taman & Pengecatan Menara',
    content: 'Mengundang seluruh warga dan jamaah pada hari Ahad pagi jam 06.30 WIB untuk kerja bakti membersihkan lingkungan masjid dan pengecatan area serambi.',
    category: 'Kegiatan',
    date: '2026-08-15',
    isPinned: false,
    author: 'Seksi Pembangunan',
  }
];

export const INITIAL_FRIDAY_SCHEDULES: FridaySchedule[] = [
  {
    date: 'Jum\'at, 28 Agustus 2026',
    khatib: 'Prof. Dr. KH. Nasaruddin Umar, MA (Tamu Khusus)',
    imam: 'Ustadz Wildan Firdaus, Lc.',
    muadzin: 'Ustadz Bilal Ramadhan',
    bilal: 'Ust. Fahmi Arifin',
    theme: 'Membangun Peradaban dari Masjid: Menjaga Ukhuwah & Kejujuran Finansial',
    time: '11:45 WIB'
  },
  {
    date: 'Jum\'at, 4 September 2026',
    khatib: 'KH. Abdullah Gymnastiar (Aa Gym)',
    imam: 'Ustadz Ahmad Syukron, M.Pd.I',
    muadzin: 'Sdr. Rizki Pratama',
    bilal: 'Ust. Fahmi Arifin',
    theme: 'Manajemen Qolbu: Kunci Ketenangan Hidup di Era Digital',
    time: '11:45 WIB'
  },
  {
    date: 'Jum\'at, 11 September 2026',
    khatib: 'Dr. H. Agus Mulyana, M.Ag.',
    imam: 'Ustadz Wildan Firdaus, Lc.',
    muadzin: 'Ustadz Bilal Ramadhan',
    bilal: 'Ust. Fahmi Arifin',
    theme: 'Etos Kerja Muslim: Menggapai Rezeki Halal dan Berkah Berkelanjutan',
    time: '11:45 WIB'
  }
];

export const INITIAL_EVENTS: EventItem[] = [
  {
    id: 'evt-1',
    title: 'Tabligh Akbar: Meraih Manisnya Iman & Keberkahan Keluarga',
    category: 'Kajian Akbar',
    speaker: 'Ustadz Dr. Syafiq Riza Basalamah, M.A.',
    speakerTitle: 'Pakar Fiqih & Dakwah Sunnah',
    date: '2026-08-30',
    time: 'Ba\'da Maghrib - 21.00 WIB',
    location: 'Ruang Shalat Utama Masjid Baitussalam',
    description: 'Kajian tematik terbuka untuk umum ikhwan dan akhwat. Dilengkapi tanya jawab interaktif, snack berkah, dan area transit ramah anak.',
    targetAudience: 'Umum',
    quota: 800,
    registeredCount: 542,
    isOnlineStreaming: true,
    streamUrl: 'https://youtube.com/@masjidbaitussalamsudipayung/live',
    flyerUrl: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&auto=format&fit=crop&q=80',
    rsvpList: [
      { name: 'Bambang Kusuma', phone: '08129876543', count: 2, timestamp: '2026-08-21 14:20' },
      { name: 'Siti Nurhaliza', phone: '08571234998', count: 3, timestamp: '2026-08-21 15:40' }
    ]
  },
  {
    id: 'evt-2',
    title: 'Kajian Rutin Ahad Subuh: Syarah Riyadhus Shalihin',
    category: 'Kajian Rutin',
    speaker: 'KH. Dr. Zainal Abidin, Lc., M.Hum.',
    speakerTitle: 'Dosen Hadits UIN & Dewan Syariah',
    date: '2026-08-23',
    time: '04.45 - 06.30 WIB (Ba\'da Subuh)',
    location: 'Serambi Timur Baitussalam & Live Streaming',
    description: 'Pembahasan rutin kitab Riyadhus Shalihin bab Ikhlas dan Keutamaan Niat. Disediakan sarapan pagi gratis bersama jamaah.',
    targetAudience: 'Umum',
    quota: 300,
    registeredCount: 180,
    isOnlineStreaming: true,
    streamUrl: 'https://youtube.com/@masjidbaitussalamsudipayung/live',
    flyerUrl: 'https://images.unsplash.com/photo-1564769625905-50e93615e769?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'evt-3',
    title: 'Kajian Fiqih Wanita & Manajemen Rumah Tangga Sakinah',
    category: 'Kajian Rutin',
    speaker: 'Ustadzah Hj. Halimah Alaydrus (Virtual) & Ustzh. Fatimah',
    speakerTitle: 'Daiyah & Penulis Buku Best Seller',
    date: '2026-09-02',
    time: '09.00 - 11.30 WIB',
    location: 'Aula Gedung Serbaguna Lt. 2',
    description: 'Khusus muslimah dan ibu-ibu pengajian Sudipayung. Mengupas tuntas fiqih thaharah dan mendidik anak di era gadget.',
    targetAudience: 'Akhwat',
    quota: 250,
    registeredCount: 210,
    isOnlineStreaming: false,
    flyerUrl: 'https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'evt-4',
    title: 'Festival Anak Sholeh & Lomba Adzan Se-Kecamatan',
    category: 'Remaja Masjid',
    speaker: 'Tim RISMA Baitussalam & Dewan Juri KUA',
    speakerTitle: 'Panitia PHBI Sudipayung',
    date: '2026-09-12',
    time: '07.30 - 16.00 WIB',
    location: 'Kompleks Masjid Baitussalam',
    description: 'Lomba hafalan surat pendek, adzan merdu, cerdas cermat Islam, dan mewarnai kaligrafi untuk santri TK/SD se-Sudipayung.',
    targetAudience: 'Anak-anak',
    quota: 150,
    registeredCount: 95,
    isOnlineStreaming: false,
    flyerUrl: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&auto=format&fit=crop&q=80'
  }
];

export const INITIAL_CAMPAIGNS: DonationCampaign[] = [
  {
    id: 'cmp-1',
    title: 'Renovasi Tempat Wudhu & Toilet Ramah Difabel',
    category: 'Pembangunan',
    targetAmount: 85000000,
    collectedAmount: 61450000,
    donorCount: 238,
    description: 'Modernisasi tempat wudhu dengan keramik anti-selip, kran sensor hemat air otomatis, serta bilik toilet khusus lansia dan pengguna kursi roda.',
    imageUrl: 'https://images.unsplash.com/photo-1564769625905-50e93615e769?w=800&auto=format&fit=crop&q=80',
    isUrgent: true,
    active: true,
    bankAccounts: [
      { bankName: 'Bank Syariah Indonesia (BSI)', accountNumber: '7145009988', accountHolder: 'Masjid Baitussalam - Pembangunan' },
      { bankName: 'BCA Syariah / BCA', accountNumber: '2468135790', accountHolder: 'DKM Baitussalam Sudipayung' },
      { bankName: 'Bank Mandiri', accountNumber: '1370098765432', accountHolder: 'Masjid Baitussalam' }
    ]
  },
  {
    id: 'cmp-2',
    title: 'Operasional Layanan Mobil Ambulance Gratis Ummat',
    category: 'Ambulance',
    targetAmount: 35000000,
    collectedAmount: 24780000,
    donorCount: 145,
    description: 'Biaya bahan bakar, servis berkala, oksigen medis, dan santunan supir siaga 24 jam untuk melayani pengantaran jenazah dan pasien darurat gratis bagi warga tidak mampu.',
    imageUrl: 'https://images.unsplash.com/photo-1587745416684-47953f16f02f?w=800&auto=format&fit=crop&q=80',
    isUrgent: false,
    active: true,
    bankAccounts: [
      { bankName: 'Bank Syariah Indonesia (BSI)', accountNumber: '7145009977', accountHolder: 'Masjid Baitussalam - Ambulance' }
    ]
  },
  {
    id: 'cmp-3',
    title: 'Infaq Subuh & Santunan Rutin 45 Anak Yatim Dhuafa',
    category: 'Sosial & Yatim',
    targetAmount: 25000000,
    collectedAmount: 19850000,
    donorCount: 312,
    description: 'Pemberian beasiswa pendidikan bulanan, uang saku sekolah, dan paket nutrisi gizi untuk anak yatim piatu di kawasan Sudipayung.',
    imageUrl: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&auto=format&fit=crop&q=80',
    isUrgent: false,
    active: true,
    bankAccounts: [
      { bankName: 'Bank Syariah Indonesia (BSI)', accountNumber: '7145009966', accountHolder: 'Masjid Baitussalam - Yatim' }
    ]
  },
  {
    id: 'cmp-4',
    title: 'Dana Operasional & Kemakmuran Masjid Baitussalam',
    category: 'Operasional',
    targetAmount: 40000000,
    collectedAmount: 32600000,
    donorCount: 189,
    description: 'Pembiayaan tagihan listrik PLN, air PDAM, kebersihan marbot, sound system, AC ruangan, dan operasional ibadah harian.',
    imageUrl: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&auto=format&fit=crop&q=80',
    isUrgent: false,
    active: true,
    bankAccounts: [
      { bankName: 'Bank Syariah Indonesia (BSI)', accountNumber: '7145009988', accountHolder: 'Masjid Baitussalam Operasional' }
    ]
  }
];

export const INITIAL_TRANSACTIONS: DonationTransaction[] = [
  {
    id: 'tx-101',
    campaignId: 'cmp-1',
    campaignTitle: 'Renovasi Tempat Wudhu & Toilet Ramah Difabel',
    donorName: 'H. M. Rasyid & Keluarga',
    isAnonymous: false,
    phone: '081233445566',
    email: 'rasyid.h@gmail.com',
    amount: 2500000,
    paymentMethod: 'BSI Transfer',
    date: '2026-08-21',
    time: '08:15',
    status: 'verified',
    doaOrMessage: 'Bismillah, semoga menjadi amal jariyah bagi almarhumah ibunda tercinta Hj. Siti Mariyam binti Sholeh.',
    invoiceNumber: 'INV/BTS/20260821/001'
  },
  {
    id: 'tx-102',
    campaignId: 'cmp-3',
    campaignTitle: 'Infaq Subuh & Santunan Rutin 45 Anak Yatim Dhuafa',
    donorName: 'Hamba Allah',
    isAnonymous: true,
    phone: '085711223344',
    amount: 500000,
    paymentMethod: 'QRIS',
    date: '2026-08-21',
    time: '05:30',
    status: 'verified',
    doaOrMessage: 'Semoga anak-anak yatim selalu sehat, menjadi anak sholeh berprestasi dan masjid selalu makmur.',
    invoiceNumber: 'INV/BTS/20260821/002'
  },
  {
    id: 'tx-103',
    campaignId: 'cmp-2',
    campaignTitle: 'Operasional Layanan Mobil Ambulance Gratis Ummat',
    donorName: 'Bpk. Ir. Gunawan Wibisono',
    isAnonymous: false,
    phone: '081399887766',
    amount: 1000000,
    paymentMethod: 'BCA Transfer',
    date: '2026-08-20',
    time: '16:45',
    status: 'verified',
    doaOrMessage: 'Mohon doa kelancaran usaha dan kesehatan sekeluarga besar.',
    invoiceNumber: 'INV/BTS/20260820/003'
  },
  {
    id: 'tx-104',
    campaignId: 'cmp-1',
    campaignTitle: 'Renovasi Tempat Wudhu & Toilet Ramah Difabel',
    donorName: 'Ibu Hj. Sulastri',
    isAnonymous: false,
    phone: '087811992288',
    amount: 750000,
    paymentMethod: 'QRIS',
    date: '2026-08-20',
    time: '11:10',
    status: 'verified',
    doaOrMessage: 'Semoga pembangunan tempat wudhu lekas rampung dan berkah untuk semua jamaah.',
    invoiceNumber: 'INV/BTS/20260820/004'
  },
  {
    id: 'tx-105',
    campaignId: 'cmp-4',
    campaignTitle: 'Dana Operasional & Kemakmuran Masjid Baitussalam',
    donorName: 'Keluarga Bpk. Santoso RT 03',
    isAnonymous: false,
    phone: '082155667788',
    amount: 300000,
    paymentMethod: 'QRIS',
    date: '2026-08-19',
    time: '20:00',
    status: 'verified',
    doaOrMessage: 'Infaq operasional untuk kelancaran ibadah jamaah.',
    invoiceNumber: 'INV/BTS/20260819/005'
  }
];

export const INITIAL_FINANCIAL_RECORDS: FinancialRecord[] = [
  {
    id: 'fin-01',
    date: '2026-08-21',
    type: 'pemasukan',
    fundCategory: 'Kas Utama (Operasional)',
    category: 'Infaq Tromol Shalat Jum\'at',
    amount: 8750000,
    description: 'Hasil penghitungan kotak infaq tromol Jum\'at 21 Agustus 2026 oleh panitia 3 orang.',
    recordedBy: 'H. Bambang (Bendahara)',
    receiptNumber: 'RC-20260821-01'
  },
  {
    id: 'fin-02',
    date: '2026-08-21',
    type: 'pemasukan',
    fundCategory: 'Kas Pembangunan',
    category: 'Donasi Transfer Bank BSI',
    amount: 2500000,
    description: 'Donasi renovasi tempat wudhu dari H. M. Rasyid (Tx-101).',
    recordedBy: 'H. Bambang (Bendahara)',
    receiptNumber: 'RC-20260821-02'
  },
  {
    id: 'fin-03',
    date: '2026-08-20',
    type: 'pengeluaran',
    fundCategory: 'Kas Utama (Operasional)',
    category: 'Listrik & Token PLN Masjid',
    amount: 2350000,
    description: 'Pembayaran tagihan listrik PLN 13.200 VA bulan Agustus gedung utama dan serambi.',
    recordedBy: 'Ir. Hendra (Sekretaris)',
    receiptNumber: 'PLN-202608-883'
  },
  {
    id: 'fin-04',
    date: '2026-08-19',
    type: 'pengeluaran',
    fundCategory: 'Kas Utama (Operasional)',
    category: 'Honorarium Penceramah & Imam',
    amount: 1500000,
    description: 'Bisyarah kajian rutin Ahad Subuh dan imam rawatib mingguan.',
    recordedBy: 'H. Bambang (Bendahara)',
    receiptNumber: 'KW-20260819-03'
  },
  {
    id: 'fin-05',
    date: '2026-08-18',
    type: 'pengeluaran',
    fundCategory: 'Kas Zakat & Yatim',
    category: 'Santunan Yatim & Sembako Dhuafa',
    amount: 22500000,
    description: 'Penyaluran santunan 45 anak yatim dan pembagian sembako berkah dhuafa RT 01 - RW 06.',
    recordedBy: 'H. Bambang (Bendahara)',
    receiptNumber: 'KW-YTM-20260818'
  },
  {
    id: 'fin-06',
    date: '2026-08-17',
    type: 'pemasukan',
    fundCategory: 'Kas Zakat & Yatim',
    category: 'Penerimaan Zakat Mal & Infaq Yatim',
    amount: 15000000,
    description: 'Zakat mal pengusaha Sudipayung dan infaq santunan via transfer & tunai.',
    recordedBy: 'H. Bambang (Bendahara)',
    receiptNumber: 'RC-ZKT-20260817'
  },
  {
    id: 'fin-07',
    date: '2026-08-15',
    type: 'pengeluaran',
    fundCategory: 'Kas Pembangunan',
    category: 'Pembelian Keramik & Material Wudhu',
    amount: 12400000,
    description: 'Pembelian 60 dus granit anti slip, semen instan, dan pipa PVC untuk renovasi wudhu.',
    recordedBy: 'Seksi Pembangunan',
    receiptNumber: 'NOTA-TB-MAKMUR-991'
  },
  {
    id: 'fin-08',
    date: '2026-08-14',
    type: 'pemasukan',
    fundCategory: 'Kas Utama (Operasional)',
    category: 'Infaq Tromol Shalat Jum\'at',
    amount: 9200000,
    description: 'Hasil penghitungan kotak infaq tromol Jum\'at 14 Agustus 2026.',
    recordedBy: 'H. Bambang (Bendahara)',
    receiptNumber: 'RC-20260814-01'
  },
  {
    id: 'fin-09',
    date: '2026-08-12',
    type: 'pengeluaran',
    fundCategory: 'Kas Ambulance',
    category: 'BBM & Servis Ambulance',
    amount: 850000,
    description: 'Penggantian oli mesin, tune-up rem, dan isi BBM Dexlite ambulance masjid.',
    recordedBy: 'Driver Ambulance',
    receiptNumber: 'BENGKEL-AUTO-77'
  },
  {
    id: 'fin-10',
    date: '2026-08-10',
    type: 'pengeluaran',
    fundCategory: 'Kas Utama (Operasional)',
    category: 'Honor Marbot & Petugas Kebersihan',
    amount: 3200000,
    description: 'Bisyarah bulanan 2 petugas marbot dan 1 staf kebersihan masjid.',
    recordedBy: 'H. Bambang (Bendahara)',
    receiptNumber: 'KW-HR-20260810'
  }
];

export const INITIAL_JAMAAH_MEMBERS: JamaahMember[] = [
  {
    id: 'jm-001',
    nkj: 'BTS-2026-0001',
    fullName: 'H. Ahmad Syukron, M.Pd.I',
    nik: '3322011504780001',
    phone: '081234567891',
    email: 'ahmad.syukron@gmail.com',
    gender: 'Laki-laki',
    dateOfBirth: '1978-04-15',
    bloodType: 'O',
    address: 'Jl. Sudipayung Asri No. 12',
    rt: '03',
    rw: '04',
    occupation: 'Pendidik / Dosen',
    status: 'active',
    communityRole: 'Pengurus DKM',
    volunteeringInterests: ['Kajian & Dakwah', 'Pendidikan Anak'],
    registeredDate: '2024-01-10'
  },
  {
    id: 'jm-002',
    nkj: 'BTS-2026-0002',
    fullName: 'Ir. Hendra Setiawan, M.T.',
    nik: '3322012008820002',
    phone: '081234567893',
    email: 'hendra.st@yahoo.com',
    gender: 'Laki-laki',
    dateOfBirth: '1982-08-20',
    bloodType: 'B',
    address: 'Komplek Griya Sudipayung Blok B-4',
    rt: '02',
    rw: '04',
    occupation: 'Konsultan Teknik',
    status: 'active',
    communityRole: 'Pengurus DKM',
    volunteeringInterests: ['Dokumentasi & IT', 'Pembangunan'],
    registeredDate: '2024-01-12'
  },
  {
    id: 'jm-003',
    nkj: 'BTS-2026-0003',
    fullName: 'H. Bambang Trihatmojo, S.E.',
    nik: '3322010511750003',
    phone: '081234567894',
    email: 'bambang.tri@gmail.com',
    gender: 'Laki-laki',
    dateOfBirth: '1975-11-05',
    bloodType: 'A',
    address: 'Jl. Melati Sudipayung No. 8',
    rt: '03',
    rw: '04',
    occupation: 'Wiraswasta / Akuntan',
    status: 'active',
    communityRole: 'Pengurus DKM',
    volunteeringInterests: ['Manajemen Finansial', 'Bakti Sosial'],
    registeredDate: '2024-01-15'
  },
  {
    id: 'jm-004',
    nkj: 'BTS-2026-0004',
    fullName: 'dr. Muhammad Farhan, Sp.PD',
    nik: '3322011203870004',
    phone: '081399881122',
    email: 'dr.farhan@rs-sehat.id',
    gender: 'Laki-laki',
    dateOfBirth: '1987-03-12',
    bloodType: 'AB',
    address: 'Jl. Sudipayung Indah No. 25',
    rt: '01',
    rw: '04',
    occupation: 'Dokter Spesialis',
    status: 'active',
    communityRole: 'Jamaah Tetap',
    volunteeringInterests: ['Kesehatan & Medis', 'Ambulance & Darurat'],
    emergencyContactName: 'drg. Annisa (Istri)',
    emergencyContactPhone: '081399881123',
    registeredDate: '2024-03-02'
  },
  {
    id: 'jm-005',
    nkj: 'BTS-2026-0005',
    fullName: 'Ibu Hj. Siti Nur Azizah',
    nik: '3322015006800005',
    phone: '085712348899',
    email: 'siti.azizah@gmail.com',
    gender: 'Perempuan',
    dateOfBirth: '1980-06-10',
    bloodType: 'O',
    address: 'Jl. Flamboyan No. 14, Sudipayung',
    rt: '04',
    rw: '04',
    occupation: 'Guru & Pengusaha Katering',
    status: 'active',
    communityRole: 'Ibu-ibu Pengajian',
    volunteeringInterests: ['Dapur Umum & Logistik', 'Santunan Yatim'],
    registeredDate: '2024-04-18'
  },
  {
    id: 'jm-006',
    nkj: 'BTS-2026-0006',
    fullName: 'Muhammad Rizki Pratama',
    nik: '3322010101030006',
    phone: '089612345678',
    email: 'rizki.pratama@mhs.ac.id',
    gender: 'Laki-laki',
    dateOfBirth: '2003-01-01',
    bloodType: 'B',
    address: 'Jl. Sudipayung Barat No. 7',
    rt: '02',
    rw: '03',
    occupation: 'Mahasiswa Teknik Informatika',
    status: 'active',
    communityRole: 'Remaja Masjid (RISMA)',
    volunteeringInterests: ['Dokumentasi & IT', 'Sound System & Live Stream', 'Desain Grafis'],
    registeredDate: '2024-06-20'
  },
  {
    id: 'jm-007',
    nkj: 'BTS-2026-0007',
    fullName: 'Pak Sumarno',
    nik: '3322011009650007',
    phone: '082133449900',
    gender: 'Laki-laki',
    dateOfBirth: '1965-09-10',
    bloodType: 'A',
    address: 'Jl. Gang Masjid RT 01 / RW 04',
    rt: '01',
    rw: '04',
    occupation: 'Pensiunan PNS',
    status: 'active',
    communityRole: 'Jamaah Tetap',
    volunteeringInterests: ['Pengurusan Jenazah', 'Keamanan'],
    registeredDate: '2024-07-05'
  },
  {
    id: 'jm-008',
    nkj: 'BTS-2026-0008',
    fullName: 'Ananda Bagas Wicaksono',
    nik: '3322011802050008',
    phone: '087812993344',
    email: 'bagas.wicak@gmail.com',
    gender: 'Laki-laki',
    dateOfBirth: '2005-02-18',
    bloodType: 'O',
    address: 'Perum Sudipayung Permai D-12',
    rt: '05',
    rw: '04',
    occupation: 'Pelajar / Santri',
    status: 'pending_verification',
    communityRole: 'Remaja Masjid (RISMA)',
    volunteeringInterests: ['Muadzin & Bilal', 'Pendidikan Anak'],
    registeredDate: '2026-08-21'
  }
];

export const INITIAL_GALLERY: PhotoGalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Suasana Shalat Tarawih & Witir Berjamaah 1447 H',
    category: 'Ramadhan Mubarak',
    date: '2026-03-24',
    imageUrl: 'https://images.unsplash.com/photo-1564769625905-50e93615e769?w=900&auto=format&fit=crop&q=80',
    caption: 'Kekhusyukan 1.000 jamaah memadati ruang utama dan serambi luar Masjid Baitussalam.',
    likes: 142,
    location: 'Ruang Shalat Utama'
  },
  {
    id: 'gal-2',
    title: 'Penyembelihan & Distribusi Hewan Qurban Idul Adha',
    category: 'Idul Adha & Qurban',
    date: '2026-06-17',
    imageUrl: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=900&auto=format&fit=crop&q=80',
    caption: 'Pengelolaan 18 ekor sapi dan 34 ekor kambing dengan standar ASUH dan kemasan ramah lingkungan.',
    likes: 98,
    location: 'Halaman Belakang Baitussalam'
  },
  {
    id: 'gal-3',
    title: 'Kajian Akbar Bersama Ustadz Nasional',
    category: 'Kajian & Tabligh',
    date: '2026-07-28',
    imageUrl: 'https://images.unsplash.com/photo-1519817650390-64a93db51149?w=900&auto=format&fit=crop&q=80',
    caption: 'Antusiasme jamaah ikhwan & akhwat menyimak tausiyah dengan live feed layar videotron.',
    likes: 176,
    location: 'Gedung Utama'
  },
  {
    id: 'gal-4',
    title: 'Santunan Ceria 45 Anak Yatim & Dhuafa Sudipayung',
    category: 'Bakti Sosial & Santunan',
    date: '2026-08-18',
    imageUrl: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=900&auto=format&fit=crop&q=80',
    caption: 'Pemberian paket tas sekolah, perlengkapan belajar, dan santunan tunai oleh jajaran DKM.',
    likes: 215,
    location: 'Aula Serbaguna'
  },
  {
    id: 'gal-5',
    title: 'Santri Cilik TPA Baitussalam Wisuda Tahfidz Juz 30',
    category: 'Tahfidz & TPA',
    date: '2026-05-10',
    imageUrl: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=900&auto=format&fit=crop&q=80',
    caption: '32 wisudawan santri TPA menyelesaikan hafalan juz 30 dengan predikat Mumtaz.',
    likes: 189,
    location: 'Panggung Utama'
  },
  {
    id: 'gal-6',
    title: 'Progres Pemasangan Keramik Tempat Wudhu Baru',
    category: 'Pembangunan & Gotong Royong',
    date: '2026-08-16',
    imageUrl: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=900&auto=format&fit=crop&q=80',
    caption: 'Pekerjaan renovasi tempat wudhu difabel memasuki tahap finishing instalasi pipa dan lantai granit.',
    likes: 84,
    location: 'Sayap Kiri Masjid'
  }
];

export const INITIAL_BROADCASTS: BroadcastNotification[] = [
  {
    id: 'bc-01',
    title: 'Undangan Rapat Pleno DKM & Evaluasi Kas Bulanan',
    message: 'Assalamu\'alaikum Wr. Wb. Seluruh jajaran pengurus DKM Baitussalam diundang menghadiri Rapat Pleno Bulanan pada Sabtu malam Ahad, 22 Agustus 2026 pkl 19.30 WIB di Ruang Rapat Lt. 2. Agenda: Laporan Keuangan, Progres Renovasi Wudhu & Persiapan Maulid.',
    targetGroup: 'Pengurus DKM',
    priority: 'Tinggi',
    channel: 'WhatsApp',
    sentDate: '2026-08-21 09:00',
    sentBy: 'Sekretariat DKM',
    status: 'Terkirim'
  },
  {
    id: 'bc-02',
    title: 'Informasi Shalat Gerhana Bulan & Khotbah Khusuf',
    message: 'Assalamu\'alaikum Wr. Wb. Mengingatkan jamaah sekalian bahwa insya Allah shalat sunnah gerhana (Khusuf) akan dilaksanakan berjamaah pada malam ini pkl 20.30 WIB. Mari perbanyak istighfar, sedekah, dan doa bersama.',
    targetGroup: 'Semua Jamaah',
    priority: 'Tinggi',
    channel: 'WhatsApp',
    sentDate: '2026-08-19 15:30',
    sentBy: 'Bidang Dakwah',
    status: 'Terkirim'
  },
  {
    id: 'bc-03',
    title: 'Pemberitahuan Pengecekan Golongan Darah Jamaah',
    message: 'Bagi jamaah yang memerlukan bantuan donor darah darurat, database bank donor Masjid Baitussalam telah siap melayani pencarian donor golongan A, B, AB, dan O. Hubungi hotline ambulans 24 jam.',
    targetGroup: 'Semua Jamaah',
    priority: 'Normal',
    channel: 'Pengumuman Web',
    sentDate: '2026-08-18 10:00',
    sentBy: 'Bidang Sosial & Medis',
    status: 'Terkirim'
  }
];

export const BROADCAST_TEMPLATES = [
  {
    title: 'Undangan Rapat Koordinasi Pengurus DKM',
    target: 'Pengurus DKM' as const,
    template: `Assalamu'alaikum Warahmatullahi Wabarakatuh.\n\nYth. Bapak/Ibu Pengurus DKM Baitussalam Sudipayung.\n\nDengan ini kami mengundang kehadiran Bapak/Ibu dalam Rapat Koordinasi DKM pada:\n📅 Hari/Tgl: [HARI, TANGGAL]\n⏰ Pukul: 19.30 WIB (Ba'da Isya)\n📍 Tempat: Ruang Rapat DKM Lt. 2\n📋 Agenda:\n1. Laporan Kas & Keuangan Terkini\n2. Evaluasi Program Kerja\n3. Pembahasan Kegiatan PHBI Mendatang\n\nKehadiran tepat waktu sangat kami harapkan demi kelancaran amanah ummat. Jazakumullah khairan katsiran.\n\nWassalamu'alaikum Wr. Wb.\n*Pengurus DKM Baitussalam Sudipayung*`
  },
  {
    title: 'Pengumuman Khotbah Jum\'at & Laporan Kas Tromol',
    target: 'Semua Jamaah' as const,
    template: `Assalamu'alaikum Warahmatullahi Wabarakatuh.\n\n*Jadwal Shalat Jum'at Masjid Baitussalam Sudipayung*\n📅 Tanggal: [TANGGAL JUMAT]\n⏰ Waktu: 11.45 WIB\n🎙️ Khatib: [NAMA KHATIB]\n🕋 Imam: [NAMA IMAM]\n📖 Tema: [TEMA KHOTBAH]\n\n📊 *Laporan Kas Tromol Pekan Lalu*: Rp [JUMLAH]\n💰 *Saldo Kas Utama Terbuka*: Rp [SALDO]\n\nMari hadir lebih awal, menjaga adab shalat Jum'at, dan mengisi shaf terdepan. Salurkan infaq terbaik melalui kotak tromol atau QRIS resmi.\n\nWassalamu'alaikum Wr. Wb.`
  },
  {
    title: 'Panggilan Gotong Royong & Kerja Bakti',
    target: 'Semua Jamaah' as const,
    template: `Assalamu'alaikum Warahmatullahi Wabarakatuh.\n\n*Panggilan Gotong Royong Kebersihan Masjid Baitussalam*\n\nMari bersama memakmurkan dan merawat rumah Allah pada:\n📅 Hari/Tgl: Ahad, [TANGGAL]\n⏰ Pukul: 06.30 WIB - Selesai\n📍 Lokasi: Area Masjid Baitussalam Sudipayung\n🧹 Kegiatan: Pengecatan, pembersihan saluran, dan perapihan taman\n☕ Disediakan sarapan pagi dan kopi bersama\n\n_"Barangsiapa membangun atau merawat masjid karena Allah, Allah akan bangunkan rumah baginya di surga."_\n\nWassalamu'alaikum Wr. Wb.`
  },
  {
    title: 'Pemberitahuan Berita Duka & Shalat Jenazah',
    target: 'Semua Jamaah' as const,
    template: `Inna lillahi wa inna ilaihi raji'un.\n\nTelah berpulang ke Rahmatullah saudara/warga kita:\n👤 Almarhum/Almarhumah: [NAMA ALMARHUM]\n🏠 Alamat: [ALAMAT / RT RW]\n⏰ Waktu Wafat: [WAKTU]\n\nInsya Allah shalat jenazah akan diselenggarakan di Masjid Baitussalam Ba'da [WAKTU SHALAT] dan dimakamkan di TPU [NAMA TPU].\n\nSemoga Allah ampuni segala dosanya, lipat gandakan amal sholehnya, dan keluarga yang ditinggalkan diberikan ketabahan. Aamiin ya Rabbal 'Alamin.`
  },
  {
    title: 'Laporan Keuangan Transparan Mingguan',
    target: 'Semua Jamaah' as const,
    template: `Assalamu'alaikum Warahmatullahi Wabarakatuh.\n\n*Laporan Keuangan Transparan Masjid Baitussalam Sudipayung*\nPeriode: [PERIODE]\n\n🟢 Total Pemasukan: Rp [TOTAL_MASUK]\n🔴 Total Pengeluaran: Rp [TOTAL_KELUAR]\n💎 Saldo Kas Aktif: Rp [SALDO_AKHIR]\n\nRincian transaksi dapat diakses secara transparan di website resmi kami: [URL_WEBSITE]\n\nJazakumullahu khairan kepada seluruh muzakki, donatur, dan wakif. Semoga Allah berkahi harta dan keluarga panjenengan sekalian.`
  }
];
