import React, { useState, useEffect } from 'react';
import {
  Compass,
  ArrowRight,
  ShieldCheck,
  Users,
  DollarSign,
  Calendar,
  Volume2,
  Megaphone,
  CheckCircle,
  PhoneCall,
  Sparkles,
  ChevronRight
} from 'lucide-react';
import { useMosque } from '../context/MosqueContext';
import { calculatePrayerTimes, getNextPrayer, NextPrayerInfo } from '../utils/prayerCalculator';
import { formatRupiah, formatNumber } from '../utils/formatters';
import { playPrayerChime } from '../utils/audioAlert';

interface HeroSectionProps {
  onOpenDonationModal: () => void;
  onOpenRegistrationModal: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenDonationModal,
  onOpenRegistrationModal,
}) => {
  const { profile, currentBalance, jamaahMembers, fridaySchedules, announcements } = useMosque();
  
  const [nextPrayerInfo, setNextPrayerInfo] = useState<NextPrayerInfo | null>(null);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date();
      const pt = calculatePrayerTimes(now);
      const nextInfo = getNextPrayer(pt, now);
      setNextPrayerInfo(nextInfo);
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleTestAudio = () => {
    setIsPlayingAudio(true);
    playPrayerChime('adhan_chime');
    setTimeout(() => setIsPlayingAudio(false), 2500);
  };

  const nextFriday = fridaySchedules[0];
  const activeAnnouncements = announcements.filter((a) => a.isPinned);
  const pinnedAnn = activeAnnouncements.length > 0 ? activeAnnouncements[0] : announcements[0];

  return (
    <section id="beranda" className="relative bg-[#1A202C] text-white overflow-hidden pt-6 pb-14 border-b border-[#2D3748]">
      {/* Subtle Islamic Geometric Pattern Background Overlay */}
      <div 
        className="absolute inset-0 opacity-5 pointer-events-none bg-repeat"
        style={{
          backgroundImage: `radial-gradient(circle at 25px 25px, rgba(255, 215, 0, 0.4) 2%, transparent 0%), radial-gradient(circle at 75px 75px, rgba(5, 150, 105, 0.4) 2%, transparent 0%)`,
          backgroundSize: '100px 100px',
        }}
      />
      
      {/* Decorative Glows */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-[#059669]/15 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute -top-10 right-10 w-[350px] h-[250px] bg-[#F59E0B]/10 blur-[90px] rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Pinned Announcement Ticker */}
        {pinnedAnn && (
          <div className="mb-6 bg-[#2D3748]/90 backdrop-blur-md border border-slate-700 rounded-2xl p-2.5 sm:px-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-md">
            <div className="flex items-center space-x-2.5">
              <span className="inline-flex items-center space-x-1 bg-[#F59E0B] text-[#1A202C] px-2.5 py-0.5 rounded-full font-bold text-[11px] uppercase tracking-wider shadow-xs">
                <Megaphone className="w-3 h-3 text-[#1A202C]" />
                <span>Pengumuman</span>
              </span>
              <p className="text-xs sm:text-sm text-slate-200 font-medium line-clamp-1">
                <span className="font-bold text-white">{pinnedAnn.title}</span> — {pinnedAnn.content}
              </p>
            </div>
            <a
              href="#pengumuman"
              className="text-xs font-bold text-[#34D399] hover:text-emerald-300 flex items-center space-x-1 whitespace-nowrap self-end sm:self-auto shrink-0"
            >
              <span>Selengkapnya</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </a>
          </div>
        )}

        {/* Main Hero Header & Prayer Countdown Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Mosque Identity & CTAs */}
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#2D3748] border border-slate-700 text-[#34D399] text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-[#F59E0B]" />
              <span>Sistem Informasi & Manajemen Digital Masjid Terpadu</span>
            </div>

            <div className="space-y-2">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
                {profile.name}{' '}
                <span className="text-[#34D399]">
                  Sudipayung
                </span>
              </h1>
              <p className="text-base sm:text-lg text-slate-300 font-normal max-w-2xl">
                {profile.tagline}. Melayani ibadah, transparansi keuangan umat, pendataan jamaah digital, serta kepedulian sosial 24 jam.
              </p>
            </div>

            {/* Quick CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                id="hero-btn-donasi"
                onClick={onOpenDonationModal}
                className="px-5 py-3 rounded-xl font-bold text-sm bg-[#059669] hover:bg-[#047857] text-white shadow-md flex items-center space-x-2 transition-all active:scale-98"
              >
                <span>Salurkan Infaq & Donasi</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                id="hero-btn-daftar"
                onClick={onOpenRegistrationModal}
                className="px-5 py-3 rounded-xl font-bold text-sm bg-[#2D3748] hover:bg-slate-700 text-white border border-slate-600 flex items-center space-x-2 transition-all active:scale-98"
              >
                <Users className="w-4 h-4 text-[#34D399]" />
                <span>Pendaftaran Anggota Jamaah</span>
              </button>

              <a
                href="#jadwal-shalat"
                className="px-4 py-3 rounded-xl font-medium text-xs text-slate-300 hover:text-white hover:bg-white/5 transition flex items-center space-x-1.5"
              >
                <Compass className="w-4 h-4 text-[#F59E0B]" />
                <span>Lihat Jadwal Shalat</span>
              </a>
            </div>

            {/* Trust indicators */}
            <div className="pt-2 flex flex-wrap items-center gap-4 text-xs text-slate-300">
              <div className="flex items-center space-x-1.5">
                <CheckCircle className="w-4 h-4 text-[#34D399]" />
                <span>Laporan Kas Terbuka & Real-time</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <CheckCircle className="w-4 h-4 text-[#34D399]" />
                <span>QRIS Donasi & Kwitansi Resmi</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <CheckCircle className="w-4 h-4 text-[#34D399]" />
                <span>Kartu Jamaah Digital Terintegrasi</span>
              </div>
            </div>
          </div>

          {/* Right Column: Live Prayer Countdown Banner Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl bg-[#1A202C] border border-slate-700 p-6 shadow-xl relative overflow-hidden">
              <div className="flex items-center justify-between border-b border-slate-700/80 pb-4 mb-4">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 rounded-lg bg-[#059669] flex items-center justify-center text-white">
                    <Compass className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="text-xs font-bold text-slate-300 uppercase tracking-widest">
                      Shalat Berikutnya
                    </h2>
                    <p className="text-[11px] text-[#718096]">Zona Waktu Sudipayung (WIB)</p>
                  </div>
                </div>

                {/* Audio test chime button */}
                <button
                  onClick={handleTestAudio}
                  title="Simulasi / Uji Suara Pengingat Adzan"
                  className={`p-2 rounded-xl text-xs flex items-center space-x-1.5 transition ${
                    isPlayingAudio
                      ? 'bg-[#F59E0B] text-slate-950 font-bold'
                      : 'bg-[#2D3748] hover:bg-slate-700 text-slate-200 border border-slate-600'
                  }`}
                >
                  <Volume2 className={`w-3.5 h-3.5 ${isPlayingAudio ? 'animate-bounce' : ''}`} />
                  <span>{isPlayingAudio ? 'Adzan...' : 'Uji Bunyi'}</span>
                </button>
              </div>

              {nextPrayerInfo ? (
                <div className="space-y-4 text-center py-2">
                  <div className="inline-block px-3 py-1 rounded-full bg-[#059669]/20 text-[#34D399] border border-[#059669]/40 text-xs font-bold">
                    Menuju Waktu {nextPrayerInfo.nextPrayerName} ({nextPrayerInfo.nextPrayerTime} WIB)
                  </div>

                  <div className="font-mono text-4xl sm:text-5xl font-black tracking-wider text-white py-1">
                    {nextPrayerInfo.formattedCountdown}
                  </div>

                  <p className="text-xs text-slate-300">
                    Waktu saat ini sedang dalam periode:{' '}
                    <span className="font-bold text-white capitalize">
                      {nextPrayerInfo.currentPrayer}
                    </span>
                  </p>

                  {/* Progress bar */}
                  <div className="w-full bg-[#2D3748] rounded-full h-1.5 overflow-hidden">
                    <div
                      className="bg-[#059669] h-full rounded-full transition-all duration-1000"
                      style={{ width: `${nextPrayerInfo.progressPercent}%` }}
                    />
                  </div>
                </div>
              ) : (
                <div className="py-8 text-center text-sm text-slate-400">Menghitung jadwal...</div>
              )}

              <div className="mt-4 pt-3 border-t border-slate-700/80 flex items-center justify-between text-xs text-slate-300">
                <span className="text-[11px] text-[#718096]">Hisab Kemenag RI (+2m Ihtiyat)</span>
                <a href="#jadwal-shalat" className="text-[#34D399] hover:underline font-bold">
                  Lihat 5 Waktu &rarr;
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* 4 Summary Highlight KPI Cards */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Card 1: Saldo Kas Transparan */}
          <a
            href="#laporan-keuangan"
            className="group p-4 rounded-2xl bg-[#2D3748]/90 hover:bg-[#2D3748] border border-slate-700 hover:border-emerald-500 transition-all shadow-sm flex items-start space-x-3.5"
          >
            <div className="p-2.5 rounded-xl bg-[#059669] text-white group-hover:scale-105 transition-transform">
              <DollarSign className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-xs text-slate-300 font-medium">Saldo Kas Terbuka</p>
              <h3 className="text-lg font-bold text-white tracking-tight">
                {formatRupiah(currentBalance)}
              </h3>
              <p className="text-[11px] text-slate-400 group-hover:text-[#34D399] transition">
                Transparan & real-time &rarr;
              </p>
            </div>
          </a>

          {/* Card 2: Total Jamaah Terdaftar */}
          <a
            href="#data-jamaah"
            className="group p-4 rounded-2xl bg-[#2D3748]/90 hover:bg-[#2D3748] border border-slate-700 hover:border-emerald-500 transition-all shadow-sm flex items-start space-x-3.5"
          >
            <div className="p-2.5 rounded-xl bg-[#2D3748] border border-slate-600 text-[#34D399] group-hover:scale-105 transition-transform">
              <Users className="w-5 h-5 text-[#34D399]" />
            </div>
            <div>
              <p className="text-xs text-slate-300 font-medium">Jamaah Terdata Digital</p>
              <h3 className="text-lg font-bold text-white tracking-tight">
                {formatNumber(jamaahMembers.length)} Warga
              </h3>
              <p className="text-[11px] text-slate-400 group-hover:text-[#34D399] transition">
                Database RT 01 - RW 04 &rarr;
              </p>
            </div>
          </a>

          {/* Card 3: Khotbah Jumat Terdekat */}
          <a
            href="#kegiatan-kajian"
            className="group p-4 rounded-2xl bg-[#2D3748]/90 hover:bg-[#2D3748] border border-slate-700 hover:border-emerald-500 transition-all shadow-sm flex items-start space-x-3.5"
          >
            <div className="p-2.5 rounded-xl bg-[#2D3748] border border-slate-600 text-[#F59E0B] group-hover:scale-105 transition-transform">
              <Calendar className="w-5 h-5 text-[#F59E0B]" />
            </div>
            <div className="overflow-hidden">
              <p className="text-xs text-slate-300 font-medium">Khatib Jum'at Ini</p>
              <h3 className="text-sm font-bold text-white truncate">
                {nextFriday ? nextFriday.khatib.split('(')[0] : 'Ustadz Terjadwal'}
              </h3>
              <p className="text-[11px] text-slate-400 truncate">
                {nextFriday ? nextFriday.date : 'Pukul 11.45 WIB'}
              </p>
            </div>
          </a>

          {/* Card 4: Layanan Siaga Ambulans */}
          <div className="p-4 rounded-2xl bg-[#2D3748]/90 border border-slate-700 shadow-sm flex items-start justify-between">
            <div className="flex items-start space-x-3.5">
              <div className="p-2.5 rounded-xl bg-[#FEE2E2] text-[#B91C1C]">
                <PhoneCall className="w-5 h-5 text-[#B91C1C]" />
              </div>
              <div>
                <p className="text-xs text-slate-300 font-medium">Layanan Ambulans 24 Jam</p>
                <h3 className="text-sm font-bold text-white tracking-tight">Gratis Untuk Ummat</h3>
                <a
                  href={`https://wa.me/6281234567890?text=${encodeURIComponent(
                    'Assalamu’alaikum, butuh bantuan layanan Ambulans Masjid Baitussalam Sudipayung.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] text-rose-300 hover:text-white font-bold flex items-center space-x-1 mt-0.5"
                >
                  <span>Hubungi Hotline</span>
                  <ArrowRight className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
