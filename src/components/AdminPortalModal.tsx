import React, { useState, useEffect } from 'react';
import {
  X,
  ShieldCheck,
  Lock,
  LogOut,
  PlusCircle,
  Users,
  DollarSign,
  Calendar,
  Send,
  Database,
  CheckCircle,
  AlertTriangle,
  Download,
  RefreshCw,
  Edit2,
  Trash2,
  Phone,
  Eye,
  EyeOff,
  UserCheck,
  Sparkles,
  Key,
  Heart,
  ImageIcon,
  Building,
  Bell,
  Save,
  Clock,
  Layers,
  Menu,
  ChevronRight,
  Search,
  Check,
  ExternalLink,
  ArrowLeft,
  Info
} from 'lucide-react';
import { useMosque } from '../context/MosqueContext';
import {
  FinancialRecord,
  EventItem,
  FridaySchedule,
  JamaahMember,
  DKMStaff,
  DonationCampaign,
  PhotoGalleryItem,
  Announcement
} from '../types';
import { formatRupiah } from '../utils/formatters';

export type AdminTabType =
  | 'finance'
  | 'donasi'
  | 'pengurus'
  | 'jamaah'
  | 'events'
  | 'friday'
  | 'gallery'
  | 'announcements'
  | 'profile'
  | 'menus'
  | 'backup';

interface AdminPortalModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: AdminTabType;
}

