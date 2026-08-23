import React, { useState, useEffect, useRef } from 'react';
import {
  Clock,
  Calendar,
  Heart,
  UserPlus,
  ShieldCheck,
  Menu,
  X,
  Compass,
  DollarSign,
  Users,
  Image as ImageIcon,
  BookOpen,
  LogOut,
  ChevronDown,
  QrCode,
  Sparkles,
  Layers,
  FileText
} from 'lucide-react';
import { useMosque } from '../context/MosqueContext';
import { getIndonesianHijriDate } from '../utils/prayerCalculator';

interface NavbarProps {
  onOpenAdminModal: (tab?: any) => void;
  onOpenDonationModal: () => void;
  onOpenRegistrationModal: () => void;
}

interface SubMenuItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  description: string;
  badge?: string;
}

interface MenuGroup {
  id: string;
  label: string;
  icon?: React.ComponentType<{ className?: string }>;
  href?: string;
  children?: SubMenuItem[];
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenAdminModal,
  onOpenDonationModal,
  onOpenRegistrationModal,
}) => {
  const { profile, isAdminLoggedIn, adminRole, logoutAdmin } = useMosque();
  const [currentTime, setCurrentTime] = useState<string>('');
  const [currentDateStr, setCurrentDateStr] = useState<string>('');
  const [hijriDate, setHijriDate] = useState<string>('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileExpandedGroup, setMobileExpandedGroup] = useState<string | null>('ibadah');
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleTimeString('id-ID', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        })
      );
      setCurrentDateStr(
        now.toLocaleDateString('id-ID', {
          weekday: 'short',
          day: 'numeric',
          month: 'short',
          year: 'numeric',
        })
      );
      setHijriDate(getIndonesianHijriDate(now));
    };

    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  // Grouped Menu Navigation Structure
  const menuGroups: MenuGroup[] = [
    {
      id: 'beranda',
      label: 'Beranda',
      href: '#beranda',
      icon: BookOpen,
    },
    {
      id: 'ibadah',
      label: 'Ibadah & Majelis',
      icon: Compass,
      children: [
        {
          label: 'Jadwal Shalat & Imsak',
          href: '#jadwal-shalat',
          icon: Compass,
          description: 'Waktu 5 waktu, hisab & hitung mundur adzan',
          badge: 'Live',
        },
        {
          label: 'Kajian & Kegiatan',
          href: '#kegiatan-kajian',
          icon: Calendar,
          description: 'Jadwal majelis taklim, pengajian & PHBI',
        },
        {
          label: 'Jadwal Petugas Jum\'at',
          href: '#petugas-jumat',
          icon: FileText,
          description: 'Khatib, imam, muadzin & bilal pekan ini',
        },
      ],
    },
    {
      id: 'keuangan',
      label: 'Keuangan & Donasi',
      icon: DollarSign,
      children: [
        {
          label: 'Rekening Bank & QRIS',
          href: '#rekening-qris',
          icon: QrCode,
          description: 'BSI, BCA, Mandiri, BRI & barcode QRIS resmi',
          badge: 'Resmi',
        },
        {
          label: 'Laporan Kas & Transparansi',
          href: '#laporan-keuangan',
          icon: DollarSign,
          description: 'Arus kas masuk, keluar & grafik keuangan',
        },
        {
          label: 'Program Infaq & Donasi',
          href: '#donasi-infaq',
          icon: Heart,
          description: 'Salurkan sedekah pembangunan & sosial',
        },
      ],
    },
    {
      id: 'kelembagaan',
      label: 'Jamaah & Lembaga',
      icon: Users,
      children: [
        {
          label: 'Data Jamaah Warga',
          href: '#data-jamaah',
          icon: Users,
          description: 'Statistik warga, jamaah tetap & digital ID',
        },
        {
          label: 'Pengurus DKM Masjid',
          href: '#pengurus-dkm',
          icon: ShieldCheck,
          description: 'Susunan takmir, penasihat & struktur pengurus',
        },
        {
          label: 'Dokumentasi & Galeri',
          href: '#galeri-dokumentasi',
          icon: ImageIcon,
          description: 'Foto kegiatan, renovasi & arsip majelis',
        },
      ],
    },
    ...(profile.customLinks && profile.customLinks.length > 0
      ? [
          {
            id: 'menu-tambahan',
            label: 'Menu Lainnya',
            icon: Sparkles,
            children: profile.customLinks.map((link) => ({
              label: link.title,
              href: link.url,
              icon: FileText,
              description: 'Tautan kustom informasi & layanan',
            })),
          },
        ]
      : []),
  ];

  return (
    <header ref={navRef} className="sticky top-0 z-40 w-full transition-all duration-200">
      {/* Top Notification & Live Clock Bar - Mobile Optimized */}
      <div className="bg-[#1A202C] text-slate-200 text-xs px-3 sm:px-4 py-1.5 border-b border-slate-800 shadow-inner">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
          {/* Location & Hijri */}
          <div className="flex items-center space-x-2 sm:space-x-3 overflow-hidden text-ellipsis whitespace-nowrap">
            <div className="flex items-center space-x-1.5 text-[#34D399] font-medium shrink-0">
              <span className="inline-block w-2 h-2 rounded-full bg-[#059669] shadow-[0_0_8px_#059669] animate-pulse" />
              <span className="text-[11px] sm:text-xs font-semibold">Sudipayung, Kab. Kendal</span>
            </div>
            
            <div className="hidden md:flex items-center space-x-1 text-slate-300 pl-3 border-l border-slate-700">
              <Calendar className="w-3.5 h-3.5 text-[#F59E0B] inline" />
              <span>{currentDateStr}</span>
              <span className="text-[#34D399] font-semibold px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700 text-[11px]">
                {hijriDate}
              </span>
            </div>
          </div>

          {/* Clock & Portal trigger */}
          <div className="flex items-center space-x-2 sm:space-x-3 shrink-0">
            <div className="flex items-center space-x-1 bg-slate-800 text-[#F59E0B] px-2 sm:px-2.5 py-0.5 rounded-full font-mono text-[11px] sm:text-[12px] font-semibold tracking-wider border border-slate-700 shadow-xs">
              <Clock className="w-3 h-3 text-[#F59E0B]" />
              <span>{currentTime} WIB</span>
            </div>

            {isAdminLoggedIn ? (
              <button
                onClick={onOpenAdminModal}
                className="flex items-center space-x-1.5 bg-[#059669] hover:bg-[#047857] text-white px-2.5 py-1 rounded-lg text-[11px] sm:text-xs font-bold shadow-xs transition cursor-pointer"
                title="Buka Dashboard Edit & Hapus Data"
              >
                <ShieldCheck className="w-3 h-3 text-amber-200" />
                <span className="hidden sm:inline">Admin ({adminRole})</span>
                <span className="sm:hidden">Admin</span>
                <span
                  onClick={(e) => {
                    e.stopPropagation();
                    logoutAdmin();
                  }}
                  title="Keluar Akun DKM"
                  className="text-white/80 hover:text-white ml-0.5 p-0.5"
                >
                  <LogOut className="w-3 h-3" />
                </span>
              </button>
            ) : (
              <button
                id="nav-btn-portal-dkm"
                onClick={onOpenAdminModal}
                className="hidden sm:flex items-center space-x-1.5 px-2.5 py-1 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-[#34D399] transition text-xs font-medium border border-slate-700 cursor-pointer"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-[#059669]" />
                <span>Dashboard Admin</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav
        className={`w-full transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-[#E2E8F0] py-2 sm:py-2.5'
            : 'bg-white border-b border-[#E2E8F0] py-2.5 sm:py-3 shadow-xs'
        }`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 flex items-center justify-between">
          {/* Brand Logo & Name */}
          <div className="flex items-center space-x-2">
            <a href="#beranda" className="flex items-center space-x-2.5 sm:space-x-3 group shrink-0">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#059669] flex items-center justify-center text-white shadow-sm group-hover:bg-[#047857] transition-colors duration-200 shrink-0 overflow-hidden">
                {profile.logoUrl ? (
                  <img
                    src={profile.logoUrl}
                    alt={profile.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="relative">
                    {/* Mosque Dome Motif */}
                    <div className="w-5 h-5 sm:w-6 sm:h-6 border-2 border-amber-300 rounded-t-full flex items-center justify-center relative">
                      <div className="w-1.5 h-1.5 bg-amber-300 rounded-full" />
                      <div className="absolute -top-1.5 w-1 h-1 bg-amber-300 rounded-full" />
                    </div>
                  </div>
                )}
              </div>
              <div className="min-w-0">
                <div className="flex items-center space-x-1.5">
                  <span className="font-bold text-[#1A202C] text-base sm:text-lg tracking-tight group-hover:text-[#059669] transition truncate">
                    {profile.name}
                  </span>
                  <span className="hidden xs:inline-block text-[9px] sm:text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-[#E1F2EB] text-[#059669] shrink-0">
                    Sudipayung Kendal
                  </span>
                </div>
                <p className="text-[11px] sm:text-xs text-[#718096] truncate font-medium max-w-[200px] sm:max-w-none">
                  Pusat Syiar & Jamaah Digital
                </p>
              </div>
            </a>
          </div>

          {/* Desktop Compact Grouped Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {menuGroups.map((group) => {
              if (group.href) {
                return (
                  <a
                    key={group.id}
                    href={group.href}
                    className="text-[#4A5568] hover:text-[#059669] hover:bg-[#F8FAFC] px-3.5 py-2 rounded-lg text-sm font-semibold transition duration-150 flex items-center space-x-1.5"
                  >
                    {group.icon && <group.icon className="w-4 h-4 text-[#059669]" />}
                    <span>{group.label}</span>
                  </a>
                );
              }

              const isOpen = openDropdown === group.id;

              return (
                <div
                  key={group.id}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(group.id)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    onClick={() => setOpenDropdown(isOpen ? null : group.id)}
                    className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition duration-150 flex items-center space-x-1.5 cursor-pointer ${
                      isOpen
                        ? 'bg-[#E1F2EB] text-[#059669]'
                        : 'text-[#4A5568] hover:text-[#059669] hover:bg-[#F8FAFC]'
                    }`}
                  >
                    {group.icon && <group.icon className="w-4 h-4 text-[#059669]" />}
                    <span>{group.label}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#059669]' : 'text-slate-400'
                      }`}
                    />
                  </button>

                  {/* Dropdown Menu Box */}
                  {isOpen && (
                    <div className="absolute top-full left-0 mt-1 w-72 bg-white rounded-2xl shadow-xl border border-slate-200 py-2.5 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                      <div className="px-3 pb-1.5 mb-1 border-b border-slate-100 flex items-center justify-between">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                          {group.label}
                        </span>
                        <Sparkles className="w-3 h-3 text-emerald-500" />
                      </div>

                      <div className="space-y-0.5 px-1.5">
                        {group.children?.map((sub) => {
                          const SubIcon = sub.icon;
                          return (
                            <a
                              key={sub.href}
                              href={sub.href}
                              onClick={() => setOpenDropdown(null)}
                              className="group/item flex items-start space-x-3 p-2.5 rounded-xl hover:bg-slate-50 transition"
                            >
                              <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 group-hover/item:bg-emerald-600 group-hover/item:text-white transition">
                                <SubIcon className="w-4 h-4" />
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between">
                                  <span className="text-xs font-bold text-slate-800 group-hover/item:text-emerald-700 transition">
                                    {sub.label}
                                  </span>
                                  {sub.badge && (
                                    <span className="text-[9px] font-bold px-1.5 py-0.2 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                                      {sub.badge}
                                    </span>
                                  )}
                                </div>
                                <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                                  {sub.description}
                                </p>
                              </div>
                            </a>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Desktop CTA Action Buttons */}
          <div className="hidden sm:flex items-center space-x-2.5">
            <button
              id="nav-btn-daftar-jamaah"
              onClick={onOpenRegistrationModal}
              className="inline-flex items-center space-x-1.5 px-3.5 py-2 text-xs font-bold text-[#4A5568] hover:text-[#1A202C] bg-white hover:bg-[#F8FAFC] border-2 border-[#EDF2F7] hover:border-[#CBD5E0] rounded-xl transition duration-150 shadow-xs active:scale-95 cursor-pointer"
            >
              <UserPlus className="w-3.5 h-3.5 text-[#059669]" />
              <span>Daftar Jamaah</span>
            </button>

            <button
              id="nav-btn-donasi"
              onClick={onOpenDonationModal}
              className="inline-flex items-center space-x-1.5 px-4 py-2 text-xs font-bold text-white bg-[#059669] hover:bg-[#047857] shadow-sm rounded-xl transition duration-150 active:scale-95 cursor-pointer"
            >
              <Heart className="w-3.5 h-3.5 text-rose-200 fill-rose-200" />
              <span>Infaq & Donasi</span>
            </button>

            {isAdminLoggedIn && (
              <button
                onClick={onOpenAdminModal}
                className="p-2 bg-[#1A202C] text-white hover:bg-slate-800 rounded-xl transition text-xs flex items-center space-x-1 shadow-xs border border-slate-700 cursor-pointer"
                title="Kelola Portal DKM"
              >
                <ShieldCheck className="w-4 h-4 text-[#F59E0B]" />
                <ChevronDown className="w-3 h-3 text-slate-400" />
              </button>
            )}
          </div>

          {/* Mobile Right Controls: Quick Donasi & Hamburger Menu Button */}
          <div className="flex items-center space-x-2 lg:hidden">
            <button
              onClick={onOpenDonationModal}
              className="px-3 py-1.5 text-xs font-bold text-white bg-[#059669] hover:bg-[#047857] rounded-xl flex items-center space-x-1 shadow-xs active:scale-95 cursor-pointer"
            >
              <Heart className="w-3.5 h-3.5 text-rose-200 fill-rose-200" />
              <span>Donasi</span>
            </button>

            <button
              id="nav-mobile-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl text-[#2D3748] bg-slate-100 hover:bg-slate-200 hover:text-[#059669] transition focus:outline-hidden cursor-pointer min-w-[44px] min-h-[44px] flex items-center justify-center"
              aria-label="Buka Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Full-Screen / Drawer Overlay Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#E2E8F0] bg-white px-4 pt-3 pb-6 space-y-3 shadow-2xl animate-in slide-in-from-top duration-200 max-h-[82vh] overflow-y-auto">
            {/* Quick direct link */}
            <a
              href="#beranda"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center space-x-3 px-3.5 py-2.5 rounded-xl bg-slate-50 text-slate-800 font-bold text-sm border border-slate-200/80 active:bg-slate-100"
            >
              <BookOpen className="w-4 h-4 text-[#059669]" />
              <span>Beranda Utama</span>
            </a>

            {/* Grouped Accordions in Mobile */}
            <div className="space-y-2">
              {menuGroups
                .filter((g) => g.children)
                .map((group) => {
                  const isExpanded = mobileExpandedGroup === group.id;
                  const GroupIcon = group.icon || Layers;

                  return (
                    <div
                      key={group.id}
                      className="border border-slate-200/90 rounded-2xl p-2 bg-slate-50/70 overflow-hidden shadow-2xs"
                    >
                      <button
                        type="button"
                        onClick={() => setMobileExpandedGroup(isExpanded ? null : group.id)}
                        className="w-full flex items-center justify-between p-2 text-xs font-extrabold uppercase tracking-wider text-slate-700 min-h-[40px] cursor-pointer"
                      >
                        <div className="flex items-center space-x-2.5">
                          <GroupIcon className="w-4 h-4 text-emerald-600" />
                          <span>{group.label}</span>
                        </div>
                        <ChevronDown
                          className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                            isExpanded ? 'rotate-180 text-emerald-600' : ''
                          }`}
                        />
                      </button>

                      {isExpanded && (
                        <div className="mt-1 space-y-1 pt-1.5 border-t border-slate-200/70 animate-in fade-in duration-150">
                          {group.children?.map((sub) => {
                            const SubIcon = sub.icon;
                            return (
                              <a
                                key={sub.href}
                                href={sub.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className="flex items-center justify-between p-2.5 rounded-xl hover:bg-white active:bg-emerald-50 text-slate-700 hover:text-emerald-700 transition"
                              >
                                <div className="flex items-center space-x-2.5">
                                  <div className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                                    <SubIcon className="w-3.5 h-3.5" />
                                  </div>
                                  <div>
                                    <span className="text-xs font-bold block text-slate-800">{sub.label}</span>
                                    <span className="text-[10px] text-slate-500 line-clamp-1">{sub.description}</span>
                                  </div>
                                </div>
                                {sub.badge && (
                                  <span className="text-[9px] font-bold px-1.5 py-0.2 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200 shrink-0 ml-1">
                                    {sub.badge}
                                  </span>
                                )}
                              </a>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
            </div>

            {/* Quick Action CTAs */}
            <div className="pt-2 border-t border-[#EDF2F7] grid grid-cols-2 gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenRegistrationModal();
                }}
                className="flex items-center justify-center space-x-1.5 py-3 px-3 bg-white text-[#4A5568] rounded-xl font-bold text-xs border border-[#CBD5E0] shadow-xs active:bg-slate-50 cursor-pointer min-h-[44px]"
              >
                <UserPlus className="w-4 h-4 text-[#059669]" />
                <span>Daftar Jamaah</span>
              </button>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenDonationModal();
                }}
                className="flex items-center justify-center space-x-1.5 py-3 px-3 bg-[#059669] text-white rounded-xl font-bold text-xs shadow-xs active:bg-[#047857] cursor-pointer min-h-[44px]"
              >
                <Heart className="w-4 h-4 text-rose-200 fill-rose-200" />
                <span>Infaq Online</span>
              </button>
            </div>

            <div className="pt-1">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAdminModal();
                }}
                className="w-full py-3 px-3 bg-[#1A202C] text-[#34D399] hover:bg-slate-800 rounded-xl font-bold text-xs flex items-center justify-center space-x-2 shadow-xs cursor-pointer min-h-[44px]"
              >
                <ShieldCheck className="w-4 h-4 text-[#F59E0B]" />
                <span>{isAdminLoggedIn ? `Dashboard Admin (${adminRole})` : 'Dashboard Admin (Edit/Hapus Data)'}</span>
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
