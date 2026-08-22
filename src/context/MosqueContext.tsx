import React, { createContext, useContext, useState, useEffect } from 'react';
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
import {
  INITIAL_MOSQUE_PROFILE,
  INITIAL_FINANCIAL_RECORDS,
  INITIAL_CAMPAIGNS,
  INITIAL_TRANSACTIONS,
  INITIAL_JAMAAH_MEMBERS,
  INITIAL_EVENTS,
  INITIAL_FRIDAY_SCHEDULES,
  INITIAL_ANNOUNCEMENTS,
  INITIAL_GALLERY,
  INITIAL_BROADCASTS,
  INITIAL_DKM_STAFF
} from '../data/initialData';

interface MosqueContextType {
  // Profile & DKM
  profile: MosqueProfile;
  updateProfile: (profile: Partial<MosqueProfile>) => void;
  dkmStaff: DKMStaff[];
  addDkmStaff: (staff: Omit<DKMStaff, 'id'>) => void;
  updateDkmStaff: (id: string, data: Partial<DKMStaff>) => void;
  deleteDkmStaff: (id: string) => void;
  
  // Financial Ledger
  financialRecords: FinancialRecord[];
  addFinancialRecord: (record: Omit<FinancialRecord, 'id'>) => void;
  deleteFinancialRecord: (id: string) => void;
  totalIncome: number;
  totalExpense: number;
  currentBalance: number;
  categoryBalances: {
    kasUtama: number;
    kasPembangunan: number;
    kasZakatYatim: number;
    kasAmbulance: number;
  };

  // Donations & Campaigns
  campaigns: DonationCampaign[];
  transactions: DonationTransaction[];
  createDonation: (txData: {
    campaignId: string;
    donorName: string;
    isAnonymous: boolean;
    phone: string;
    email?: string;
    amount: number;
    paymentMethod: DonationTransaction['paymentMethod'];
    doaOrMessage?: string;
  }) => DonationTransaction;
  verifyDonationTransaction: (id: string) => void;
  addCampaign: (campaign: Omit<DonationCampaign, 'id' | 'collectedAmount' | 'donorCount'>) => void;
  updateCampaign: (id: string, data: Partial<DonationCampaign>) => void;
  deleteCampaign: (id: string) => void;

  // Jamaah Management
  jamaahMembers: JamaahMember[];
  registerJamaah: (jamaah: Omit<JamaahMember, 'id' | 'nkj' | 'registeredDate' | 'status'>) => JamaahMember;
  verifyJamaah: (id: string) => void;
  updateJamaahRole: (id: string, role: JamaahMember['communityRole']) => void;
  deleteJamaah: (id: string) => void;

  // Events & Khotbah
  events: EventItem[];
  fridaySchedules: FridaySchedule[];
  addEvent: (event: Omit<EventItem, 'id' | 'registeredCount'>) => void;
  updateEvent: (id: string, data: Partial<EventItem>) => void;
  deleteEvent: (id: string) => void;
  rsvpEvent: (eventId: string, name: string, phone: string, count: number) => boolean;
  updateFridaySchedule: (index: number, schedule: FridaySchedule) => void;

  // Announcements & Broadcasts
  announcements: Announcement[];
  broadcasts: BroadcastNotification[];
  addAnnouncement: (announcement: Omit<Announcement, 'id' | 'date'>) => void;
  deleteAnnouncement: (id: string) => void;
  sendBroadcast: (broadcast: Omit<BroadcastNotification, 'id' | 'sentDate' | 'status'>) => BroadcastNotification;

  // Gallery
  gallery: PhotoGalleryItem[];
  addGalleryPhoto: (photo: Omit<PhotoGalleryItem, 'id' | 'likes'>) => void;
  deleteGalleryPhoto: (id: string) => void;
  likePhoto: (id: string) => void;

  // Auth & Admin state
  isAdminLoggedIn: boolean;
  adminRole: 'Ketua' | 'Bendahara' | 'Sekretaris' | 'Staff' | null;
  loginAdmin: (pin: string) => { success: boolean; role?: 'Ketua' | 'Bendahara' | 'Sekretaris' | 'Staff'; error?: string };
  logoutAdmin: () => void;