export const AdminPortalModal: React.FC<AdminPortalModalProps> = ({ isOpen, onClose, initialTab }) => {
  const {
    isAdminLoggedIn,
    adminRole,
    loginAdmin,
    logoutAdmin,
    profile,
    updateProfile,
    financialRecords,
    addFinancialRecord,
    deleteFinancialRecord,
    currentBalance,
    totalIncome,
    totalExpense,
    campaigns,
    addCampaign,
    updateCampaign,
    deleteCampaign,
    jamaahMembers,
    registerJamaah,
    updateJamaahRole,
    deleteJamaah,
    events,
    addEvent,
    updateEvent,
    deleteEvent,
    fridaySchedules,
    updateFridaySchedule,
    announcements,
    addAnnouncement,
    deleteAnnouncement,
    gallery,
    addGalleryPhoto,
    deleteGalleryPhoto,
    dkmStaff,
    addDkmStaff,
    updateDkmStaff,
    deleteDkmStaff,
    resetToDefaultData,
    exportDatabaseJSON,
  } = useMosque();

  // Mobile sidebar drawer state
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  // Login State
  const [pinInput, setPinInput] = useState('');
  const [showPin, setShowPin] = useState(false);
  const [selectedRole, setSelectedRole] = useState<'Ketua DKM' | 'Bendahara' | 'Sekretaris' | 'Staff IT'>('Ketua DKM');
  const [loginError, setLoginError] = useState('');

  // Active Admin Tab
  const [activeTab, setActiveTab] = useState<AdminTabType>('pengurus');

  useEffect(() => {
    if (initialTab && isOpen) {
      setActiveTab(initialTab);
    }
  }, [initialTab, isOpen]);

  // Success Feedback Message
  const [feedbackMsg, setFeedbackMsg] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  const showToast = (text: string, type: 'success' | 'error' = 'success') => {
    setFeedbackMsg({ text, type });
    setTimeout(() => setFeedbackMsg(null), 3500);
  };

  // Form States: Profile & Logo
  const [profName, setProfName] = useState(profile.name);
  const [profTagline, setProfTagline] = useState(profile.tagline);
  const [profLogoUrl, setProfLogoUrl] = useState(profile.logoUrl || '');
  const [profAddress, setProfAddress] = useState(profile.address);
  const [profKelurahan, setProfKelurahan] = useState(profile.kelurahan || 'Sudipayung');
  const [profKecamatan, setProfKecamatan] = useState(profile.kecamatan || 'Kec. Ngampel');
  const [profKota, setProfKota] = useState(profile.kota || 'Kabupaten Kendal, Jawa Tengah');
  const [profKodePos, setProfKodePos] = useState(profile.kodePos || '51357');
  const [profPhone, setProfPhone] = useState(profile.phone);
  const [profEmail, setProfEmail] = useState(profile.email);
  const [profCapacity, setProfCapacity] = useState(profile.capacity);
  const [profEstablished, setProfEstablished] = useState(profile.establishedYear);
  const [profLat, setProfLat] = useState<number>(profile.coordinates?.lat ?? -6.9585);
  const [profLng, setProfLng] = useState<number>(profile.coordinates?.lng ?? 110.2052);
  const [profTimezone, setProfTimezone] = useState<number>(profile.prayerSettings?.timezone ?? 7);
  const [profIhtiyat, setProfIhtiyat] = useState<number>(profile.prayerSettings?.ihtiyatMinutes ?? 2);
  const [profQrisNmid, setProfQrisNmid] = useState(profile.qris?.nmid || 'ID1020038891044');
  const [profQrisMerchant, setProfQrisMerchant] = useState(profile.qris?.merchantName || 'MASJID BAITUSSALAM');
  const [profBankAccounts, setProfBankAccounts] = useState(
    profile.bankAccounts || [
      { id: 'acc-1', bankName: 'Bank Syariah Indonesia (BSI)', accountNumber: '7145009988', accountHolder: 'Masjid Baitussalam Sudipayung', category: 'Kas Utama' as const },
      { id: 'acc-2', bankName: 'Bank Central Asia (BCA)', accountNumber: '2468135790', accountHolder: 'DKM Baitussalam Sudipayung', category: 'Pembangunan' as const },
      { id: 'acc-3', bankName: 'Bank Mandiri', accountNumber: '1370098765432', accountHolder: 'Masjid Baitussalam Sudipayung', category: 'Zakat & Yatim' as const },
      { id: 'acc-4', bankName: 'Bank Rakyat Indonesia (BRI)', accountNumber: '0123-01-004455-50-8', accountHolder: 'Masjid Baitussalam', category: 'Ambulance' as const }
    ]
  );
  
  // Custom Navigation Links / Menu Management
  const [customLinks, setCustomLinks] = useState(profile.customLinks || [
    { id: 'link-1', label: 'TPA / TPQ Baitussalam', href: '#kegiatan-kajian', category: 'Ibadah & Majelis' as const, description: 'Pendidikan Al-Qur\'an santri usia dini' },
    { id: 'link-2', label: 'Layanan Ambulans Jenazah', href: '#donasi-infaq', category: 'Keuangan & Donasi' as const, description: 'Layanan darurat gratis untuk warga' },
    { id: 'link-3', label: 'Struktur Remaja Masjid (RISMA)', href: '#pengurus-dkm', category: 'Jamaah & Lembaga' as const, description: 'Organisasi kepemudaan & syiar digital' }
  ]);
  const [newLinkLabel, setNewLinkLabel] = useState('');
  const [newLinkHref, setNewLinkHref] = useState('');
  const [newLinkCategory, setNewLinkCategory] = useState<'Ibadah & Majelis' | 'Keuangan & Donasi' | 'Jamaah & Lembaga' | 'Lainnya'>('Ibadah & Majelis');
  const [newLinkDesc, setNewLinkDesc] = useState('');

  // Form States: Finance
  const [finType, setFinType] = useState<'pemasukan' | 'pengeluaran'>('pemasukan');
  const [finCategory, setFinCategory] = useState<string>('Infaq Shalat Jumat');
  const [finAmount, setFinAmount] = useState<number>(500000);
  const [finDesc, setFinDesc] = useState('');
  const [finAccount, setFinAccount] = useState<FinancialRecord['fundCategory']>('Kas Utama (Operasional)');

  // Form States: Donation Campaign
  const [campTitle, setCampTitle] = useState('');
  const [campTarget, setCampTarget] = useState<number>(10000000);
  const [campCategory, setCampCategory] = useState<DonationCampaign['category']>('Pembangunan & Renovasi');
  const [campDeadline, setCampDeadline] = useState('2026-12-31');
  const [campDesc, setCampDesc] = useState('');
  const [campImage, setCampImage] = useState('https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&auto=format&fit=crop&q=80');

  // Form States: Event
  const [evtTitle, setEvtTitle] = useState('');
  const [evtSpeaker, setEvtSpeaker] = useState('');
  const [evtDate, setEvtDate] = useState('');
  const [evtTime, setEvtTime] = useState('19:30 WIB');
  const [evtLocation, setEvtLocation] = useState('Ruang Utama Masjid Baitussalam');
  const [evtCategory, setEvtCategory] = useState<EventItem['category']>('Kajian Rutin');
  const [evtQuota, setEvtQuota] = useState<number>(100);
  const [evtDesc, setEvtDesc] = useState('');

  // Form States: DKM Staff (Add & Edit Support)
  const [editingStaffId, setEditingStaffId] = useState<string | null>(null);
  const [staffName, setStaffName] = useState('');
  const [staffTitle, setStaffTitle] = useState('');
  const [staffRoleType, setStaffRoleType] = useState<DKMStaff['roleType']>('Seksi Dakwah');
  const [staffPhone, setStaffPhone] = useState('+628');
  const [staffImageUrl, setStaffImageUrl] = useState('https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80');
  const [staffTerm, setStaffTerm] = useState('2024 - 2029');
  const [staffSearchQuery, setStaffSearchQuery] = useState('');

  // Form States: Gallery Photo
  const [galTitle, setGalTitle] = useState('');
  const [galCategory, setGalCategory] = useState<PhotoGalleryItem['category']>('Kajian');
  const [galDate, setGalDate] = useState(new Date().toISOString().split('T')[0]);
  const [galUrl, setGalUrl] = useState('https://images.unsplash.com/photo-1564769625905-50e93615e769?w=800&auto=format&fit=crop&q=80');
  const [galDesc, setGalDesc] = useState('');

  // Form States: Announcement
  const [annTitle, setAnnTitle] = useState('');
  const [annCategory, setAnnCategory] = useState<Announcement['category']>('Kegiatan');
  const [annContent, setAnnContent] = useState('');
  const [annImportant, setAnnImportant] = useState(false);

  if (!isOpen) return null;

  // Handlers
  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = loginAdmin(pinInput.trim(), selectedRole);
    if (res.success) {
      setLoginError('');
      setPinInput('');
      showToast(`Berhasil masuk sebagai ${res.role || selectedRole}`);
    } else {
      setLoginError(res.error || 'PIN Keamanan tidak sesuai. Gunakan PIN standar: 123456');
    }
  };

  const handleQuickFillPin = (pin: string, role: typeof selectedRole) => {
    setPinInput(pin);
    setSelectedRole(role);
    setLoginError('');
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      name: profName.trim(),
      tagline: profTagline.trim(),
      logoUrl: profLogoUrl.trim() || undefined,
      address: profAddress.trim(),
      kelurahan: profKelurahan.trim(),
      kecamatan: profKecamatan.trim(),
      kota: profKota.trim(),
      kodePos: profKodePos.trim(),
      phone: profPhone.trim(),
      email: profEmail.trim(),
      capacity: Number(profCapacity),
      establishedYear: Number(profEstablished),
      coordinates: {
        lat: Number(profLat),
        lng: Number(profLng),
      },
      prayerSettings: {
        timezone: Number(profTimezone),
        ihtiyatMinutes: Number(profIhtiyat),
        fajrAngle: 20.0,
        ishaAngle: 18.0,
        locationLabel: `${profName.trim()} (${profKelurahan.trim()})`,
      },
      qris: {
        merchantName: profQrisMerchant.trim(),
        nmid: profQrisNmid.trim(),
        imageUrl: profile.qris?.imageUrl || 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=600&auto=format&fit=crop&q=80',
        description: 'Mendukung semua pembayaran e-wallet & M-Banking.',
      },
      bankAccounts: profBankAccounts,
      customLinks: customLinks,
    });
    showToast('Profil masjid, logo, navigasi & data rekening berhasil diperbarui!');
  };

  const handleAddCustomLink = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLinkLabel.trim() || !newLinkHref.trim()) return;

    const newLink = {
      id: `link-${Date.now()}`,
      label: newLinkLabel.trim(),
      href: newLinkHref.trim(),
      category: newLinkCategory,
      description: newLinkDesc.trim() || undefined,
    };

    const updated = [...customLinks, newLink];
    setCustomLinks(updated);
    updateProfile({ customLinks: updated });
    setNewLinkLabel('');
    setNewLinkHref('');
    setNewLinkDesc('');
    showToast(`Menu navigasi "${newLink.label}" berhasil ditambahkan!`);
  };

  const handleDeleteCustomLink = (id: string) => {
    const updated = customLinks.filter(l => l.id !== id);
    setCustomLinks(updated);
    updateProfile({ customLinks: updated });
    showToast('Menu tautan berhasil dihapus.');
  };

  const handleAddFinancial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!finAmount || !finDesc.trim()) return;

    addFinancialRecord({
      date: new Date().toISOString().split('T')[0],
      type: finType,
      fundCategory: finAccount,
      category: finCategory,
      amount: Number(finAmount),
      description: finDesc.trim(),
      recordedBy: `${adminRole || selectedRole} Baitussalam`,
    });

    setFinDesc('');
    showToast('Transaksi kas berhasil dicatat dan saldo otomatis dihitung!');
  };

  const handleAddCampaign = (e: React.FormEvent) => {
    e.preventDefault();
    if (!campTitle.trim() || !campTarget) return;

    addCampaign({
      title: campTitle.trim(),
      targetAmount: Number(campTarget),
      category: campCategory,
      deadline: campDeadline,
      description: campDesc.trim(),
      imageUrl: campImage.trim(),
      isUrgent: false,
    });

    setCampTitle('');
    setCampDesc('');
    showToast('Program donasi baru berhasil disimpan dan ditampilkan ke jamaah!');
  };

  const handleAddEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!evtTitle.trim() || !evtSpeaker.trim() || !evtDate.trim()) return;

    addEvent({
      title: evtTitle.trim(),
      speaker: evtSpeaker.trim(),
      date: evtDate,
      time: evtTime,
      location: evtLocation,
      category: evtCategory,
      quota: Number(evtQuota),
      description: evtDesc.trim(),
      targetAudience: 'Umum',
      isOnlineStreaming: true,
    });

    setEvtTitle('');
    setEvtSpeaker('');
    setEvtDesc('');
    showToast('Agenda kegiatan baru berhasil disimpan dan dipublikasikan!');
  };

  // DKM Staff Management (Add & Edit)
  const handleStartEditStaff = (staff: DKMStaff) => {
    setEditingStaffId(staff.id);
    setStaffName(staff.name);
    setStaffTitle(staff.title);
    setStaffRoleType(staff.roleType);
    setStaffPhone(staff.phone);
    setStaffImageUrl(staff.imageUrl);
    setStaffTerm(staff.term);
    
    // Scroll form into view if needed
    const formElement = document.getElementById('form-pengurus-dkm');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleCancelEditStaff = () => {
    setEditingStaffId(null);
    setStaffName('');
    setStaffTitle('');
    setStaffPhone('+628');
    setStaffImageUrl('https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80');
    setStaffTerm('2024 - 2029');
  };

  const handleSaveStaffForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!staffName.trim() || !staffTitle.trim()) return;

    const img =
      staffImageUrl.trim() ||
      `https://ui-avatars.com/api/?name=${encodeURIComponent(staffName)}&background=059669&color=fff`;

    if (editingStaffId) {
      // Update existing staff
      updateDkmStaff(editingStaffId, {
        name: staffName.trim(),
        title: staffTitle.trim(),
        roleType: staffRoleType,
        phone: staffPhone.trim(),
        imageUrl: img,
        term: staffTerm.trim(),
      });
      showToast(`Data pengurus "${staffName}" berhasil diperbarui!`);
      handleCancelEditStaff();
    } else {
      // Add new staff
      addDkmStaff({
        name: staffName.trim(),
        title: staffTitle.trim(),
        roleType: staffRoleType,
        phone: staffPhone.trim(),
        imageUrl: img,
        term: staffTerm.trim(),
      });
      showToast(`Anggota pengurus "${staffName}" berhasil ditambahkan!`);
      handleCancelEditStaff();
    }
  };

  const handleAddGallery = (e: React.FormEvent) => {
    e.preventDefault();
    if (!galTitle.trim() || !galUrl.trim()) return;

    addGalleryPhoto({
      title: galTitle.trim(),
      category: galCategory,
      date: galDate,
      imageUrl: galUrl.trim(),
      description: galDesc.trim(),
    });

    setGalTitle('');
    setGalDesc('');
    showToast('Foto dokumentasi baru berhasil disimpan ke galeri publik!');
  };

  const handleAddAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!annTitle.trim() || !annContent.trim()) return;

    addAnnouncement({
      title: annTitle.trim(),
      category: annCategory,
      content: annContent.trim(),
      isImportant: annImportant,
    });

    setAnnTitle('');
    setAnnContent('');
    showToast('Pengumuman resmi masjid berhasil diterbitkan!');
  };

  const handleExportDataJSON = () => {
    const jsonStr = exportDatabaseJSON();
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `backup-data-baitussalam-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    showToast('File backup lengkap JSON berhasil diunduh.');
  };

  // Nav menu items definition
  const menuSections = [
    {
      title: 'Organisasi & Kepengurusan',
      items: [
        { id: 'pengurus' as const, label: 'Pengurus DKM', count: dkmStaff.length, icon: UserCheck, desc: 'Edit & Atur Anggota DKM' },
        { id: 'jamaah' as const, label: 'Data Jamaah', count: jamaahMembers.length, icon: Users, desc: 'Daftar & Peran Jamaah' },
      ]
    },
    {
      title: 'Keuangan & Infaq',
      items: [
        { id: 'finance' as const, label: 'Kas & Keuangan', badge: formatRupiah(currentBalance), icon: DollarSign, desc: 'Buku Kas & Transaksi' },
        { id: 'donasi' as const, label: 'Program Donasi', count: campaigns.length, icon: Heart, desc: 'Infaq & Wakaf Digital' },
      ]
    },
    {
      title: 'Syiar & Kegiatan',
      items: [
        { id: 'events' as const, label: 'Agenda Kajian', count: events.length, icon: Calendar, desc: 'Majelis & Tabligh Akbar' },
        { id: 'friday' as const, label: 'Jadwal Khotbah', icon: Clock, desc: 'Petugas Shalat Jumat' },
        { id: 'gallery' as const, label: 'Galeri Foto', count: gallery.length, icon: ImageIcon, desc: 'Dokumentasi Masjid' },
        { id: 'announcements' as const, label: 'Pengumuman', count: announcements.length, icon: Bell, desc: 'Maklumat & Siaran' },
      ]
    },
    {
      title: 'Konfigurasi Sistem',
      items: [
        { id: 'profile' as const, label: 'Profil & Logo', icon: Building, desc: 'Logo, Nama & Kontak' },
        { id: 'menus' as const, label: 'Menu & Navigasi', count: customLinks.length, icon: Menu, desc: 'Kelola Sub-Menu Web' },
        { id: 'backup' as const, label: 'Cadangan & Reset', icon: Database, desc: 'Export Data JSON' },
      ]
    }
  ];

  // Filtered staff for search
  const filteredStaff = dkmStaff.filter(
    (s) =>
      s.name.toLowerCase().includes(staffSearchQuery.toLowerCase()) ||
      s.title.toLowerCase().includes(staffSearchQuery.toLowerCase()) ||
      s.roleType.toLowerCase().includes(staffSearchQuery.toLowerCase()) ||
      s.phone.includes(staffSearchQuery)
  );

  return (
    <div className="fixed inset-0 z-50 bg-[#0F172A]/90 backdrop-blur-xs flex flex-col h-screen w-screen overflow-hidden animate-in fade-in duration-200">
      
      {/* NOT LOGGED IN: FULLSCREEN LOGIN VIEW */}
      {!isAdminLoggedIn ? (
        <div className="flex-1 flex items-center justify-center p-4 bg-slate-900 text-slate-100 overflow-y-auto">
          <div className="bg-slate-800/90 border border-slate-700 rounded-3xl w-full max-w-lg p-6 sm:p-10 shadow-2xl space-y-6 relative">
            <button
              onClick={onClose}
              className="absolute top-5 right-5 p-2 rounded-full bg-slate-700 hover:bg-slate-600 text-slate-300 hover:text-white transition cursor-pointer"
              title="Kembali ke Website"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center space-y-3">
              <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 text-[#34D399] border border-emerald-500/30 flex items-center justify-center mx-auto shadow-inner">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <div>
                <h3 className="font-extrabold text-2xl text-white tracking-tight">Dashboard Admin & Pengurus</h3>
                <p className="text-xs text-slate-400 mt-1">
                  Masjid Baitussalam Sudipayung — Akses Penuh Edit, Simpan, & Hapus Data
                </p>
              </div>
            </div>

            <form onSubmit={handleLoginSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-300 uppercase tracking-wider mb-2">
                  Jabatan / Otoritas Masuk
                </label>
                <select
                  value={selectedRole}
                  onChange={(e) => setSelectedRole(e.target.value as any)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-xs font-bold text-white focus:ring-2 focus:ring-emerald-500 focus:outline-hidden cursor-pointer"
                >
                  <option value="Ketua DKM">Ketua DKM (Akses Seluruh Modul Organisasi & Kas)</option>
                  <option value="Bendahara">Bendahara (Manajemen Kas, Donasi & Laporan)</option>
                  <option value="Sekretaris">Sekretaris (Data Pengurus, Jamaah & Profil)</option>
                  <option value="Staff IT">Staff IT / Seksi Dakwah (Jadwal Khotbah & Agenda)</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-300 uppercase tracking-wider mb-2">
                  PIN Keamanan (6 Digit)
                </label>
                <div className="relative">
                  <input
                    type={showPin ? 'text' : 'password'}
                    required
                    placeholder="Masukkan PIN keamanan..."
                    value={pinInput}
                    onChange={(e) => setPinInput(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl pl-4 pr-12 py-3 text-base font-mono tracking-widest text-white focus:ring-2 focus:ring-emerald-500 focus:outline-hidden font-bold"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPin(!showPin)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white p-1 cursor-pointer"
                  >
                    {showPin ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {loginError && (
                <div className="p-3.5 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs font-semibold flex items-center space-x-2 animate-in fade-in">
                  <AlertTriangle className="w-4 h-4 shrink-0 text-rose-400" />
                  <span>{loginError}</span>
                </div>
              )}

              {/* Quick Fill Box */}
              <div className="p-4 bg-slate-900/80 rounded-2xl border border-slate-700/80 text-[11px] text-amber-300/90 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-bold flex items-center space-x-1.5 text-amber-200">
                    <Key className="w-4 h-4 text-amber-400" />
                    <span>PIN Standar Resmi:</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => handleQuickFillPin('123456', selectedRole)}
                    className="px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30 font-mono font-bold text-xs transition cursor-pointer"
                  >
                    Isi Otomatis: 123456
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  <button
                    type="button"
                    onClick={() => handleQuickFillPin('123456', 'Ketua DKM')}
                    className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 text-[11px] transition cursor-pointer"
                  >
                    Ketua (123456)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleQuickFillPin('2233', 'Bendahara')}
                    className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 text-[11px] transition cursor-pointer"
                  >
                    Bendahara (2233)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleQuickFillPin('3344', 'Sekretaris')}
                    className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 text-[11px] transition cursor-pointer"
                  >
                    Sekretaris (3344)
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-[#059669] hover:bg-[#047857] text-white font-extrabold text-sm rounded-xl shadow-lg transition active:scale-98 cursor-pointer flex items-center justify-center space-x-2"
              >
                <ShieldCheck className="w-5 h-5" />
                <span>Buka Dashboard Penuh Admin</span>
              </button>
            </form>
          </div>
        </div>
      ) : (
        /* LOGGED IN: FULLSCREEN FULL-VIEW LAYOUT WITH LEFT SIDEBAR */
        <div className="flex-1 flex flex-col md:flex-row h-full w-full overflow-hidden bg-slate-900 text-slate-100">
          
          {/* ========================================================= */}
          {/* LEFT SIDEBAR NAVIGATION (DESKTOP & MOBILE DRAWER) */}
          {/* ========================================================= */}
          
          {/* Mobile Overlay */}
          {isMobileSidebarOpen && (
            <div
              onClick={() => setIsMobileSidebarOpen(false)}
              className="fixed inset-0 z-40 bg-black/60 md:hidden"
            />
          )}

          <aside
            className={`fixed md:static inset-y-0 left-0 z-40 w-72 lg:w-80 bg-slate-950 border-r border-slate-800 flex flex-col justify-between shrink-0 transition-transform duration-200 ease-in-out ${
              isMobileSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
            }`}
          >
            {/* Top Brand */}
            <div className="p-4 lg:p-5 border-b border-slate-800/80 flex items-center justify-between shrink-0">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 text-white flex items-center justify-center shadow-md font-bold shrink-0">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div className="min-w-0">
                  <h2 className="font-extrabold text-sm text-white truncate">DKM Baitussalam</h2>
                  <p className="text-[11px] text-emerald-400 font-medium flex items-center space-x-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse inline-block" />
                    <span>Dashboard CMS Pengurus</span>
                  </p>
                </div>
              </div>

              <button
                onClick={() => setIsMobileSidebarOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white md:hidden"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Admin Role Status Card */}
            <div className="px-4 py-3 bg-slate-900/90 border-b border-slate-800/80 shrink-0">
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center space-x-2">
                  <div className="w-7 h-7 rounded-lg bg-emerald-600/30 text-emerald-300 border border-emerald-500/30 flex items-center justify-center font-bold text-xs">
                    {adminRole?.charAt(0) || 'A'}
                  </div>
                  <div>
                    <div className="font-bold text-white text-xs">{adminRole || 'Pengurus DKM'}</div>
                    <div className="text-[10px] text-slate-400">Hak Akses: Penuh (Edit/Hapus)</div>
                  </div>
                </div>

                <button
                  onClick={() => logoutAdmin()}
                  title="Keluar Sesi Admin"
                  className="px-2 py-1 rounded-md bg-rose-500/20 hover:bg-rose-500/40 text-rose-300 border border-rose-500/30 text-[10px] font-bold transition cursor-pointer"
                >
                  Keluar
                </button>
              </div>
            </div>

            {/* Navigation Menus (Grouped) */}
            <div className="flex-1 overflow-y-auto px-3 py-4 space-y-5 scrollbar-thin">
              {menuSections.map((sec, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="px-3 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                    {sec.title}
                  </div>
                  <div className="space-y-0.5 pt-1">
                    {sec.items.map((item) => {
                      const Icon = item.icon;
                      const isActive = activeTab === item.id;
                      return (
                        <button
                          key={item.id}
                          onClick={() => {
                            setActiveTab(item.id);
                            setIsMobileSidebarOpen(false);
                          }}
                          className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition cursor-pointer group ${
                            isActive
                              ? 'bg-emerald-600 text-white shadow-md font-bold'
                              : 'text-slate-300 hover:bg-slate-900 hover:text-white'
                          }`}
                        >
                          <div className="flex items-center space-x-2.5 min-w-0">
                            <Icon
                              className={`w-4 h-4 shrink-0 ${
                                isActive ? 'text-white' : 'text-slate-400 group-hover:text-emerald-400'
                              }`}
                            />
                            <div className="truncate text-left">
                              <div>{item.label}</div>
                            </div>
                          </div>

                          {item.badge ? (
                            <span
                              className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full ${
                                isActive
                                  ? 'bg-emerald-800/80 text-emerald-100'
                                  : 'bg-slate-800 text-emerald-400 border border-slate-700'
                              }`}
                            >
                              {item.badge}
                            </span>
                          ) : typeof item.count === 'number' ? (
                            <span
                              className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                isActive
                                  ? 'bg-emerald-800 text-white'
                                  : 'bg-slate-800 text-slate-400 group-hover:text-slate-200'
                              }`}
                            >
                              {item.count}
                            </span>
                          ) : null}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom Footer Action */}
            <div className="p-3 border-t border-slate-800/80 bg-slate-950 shrink-0 space-y-2">
              <button
                onClick={onClose}
                className="w-full py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white text-xs font-bold flex items-center justify-center space-x-2 transition border border-slate-700 cursor-pointer shadow-xs"
              >
                <ArrowLeft className="w-4 h-4 text-emerald-400" />
                <span>Tutup Dashboard & Lihat Web</span>
              </button>
              <div className="text-center text-[10px] text-slate-400">
                Masjid Baitussalam • Sistem CMS v2.5
              </div>
            </div>
          </aside>

          {/* ========================================================= */}
          {/* RIGHT MAIN CONTENT AREA */}
          {/* ========================================================= */}
          <main className="flex-1 flex flex-col h-full overflow-hidden bg-slate-900">
            
            {/* Top Bar / Header */}
            <header className="h-16 px-4 lg:px-8 border-b border-slate-800 bg-slate-950/80 backdrop-blur-xs flex items-center justify-between shrink-0">
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => setIsMobileSidebarOpen(true)}
                  className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white md:hidden cursor-pointer"
                  aria-label="Buka Menu"
                >
                  <Menu className="w-5 h-5" />
                </button>
                <div>
                  <h1 className="font-extrabold text-base lg:text-lg text-white capitalize leading-tight">
                    {activeTab === 'pengurus' && 'Manajemen Pengurus DKM (Edit & Tambah)'}
                    {activeTab === 'finance' && 'Pencatatan Buku Kas & Keuangan'}
                    {activeTab === 'donasi' && 'Kelola Program Infaq & Donasi Digital'}
                    {activeTab === 'jamaah' && 'Basis Data & Keanggotaan Jamaah'}
                    {activeTab === 'events' && 'Agenda Kajian & Majelis Taklim'}
                    {activeTab === 'friday' && 'Jadwal Khotbah & Petugas Shalat Jumat'}
                    {activeTab === 'gallery' && 'Galeri Foto Dokumentasi Masjid'}
                    {activeTab === 'announcements' && 'Pengumuman & Siaran Resmi Masjid'}
                    {activeTab === 'profile' && 'Konfigurasi Identitas & Profil Website'}
                    {activeTab === 'backup' && 'Cadangkan Data & Setel Ulang'}
                  </h1>
                  <p className="text-xs text-slate-400 hidden sm:block">
                    Modul manajemen aktif untuk melakukan penambahan, pengeditan, atau penghapusan data website.
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={onClose}
                  className="px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-bold flex items-center space-x-1.5 transition border border-slate-700 cursor-pointer"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="hidden sm:inline">Lihat Tampilan Publik</span>
                </button>

                <button
                  onClick={onClose}
                  className="p-2 rounded-xl bg-slate-800 hover:bg-rose-600 text-slate-300 hover:text-white transition cursor-pointer"
                  title="Tutup Modal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </header>

            {/* Global Toast Alert */}
            {feedbackMsg && (
              <div
                className={`px-4 py-2.5 text-xs font-bold flex items-center justify-between border-b shrink-0 animate-in slide-in-from-top duration-150 ${
                  feedbackMsg.type === 'success'
                    ? 'bg-emerald-950/90 text-emerald-300 border-emerald-800'
                    : 'bg-rose-950/90 text-rose-300 border-rose-800'
                }`}
              >
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                  <span>{feedbackMsg.text}</span>
                </div>
                <button onClick={() => setFeedbackMsg(null)} className="text-slate-400 hover:text-white">
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            {/* Content Scroll View */}
            <div className="flex-1 overflow-y-auto p-4 lg:p-8 space-y-6">
              
              {/* ========================================================= */}
              {/* TAB: PENGURUS DKM (WITH FULL EDIT & ADD CAPABILITIES) */}
              {/* ========================================================= */}
              {activeTab === 'pengurus' && (
                <div className="space-y-6 max-w-6xl">
                  
                  {/* Top Stats Banner */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
                      <div className="text-[11px] font-bold text-slate-400 uppercase">Total Pengurus Aktif</div>
                      <div className="text-2xl font-extrabold text-white mt-1">{dkmStaff.length} <span className="text-xs font-normal text-slate-400">Orang</span></div>
                    </div>
                    <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
                      <div className="text-[11px] font-bold text-slate-400 uppercase">Masa Khidmat</div>
                      <div className="text-xl font-bold text-emerald-400 mt-1">2024 – 2029</div>
                    </div>
                    <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
                      <div className="text-[11px] font-bold text-slate-400 uppercase">Ketua & Wakil</div>
                      <div className="text-sm font-bold text-white mt-1 truncate">Drs. H. Ahmad Fauzi</div>
                    </div>
                    <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
                      <div className="text-[11px] font-bold text-slate-400 uppercase">Status SK DKM</div>
                      <div className="text-sm font-bold text-emerald-300 mt-1 flex items-center space-x-1">
                        <Check className="w-4 h-4 text-emerald-400" />
                        <span>Resmi Ditetapkan</span>
                      </div>
                    </div>
                  </div>

                  {/* FORM EDIT / TAMBAH PENGURUS DKM */}
                  <div
                    id="form-pengurus-dkm"
                    className={`p-5 sm:p-6 rounded-2xl border transition-all ${
                      editingStaffId
                        ? 'bg-amber-950/20 border-amber-500/50 shadow-lg shadow-amber-900/10'
                        : 'bg-slate-950 border-slate-800'
                    }`}
                  >
                    <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-4">
                      <div className="flex items-center space-x-2">
                        <div
                          className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                            editingStaffId
                              ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40'
                              : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                          }`}
                        >
                          {editingStaffId ? <Edit2 className="w-4 h-4" /> : <PlusCircle className="w-4 h-4" />}
                        </div>
                        <div>
                          <h3 className="font-extrabold text-sm text-white">
                            {editingStaffId ? `Edit Data Pengurus: "${staffName || 'Pengurus'}"` : 'Tambah Anggota Pengurus Baru'}
                          </h3>
                          <p className="text-xs text-slate-400">
                            {editingStaffId
                              ? 'Ubah informasi nama gelar, jabatan, kategori peran, atau nomor kontak di bawah ini.'
                              : 'Tambahkan nama pengurus baru untuk dimasukkan ke struktur organisasi masjid.'}
                          </p>
                        </div>
                      </div>

                      {editingStaffId && (
                        <button
                          type="button"
                          onClick={handleCancelEditStaff}
                          className="px-3 py-1 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold transition cursor-pointer"
                        >
                          ✕ Batal Edit
                        </button>
                      )}
                    </div>

                    <form onSubmit={handleSaveStaffForm} className="space-y-4 text-xs">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block font-bold text-slate-300 mb-1.5">
                            Nama Lengkap & Gelar Kehormatan *
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="Contoh: Drs. H. Ahmad Fauzi, M.Ag."
                            value={staffName}
                            onChange={(e) => setStaffName(e.target.value)}
                            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:ring-2 focus:ring-emerald-500 focus:outline-hidden font-bold"
                          />
                        </div>

                        <div>
                          <label className="block font-bold text-slate-300 mb-1.5">
                            Jabatan Resmi Organisasi *
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="Contoh: Ketua Umum DKM / Seksi Pembangunan"
                            value={staffTitle}
                            onChange={(e) => setStaffTitle(e.target.value)}
                            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:ring-2 focus:ring-emerald-500 focus:outline-hidden"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                          <label className="block font-bold text-slate-300 mb-1.5">
                            Kategori Bidang / Peran
                          </label>
                          <select
                            value={staffRoleType}
                            onChange={(e) => setStaffRoleType(e.target.value as any)}
                            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:ring-2 focus:ring-emerald-500 focus:outline-hidden cursor-pointer"
                          >
                            <option value="Ketua">Ketua Umum</option>
                            <option value="Wakil">Wakil Ketua</option>
                            <option value="Sekretaris">Sekretaris</option>
                            <option value="Bendahara">Bendahara</option>
                            <option value="Seksi Dakwah">Seksi Dakwah & Majelis</option>
                            <option value="Seksi Pembangunan">Seksi Pembangunan & Sarana</option>
                            <option value="Seksi Sosial">Seksi Sosial & Ziswaf</option>
                            <option value="Marbot">Marbot / Pemeliharaan Masjid</option>
                          </select>
                        </div>

                        <div>
                          <label className="block font-bold text-slate-300 mb-1.5">
                            Nomor WhatsApp / Telepon
                          </label>
                          <input
                            type="text"
                            value={staffPhone}
                            onChange={(e) => setStaffPhone(e.target.value)}
                            placeholder="+628123456789"
                            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:ring-2 focus:ring-emerald-500 focus:outline-hidden font-mono"
                          />
                        </div>

                        <div>
                          <label className="block font-bold text-slate-300 mb-1.5">
                            Masa Khidmat Jabatan
                          </label>
                          <input
                            type="text"
                            value={staffTerm}
                            onChange={(e) => setStaffTerm(e.target.value)}
                            placeholder="2024 - 2029"
                            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:ring-2 focus:ring-emerald-500 focus:outline-hidden"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block font-bold text-slate-300 mb-1.5">
                          URL Foto Profil (Opsional)
                        </label>
                        <input
                          type="text"
                          value={staffImageUrl}
                          onChange={(e) => setStaffImageUrl(e.target.value)}
                          placeholder="https://images.unsplash.com/..."
                          className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:ring-2 focus:ring-emerald-500 focus:outline-hidden"
                        />
                        <span className="text-[10px] text-slate-400 mt-1 block">
                          Kosongkan bila ingin menggunakan avatar inisial otomatis.
                        </span>
                      </div>

                      <div className="flex items-center space-x-3 pt-2">
                        <button
                          type="submit"
                          className={`px-6 py-2.5 rounded-xl font-bold text-xs flex items-center space-x-2 transition cursor-pointer shadow-md ${
                            editingStaffId
                              ? 'bg-amber-600 hover:bg-amber-500 text-white'
                              : 'bg-emerald-600 hover:bg-emerald-500 text-white'
                          }`}
                        >
                          <Save className="w-4 h-4" />
                          <span>{editingStaffId ? 'Simpan Perubahan Pengurus' : '+ Simpan & Tambah Pengurus'}</span>
                        </button>

                        {editingStaffId && (
                          <button
                            type="button"
                            onClick={handleCancelEditStaff}
                            className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold transition cursor-pointer"
                          >
                            Batal
                          </button>
                        )}
                      </div>
                    </form>
                  </div>

                  {/* SEARCH & DAFTAR PENGURUS DKM */}
                  <div className="space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <h4 className="font-extrabold text-base text-white">
                          Daftar Susunan Pengurus DKM ({filteredStaff.length} dari {dkmStaff.length})
                        </h4>
                        <p className="text-xs text-slate-400">
                          Gunakan tombol <strong>Edit</strong> untuk mengubah data atau tombol <strong>Hapus</strong> untuk menghapus pengurus.
                        </p>
                      </div>

                      <div className="relative w-full sm:w-64">
                        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          placeholder="Cari pengurus / jabatan..."
                          value={staffSearchQuery}
                          onChange={(e) => setStaffSearchQuery(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs text-white focus:ring-2 focus:ring-emerald-500 focus:outline-hidden"
                        />
                      </div>
                    </div>

                    {/* Grid Cards of Staff with Edit and Delete Action Buttons */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {filteredStaff.map((staff) => {
                        const isBeingEdited = editingStaffId === staff.id;
                        return (
                          <div
                            key={staff.id}
                            className={`p-4 rounded-2xl border transition-all flex flex-col justify-between space-y-4 shadow-xs ${
                              isBeingEdited
                                ? 'bg-amber-950/30 border-amber-500 shadow-md ring-2 ring-amber-500/20'
                                : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                            }`}
                          >
                            <div className="flex items-start space-x-3.5">
                              <img
                                src={staff.imageUrl}
                                alt={staff.name}
                                className="w-14 h-14 rounded-2xl object-cover border border-slate-700 shrink-0 shadow-sm"
                                onError={(e) => {
                                  (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(staff.name)}&background=059669&color=fff`;
                                }}
                              />
                              <div className="min-w-0 flex-1">
                                <span className="inline-block text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                                  {staff.title}
                                </span>
                                <h4 className="font-extrabold text-sm text-white truncate mt-1">{staff.name}</h4>
                                <p className="text-[11px] text-slate-400 flex items-center space-x-1 mt-0.5">
                                  <Phone className="w-3 h-3 text-emerald-400 shrink-0" />
                                  <span className="font-mono">{staff.phone}</span>
                                </p>
                                <p className="text-[10px] text-slate-400 mt-0.5">Masa Khidmat: {staff.term}</p>
                              </div>
                            </div>

                            {/* Action Buttons: Edit & Delete */}
                            <div className="flex items-center justify-between pt-3 border-t border-slate-800/80">
                              <button
                                onClick={() => handleStartEditStaff(staff)}
                                className={`px-3 py-1.5 rounded-xl font-bold text-xs flex items-center space-x-1.5 transition cursor-pointer ${
                                  isBeingEdited
                                    ? 'bg-amber-500 text-slate-950 font-extrabold'
                                    : 'bg-slate-800 hover:bg-amber-600 hover:text-white text-slate-200 border border-slate-700'
                                }`}
                              >
                                <Edit2 className="w-3.5 h-3.5" />
                                <span>{isBeingEdited ? 'Sedang Diedit' : 'Edit Data'}</span>
                              </button>

                              <button
                                onClick={() => {
                                  if (confirm(`Yakin ingin menghapus pengurus "${staff.name}" (${staff.title})?`)) {
                                    deleteDkmStaff(staff.id);
                                    if (editingStaffId === staff.id) handleCancelEditStaff();
                                    showToast(`Pengurus "${staff.name}" berhasil dihapus.`);
                                  }
                                }}
                                className="px-2.5 py-1.5 rounded-xl bg-slate-900 hover:bg-rose-600 text-slate-400 hover:text-white border border-slate-800 transition cursor-pointer flex items-center space-x-1 text-xs"
                                title="Hapus Pengurus"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                <span>Hapus</span>
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* ========================================================= */}
              {/* TAB: KAS & KEUANGAN */}
              {/* ========================================================= */}
              {activeTab === 'finance' && (
                <div className="space-y-6 max-w-6xl">
                  {/* Stats Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800">
                      <div className="text-xs font-bold text-slate-400 uppercase">Saldo Kas Real-time</div>
                      <div className="text-2xl font-extrabold text-emerald-400 font-mono mt-1">
                        {formatRupiah(currentBalance)}
                      </div>
                      <div className="text-[11px] text-slate-400 mt-1">Kas siap pakai operasional & pembangunan</div>
                    </div>
                    <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800">
                      <div className="text-xs font-bold text-slate-400 uppercase">Total Pemasukan Tercatat</div>
                      <div className="text-2xl font-extrabold text-emerald-300 font-mono mt-1">
                        {formatRupiah(totalIncome)}
                      </div>
                      <div className="text-[11px] text-slate-400 mt-1">Dari infaq Jumat, donasi, tromol & zakat</div>
                    </div>
                    <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800">
                      <div className="text-xs font-bold text-slate-400 uppercase">Total Pengeluaran</div>
                      <div className="text-2xl font-extrabold text-rose-400 font-mono mt-1">
                        {formatRupiah(totalExpense)}
                      </div>
                      <div className="text-[11px] text-slate-400 mt-1">Listrik, bisyarah, kebersihan & renovasi</div>
                    </div>
                  </div>

                  {/* Form Tambah Kas */}
                  <div className="p-5 sm:p-6 rounded-2xl bg-slate-950 border border-slate-800">
                    <h3 className="font-extrabold text-sm text-white mb-4 flex items-center space-x-2">
                      <PlusCircle className="w-4 h-4 text-emerald-400" />
                      <span>Tambah Catatan Transaksi Kas Baru</span>
                    </h3>

                    <form onSubmit={handleAddFinancial} className="space-y-4 text-xs">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block font-bold text-slate-300 mb-1.5">Jenis Arus Kas</label>
                          <select
                            value={finType}
                            onChange={(e) => setFinType(e.target.value as any)}
                            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs font-bold text-white cursor-pointer"
                          >
                            <option value="pemasukan">🟢 Pemasukan (Infaq/Donasi/Kotak Tromol/Wakaf)</option>
                            <option value="pengeluaran">🔴 Pengeluaran (Operasional/Bisyarah/Renovasi/Listrik)</option>
                          </select>
                        </div>

                        <div>
                          <label className="block font-bold text-slate-300 mb-1.5">Pos Rekening Kas</label>
                          <select
                            value={finAccount}
                            onChange={(e) => setFinAccount(e.target.value as any)}
                            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-white cursor-pointer"
                          >
                            <option value="Kas Utama (Operasional)">Kas Utama (Operasional)</option>
                            <option value="Kas Pembangunan">Kas Pembangunan & Renovasi</option>
                            <option value="Kas Zakat & Yatim">Kas Zakat & Santunan Yatim</option>
                            <option value="Kas Ramadhan">Kas Ramadhan</option>
                            <option value="Kas Ambulance">Kas Ambulance & Kesehatan</option>
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block font-bold text-slate-300 mb-1.5">Kategori Transaksi</label>
                          <select
                            value={finCategory}
                            onChange={(e) => setFinCategory(e.target.value as any)}
                            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white cursor-pointer"
                          >
                            {finType === 'pemasukan' ? (
                              <>
                                <option value="Infaq Shalat Jumat">Infaq Shalat Jumat</option>
                                <option value="Kotak Infaq Harian">Kotak Infaq Harian</option>
                                <option value="Infaq Subuh">Infaq Subuh</option>
                                <option value="Donasi Online / QRIS">Donasi Online / QRIS</option>
                                <option value="Zakat Maal / Fitrah">Zakat Maal / Fitrah</option>
                                <option value="Wakaf Pembangunan">Wakaf Pembangunan</option>
                              </>
                            ) : (
                              <>
                                <option value="Bisyarah Imam & Muadzin">Bisyarah Imam & Muadzin</option>
                                <option value="Listrik, Air & Wi-Fi">Listrik, Air & Wi-Fi</option>
                                <option value="Kebersihan & Alat Masjid">Kebersihan & Alat Masjid</option>
                                <option value="Santunan Yatim & Dhuafa">Santunan Yatim & Dhuafa</option>
                                <option value="Renovasi & Pemeliharaan">Renovasi & Pemeliharaan</option>
                                <option value="Konsumsi & Logistik Kajian">Konsumsi & Logistik Kajian</option>
                              </>
                            )}
                          </select>
                        </div>

                        <div>
                          <label className="block font-bold text-slate-300 mb-1.5">Nominal Rupiah (Rp) *</label>
                          <input
                            type="number"
                            required
                            value={finAmount}
                            onChange={(e) => setFinAmount(Number(e.target.value))}
                            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs font-mono font-bold text-white focus:ring-2 focus:ring-emerald-500 focus:outline-hidden"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block font-bold text-slate-300 mb-1.5">Uraian / Keterangan Transaksi *</label>
                        <input
                          type="text"
                          required
                          placeholder="Contoh: Infaq tromol Shalat Jum'at pekan ke-3 atau Pembelian token PLN"
                          value={finDesc}
                          onChange={(e) => setFinDesc(e.target.value)}
                          className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:ring-2 focus:ring-emerald-500 focus:outline-hidden"
                        />
                      </div>

                      <button
                        type="submit"
                        className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-md transition cursor-pointer flex items-center space-x-2"
                      >
                        <Save className="w-4 h-4" />
                        <span>Simpan Transaksi Kas</span>
                      </button>
                    </form>
                  </div>

                  {/* Table Catatan Kas */}
                  <div className="space-y-3">
                    <h4 className="font-extrabold text-sm text-white">
                      Riwayat Transaksi Kas Terkini ({financialRecords.length})
                    </h4>
                    <div className="border border-slate-800 rounded-2xl overflow-hidden shadow-xs bg-slate-950">
                      <table className="w-full text-left text-xs">
                        <thead className="bg-slate-900 text-slate-300 font-bold border-b border-slate-800">
                          <tr>
                            <th className="p-3">Tanggal</th>
                            <th className="p-3">Uraian Transaksi</th>
                            <th className="p-3">Pos Rekening</th>
                            <th className="p-3 text-right">Nominal</th>
                            <th className="p-3 text-center">Hapus</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800/80">
                          {financialRecords.slice(0, 20).map((rec) => (
                            <tr key={rec.id} className="hover:bg-slate-900/50 transition">
                              <td className="p-3 font-mono text-slate-400 whitespace-nowrap">{rec.date}</td>
                              <td className="p-3">
                                <div className="font-semibold text-white">{rec.description}</div>
                                <div className="text-[10px] text-slate-400">{rec.category}</div>
                              </td>
                              <td className="p-3 text-slate-300 whitespace-nowrap">{rec.fundCategory}</td>
                              <td
                                className={`p-3 text-right font-mono font-bold whitespace-nowrap ${
                                  rec.type === 'pemasukan' ? 'text-emerald-400' : 'text-rose-400'
                                }`}
                              >
                                {rec.type === 'pemasukan' ? '+ ' : '- '}
                                {formatRupiah(rec.amount)}
                              </td>
                              <td className="p-3 text-center">
                                <button
                                  onClick={() => {
                                    if (confirm(`Hapus transaksi "${rec.description}"?`)) {
                                      deleteFinancialRecord(rec.id);
                                      showToast('Transaksi kas berhasil dihapus.');
                                    }
                                  }}
                                  className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition cursor-pointer"
                                  title="Hapus Transaksi"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {/* ========================================================= */}
              {/* TAB: PROGRAM DONASI */}
              {/* ========================================================= */}
              {activeTab === 'donasi' && (
                <div className="space-y-6 max-w-6xl">
                  {/* Form Tambah Donasi */}
                  <div className="p-5 sm:p-6 rounded-2xl bg-slate-950 border border-slate-800">
                    <h3 className="font-extrabold text-sm text-white mb-4 flex items-center space-x-2">
                      <PlusCircle className="w-4 h-4 text-emerald-400" />
                      <span>Terbitkan Program Donasi & Infaq Baru</span>
                    </h3>

                    <form onSubmit={handleAddCampaign} className="space-y-4 text-xs">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block font-bold text-slate-300 mb-1.5">Judul Program Donasi *</label>
                          <input
                            type="text"
                            required
                            placeholder="Contoh: Renovasi Tempat Wudhu & Kanopi"
                            value={campTitle}
                            onChange={(e) => setCampTitle(e.target.value)}
                            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white"
                          />
                        </div>

                        <div>
                          <label className="block font-bold text-slate-300 mb-1.5">Target Dana (Rp) *</label>
                          <input
                            type="number"
                            required
                            value={campTarget}
                            onChange={(e) => setCampTarget(Number(e.target.value))}
                            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs font-mono font-bold text-white"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                          <label className="block font-bold text-slate-300 mb-1.5">Kategori</label>
                          <select
                            value={campCategory}
                            onChange={(e) => setCampCategory(e.target.value as any)}
                            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white"
                          >
                            <option value="Pembangunan & Renovasi">Pembangunan & Renovasi</option>
                            <option value="Operasional & Peribadatan">Operasional & Peribadatan</option>
                            <option value="Sosial & Yatim">Sosial & Yatim</option>
                            <option value="Zakat">Zakat Maal / Fitrah</option>
                            <option value="Ambulance">Ambulance & Layanan Umat</option>
                          </select>
                        </div>

                        <div>
                          <label className="block font-bold text-slate-300 mb-1.5">Batas Waktu (Deadline)</label>
                          <input
                            type="date"
                            value={campDeadline}
                            onChange={(e) => setCampDeadline(e.target.value)}
                            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white"
                          />
                        </div>

                        <div>
                          <label className="block font-bold text-slate-300 mb-1.5">URL Gambar Banner</label>
                          <input
                            type="text"
                            value={campImage}
                            onChange={(e) => setCampImage(e.target.value)}
                            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block font-bold text-slate-300 mb-1.5">Deskripsi Lengkap Program</label>
                        <textarea
                          rows={2}
                          value={campDesc}
                          onChange={(e) => setCampDesc(e.target.value)}
                          placeholder="Rincian kebutuhan dana, urgensi program..."
                          className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white"
                        />
                      </div>

                      <button
                        type="submit"
                        className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-md transition cursor-pointer flex items-center space-x-2"
                      >
                        <Save className="w-4 h-4" />
                        <span>Simpan & Terbitkan Donasi</span>
                      </button>
                    </form>
                  </div>

                  {/* List Campaigns */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {campaigns.map((camp) => (
                      <div
                        key={camp.id}
                        className="p-4 rounded-2xl border border-slate-800 bg-slate-950 flex flex-col justify-between space-y-3"
                      >
                        <div className="flex items-start space-x-3.5">
                          <img
                            src={camp.imageUrl}
                            alt={camp.title}
                            className="w-20 h-20 rounded-xl object-cover border border-slate-800 shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300">
                              {camp.category}
                            </span>
                            <h4 className="font-bold text-sm text-white truncate mt-1">{camp.title}</h4>
                            <p className="text-xs text-slate-400 mt-1">
                              Terkumpul: <strong className="text-emerald-400">{formatRupiah(camp.collectedAmount)}</strong> dari {formatRupiah(camp.targetAmount)}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-3 border-t border-slate-800/80">
                          <span className="text-[11px] text-slate-400">Deadline: {camp.deadline}</span>
                          <button
                            onClick={() => {
                              if (confirm(`Hapus program donasi "${camp.title}"?`)) {
                                deleteCampaign(camp.id);
                                showToast('Program donasi berhasil dihapus.');
                              }
                            }}
                            className="px-3 py-1.5 rounded-xl text-rose-300 bg-rose-500/10 hover:bg-rose-500/25 font-bold text-xs flex items-center space-x-1 transition cursor-pointer border border-rose-500/20"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Hapus Program</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ========================================================= */}
              {/* TAB: DATA JAMAAH */}
              {/* ========================================================= */}
              {activeTab === 'jamaah' && (
                <div className="space-y-4 max-w-6xl">
                  <div className="border border-slate-800 rounded-2xl overflow-hidden bg-slate-950 shadow-xs">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-900 text-slate-300 font-bold border-b border-slate-800">
                        <tr>
                          <th className="p-3">NKJ</th>
                          <th className="p-3">Nama Lengkap</th>
                          <th className="p-3">No. WhatsApp</th>
                          <th className="p-3">Wilayah</th>
                          <th className="p-3">Gol. Darah</th>
                          <th className="p-3">Peran Komunitas</th>
                          <th className="p-3 text-center">Hapus</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800/80">
                        {jamaahMembers.map((jm) => (
                          <tr key={jm.id} className="hover:bg-slate-900/50">
                            <td className="p-3 font-mono font-bold text-emerald-400">{jm.nkj}</td>
                            <td className="p-3 font-semibold text-white">{jm.fullName}</td>
                            <td className="p-3 font-mono text-slate-300">{jm.phone}</td>
                            <td className="p-3 text-slate-400">RT {jm.rt} / RW {jm.rw}</td>
                            <td className="p-3 font-mono font-bold text-rose-400">{jm.bloodType}</td>
                            <td className="p-3 text-slate-300">{jm.communityRole}</td>
                            <td className="p-3 text-center">
                              <button
                                onClick={() => {
                                  if (confirm(`Hapus keanggotaan jamaah "${jm.fullName}" (${jm.nkj})?`)) {
                                    deleteJamaah(jm.id);
                                    showToast(`Data jamaah ${jm.fullName} berhasil dihapus.`);
                                  }
                                }}
                                className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition cursor-pointer"
                                title="Hapus Jamaah"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* ========================================================= */}
              {/* TAB: AGENDA KAJIAN */}
              {/* ========================================================= */}
              {activeTab === 'events' && (
                <div className="space-y-6 max-w-6xl">
                  {/* Form Tambah Kajian */}
                  <div className="p-5 sm:p-6 rounded-2xl bg-slate-950 border border-slate-800">
                    <h3 className="font-extrabold text-sm text-white mb-4 flex items-center space-x-2">
                      <PlusCircle className="w-4 h-4 text-emerald-400" />
                      <span>Tambah Agenda Kegiatan & Majelis Baru</span>
                    </h3>

                    <form onSubmit={handleAddEvent} className="space-y-4 text-xs">
                      <div>
                        <label className="block font-bold text-slate-300 mb-1.5">Judul Kegiatan / Kajian *</label>
                        <input
                          type="text"
                          required
                          placeholder="Contoh: Kajian Fiqih Muamalah & Zakat Kontemporer"
                          value={evtTitle}
                          onChange={(e) => setEvtTitle(e.target.value)}
                          className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block font-bold text-slate-300 mb-1.5">Narasumber / Ustadz *</label>
                          <input
                            type="text"
                            required
                            placeholder="Contoh: Ustadz Dr. H. Fulan, Lc., MA"
                            value={evtSpeaker}
                            onChange={(e) => setEvtSpeaker(e.target.value)}
                            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white"
                          />
                        </div>

                        <div>
                          <label className="block font-bold text-slate-300 mb-1.5">Tanggal Pelaksanaan *</label>
                          <input
                            type="date"
                            required
                            value={evtDate}
                            onChange={(e) => setEvtDate(e.target.value)}
                            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                          <label className="block font-bold text-slate-300 mb-1.5">Waktu</label>
                          <input
                            type="text"
                            value={evtTime}
                            onChange={(e) => setEvtTime(e.target.value)}
                            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white"
                          />
                        </div>

                        <div>
                          <label className="block font-bold text-slate-300 mb-1.5">Kategori</label>
                          <select
                            value={evtCategory}
                            onChange={(e) => setEvtCategory(e.target.value as any)}
                            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white"
                          >
                            <option value="Kajian Rutin">Kajian Rutin</option>
                            <option value="Kajian Akbar">Kajian Akbar</option>
                            <option value="PHBI">PHBI (Hari Besar Islam)</option>
                            <option value="Remaja Masjid">Remaja Masjid</option>
                            <option value="Tahsin / Tahfidz">Tahsin / Tahfidz</option>
                          </select>
                        </div>

                        <div>
                          <label className="block font-bold text-slate-300 mb-1.5">Target Kuota</label>
                          <input
                            type="number"
                            value={evtQuota}
                            onChange={(e) => setEvtQuota(Number(e.target.value))}
                            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs font-mono text-white"
                          />
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-md transition cursor-pointer flex items-center space-x-2"
                      >
                        <Save className="w-4 h-4" />
                        <span>Simpan & Terbitkan Agenda</span>
                      </button>
                    </form>
                  </div>

                  {/* List Agenda */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {events.map((ev) => (
                      <div
                        key={ev.id}
                        className="p-4 rounded-2xl border border-slate-800 bg-slate-950 flex flex-col justify-between space-y-3"
                      >
                        <div>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300">
                            {ev.category}
                          </span>
                          <h4 className="font-bold text-sm text-white mt-1">{ev.title}</h4>
                          <p className="text-xs text-slate-300 mt-0.5">Narasumber: <strong>{ev.speaker}</strong></p>
                          <p className="text-[11px] text-slate-400 mt-1">
                            📅 {ev.date} • ⏰ {ev.time} • 👥 RSVP: {ev.registeredCount} / {ev.quota}
                          </p>
                        </div>

                        <div className="pt-3 border-t border-slate-800/80 flex justify-end">
                          <button
                            onClick={() => {
                              if (confirm(`Hapus kegiatan "${ev.title}"?`)) {
                                deleteEvent(ev.id);
                                showToast('Kegiatan berhasil dihapus.');
                              }
                            }}
                            className="px-3 py-1.5 rounded-xl text-rose-300 bg-rose-500/10 hover:bg-rose-500/25 font-bold text-xs flex items-center space-x-1 transition cursor-pointer border border-rose-500/20"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Hapus Agenda</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ========================================================= */}
              {/* TAB: JADWAL KHOTBAH JUMAT */}
              {/* ========================================================= */}
              {activeTab === 'friday' && (
                <div className="space-y-6 max-w-6xl">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {fridaySchedules.map((fs, idx) => (
                      <div key={idx} className="p-5 rounded-2xl border border-slate-800 bg-slate-950 space-y-3.5 shadow-xs">
                        <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
                          <span className="font-bold text-xs text-emerald-400">{fs.date}</span>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-800 text-slate-300">
                            Pekan ke-{idx + 1}
                          </span>
                        </div>

                        <div className="space-y-2.5 text-xs">
                          <div>
                            <label className="block text-[11px] font-bold text-slate-400 mb-1">Khatib:</label>
                            <input
                              type="text"
                              value={fs.khatib}
                              onChange={(e) => updateFridaySchedule(idx, { ...fs, khatib: e.target.value })}
                              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs font-semibold text-white"
                            />
                          </div>

                          <div>
                            <label className="block text-[11px] font-bold text-slate-400 mb-1">Imam Shalat:</label>
                            <input
                              type="text"
                              value={fs.imam}
                              onChange={(e) => updateFridaySchedule(idx, { ...fs, imam: e.target.value })}
                              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs font-semibold text-white"
                            />
                          </div>

                          <div>
                            <label className="block text-[11px] font-bold text-slate-400 mb-1">Muadzin & Bilal:</label>
                            <input
                              type="text"
                              value={fs.muadzin}
                              onChange={(e) => updateFridaySchedule(idx, { ...fs, muadzin: e.target.value })}
                              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs font-semibold text-white"
                            />
                          </div>

                          <div>
                            <label className="block text-[11px] font-bold text-slate-400 mb-1">Tema Khutbah:</label>
                            <input
                              type="text"
                              value={fs.topic}
                              onChange={(e) => updateFridaySchedule(idx, { ...fs, topic: e.target.value })}
                              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs font-semibold text-white"
                            />
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => showToast(`Jadwal Jum'at ${fs.date} berhasil diperbarui!`)}
                          className="w-full py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition cursor-pointer flex items-center justify-center space-x-1.5 shadow-xs"
                        >
                          <Save className="w-3.5 h-3.5" />
                          <span>Simpan Jadwal Jum'at</span>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ========================================================= */}
              {/* TAB: GALERI FOTO */}
              {/* ========================================================= */}
              {activeTab === 'gallery' && (
                <div className="space-y-6 max-w-6xl">
                  {/* Form Tambah Foto */}
                  <div className="p-5 sm:p-6 rounded-2xl bg-slate-950 border border-slate-800">
                    <h3 className="font-extrabold text-sm text-white mb-4 flex items-center space-x-2">
                      <PlusCircle className="w-4 h-4 text-emerald-400" />
                      <span>Tambah Foto Dokumentasi Baru</span>
                    </h3>

                    <form onSubmit={handleAddGallery} className="space-y-4 text-xs">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block font-bold text-slate-300 mb-1.5">Judul Kegiatan *</label>
                          <input
                            type="text"
                            required
                            placeholder="Contoh: Shalat Tarawih & Tadarus Ramadhan"
                            value={galTitle}
                            onChange={(e) => setGalTitle(e.target.value)}
                            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white"
                          />
                        </div>

                        <div>
                          <label className="block font-bold text-slate-300 mb-1.5">Kategori</label>
                          <select
                            value={galCategory}
                            onChange={(e) => setGalCategory(e.target.value as any)}
                            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white"
                          >
                            <option value="Kajian">Kajian & Majelis</option>
                            <option value="Shalat Berjamaah">Shalat Berjamaah</option>
                            <option value="Sosial">Bakti Sosial & Santunan</option>
                            <option value="Pembangunan">Pembangunan & Sarana</option>
                            <option value="Ramadhan">Ramadhan & Idul Fitri</option>
                            <option value="Remaja & TPA">Remaja Masjid & TPA</option>
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block font-bold text-slate-300 mb-1.5">URL Foto Gambar *</label>
                          <input
                            type="text"
                            required
                            value={galUrl}
                            onChange={(e) => setGalUrl(e.target.value)}
                            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white"
                          />
                        </div>

                        <div>
                          <label className="block font-bold text-slate-300 mb-1.5">Tanggal Dokumentasi</label>
                          <input
                            type="date"
                            value={galDate}
                            onChange={(e) => setGalDate(e.target.value)}
                            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white"
                          />
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-md transition cursor-pointer flex items-center space-x-2"
                      >
                        <Save className="w-4 h-4" />
                        <span>Simpan Foto ke Galeri</span>
                      </button>
                    </form>
                  </div>

                  {/* Grid Foto */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                    {gallery.map((photo) => (
                      <div key={photo.id} className="relative group rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 shadow-xs">
                        <img
                          src={photo.imageUrl}
                          alt={photo.title}
                          className="w-full h-36 object-cover group-hover:scale-105 transition duration-300"
                        />
                        <div className="p-3 text-xs">
                          <div className="font-bold text-white truncate">{photo.title}</div>
                          <div className="text-[10px] text-slate-400 mt-0.5">{photo.category} • {photo.date}</div>
                        </div>
                        <button
                          onClick={() => {
                            if (confirm(`Hapus foto "${photo.title}"?`)) {
                              deleteGalleryPhoto(photo.id);
                              showToast('Foto berhasil dihapus.');
                            }
                          }}
                          className="absolute top-2.5 right-2.5 p-2 rounded-xl bg-rose-600 text-white shadow-lg hover:bg-rose-500 transition cursor-pointer"
                          title="Hapus Foto"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ========================================================= */}
              {/* TAB: PENGUMUMAN */}
              {/* ========================================================= */}
              {activeTab === 'announcements' && (
                <div className="space-y-6 max-w-6xl">
                  {/* Form Tambah Pengumuman */}
                  <div className="p-5 sm:p-6 rounded-2xl bg-slate-950 border border-slate-800">
                    <h3 className="font-extrabold text-sm text-white mb-4 flex items-center space-x-2">
                      <PlusCircle className="w-4 h-4 text-emerald-400" />
                      <span>Buat Pengumuman & Siaran Baru</span>
                    </h3>

                    <form onSubmit={handleAddAnnouncement} className="space-y-4 text-xs">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block font-bold text-slate-300 mb-1.5">Judul Pengumuman *</label>
                          <input
                            type="text"
                            required
                            placeholder="Contoh: Gotong Royong Akbar & Pengecatan Masjid"
                            value={annTitle}
                            onChange={(e) => setAnnTitle(e.target.value)}
                            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white"
                          />
                        </div>

                        <div>
                          <label className="block font-bold text-slate-300 mb-1.5">Kategori</label>
                          <select
                            value={annCategory}
                            onChange={(e) => setAnnCategory(e.target.value as any)}
                            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white"
                          >
                            <option value="Kegiatan">Kegiatan & Peribadatan</option>
                            <option value="Pembangunan">Pembangunan & Sarana</option>
                            <option value="Keuangan">Keuangan & Infaq</option>
                            <option value="Sosial">Sosial & Kemasyarakatan</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block font-bold text-slate-300 mb-1.5">Isi Pengumuman Lengkap *</label>
                        <textarea
                          rows={3}
                          required
                          value={annContent}
                          onChange={(e) => setAnnContent(e.target.value)}
                          placeholder="Tuliskan detail maklumat resmi..."
                          className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white"
                        />
                      </div>

                      <div className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          id="annImpFull"
                          checked={annImportant}
                          onChange={(e) => setAnnImportant(e.target.checked)}
                          className="rounded text-emerald-500 focus:ring-emerald-500 cursor-pointer"
                        />
                        <label htmlFor="annImpFull" className="font-semibold text-xs text-slate-300 cursor-pointer">
                          Tandai sebagai Pengumuman Sangat Penting / Urgen (Muncul di Banner Publik)
                        </label>
                      </div>

                      <button
                        type="submit"
                        className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-md transition cursor-pointer flex items-center space-x-2"
                      >
                        <Save className="w-4 h-4" />
                        <span>Terbitkan Pengumuman</span>
                      </button>
                    </form>
                  </div>

                  {/* List Pengumuman */}
                  <div className="space-y-3">
                    {announcements.map((ann) => (
                      <div
                        key={ann.id}
                        className="p-4 sm:p-5 rounded-2xl border border-slate-800 bg-slate-950 flex items-start justify-between space-x-4 shadow-xs"
                      >
                        <div className="space-y-1.5">
                          <div className="flex items-center space-x-2">
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-800 text-slate-300">
                              {ann.category}
                            </span>
                            {ann.isImportant && (
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30">
                                PENTING
                              </span>
                            )}
                            <span className="text-[11px] text-slate-400">{ann.date}</span>
                          </div>
                          <h4 className="font-bold text-sm text-white">{ann.title}</h4>
                          <p className="text-xs text-slate-300 leading-relaxed">{ann.content}</p>
                        </div>

                        <button
                          onClick={() => {
                            if (confirm(`Hapus pengumuman "${ann.title}"?`)) {
                              deleteAnnouncement(ann.id);
                              showToast('Pengumuman berhasil dihapus.');
                            }
                          }}
                          className="p-2 rounded-xl text-slate-400 hover:text-rose-300 hover:bg-rose-500/10 transition cursor-pointer shrink-0"
                          title="Hapus Pengumuman"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ========================================================= */}
              {/* TAB: PROFIL WEBSITE & LOGO */}
              {/* ========================================================= */}
              {activeTab === 'profile' && (
                <div className="max-w-4xl space-y-6">
                  <div className="p-5 sm:p-6 rounded-2xl bg-slate-950 border border-slate-800">
                    <h3 className="font-extrabold text-sm text-white mb-4 flex items-center space-x-2">
                      <Building className="w-4 h-4 text-emerald-400" />
                      <span>Identitas, Logo Masjid, Lokasi Shalat & Rekening Bank</span>
                    </h3>

                    <form onSubmit={handleSaveProfile} className="space-y-6 text-xs">
                      
                      {/* Section: Logo Editor */}
                      <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
                        <div className="flex items-center justify-between">
                          <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center space-x-2">
                            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                            <span>Logo & Ikon Masjid</span>
                          </h4>
                          <span className="text-[10px] text-slate-400">Tampil di Header, Hero & Footer</span>
                        </div>

                        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                          {/* Logo Preview */}
                          <div className="w-16 h-16 rounded-2xl bg-slate-950 border-2 border-dashed border-emerald-500/50 flex items-center justify-center shrink-0 overflow-hidden shadow-inner">
                            {profLogoUrl ? (
                              <img
                                src={profLogoUrl}
                                alt="Logo Preview"
                                className="w-full h-full object-contain p-1"
                                onError={(e) => {
                                  (e.target as HTMLElement).style.display = 'none';
                                }}
                              />
                            ) : (
                              <div className="w-11 h-11 rounded-xl bg-emerald-600 flex items-center justify-center text-white font-black text-sm">
                                {profName.slice(0, 2).toUpperCase()}
                              </div>
                            )}
                          </div>

                          <div className="flex-1 w-full space-y-2">
                            <label className="block font-bold text-slate-300">
                              URL Logo / Gambar Ikon Masjid
                            </label>
                            <input
                              type="url"
                              value={profLogoUrl}
                              onChange={(e) => setProfLogoUrl(e.target.value)}
                              placeholder="https://contoh.com/logo-masjid.png (opsional, kosongkan untuk logo default)"
                              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-white"
                            />
                            <div className="flex flex-wrap items-center gap-1.5 pt-1">
                              <span className="text-[10px] text-slate-400 font-medium">Pilihan Preset Ikon Cepat:</span>
                              <button
                                type="button"
                                onClick={() => setProfLogoUrl('')}
                                className="px-2 py-0.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded text-[10px] border border-slate-700"
                              >
                                Ikon Kubah Hijau (Default)
                              </button>
                              <button
                                type="button"
                                onClick={() => setProfLogoUrl('https://images.unsplash.com/photo-1542838132-92c53300491e?w=200&auto=format&fit=crop&q=80')}
                                className="px-2 py-0.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded text-[10px] border border-slate-700"
                              >
                                Foto Menara
                              </button>
                              <button
                                type="button"
                                onClick={() => setProfLogoUrl(`https://ui-avatars.com/api/?name=${encodeURIComponent(profName)}&background=059669&color=fff&size=128&bold=true`)}
                                className="px-2 py-0.5 bg-emerald-950/60 hover:bg-emerald-900/80 text-emerald-300 rounded text-[10px] border border-emerald-700/50 font-bold"
                              >
                                Monogram Inisial DKM
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Section 1: Info Umum */}
                      <div className="space-y-3">
                        <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider border-b border-slate-800 pb-1">
                          1. Informasi Dasar & Kontak
                        </h4>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block font-bold text-slate-300 mb-1.5">Nama Masjid *</label>
                            <input
                              type="text"
                              required
                              value={profName}
                              onChange={(e) => setProfName(e.target.value)}
                              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs font-bold text-white"
                            />
                          </div>

                          <div>
                            <label className="block font-bold text-slate-300 mb-1.5">Tagline / Slogan</label>
                            <input
                              type="text"
                              value={profTagline}
                              onChange={(e) => setProfTagline(e.target.value)}
                              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block font-bold text-slate-300 mb-1.5">Alamat Lengkap Masjid</label>
                          <input
                            type="text"
                            value={profAddress}
                            onChange={(e) => setProfAddress(e.target.value)}
                            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white"
                          />
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                          <div>
                            <label className="block font-bold text-slate-300 mb-1.5">Kelurahan / Desa</label>
                            <input
                              type="text"
                              value={profKelurahan}
                              onChange={(e) => setProfKelurahan(e.target.value)}
                              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
                            />
                          </div>
                          <div>
                            <label className="block font-bold text-slate-300 mb-1.5">Kecamatan</label>
                            <input
                              type="text"
                              value={profKecamatan}
                              onChange={(e) => setProfKecamatan(e.target.value)}
                              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
                            />
                          </div>
                          <div>
                            <label className="block font-bold text-slate-300 mb-1.5">Kota / Kabupaten</label>
                            <input
                              type="text"
                              value={profKota}
                              onChange={(e) => setProfKota(e.target.value)}
                              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
                            />
                          </div>
                          <div>
                            <label className="block font-bold text-slate-300 mb-1.5">Kode Pos</label>
                            <input
                              type="text"
                              value={profKodePos}
                              onChange={(e) => setProfKodePos(e.target.value)}
                              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white font-mono"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block font-bold text-slate-300 mb-1.5">No. WhatsApp Layanan</label>
                            <input
                              type="text"
                              value={profPhone}
                              onChange={(e) => setProfPhone(e.target.value)}
                              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white font-mono"
                            />
                          </div>

                          <div>
                            <label className="block font-bold text-slate-300 mb-1.5">Email Resmi</label>
                            <input
                              type="email"
                              value={profEmail}
                              onChange={(e) => setProfEmail(e.target.value)}
                              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Section 2: Koordinat & Hisab Shalat */}
                      <div className="space-y-3 pt-3 border-t border-slate-800">
                        <div className="flex items-center justify-between">
                          <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                            2. Koordinat & Normalisasi Jam Shalat
                          </h4>
                          <span className="text-[10px] text-slate-400">Hisab Kemenag RI</span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block font-bold text-slate-300 mb-1.5">Latitude (Lintang)</label>
                            <input
                              type="number"
                              step="0.000001"
                              value={profLat}
                              onChange={(e) => setProfLat(Number(e.target.value))}
                              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white font-mono"
                            />
                          </div>

                          <div>
                            <label className="block font-bold text-slate-300 mb-1.5">Longitude (Bujur)</label>
                            <input
                              type="number"
                              step="0.000001"
                              value={profLng}
                              onChange={(e) => setProfLng(Number(e.target.value))}
                              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white font-mono"
                            />
                          </div>
                        </div>

                        {/* Quick Presets for Coordinate */}
                        <div className="flex flex-wrap items-center gap-1.5 pt-1">
                          <span className="text-[11px] text-slate-400 font-semibold mr-1">Preset Koordinat:</span>
                          <button
                            type="button"
                            onClick={() => {
                              setProfLat(-6.9585);
                              setProfLng(110.2052);
                            }}
                            className="px-2.5 py-1 bg-emerald-950/60 hover:bg-emerald-900/80 text-emerald-300 rounded-lg text-[11px] font-bold border border-emerald-700/50"
                          >
                            Sudipayung, Kendal (-6.958, 110.205)
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setProfLat(-6.922);
                              setProfLng(110.204);
                            }}
                            className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-[11px] font-medium border border-slate-700"
                          >
                            Kota Kendal
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setProfLat(-6.993);
                              setProfLng(110.420);
                            }}
                            className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-[11px] font-medium border border-slate-700"
                          >
                            Kota Semarang
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setProfLat(-6.908);
                              setProfLng(109.731);
                            }}
                            className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-[11px] font-medium border border-slate-700"
                          >
                            Batang / Pekalongan
                          </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                          <div>
                            <label className="block font-bold text-slate-300 mb-1.5">Zona Waktu</label>
                            <select
                              value={profTimezone}
                              onChange={(e) => setProfTimezone(Number(e.target.value))}
                              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white"
                            >
                              <option value={7}>WIB (UTC+7)</option>
                              <option value={8}>WITA (UTC+8)</option>
                              <option value={9}>WIT (UTC+9)</option>
                            </select>
                          </div>

                          <div>
                            <label className="block font-bold text-slate-300 mb-1.5">Koreksi Waktu Ihtiyat (Menit)</label>
                            <input
                              type="number"
                              value={profIhtiyat}
                              onChange={(e) => setProfIhtiyat(Number(e.target.value))}
                              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white font-mono"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Section 3: Rekening Bank & QRIS */}
                      <div className="space-y-3 pt-3 border-t border-slate-800">
                        <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
                          3. Rekening Bank Resmi & QRIS Donasi
                        </h4>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block font-bold text-slate-300 mb-1.5">Nama Merchant QRIS</label>
                            <input
                              type="text"
                              value={profQrisMerchant}
                              onChange={(e) => setProfQrisMerchant(e.target.value)}
                              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white"
                            />
                          </div>

                          <div>
                            <label className="block font-bold text-slate-300 mb-1.5">NMID QRIS</label>
                            <input
                              type="text"
                              value={profQrisNmid}
                              onChange={(e) => setProfQrisNmid(e.target.value)}
                              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white font-mono"
                            />
                          </div>
                        </div>

                        {/* List Bank Accounts */}
                        <div className="space-y-3 pt-1">
                          <p className="text-[11px] font-bold text-slate-300">Daftar Rekening Bank yang Ditampilkan:</p>
                          <div className="space-y-2.5">
                            {profBankAccounts.map((acc, index) => (
                              <div key={acc.id} className="p-3 bg-slate-900 border border-slate-800 rounded-xl grid grid-cols-1 sm:grid-cols-4 gap-2 text-xs">
                                <div>
                                  <label className="block text-[10px] text-slate-400 mb-0.5">Nama Bank</label>
                                  <input
                                    type="text"
                                    value={acc.bankName}
                                    onChange={(e) => {
                                      const updated = [...profBankAccounts];
                                      updated[index] = { ...updated[index], bankName: e.target.value };
                                      setProfBankAccounts(updated);
                                    }}
                                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-white"
                                  />
                                </div>
                                <div>
                                  <label className="block text-[10px] text-slate-400 mb-0.5">No. Rekening</label>
                                  <input
                                    type="text"
                                    value={acc.accountNumber}
                                    onChange={(e) => {
                                      const updated = [...profBankAccounts];
                                      updated[index] = { ...updated[index], accountNumber: e.target.value };
                                      setProfBankAccounts(updated);
                                    }}
                                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-white font-mono"
                                  />
                                </div>
                                <div>
                                  <label className="block text-[10px] text-slate-400 mb-0.5">Atas Nama (a.n.)</label>
                                  <input
                                    type="text"
                                    value={acc.accountHolder}
                                    onChange={(e) => {
                                      const updated = [...profBankAccounts];
                                      updated[index] = { ...updated[index], accountHolder: e.target.value };
                                      setProfBankAccounts(updated);
                                    }}
                                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-white"
                                  />
                                </div>
                                <div>
                                  <label className="block text-[10px] text-slate-400 mb-0.5">Kategori / Pos</label>
                                  <input
                                    type="text"
                                    value={acc.category}
                                    onChange={(e) => {
                                      const updated = [...profBankAccounts];
                                      updated[index] = { ...updated[index], category: e.target.value as any };
                                      setProfBankAccounts(updated);
                                    }}
                                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-white"
                                  />
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="pt-2">
                        <button
                          type="submit"
                          className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-md transition cursor-pointer flex items-center space-x-2"
                        >
                          <Save className="w-4 h-4" />
                          <span>Simpan Seluruh Pembaruan Profil & Logo</span>
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}

              {/* ========================================================= */}
              {/* TAB: KELOLA MENU & NAVIGASI WEBSITE */}
              {/* ========================================================= */}
              {activeTab === 'menus' && (
                <div className="max-w-4xl space-y-6">
                  {/* Header / Intro */}
                  <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                    <div>
                      <h3 className="font-extrabold text-sm text-white flex items-center space-x-2">
                        <Menu className="w-4 h-4 text-emerald-400" />
                        <span>Pengaturan Menu & Tautan Navigasi Publik</span>
                      </h3>
                      <p className="text-xs text-slate-400 mt-1">
                        Kelola menu pintasan dan sub-kategori navigasi website yang muncul pada header dan mobile drawer.
                      </p>
                    </div>
                    <span className="text-xs font-bold px-3 py-1 bg-emerald-950/70 border border-emerald-700/50 text-emerald-300 rounded-full">
                      {customLinks.length} Tautan Aktif
                    </span>
                  </div>

                  {/* Form Tambah Menu Baru */}
                  <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-4">
                    <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center space-x-1.5">
                      <PlusCircle className="w-4 h-4 text-amber-400" />
                      <span>Tambah Menu / Tautan Baru</span>
                    </h4>

                    <form onSubmit={handleAddCustomLink} className="space-y-4 text-xs">
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div className="sm:col-span-2">
                          <label className="block font-bold text-slate-300 mb-1">Nama / Label Menu *</label>
                          <input
                            type="text"
                            required
                            placeholder="Contoh: Majelis Taklim Ibu-Ibu / Layanan TPA"
                            value={newLinkLabel}
                            onChange={(e) => setNewLinkLabel(e.target.value)}
                            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white"
                          />
                        </div>

                        <div>
                          <label className="block font-bold text-slate-300 mb-1">Grup Kategori Navigasi</label>
                          <select
                            value={newLinkCategory}
                            onChange={(e) => setNewLinkCategory(e.target.value as any)}
                            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2.5 text-xs text-white"
                          >
                            <option value="Ibadah & Majelis">Ibadah & Majelis</option>
                            <option value="Keuangan & Donasi">Keuangan & Donasi</option>
                            <option value="Jamaah & Lembaga">Jamaah & Lembaga</option>
                            <option value="Lainnya">Lainnya / Pintasan Khusus</option>
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block font-bold text-slate-300 mb-1">Tujuan Tautan / Href *</label>
                          <input
                            type="text"
                            required
                            placeholder="#kegiatan-kajian / #donasi-infaq / https://..."
                            value={newLinkHref}
                            onChange={(e) => setNewLinkHref(e.target.value)}
                            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white font-mono"
                          />
                          <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
                            <span className="text-[10px] text-slate-400">Target Pintasan Cepat:</span>
                            <button
                              type="button"
                              onClick={() => setNewLinkHref('#jadwal-shalat')}
                              className="text-[10px] text-emerald-400 hover:underline"
                            >
                              #jadwal-shalat
                            </button>
                            <button
                              type="button"
                              onClick={() => setNewLinkHref('#kegiatan-kajian')}
                              className="text-[10px] text-emerald-400 hover:underline"
                            >
                              #kegiatan-kajian
                            </button>
                            <button
                              type="button"
                              onClick={() => setNewLinkHref('#donasi-infaq')}
                              className="text-[10px] text-emerald-400 hover:underline"
                            >
                              #donasi-infaq
                            </button>
                            <button
                              type="button"
                              onClick={() => setNewLinkHref('#pengurus-dkm')}
                              className="text-[10px] text-emerald-400 hover:underline"
                            >
                              #pengurus-dkm
                            </button>
                          </div>
                        </div>

                        <div>
                          <label className="block font-bold text-slate-300 mb-1">Keterangan Singkat Sub-Menu</label>
                          <input
                            type="text"
                            placeholder="Deskripsi ringkas yang tampil di dropdown..."
                            value={newLinkDesc}
                            onChange={(e) => setNewLinkDesc(e.target.value)}
                            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white"
                          />
                        </div>
                      </div>

                      <div className="pt-2">
                        <button
                          type="submit"
                          className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl flex items-center space-x-2 shadow-md cursor-pointer transition"
                        >
                          <PlusCircle className="w-4 h-4" />
                          <span>Simpan & Tampilkan ke Menu Navigasi</span>
                        </button>
                      </div>
                    </form>
                  </div>

                  {/* List Menu Yang Sudah Ada */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                      Daftar Menu & Sub-Tautan Aktif
                    </h4>

                    <div className="grid grid-cols-1 gap-2.5">
                      {customLinks.map((link) => (
                        <div
                          key={link.id}
                          className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between gap-3 text-xs"
                        >
                          <div className="space-y-1 min-w-0">
                            <div className="flex items-center space-x-2">
                              <span className="font-bold text-white text-sm">{link.label}</span>
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-800 text-emerald-400 border border-slate-700">
                                {link.category}
                              </span>
                            </div>
                            <div className="flex items-center space-x-2 text-slate-400 text-xs">
                              <span className="font-mono text-emerald-400/90">{link.href}</span>
                              {link.description && (
                                <>
                                  <span>•</span>
                                  <span className="truncate">{link.description}</span>
                                </>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center space-x-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => handleDeleteCustomLink(link.id)}
                              className="p-2 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition cursor-pointer"
                              title="Hapus Menu"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* ========================================================= */}
              {/* TAB: BACKUP & DATABASE */}
              {/* ========================================================= */}
              {activeTab === 'backup' && (
                <div className="max-w-2xl space-y-5">
                  <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
                    <h3 className="font-extrabold text-sm text-white">1. Unduh Salinan Cadangan (Backup JSON)</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Unduh seluruh data website (susunan pengurus DKM, catatan kas, data donasi, basis jamaah, agenda kajian, dan foto galeri) ke dalam satu file offline berformat JSON.
                    </p>
                    <button
                      onClick={handleExportDataJSON}
                      className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl flex items-center space-x-2 shadow-md cursor-pointer transition"
                    >
                      <Download className="w-4 h-4" />
                      <span>Download Backup Lengkap (.JSON)</span>
                    </button>
                  </div>

                  <div className="p-5 rounded-2xl bg-rose-950/30 border border-rose-800/60 space-y-3">
                    <h3 className="font-extrabold text-sm text-rose-300">2. Setel Ulang Data Master (Reset Demo)</h3>
                    <p className="text-xs text-rose-200/80 leading-relaxed">
                      Mengembalikan seluruh data transaksi, susunan pengurus, jamaah, donasi, dan agenda ke data awal resmi Masjid Baitussalam Sudipayung.
                    </p>
                    <button
                      onClick={() => {
                        if (confirm('Yakin ingin mereset seluruh data ke data awal resmi DKM?')) {
                          resetToDefaultData();
                          showToast('Data berhasil direset ke data awal resmi.');
                        }
                      }}
                      className="px-5 py-2.5 bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs rounded-xl flex items-center space-x-2 shadow-md cursor-pointer transition"
                    >
                      <RefreshCw className="w-4 h-4" />
                      <span>Reset ke Data Awal Resmi</span>
                    </button>
                  </div>
                </div>
              )}

            </div>
          </main>

        </div>
      )}

    </div>
  );
};
