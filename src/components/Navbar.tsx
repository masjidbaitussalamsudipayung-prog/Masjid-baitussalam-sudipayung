import React, { useState, useEffect } from 'react';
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
  ChevronDown
} from 'lucide-react';
import { useMosque } from '../context/MosqueContext';
import { getIndonesianHijriDate } from '../utils/prayerCalculator';

interface NavbarProps {
  onOpenAdminModal: () => void;
  onOpenDonationModal: () => void;
  onOpenRegistrationModal: () => void;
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
  const [scrolled, setScrolled] = useState(false);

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
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Beranda', href: '#beranda', icon: BookOpen },
    { label: 'Jadwal Shalat', href: '#jadwal-shalat', icon: Compass },
    { label: 'Keuangan Kas', href: '#laporan-keuangan', icon: DollarSign },
    { label: 'Donasi & Infaq', href: '#donasi-infaq', icon: Heart },
    { label: 'Data Jamaah', href: '#data-jamaah', icon: Users },
    { label: 'Pengurus DKM', href: '#pengurus-dkm', icon: ShieldCheck },
    { label: 'Kajian & Kegiatan', href: '#kegiatan-kajian', icon: Calendar },
    { label: 'Galeri Foto', href: '#galeri-dokumentasi', icon: ImageIcon },
  ];

  return (
    <header className="sticky top-0 z-40 w-full transition-all duration-200">
      {/* Top Notification & Live Clock Bar */}
      <div className="bg-[#1A202C] text-slate-200 text-xs px-4 py-1.5 border-b border-slate-800 shadow-inner">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center space-x-3 divide-x divide-slate-700">
            <div className="flex items-center space-x-1.5 text-[#34D399] font-medium">
              <span className="inline-block w-2 h-2 rounded-full bg-[#059669] shadow-[0_0_8px_#059669] animate-pulse" />
              <span>Sudipayung, Kab. Semarang</span>
            </div>
            <div className="pl-3 flex items-center space-x-1 text-slate-300">
              <Calendar className="w-3.5 h-3.5 text-[#F59E0B] inline" />
              <span>{currentDateStr}</span>
              <span className="text-[#34D399] font-semibold px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700 text-[11px]">
                {hijriDate}
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1.5 bg-slate-800 text-[#F59E0B] px-2.5 py-0.5 rounded-full font-mono text-[12px] font-semibold tracking-wider border border-slate-700 shadow-xs">
              <Clock className="w-3 h-3 text-[#F59E0B]" />
              <span>{currentTime} WIB</span>
            </div>

            {isAdminLoggedIn ? (
              <button
                onClick={onOpenAdminModal}
                className="flex items-center space-x-1.5 bg-[#059669] hover:bg-[#047857] text-white px-3 py-1.5 rounded-lg text-xs font-bold shadow-xs transition cursor-pointer"
                title="Buka Dashboard Edit & Hapus Data"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-amber-200" />
                <span>Dashboard Admin ({adminRole})</span>
                <span
                  onClick={(e) => {
                    e.stopPropagation();
                    logoutAdmin();
                  }}
                  title="Keluar Akun DKM"
                  className="text-white/80 hover:text-white ml-1 p-0.5"
                >
                  <LogOut className="w-3 h-3" />
                </span>
              </button>
            ) : (
              <button
                id="nav-btn-portal-dkm"
                onClick={onOpenAdminModal}
                className="flex items-center space-x-1.5 px-2.5 py-1 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-[#34D399] transition text-xs font-medium border border-slate-700 cursor-pointer"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-[#059669]" />
                <span>Dashboard Admin (Edit/Hapus)</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav
        className={`w-full transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-[#E2E8F0] py-2.5'
            : 'bg-white border-b border-[#E2E8F0] py-3.5 shadow-xs'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          {/* Brand Logo & Name */}
          <a href="#beranda" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 rounded-xl bg-[#059669] flex items-center justify-center text-white shadow-sm group-hover:bg-[#047857] transition-colors duration-200">
              <div className="relative">
                {/* Custom Mosque Dome Motif */}
                <div className="w-6 h-6 border-2 border-amber-300 rounded-t-full flex items-center justify-center relative">
                  <div className="w-1.5 h-1.5 bg-amber-300 rounded-full" />
                  <div className="absolute -top-1.5 w-1 h-1 bg-amber-300 rounded-full" />
                </div>
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="font-bold text-[#1A202C] text-lg tracking-tight group-hover:text-[#059669] transition">
                  {profile.name}
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-[#E1F2EB] text-[#059669]">
                  Sudipayung
                </span>
              </div>
              <p className="text-xs text-[#718096] line-clamp-1 font-medium">
                Pusat Syiar & Manajemen Jamaah Digital
              </p>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[#4A5568] hover:text-[#059669] hover:bg-[#F8FAFC] px-3 py-2 rounded-lg text-sm font-medium transition duration-150"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA Action Buttons */}
          <div className="hidden sm:flex items-center space-x-2.5">
            <button
              id="nav-btn-daftar-jamaah"
              onClick={onOpenRegistrationModal}
              className="inline-flex items-center space-x-1.5 px-3.5 py-2 text-xs font-bold text-[#4A5568] hover:text-[#1A202C] bg-white hover:bg-[#F8FAFC] border-2 border-[#EDF2F7] hover:border-[#CBD5E0] rounded-xl transition duration-150 shadow-xs active:scale-95"
            >
              <UserPlus className="w-3.5 h-3.5 text-[#059669]" />
              <span>Daftar Jamaah</span>
            </button>

            <button
              id="nav-btn-donasi"
              onClick={onOpenDonationModal}
              className="inline-flex items-center space-x-1.5 px-4 py-2 text-xs font-bold text-white bg-[#059669] hover:bg-[#047857] shadow-sm rounded-xl transition duration-150 active:scale-95"
            >
              <Heart className="w-3.5 h-3.5 text-rose-200 fill-rose-200" />
              <span>Infaq & Donasi</span>
            </button>

            {isAdminLoggedIn && (
              <button
                onClick={onOpenAdminModal}
                className="p-2 bg-[#1A202C] text-white hover:bg-slate-800 rounded-xl transition text-xs flex items-center space-x-1 shadow-xs border border-slate-700"
                title="Kelola Portal DKM"
              >
                <ShieldCheck className="w-4 h-4 text-[#F59E0B]" />
                <ChevronDown className="w-3 h-3 text-slate-400" />
              </button>
            )}
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex items-center space-x-2 lg:hidden">
            <button
              onClick={onOpenDonationModal}
              className="px-3 py-1.5 text-xs font-bold text-white bg-[#059669] rounded-lg sm:hidden flex items-center space-x-1"
            >
              <Heart className="w-3 h-3 text-rose-200" />
              <span>Donasi</span>
            </button>
            <button
              id="nav-mobile-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-[#2D3748] hover:bg-[#F8FAFC] hover:text-[#059669] focus:outline-hidden"
              aria-label="Buka Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#E2E8F0] bg-white px-4 pt-3 pb-6 space-y-2 shadow-xl animate-in slide-in-from-top duration-200">
            <div className="grid grid-cols-1 gap-1">
              {navLinks.map((link) => {
                const IconComponent = link.icon;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center space-x-3 px-3 py-2.5 rounded-lg text-slate-700 hover:bg-[#F8FAFC] hover:text-[#059669] font-medium text-sm transition"
                  >
                    <IconComponent className="w-4 h-4 text-[#059669]" />
                    <span>{link.label}</span>
                  </a>
                );
              })}
            </div>

            <div className="pt-3 border-t border-[#EDF2F7] grid grid-cols-2 gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenRegistrationModal();
                }}
                className="flex items-center justify-center space-x-1.5 py-2.5 px-3 bg-white text-[#4A5568] rounded-xl font-bold text-xs border border-[#CBD5E0]"
              >
                <UserPlus className="w-4 h-4 text-[#059669]" />
                <span>Daftar Jamaah</span>
              </button>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenDonationModal();
                }}
                className="flex items-center justify-center space-x-1.5 py-2.5 px-3 bg-[#059669] text-white rounded-xl font-bold text-xs shadow-xs"
              >
                <Heart className="w-4 h-4 text-rose-200 fill-rose-200" />
                <span>Infaq Online</span>
              </button>
            </div>

            <div className="pt-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAdminModal();
                }}
                className="w-full py-2 px-3 bg-[#1A202C] text-[#34D399] rounded-xl font-bold text-xs flex items-center justify-center space-x-2"
              >
                <ShieldCheck className="w-4 h-4 text-[#F59E0B]" />
                <span>{isAdminLoggedIn ? `Portal Pengurus (${adminRole})` : 'Masuk Portal Pengurus DKM'}</span>
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
