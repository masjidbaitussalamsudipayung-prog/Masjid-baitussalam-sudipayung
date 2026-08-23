export type PrayerKey = 'imsak' | 'subuh' | 'terbit' | 'dhuha' | 'dhuhr' | 'ashar' | 'maghrib' | 'isya';

export interface PrayerTimes {
  date: string; // YYYY-MM-DD
  hijri: string;
  imsak: string;
  subuh: string;
  terbit: string;
  dhuha: string;
  dhuhr: string;
  ashar: string;
  maghrib: string;
  isya: string;
}

export interface FridaySchedule {
  date: string;
  khatib: string;
  imam: string;
  muadzin: string;
  bilal: string;
  theme: string;
  time: string;
}

export interface EventItem {
  id: string;
  title: string;
  category: 'Kajian Rutin' | 'Kajian Akbar' | 'PHBI' | 'Bakti Sosial' | 'Remaja Masjid' | 'Tahsin / Tahfidz';
  speaker: string;
  speakerTitle?: string;
  date: string;
  time: string;
  location: string;
  description: string;
  targetAudience: 'Umum' | 'Ikhwan' | 'Akhwat' | 'Anak-anak' | 'Remaja';
  quota?: number;
  registeredCount: number;
  isOnlineStreaming?: boolean;
  streamUrl?: string;
  flyerUrl?: string;
  rsvpList?: Array<{ name: string; phone: string; count: number; timestamp: string }>;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  category: 'Penting' | 'Informasi' | 'Berita Duka' | 'Laporan' | 'Kegiatan';
  date: string;
  isPinned: boolean;
  author: string;
  actionUrl?: string;
  actionText?: string;
}

export interface DonationCampaign {
  id: string;
  title: string;
  category: 'Pembangunan' | 'Operasional' | 'Sosial & Yatim' | 'Zakat' | 'Pendidikan & Tahfidz' | 'Ambulance';
  targetAmount: number;
  collectedAmount: number;
  donorCount: number;
  description: string;
  imageUrl: string;
  isUrgent?: boolean;
  active: boolean;
  bankAccounts: Array<{ bankName: string; accountNumber: string; accountHolder: string; logo?: string }>;
}

export interface DonationTransaction {
  id: string;
  campaignId: string;
  campaignTitle: string;
  donorName: string;
  isAnonymous: boolean;
  phone: string;
  email?: string;
  amount: number;
  paymentMethod: 'QRIS' | 'BSI Transfer' | 'BCA Transfer' | 'Mandiri Transfer' | 'Tunai / Kotak Infaq' | 'E-Wallet';
  date: string;
  time: string;
  status: 'verified' | 'pending';
  doaOrMessage?: string;
  invoiceNumber: string;
}

export interface FinancialRecord {
  id: string;
  date: string;
  type: 'pemasukan' | 'pengeluaran';
  fundCategory: 'Kas Utama (Operasional)' | 'Kas Pembangunan' | 'Kas Zakat & Yatim' | 'Kas Ramadhan' | 'Kas Ambulance';
  category: string; // e.g. 'Infaq Tromol Jumat', 'Listrik & Air PLN', 'Honorarium Penceramah', 'Bahan Bangunan', 'Santunan'
  amount: number;
  description: string;
  recordedBy: string;
  receiptNumber?: string;
  proofUrl?: string;
}

export interface JamaahMember {
  id: string;
  nkj: string; // Nomor Kartu Jamaah (e.g. MB-2026-0042)
  fullName: string;
  nik?: string;
  phone: string;
  email?: string;
  gender: 'Laki-laki' | 'Perempuan';
  dateOfBirth?: string;
  bloodType: 'A' | 'B' | 'AB' | 'O' | 'Belum Tahu';
  address: string;
  rt: string;
  rw: string;
  occupation: string;
  status: 'active' | 'pending_verification';
  communityRole: 'Jamaah Tetap' | 'Pengurus DKM' | 'Remaja Masjid (RISMA)' | 'Ibu-ibu Pengajian' | 'Marbot / Petugas' | 'Mustahiq';
  volunteeringInterests: string[]; // e.g. ['Pengurus Jenazah', 'Dokumentasi & IT', 'Kebersihan', 'Keamanan', 'Pendidikan Anak']
  emergencyContactName?: string;
  emergencyContactPhone?: string;
  registeredDate: string;
}

export interface PhotoGalleryItem {
  id: string;
  title: string;
  category: 'Kajian & Tabligh' | 'Idul Adha & Qurban' | 'Bakti Sosial & Santunan' | 'Pembangunan & Gotong Royong' | 'Tahfidz & TPA' | 'Ramadhan Mubarak';
  date: string;
  imageUrl: string;
  caption: string;
  likes: number;
  location: string;
}

export interface BroadcastNotification {
  id: string;
  title: string;
  message: string;
  targetGroup: 'Semua Jamaah' | 'Pengurus DKM' | 'Remaja Masjid' | 'Relawan / Volunteer' | 'Ibu-ibu Pengajian';
  priority: 'Tinggi' | 'Normal' | 'Info';
  channel: 'WhatsApp' | 'Pengumuman Web' | 'SMS';
  sentDate: string;
  sentBy: string;
  status: 'Terkirim' | 'Draf';
}

export interface DKMStaff {
  id: string;
  name: string;
  title: string;
  roleType: 'Ketua' | 'Wakil' | 'Sekretaris' | 'Bendahara' | 'Seksi Dakwah' | 'Seksi Pembangunan' | 'Seksi Sosial' | 'Marbot';
  phone: string;
  imageUrl: string;
  term: string;
}

export interface MosqueBankAccount {
  id: string;
  bankName: string;
  accountNumber: string;
  accountHolder: string;
  category: 'Kas Utama' | 'Pembangunan' | 'Zakat & Yatim' | 'Operasional' | 'Ambulance';
  qrImageUrl?: string;
}

export interface MosqueQris {
  merchantName: string;
  nmid: string;
  imageUrl: string;
  description: string;
}

export interface MosquePrayerSettings {
  timezone: number; // e.g. 7 for WIB
  ihtiyatMinutes: number; // e.g. 2 minutes
  fajrAngle: number; // e.g. 20 (Kemenag)
  ishaAngle: number; // e.g. 18 (Kemenag)
  locationLabel?: string;
}

export interface MosqueCustomLink {
  id: string;
  label: string;
  href: string;
  category: 'Ibadah & Majelis' | 'Keuangan & Donasi' | 'Jamaah & Lembaga' | 'Lainnya';
  description?: string;
  isExternal?: boolean;
}

export interface MosqueProfile {
  name: string;
  tagline: string;
  subTitle: string;
  logoUrl?: string;
  address: string;
  rtRw: string;
  kelurahan: string;
  kecamatan: string;
  kota: string;
  kodePos: string;
  email: string;
  whatsapp: string;
  youtubeUrl: string;
  instagramUrl: string;
  coordinates: { lat: number; lng: number };
  facilities: string[];
  capacity: number;
  establishedYear: number;
  bankAccounts?: MosqueBankAccount[];
  qris?: MosqueQris;
  prayerSettings?: MosquePrayerSettings;
  customLinks?: MosqueCustomLink[];
}
