import React, { useState, useEffect, useMemo } from 'react';
import {
  Compass,
  Volume2,
  Calendar,
  MapPin,
  Clock,
  Printer,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Info
} from 'lucide-react';
import {
  calculatePrayerTimes,
  getNextPrayer,
  DEFAULT_LOCATION,
  GeoLocation,
  PRAYER_NAMES_ID,
  PrayerKey
} from '../utils/prayerCalculator';
import { playPrayerChime } from '../utils/audioAlert';

const CITIES: { name: string; loc: GeoLocation }[] = [
  { name: 'Sudipayung (Kab. Semarang)', loc: { latitude: -7.025, longitude: 110.428, timeZone: 7 } },
  { name: 'Kota Semarang', loc: { latitude: -6.993, longitude: 110.420, timeZone: 7 } },
  { name: 'Kota Solo / Surakarta', loc: { latitude: -7.575, longitude: 110.824, timeZone: 7 } },
  { name: 'DKI Jakarta', loc: { latitude: -6.208, longitude: 106.845, timeZone: 7 } },
  { name: 'Kota Bandung', loc: { latitude: -6.917, longitude: 107.619, timeZone: 7 } },
  { name: 'Kota Surabaya', loc: { latitude: -7.257, longitude: 112.752, timeZone: 7 } },
  { name: 'D.I. Yogyakarta', loc: { latitude: -7.795, longitude: 110.369, timeZone: 7 } },
];