  // Reset & Backup
  resetToDefaultData: () => void;
  exportDatabaseJSON: () => string;
  importDatabaseJSON: (jsonStr: string) => boolean;
}

const MosqueContext = createContext<MosqueContextType | undefined>(undefined);

const STORAGE_KEYS = {
  PROFILE: 'masjid_profile_v1',
  FINANCE: 'masjid_finance_v1',
  CAMPAIGNS: 'masjid_campaigns_v1',
  TRANSACTIONS: 'masjid_transactions_v1',
  JAMAAH: 'masjid_jamaah_v1',
  EVENTS: 'masjid_events_v1',
  FRIDAY: 'masjid_friday_v1',
  ANNOUNCEMENTS: 'masjid_announcements_v1',
  GALLERY: 'masjid_gallery_v1',
  BROADCASTS: 'masjid_broadcasts_v1',
  DKM: 'masjid_dkm_v1',
  ADMIN_SESSION: 'masjid_admin_session_v1'
};

export const MosqueProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Load initial from local storage or default
  const [profile, setProfile] = useState<MosqueProfile>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.PROFILE);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // If profile was initialized with old Semarang coordinates or default, update to Kendal
        const isOldCoordinates = !parsed.coordinates || (parsed.coordinates.lat === -7.025 && parsed.coordinates.lng === 110.428);
        return {
          ...INITIAL_MOSQUE_PROFILE,
          ...parsed,
          kecamatan: parsed.kecamatan && parsed.kecamatan !== 'Sudipayung' && parsed.kecamatan !== 'Kec. Sudipayung' ? parsed.kecamatan : 'Kec. Ngampel',
          kota: parsed.kota && !parsed.kota.includes('Semarang') ? parsed.kota : 'Kabupaten Kendal, Jawa Tengah',
          kodePos: parsed.kodePos && parsed.kodePos !== '50552' ? parsed.kodePos : '51357',
          coordinates: isOldCoordinates ? INITIAL_MOSQUE_PROFILE.coordinates : parsed.coordinates,
          prayerSettings: {
            ...INITIAL_MOSQUE_PROFILE.prayerSettings,
            ...(parsed.prayerSettings || {}),
            locationLabel: parsed.prayerSettings?.locationLabel?.includes('Semarang') 
              ? INITIAL_MOSQUE_PROFILE.prayerSettings.locationLabel 
              : (parsed.prayerSettings?.locationLabel || INITIAL_MOSQUE_PROFILE.prayerSettings.locationLabel),
          }
        };
      } catch (e) {
        return INITIAL_MOSQUE_PROFILE;
      }
    }
    return INITIAL_MOSQUE_PROFILE;
  });

  const [dkmStaff, setDkmStaff] = useState<DKMStaff[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.DKM);
    return saved ? JSON.parse(saved) : INITIAL_DKM_STAFF;
  });

  const [financialRecords, setFinancialRecords] = useState<FinancialRecord[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.FINANCE);
    return saved ? JSON.parse(saved) : INITIAL_FINANCIAL_RECORDS;
  });

  const [campaigns, setCampaigns] = useState<DonationCampaign[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.CAMPAIGNS);
    return saved ? JSON.parse(saved) : INITIAL_CAMPAIGNS;
  });

  const [transactions, setTransactions] = useState<DonationTransaction[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.TRANSACTIONS);
    return saved ? JSON.parse(saved) : INITIAL_TRANSACTIONS;
  });

  const [jamaahMembers, setJamaahMembers] = useState<JamaahMember[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.JAMAAH);
    return saved ? JSON.parse(saved) : INITIAL_JAMAAH_MEMBERS;
  });

  const [events, setEvents] = useState<EventItem[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.EVENTS);
    return saved ? JSON.parse(saved) : INITIAL_EVENTS;
  });

  const [fridaySchedules, setFridaySchedules] = useState<FridaySchedule[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.FRIDAY);
    return saved ? JSON.parse(saved) : INITIAL_FRIDAY_SCHEDULES;
  });

  const [announcements, setAnnouncements] = useState<Announcement[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.ANNOUNCEMENTS);
    return saved ? JSON.parse(saved) : INITIAL_ANNOUNCEMENTS;
  });

  const [gallery, setGallery] = useState<PhotoGalleryItem[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.GALLERY);
    return saved ? JSON.parse(saved) : INITIAL_GALLERY;
  });

  const [broadcasts, setBroadcasts] = useState<BroadcastNotification[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.BROADCASTS);
    return saved ? JSON.parse(saved) : INITIAL_BROADCASTS;
  });

  const [adminRole, setAdminRole] = useState<'Ketua' | 'Bendahara' | 'Sekretaris' | 'Staff' | null>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.ADMIN_SESSION);
    return saved ? (JSON.parse(saved) as any) : null;
  });

  // Sync to LocalStorage
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(profile)); }, [profile]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.FINANCE, JSON.stringify(financialRecords)); }, [financialRecords]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.CAMPAIGNS, JSON.stringify(campaigns)); }, [campaigns]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(transactions)); }, [transactions]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.JAMAAH, JSON.stringify(jamaahMembers)); }, [jamaahMembers]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.EVENTS, JSON.stringify(events)); }, [events]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.FRIDAY, JSON.stringify(fridaySchedules)); }, [fridaySchedules]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.ANNOUNCEMENTS, JSON.stringify(announcements)); }, [announcements]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.GALLERY, JSON.stringify(gallery)); }, [gallery]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.BROADCASTS, JSON.stringify(broadcasts)); }, [broadcasts]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.DKM, JSON.stringify(dkmStaff)); }, [dkmStaff]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.ADMIN_SESSION, JSON.stringify(adminRole)); }, [adminRole]);

  // Financial calculations
  const totalIncome = financialRecords
    .filter((r) => r.type === 'pemasukan')
    .reduce((acc, curr) => acc + curr.amount, 0);

  const totalExpense = financialRecords
    .filter((r) => r.type === 'pengeluaran')
    .reduce((acc, curr) => acc + curr.amount, 0);

  const currentBalance = totalIncome - totalExpense;

  const categoryBalances = {
    kasUtama: financialRecords
      .filter((r) => r.fundCategory === 'Kas Utama (Operasional)')
      .reduce((acc, curr) => (curr.type === 'pemasukan' ? acc + curr.amount : acc - curr.amount), 0),
    kasPembangunan: financialRecords
      .filter((r) => r.fundCategory === 'Kas Pembangunan')
      .reduce((acc, curr) => (curr.type === 'pemasukan' ? acc + curr.amount : acc - curr.amount), 0),
    kasZakatYatim: financialRecords
      .filter((r) => r.fundCategory === 'Kas Zakat & Yatim')
      .reduce((acc, curr) => (curr.type === 'pemasukan' ? acc + curr.amount : acc - curr.amount), 0),
    kasAmbulance: financialRecords
      .filter((r) => r.fundCategory === 'Kas Ambulance')
      .reduce((acc, curr) => (curr.type === 'pemasukan' ? acc + curr.amount : acc - curr.amount), 0),
  };

  // Actions
  const updateProfile = (newProps: Partial<MosqueProfile>) => {
    setProfile((prev) => ({ ...prev, ...newProps }));
  };

  const addFinancialRecord = (recordData: Omit<FinancialRecord, 'id'>) => {
    const newRecord: FinancialRecord = {
      ...recordData,
      id: `fin-${Date.now()}`,
    };
    setFinancialRecords((prev) => [newRecord, ...prev]);
  };

  const deleteFinancialRecord = (id: string) => {
    setFinancialRecords((prev) => prev.filter((r) => r.id !== id));
  };

  const createDonation = (txData: {
    campaignId: string;
    donorName: string;
    isAnonymous: boolean;
    phone: string;
    email?: string;
    amount: number;
    paymentMethod: DonationTransaction['paymentMethod'];
    doaOrMessage?: string;
  }): DonationTransaction => {
    const campaign = campaigns.find((c) => c.id === txData.campaignId);
    const campaignTitle = campaign ? campaign.title : 'Infaq Umum Masjid Baitussalam';
    
    const now = new Date();
    const dateStr = now.toISOString().split('T')[0];
    const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
    const invoiceNum = `INV/BTS/${dateStr.replace(/-/g, '')}/${Math.floor(1000 + Math.random() * 9000)}`;

    const newTx: DonationTransaction = {
      id: `tx-${Date.now()}`,
      campaignId: txData.campaignId,
      campaignTitle,
      donorName: txData.isAnonymous ? 'Hamba Allah' : txData.donorName,
      isAnonymous: txData.isAnonymous,
      phone: txData.phone,
      email: txData.email,
      amount: txData.amount,
      paymentMethod: txData.paymentMethod,
      date: dateStr,
      time: timeStr,
      status: 'verified', // Instant verified for simulated secure UX
      doaOrMessage: txData.doaOrMessage,
      invoiceNumber: invoiceNum,
    };

    // Update transactions
    setTransactions((prev) => [newTx, ...prev]);

    // Update campaign collected amount & donor count
    if (txData.campaignId) {
      setCampaigns((prev) =>
        prev.map((c) => {
          if (c.id === txData.campaignId) {
            return {
              ...c,
              collectedAmount: c.collectedAmount + txData.amount,
              donorCount: c.donorCount + 1,
            };
          }
          return c;
        })
      );
    }

    // Automatically record to Financial Ledger
    let fundCat: FinancialRecord['fundCategory'] = 'Kas Utama (Operasional)';
    if (campaign?.category === 'Pembangunan') fundCat = 'Kas Pembangunan';
    else if (campaign?.category === 'Sosial & Yatim' || campaign?.category === 'Zakat') fundCat = 'Kas Zakat & Yatim';
    else if (campaign?.category === 'Ambulance') fundCat = 'Kas Ambulance';

    addFinancialRecord({
      date: dateStr,
      type: 'pemasukan',
      fundCategory: fundCat,
      category: `Donasi Online (${txData.paymentMethod})`,
      amount: txData.amount,
      description: `Infaq dari ${txData.isAnonymous ? 'Hamba Allah' : txData.donorName} untuk ${campaignTitle} (${invoiceNum})`,
      recordedBy: 'Sistem Donasi Digital',
      receiptNumber: invoiceNum,
    });

    return newTx;
  };

  const verifyDonationTransaction = (id: string) => {
    setTransactions((prev) =>
      prev.map((tx) => (tx.id === id ? { ...tx, status: 'verified' } : tx))
    );
  };

  const addCampaign = (campaignData: Omit<DonationCampaign, 'id' | 'collectedAmount' | 'donorCount'>) => {
    const newCamp: DonationCampaign = {
      ...campaignData,
      id: `cmp-${Date.now()}`,
      collectedAmount: 0,
      donorCount: 0,
    };
    setCampaigns((prev) => [newCamp, ...prev]);
  };

  const updateCampaign = (id: string, data: Partial<DonationCampaign>) => {
    setCampaigns((prev) => prev.map((c) => (c.id === id ? { ...c, ...data } : c)));
  };

  const deleteCampaign = (id: string) => {
    setCampaigns((prev) => prev.filter((c) => c.id !== id));
  };

  const registerJamaah = (jamaahData: Omit<JamaahMember, 'id' | 'nkj' | 'registeredDate' | 'status'>): JamaahMember => {
    const currentYear = new Date().getFullYear();
    const count = jamaahMembers.length + 1;
    const nkj = `BTS-${currentYear}-${count.toString().padStart(4, '0')}`;
    const dateStr = new Date().toISOString().split('T')[0];

    const newMember: JamaahMember = {
      ...jamaahData,
      id: `jm-${Date.now()}`,
      nkj,
      registeredDate: dateStr,
      status: 'active', // Auto-active for friendly instant digital ID issuance
    };

    setJamaahMembers((prev) => [newMember, ...prev]);
    return newMember;
  };

  const verifyJamaah = (id: string) => {
    setJamaahMembers((prev) =>
      prev.map((jm) => (jm.id === id ? { ...jm, status: 'active' } : jm))
    );
  };

  const updateJamaahRole = (id: string, role: JamaahMember['communityRole']) => {
    setJamaahMembers((prev) =>
      prev.map((jm) => (jm.id === id ? { ...jm, communityRole: role } : jm))
    );
  };

  const deleteJamaah = (id: string) => {
    setJamaahMembers((prev) => prev.filter((jm) => jm.id !== id));
  };

  const addEvent = (eventData: Omit<EventItem, 'id' | 'registeredCount'>) => {
    const newEvent: EventItem = {
      ...eventData,
      id: `evt-${Date.now()}`,
      registeredCount: 0,
      rsvpList: [],
    };
    setEvents((prev) => [newEvent, ...prev]);
  };

  const updateEvent = (id: string, data: Partial<EventItem>) => {
    setEvents((prev) => prev.map((ev) => (ev.id === id ? { ...ev, ...data } : ev)));
  };

  const deleteEvent = (id: string) => {
    setEvents((prev) => prev.filter((ev) => ev.id !== id));
  };

  const rsvpEvent = (eventId: string, name: string, phone: string, count: number): boolean => {
    let success = false;
    setEvents((prev) =>
      prev.map((ev) => {
        if (ev.id === eventId) {
          const newCount = ev.registeredCount + count;
          if (ev.quota && newCount > ev.quota) {
            return ev; // Quota exceeded
          }
          success = true;
          const rsvpEntry = {
            name,
            phone,
            count,
            timestamp: new Date().toLocaleString('id-ID'),
          };
          return {
            ...ev,
            registeredCount: newCount,
            rsvpList: [rsvpEntry, ...(ev.rsvpList || [])],
          };
        }
        return ev;
      })
    );
    return success;
  };

  const updateFridaySchedule = (index: number, schedule: FridaySchedule) => {
    setFridaySchedules((prev) => {
      const copy = [...prev];
      copy[index] = schedule;
      return copy;
    });
  };

  const addAnnouncement = (data: Omit<Announcement, 'id' | 'date'>) => {
    const newAnn: Announcement = {
      ...data,
      id: `ann-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
    };
    setAnnouncements((prev) => [newAnn, ...prev]);
  };

  const deleteAnnouncement = (id: string) => {
    setAnnouncements((prev) => prev.filter((a) => a.id !== id));
  };

  const sendBroadcast = (data: Omit<BroadcastNotification, 'id' | 'sentDate' | 'status'>): BroadcastNotification => {
    const now = new Date();
    const dateStr = `${now.toISOString().split('T')[0]} ${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
    
    const newBroadcast: BroadcastNotification = {
      ...data,
      id: `bc-${Date.now()}`,
      sentDate: dateStr,
      status: 'Terkirim',
    };

    setBroadcasts((prev) => [newBroadcast, ...prev]);
    return newBroadcast;
  };

  const addGalleryPhoto = (data: Omit<PhotoGalleryItem, 'id' | 'likes'>) => {
    const newPhoto: PhotoGalleryItem = {
      ...data,
      id: `gal-${Date.now()}`,
      likes: 0,
    };
    setGallery((prev) => [newPhoto, ...prev]);
  };

  const deleteGalleryPhoto = (id: string) => {
    setGallery((prev) => prev.filter((g) => g.id !== id));
  };

  const likePhoto = (id: string) => {
    setGallery((prev) =>
      prev.map((g) => (g.id === id ? { ...g, likes: g.likes + 1 } : g))
    );
  };

  const addDkmStaff = (data: Omit<DKMStaff, 'id'>) => {
    const newStaff: DKMStaff = {
      ...data,
      id: `dkm-${Date.now()}`,
    };
    setDkmStaff((prev) => [...prev, newStaff]);
  };

  const updateDkmStaff = (id: string, data: Partial<DKMStaff>) => {
    setDkmStaff((prev) => prev.map((s) => (s.id === id ? { ...s, ...data } : s)));
  };

  const deleteDkmStaff = (id: string) => {
    setDkmStaff((prev) => prev.filter((s) => s.id !== id));
  };

  const loginAdmin = (pin: string, requestedRole?: string): { success: boolean; role?: 'Ketua' | 'Bendahara' | 'Sekretaris' | 'Staff'; error?: string } => {
    const trimmed = pin.trim();

    // Map role strings to enum role
    let mappedRole: 'Ketua' | 'Bendahara' | 'Sekretaris' | 'Staff' = 'Ketua';
    if (requestedRole?.includes('Bendahara')) mappedRole = 'Bendahara';
    else if (requestedRole?.includes('Sekretaris')) mappedRole = 'Sekretaris';
    else if (requestedRole?.includes('Staff') || requestedRole?.includes('Marbot')) mappedRole = 'Staff';

    // Universal Master PINs: 123456, 1234, admin
    if (trimmed === '123456' || trimmed === '1234' || trimmed === 'admin') {
      setAdminRole(mappedRole);
      return { success: true, role: mappedRole };
    }

    // Role-specific PINs
    if (trimmed === '2233') {
      setAdminRole('Bendahara');
      return { success: true, role: 'Bendahara' };
    }
    if (trimmed === '3344') {
      setAdminRole('Sekretaris');
      return { success: true, role: 'Sekretaris' };
    }
    if (trimmed === '5566') {
      setAdminRole('Staff');
      return { success: true, role: 'Staff' };
    }

    return {
      success: false,
      error: 'PIN Keamanan tidak cocok. Gunakan PIN standar: 123456 atau PIN peran khusus.',
    };
  };

  const logoutAdmin = () => {
    setAdminRole(null);
  };

  const resetToDefaultData = () => {
    setProfile(INITIAL_MOSQUE_PROFILE);
    setFinancialRecords(INITIAL_FINANCIAL_RECORDS);
    setCampaigns(INITIAL_CAMPAIGNS);
    setTransactions(INITIAL_TRANSACTIONS);
    setJamaahMembers(INITIAL_JAMAAH_MEMBERS);
    setEvents(INITIAL_EVENTS);
    setFridaySchedules(INITIAL_FRIDAY_SCHEDULES);
    setAnnouncements(INITIAL_ANNOUNCEMENTS);
    setGallery(INITIAL_GALLERY);
    setBroadcasts(INITIAL_BROADCASTS);
    setDkmStaff(INITIAL_DKM_STAFF);
    localStorage.clear();
  };

  const exportDatabaseJSON = () => {
    const fullDb = {
      profile,
      financialRecords,
      campaigns,
      transactions,
      jamaahMembers,
      events,
      fridaySchedules,
      announcements,
      gallery,
      broadcasts,
      dkmStaff,
      exportedAt: new Date().toISOString(),
    };
    return JSON.stringify(fullDb, null, 2);
  };

  const importDatabaseJSON = (jsonStr: string): boolean => {
    try {
      const data = JSON.parse(jsonStr);
      if (data.profile) setProfile(data.profile);
      if (data.financialRecords) setFinancialRecords(data.financialRecords);
      if (data.campaigns) setCampaigns(data.campaigns);
      if (data.transactions) setTransactions(data.transactions);
      if (data.jamaahMembers) setJamaahMembers(data.jamaahMembers);
      if (data.events) setEvents(data.events);
      if (data.fridaySchedules) setFridaySchedules(data.fridaySchedules);
      if (data.announcements) setAnnouncements(data.announcements);
      if (data.gallery) setGallery(data.gallery);
      if (data.broadcasts) setBroadcasts(data.broadcasts);
      if (data.dkmStaff) setDkmStaff(data.dkmStaff);
      return true;
    } catch (e) {
      console.error('Failed to import database JSON', e);
      return false;
    }
  };

  return (
    <MosqueContext.Provider
      value={{
        profile,
        updateProfile,
        dkmStaff,
        addDkmStaff,
        updateDkmStaff,
        deleteDkmStaff,
        financialRecords,
        addFinancialRecord,
        deleteFinancialRecord,
        totalIncome,
        totalExpense,
        currentBalance,
        categoryBalances,
        campaigns,
        transactions,
        createDonation,
        verifyDonationTransaction,
        addCampaign,
        updateCampaign,
        deleteCampaign,
        jamaahMembers,
        registerJamaah,
        verifyJamaah,
        updateJamaahRole,
        deleteJamaah,
        events,
        fridaySchedules,
        addEvent,
        updateEvent,
        deleteEvent,
        rsvpEvent,
        updateFridaySchedule,
        announcements,
        broadcasts,
        addAnnouncement,
        deleteAnnouncement,
        sendBroadcast,
        gallery,
        addGalleryPhoto,
        deleteGalleryPhoto,
        likePhoto,
        isAdminLoggedIn: adminRole !== null,
        adminRole,
        loginAdmin,
        logoutAdmin,
        resetToDefaultData,
        exportDatabaseJSON,
        importDatabaseJSON,
      }}
    >
      {children}
    </MosqueContext.Provider>
  );
};

export const useMosque = () => {
  const context = useContext(MosqueContext);
  if (!context) {
    throw new Error('useMosque must be used within a MosqueProvider');
  }
  return context;
};