export const PrayerTimesSection: React.FC = () => {
  const [selectedCity, setSelectedCity] = useState(CITIES[0]);
  const [currentDate, setCurrentDate] = useState<Date>(new Date());
  const [activeTab, setActiveTab] = useState<'harian' | 'bulanan'>('harian');
  const [monthOffset, setMonthOffset] = useState<number>(0);
  const [playingKey, setPlayingKey] = useState<string | null>(null);

  // Auto refresh every second
  const [now, setNow] = useState<Date>(new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const todayPrayerTimes = useMemo(() => {
    return calculatePrayerTimes(currentDate, selectedCity.loc);
  }, [currentDate, selectedCity]);

  const nextPrayer = useMemo(() => {
    return getNextPrayer(todayPrayerTimes, now);
  }, [todayPrayerTimes, now]);

  // Generate monthly timetable
  const monthlyTimes = useMemo(() => {
    const targetDate = new Date();
    targetDate.setMonth(targetDate.getMonth() + monthOffset);
    const year = targetDate.getFullYear();
    const month = targetDate.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const days = [];
    for (let d = 1; d <= daysInMonth; d++) {
      const dt = new Date(year, month, d);
      days.push({
        dayNum: d,
        dateObj: dt,
        times: calculatePrayerTimes(dt, selectedCity.loc),
      });
    }
    return {
      monthName: targetDate.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' }),
      days,
    };
  }, [monthOffset, selectedCity]);

  const handleTestAdzan = (key: string) => {
    setPlayingKey(key);
    playPrayerChime('adhan_chime');
    setTimeout(() => setPlayingKey(null), 2500);
  };

  const handleDetectGPS = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setSelectedCity({
            name: `Lokasi GPS Anda (${pos.coords.latitude.toFixed(3)}, ${pos.coords.longitude.toFixed(3)})`,
            loc: {
              latitude: pos.coords.latitude,
              longitude: pos.coords.longitude,
              timeZone: 7,
            },
          });
        },
        () => {
          alert('Izin lokasi tidak diberikan. Menggunakan koordinat Sudipayung.');
        }
      );
    }
  };

  const prayerCards: { key: PrayerKey; name: string; time: string; sub?: string }[] = [
    { key: 'imsak', name: 'Imsak', time: todayPrayerTimes.imsak, sub: 'Batas Sahur' },
    { key: 'subuh', name: 'Subuh', time: todayPrayerTimes.subuh, sub: 'Fajar Shadiq' },
    { key: 'terbit', name: 'Syuruq / Terbit', time: todayPrayerTimes.terbit, sub: 'Matahari Terbit' },
    { key: 'dhuha', name: 'Dhuha', time: todayPrayerTimes.dhuha, sub: 'Awal Waktu Dhuha' },
    { key: 'dhuhr', name: 'Dzuhur', time: todayPrayerTimes.dhuhr, sub: 'Tergelincir Matahari' },
    { key: 'ashar', name: 'Ashar', time: todayPrayerTimes.ashar, sub: 'Bayangan 1x Tinggi' },
    { key: 'maghrib', name: 'Maghrib', time: todayPrayerTimes.maghrib, sub: 'Buka Puasa' },
    { key: 'isya', name: 'Isya', time: todayPrayerTimes.isya, sub: 'Hilang Syafaq Merah' },
  ];

  return (
    <section id="jadwal-shalat" className="py-12 bg-[#F4F7F6] border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-[#E1F2EB] text-[#059669] text-xs font-bold mb-2">
              <Compass className="w-3.5 h-3.5 text-[#059669]" />
              <span>Akurasi Hisab Kemenag RI (+2 Menit Ihtiyat)</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1A202C] tracking-tight">
              Jadwal Shalat & Waktu Ibadah
            </h2>
            <p className="text-sm text-[#718096] mt-1 font-medium">
              Panduan waktu shalat harian dan bulanan untuk kawasan Masjid Baitussalam Sudipayung & sekitarnya.
            </p>
          </div>

          {/* Controls: Location & Tab Switcher */}
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex items-center bg-white border border-[#CBD5E0] rounded-xl px-2.5 py-1.5 shadow-xs text-xs">
              <MapPin className="w-3.5 h-3.5 text-[#059669] mr-1.5 shrink-0" />
              <select
                value={selectedCity.name}
                onChange={(e) => {
                  const found = CITIES.find((c) => c.name === e.target.value);
                  if (found) setSelectedCity(found);
                }}
                className="bg-transparent text-[#2D3748] font-semibold focus:outline-hidden cursor-pointer"
              >
                {CITIES.map((c) => (
                  <option key={c.name} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <button
              onClick={handleDetectGPS}
              title="Gunakan Lokasi GPS Saya"
              className="px-3 py-1.5 bg-white border border-[#CBD5E0] hover:border-[#059669] rounded-xl text-xs font-bold text-[#4A5568] hover:text-[#059669] transition shadow-xs"
            >
              GPS Otomatis
            </button>

            {/* Tab switch */}
            <div className="bg-[#E2E8F0] p-1 rounded-xl flex items-center text-xs font-bold">
              <button
                onClick={() => setActiveTab('harian')}
                className={`px-3 py-1.5 rounded-lg transition ${
                  activeTab === 'harian'
                    ? 'bg-white text-[#1A202C] shadow-xs'
                    : 'text-[#718096] hover:text-[#1A202C]'
                }`}
              >
                Harian
              </button>
              <button
                onClick={() => setActiveTab('bulanan')}
                className={`px-3 py-1.5 rounded-lg transition ${
                  activeTab === 'bulanan'
                    ? 'bg-white text-[#1A202C] shadow-xs'
                    : 'text-[#718096] hover:text-[#1A202C]'
                }`}
              >
                Jadwal 1 Bulan
              </button>
            </div>
          </div>
        </div>

        {/* View Mode: Harian (Cards Grid) */}
        {activeTab === 'harian' && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 sm:gap-4">
              {prayerCards.map((item) => {
                const isNext = nextPrayer?.nextPrayer === item.key;
                const isCurrent = nextPrayer?.currentPrayer === item.key;

                return (
                  <div
                    key={item.key}
                    className={`relative rounded-2xl p-4 transition-all duration-200 flex flex-col justify-between ${
                      isNext
                        ? 'bg-[#1A202C] text-white shadow-lg ring-2 ring-[#059669]'
                        : isCurrent
                        ? 'bg-white border-2 border-[#059669] text-[#1A202C] shadow-sm'
                        : 'bg-white border border-[#E2E8F0] text-[#1A202C] hover:border-[#CBD5E0] shadow-xs'
                    }`}
                  >
                    {isNext && (
                      <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-[#F59E0B] text-[#1A202C] font-bold text-[9px] uppercase px-2 py-0.5 rounded-full shadow-xs tracking-wider">
                        Berikutnya
                      </div>
                    )}

                    <div className="space-y-1">
                      <div className="flex items-center justify-between">
                        <span
                          className={`text-xs font-bold tracking-tight uppercase ${
                            isNext ? 'text-[#34D399]' : 'text-[#718096]'
                          }`}
                        >
                          {item.name}
                        </span>
                        <button
                          onClick={() => handleTestAdzan(item.key)}
                          title="Simulasi Panggilan Adzan"
                          className={`p-1 rounded-md transition ${
                            isNext
                              ? 'text-slate-300 hover:text-white hover:bg-slate-800'
                              : 'text-[#A0AEC0] hover:text-[#059669] hover:bg-[#F8FAFC]'
                          }`}
                        >
                          <Volume2 className={`w-3 h-3 ${playingKey === item.key ? 'animate-ping' : ''}`} />
                        </button>
                      </div>
                      <div
                        className={`font-mono text-2xl font-extrabold tracking-tight ${
                          isNext ? 'text-[#F59E0B]' : 'text-[#1A202C]'
                        }`}
                      >
                        {item.time}
                      </div>
                    </div>

                    <div className="mt-3 pt-2 border-t border-[#EDF2F7] flex items-center justify-between text-[10px]">
                      <span className={isNext ? 'text-slate-300' : 'text-[#A0AEC0]'}>
                        {item.sub}
                      </span>
                      <span className="font-bold text-[#718096]">WIB</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Qibla & Mosque Geographical Info Banner */}
            <div className="bg-[#1A202C] text-white rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm border border-slate-800">
              <div className="flex items-center space-x-3.5">
                <div className="w-12 h-12 rounded-xl bg-[#059669] flex items-center justify-center text-white shrink-0 shadow-xs">
                  <Compass className="w-6 h-6 animate-pulse" />
                </div>
                <div>
                  <h3 className="font-bold text-white text-sm sm:text-base flex items-center space-x-2">
                    <span>Arah Kiblat: 294.6° BBL (Barat Laut)</span>
                    <span className="text-[10px] bg-[#F59E0B] text-[#1A202C] font-extrabold px-2 py-0.5 rounded-full">
                      Akurat
                    </span>
                  </h3>
                  <p className="text-xs text-slate-300 mt-0.5">
                    Garis lurus menghadap Ka'bah Masjidil Haram Mekkah dari koordinat Sudipayung ({selectedCity.loc.latitude}, {selectedCity.loc.longitude}).
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-2 shrink-0">
                <button
                  onClick={() => playPrayerChime('adhan_chime')}
                  className="px-3.5 py-2 bg-[#2D3748] hover:bg-slate-700 text-white border border-slate-600 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition shadow-xs"
                >
                  <Volume2 className="w-4 h-4 text-[#F59E0B]" />
                  <span>Uji Bunyi Suara Adzan</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* View Mode: Bulanan (Full Timetable) */}
        {activeTab === 'bulanan' && (
          <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm p-4 sm:p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-[#EDF2F7] pb-3">
              <div className="flex items-center space-x-2">
                <Calendar className="w-5 h-5 text-[#059669]" />
                <h3 className="font-bold text-[#1A202C] text-base sm:text-lg">
                  Tabel Jadwal Shalat: {monthlyTimes.monthName}
                </h3>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setMonthOffset((prev) => prev - 1)}
                  className="p-1.5 rounded-lg border border-[#CBD5E0] hover:bg-[#F8FAFC] text-[#4A5568]"
                  title="Bulan Sebelumnya"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setMonthOffset(0)}
                  className="px-2.5 py-1 text-xs font-bold border border-[#CBD5E0] rounded-lg hover:bg-[#F8FAFC] text-[#4A5568]"
                >
                  Bulan Ini
                </button>
                <button
                  onClick={() => setMonthOffset((prev) => prev + 1)}
                  className="p-1.5 rounded-lg border border-[#CBD5E0] hover:bg-[#F8FAFC] text-[#4A5568]"
                  title="Bulan Berikutnya"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => window.print()}
                  className="px-3 py-1.5 bg-[#059669] hover:bg-[#047857] text-white rounded-xl text-xs font-bold flex items-center space-x-1 transition shadow-xs"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Cetak</span>
                </button>
              </div>
            </div>

            {/* Timetable grid */}
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left text-[#2D3748]">
                <thead className="text-[11px] text-[#4A5568] uppercase bg-[#F8FAFC] font-bold border-b border-[#E2E8F0]">
                  <tr>
                    <th className="px-3 py-2.5">Tanggal</th>
                    <th className="px-3 py-2.5">Hijriah</th>
                    <th className="px-3 py-2.5">Imsak</th>
                    <th className="px-3 py-2.5 text-[#059669] font-extrabold">Subuh</th>
                    <th className="px-3 py-2.5">Syuruq</th>
                    <th className="px-3 py-2.5">Dhuha</th>
                    <th className="px-3 py-2.5 text-[#059669] font-extrabold">Dzuhur</th>
                    <th className="px-3 py-2.5 text-[#059669] font-extrabold">Ashar</th>
                    <th className="px-3 py-2.5 text-[#059669] font-extrabold">Maghrib</th>
                    <th className="px-3 py-2.5 text-[#059669] font-extrabold">Isya</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EDF2F7] font-mono">
                  {monthlyTimes.days.map((row) => {
                    const isToday =
                      new Date().toDateString() === row.dateObj.toDateString();
                    return (
                      <tr
                        key={row.dayNum}
                        className={`hover:bg-[#F8FAFC] transition ${
                          isToday ? 'bg-[#E1F2EB] font-bold text-[#059669]' : ''
                        }`}
                      >
                        <td className="px-3 py-2 whitespace-nowrap font-sans font-semibold">
                          {row.dateObj.toLocaleDateString('id-ID', {
                            weekday: 'short',
                            day: 'numeric',
                            month: 'short',
                          })}
                          {isToday && (
                            <span className="ml-1.5 px-1.5 py-0.5 rounded bg-[#059669] text-white text-[9px] uppercase font-sans">
                              Hari Ini
                            </span>
                          )}
                        </td>
                        <td className="px-3 py-2 font-sans text-[#718096] whitespace-nowrap font-medium">
                          {row.times.hijri.split(' ')[0]} {row.times.hijri.split(' ')[1]}
                        </td>
                        <td className="px-3 py-2 text-[#718096]">{row.times.imsak}</td>
                        <td className="px-3 py-2 text-[#059669] font-bold">{row.times.subuh}</td>
                        <td className="px-3 py-2 text-[#718096]">{row.times.terbit}</td>
                        <td className="px-3 py-2 text-[#718096]">{row.times.dhuha}</td>
                        <td className="px-3 py-2 text-[#059669] font-bold">{row.times.dhuhr}</td>
                        <td className="px-3 py-2 text-[#059669] font-bold">{row.times.ashar}</td>
                        <td className="px-3 py-2 text-[#059669] font-bold">{row.times.maghrib}</td>
                        <td className="px-3 py-2 text-[#059669] font-bold">{row.times.isya}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
