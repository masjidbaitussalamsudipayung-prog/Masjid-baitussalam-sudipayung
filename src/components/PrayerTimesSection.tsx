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
  Info,
  RotateCcw,
  Navigation,
  CheckCircle2
} from 'lucide-react';
import { useMosque } from '../context/MosqueContext';
import {
  calculatePrayerTimes,
  getNextPrayer,
  GeoLocation,
  PrayerKey
} from '../utils/prayerCalculator';
import { playPrayerChime } from '../utils/audioAlert';

const ADDITIONAL_CITIES: { name: string; loc: GeoLocation }[] = [
  { name: 'Kec. Ngampel & Kendal (Jawa Tengah)', loc: { latitude: -6.9585, longitude: 110.2052, timeZone: 7 } },
  { name: 'Kota Semarang (Jawa Tengah)', loc: { latitude: -6.993, longitude: 110.420, timeZone: 7 } },
  { name: 'Kab. Batang / Pekalongan', loc: { latitude: -6.908, longitude: 109.731, timeZone: 7 } },
  { name: 'Kota Magelang (Jawa Tengah)', loc: { latitude: -7.472, longitude: 110.219, timeZone: 7 } },
  { name: 'Kota Solo / Surakarta', loc: { latitude: -7.575, longitude: 110.824, timeZone: 7 } },
  { name: 'D.I. Yogyakarta', loc: { latitude: -7.795, longitude: 110.369, timeZone: 7 } },
  { name: 'DKI Jakarta', loc: { latitude: -6.208, longitude: 106.845, timeZone: 7 } },
  { name: 'Kota Surabaya (Jawa Timur)', loc: { latitude: -7.257, longitude: 112.752, timeZone: 7 } },
];

export const PrayerTimesSection: React.FC = () => {
  const { profile } = useMosque();

  // Dynamic primary mosque location from profile
  const mosqueLocationObj = useMemo(() => {
    const lat = profile.coordinates?.lat ?? -6.9585;
    const lng = profile.coordinates?.lng ?? 110.2052;
    const tz = profile.prayerSettings?.timezone ?? 7;
    const ihtiyat = profile.prayerSettings?.ihtiyatMinutes ?? 2;
    const fajr = profile.prayerSettings?.fajrAngle ?? 20.0;
    const isha = profile.prayerSettings?.ishaAngle ?? 18.0;

    return {
      name: `📍 Profil Masjid: ${profile.name} (${profile.kelurahan || 'Sudipayung'}, ${profile.kota || 'Kendal'})`,
      loc: {
        latitude: lat,
        longitude: lng,
        timeZone: tz,
        ihtiyatMinutes: ihtiyat,
        fajrAngle: fajr,
        ishaAngle: isha,
      } as GeoLocation,
    };
  }, [profile]);

  const [selectedLocation, setSelectedLocation] = useState<{ name: string; loc: GeoLocation }>(mosqueLocationObj);
  const [currentDate, setCurrentDate] = useState<Date>(new Date());
  const [activeTab, setActiveTab] = useState<'harian' | 'bulanan'>('harian');
  const [monthOffset, setMonthOffset] = useState<number>(0);
  const [playingKey, setPlayingKey] = useState<string | null>(null);

  // Sync with profile whenever profile changes
  useEffect(() => {
    setSelectedLocation(mosqueLocationObj);
  }, [mosqueLocationObj]);

  // Auto refresh every second
  const [now, setNow] = useState<Date>(new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const isUsingMosqueProfile = selectedLocation.name === mosqueLocationObj.name;

  const todayPrayerTimes = useMemo(() => {
    return calculatePrayerTimes(currentDate, selectedLocation.loc);
  }, [currentDate, selectedLocation]);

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
        times: calculatePrayerTimes(dt, selectedLocation.loc),
      });
    }
    return {
      monthName: targetDate.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' }),
      days,
    };
  }, [monthOffset, selectedLocation]);

  const handleTestAdzan = (key: string) => {
    setPlayingKey(key);
    playPrayerChime('adhan_chime');
    setTimeout(() => setPlayingKey(null), 2500);
  };

  const handleDetectGPS = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setSelectedLocation({
            name: `📡 GPS Anda (${pos.coords.latitude.toFixed(3)}, ${pos.coords.longitude.toFixed(3)})`,
            loc: {
              latitude: pos.coords.latitude,
              longitude: pos.coords.longitude,
              timeZone: 7,
              ihtiyatMinutes: 2,
              fajrAngle: 20.0,
              ishaAngle: 18.0,
            },
          });
        },
        () => {
          alert('Izin lokasi tidak diberikan. Tetap menggunakan lokasi profil masjid.');
        }
      );
    }
  };

  const prayerCards: { key: PrayerKey; name: string; time: string; sub?: string }[] = [
    { key: 'imsak', name: 'Imsak', time: todayPrayerTimes.imsak, sub: 'Batas Sahur' },
    { key: 'subuh', name: 'Subuh', time: todayPrayerTimes.subuh, sub: 'Fajar Shadiq' },
    { key: 'terbit', name: 'Syuruq', time: todayPrayerTimes.terbit, sub: 'Matahari Terbit' },
    { key: 'dhuha', name: 'Dhuha', time: todayPrayerTimes.dhuha, sub: 'Awal Dhuha' },
    { key: 'dhuhr', name: 'Dzuhur', time: todayPrayerTimes.dhuhr, sub: 'Tergelincir Matahari' },
    { key: 'ashar', name: 'Ashar', time: todayPrayerTimes.ashar, sub: 'Bayangan 1x Tinggi' },
    { key: 'maghrib', name: 'Maghrib', time: todayPrayerTimes.maghrib, sub: 'Buka Puasa' },
    { key: 'isya', name: 'Isya', time: todayPrayerTimes.isya, sub: 'Hilang Syafaq Merah' },
  ];

  return (
    <section id="jadwal-shalat" className="py-10 sm:py-14 bg-[#F4F7F6] border-b border-[#E2E8F0] scroll-mt-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 sm:mb-8 gap-4">
          <div>
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-[#E1F2EB] text-[#059669] text-xs font-bold mb-2">
              <Compass className="w-3.5 h-3.5 text-[#059669]" />
              <span>Hisab Resmi Kemenag RI (+{profile.prayerSettings?.ihtiyatMinutes ?? 2} Menit Ihtiyat)</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1A202C] tracking-tight">
              Jadwal Shalat & Waktu Ibadah
            </h2>
            <p className="text-xs sm:text-sm text-[#718096] mt-1 font-medium max-w-2xl">
              Dihitung otomatis dan dinormalkan presisi sesuai koordinat profil <strong className="text-[#1A202C]">{profile.name}</strong> ({profile.kelurahan || 'Sudipayung'}, {profile.kota || 'Jawa Tengah'}).
            </p>
          </div>

          {/* Controls: Location & Tab Switcher */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center bg-white border border-[#CBD5E0] rounded-xl px-3 py-2 shadow-xs text-xs max-w-full">
              <MapPin className="w-4 h-4 text-[#059669] mr-1.5 shrink-0" />
              <select
                value={selectedLocation.name}
                onChange={(e) => {
                  if (e.target.value === mosqueLocationObj.name) {
                    setSelectedLocation(mosqueLocationObj);
                  } else {
                    const found = ADDITIONAL_CITIES.find((c) => c.name === e.target.value);
                    if (found) setSelectedLocation(found);
                  }
                }}
                className="bg-transparent text-[#1A202C] font-bold focus:outline-hidden cursor-pointer truncate max-w-[200px] sm:max-w-xs"
              >
                <option value={mosqueLocationObj.name}>
                  {mosqueLocationObj.name}
                </option>
                <optgroup label="Kota Lain di Indonesia">
                  {ADDITIONAL_CITIES.map((c) => (
                    <option key={c.name} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </optgroup>
              </select>
            </div>

            {!isUsingMosqueProfile && (
              <button
                onClick={() => setSelectedLocation(mosqueLocationObj)}
                title="Reset ke Profil Masjid"
                className="px-3 py-2 bg-[#E1F2EB] border border-[#059669]/30 rounded-xl text-xs font-bold text-[#059669] hover:bg-[#059669] hover:text-white transition shadow-xs flex items-center space-x-1"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Lokasi Profil</span>
              </button>
            )}

            <button
              onClick={handleDetectGPS}
              title="Gunakan Lokasi GPS Handphone"
              className="px-3 py-2 bg-white border border-[#CBD5E0] hover:border-[#059669] rounded-xl text-xs font-bold text-[#4A5568] hover:text-[#059669] transition shadow-xs flex items-center space-x-1"
            >
              <Navigation className="w-3.5 h-3.5 text-[#059669]" />
              <span>GPS HP</span>
            </button>

            {/* Tab switch */}
            <div className="bg-[#E2E8F0] p-1 rounded-xl flex items-center text-xs font-bold shrink-0">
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
                1 Bulan
              </button>
            </div>
          </div>
        </div>

        {/* View Mode: Harian (Cards Grid - Optimized for Mobile & Desktop) */}
        {activeTab === 'harian' && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5 sm:gap-4">
              {prayerCards.map((item) => {
                const isNext = nextPrayer?.nextPrayer === item.key;
                const isCurrent = nextPrayer?.currentPrayer === item.key;

                return (
                  <div
                    key={item.key}
                    className={`relative rounded-2xl p-3.5 sm:p-4 transition-all duration-200 flex flex-col justify-between min-h-[110px] sm:min-h-[130px] ${
                      isNext
                        ? 'bg-[#1A202C] text-white shadow-lg ring-2 ring-[#059669] scale-[1.02]'
                        : isCurrent
                        ? 'bg-white border-2 border-[#059669] text-[#1A202C] shadow-sm'
                        : 'bg-white border border-[#E2E8F0] text-[#1A202C] hover:border-[#CBD5E0] shadow-xs'
                    }`}
                  >
                    {isNext && (
                      <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-[#F59E0B] text-[#1A202C] font-extrabold text-[9px] uppercase px-2.5 py-0.5 rounded-full shadow-xs tracking-wider whitespace-nowrap">
                        Berikutnya
                      </div>
                    )}

                    <div className="space-y-1">
                      <div className="flex items-center justify-between">
                        <span
                          className={`text-[11px] sm:text-xs font-bold tracking-tight uppercase ${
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
                          <Volume2 className={`w-3.5 h-3.5 ${playingKey === item.key ? 'animate-ping' : ''}`} />
                        </button>
                      </div>
                      <div
                        className={`font-mono text-2xl sm:text-2xl lg:text-2xl font-black tracking-tight ${
                          isNext ? 'text-[#F59E0B]' : 'text-[#1A202C]'
                        }`}
                      >
                        {item.time}
                      </div>
                    </div>

                    <div className="mt-2 sm:mt-3 pt-2 border-t border-[#EDF2F7] flex items-center justify-between text-[10px]">
                      <span className={`truncate max-w-[80px] sm:max-w-none ${isNext ? 'text-slate-300' : 'text-[#A0AEC0]'}`}>
                        {item.sub}
                      </span>
                      <span className="font-bold text-[#718096] shrink-0">WIB</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Qibla & Mosque Geographical Info Banner */}
            <div className="bg-[#1A202C] text-white rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm border border-slate-800">
              <div className="flex items-center space-x-3.5 w-full md:w-auto">
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-[#059669] flex items-center justify-center text-white shrink-0 shadow-xs">
                  <Compass className="w-6 h-6 animate-pulse" />
                </div>
                <div>
                  <h3 className="font-bold text-white text-sm sm:text-base flex items-center space-x-2">
                    <span>Arah Kiblat: 294.6° BBL (Barat Laut)</span>
                    <span className="text-[10px] bg-[#F59E0B] text-[#1A202C] font-extrabold px-2 py-0.5 rounded-full">
                      Presisi Ka'bah
                    </span>
                  </h3>
                  <p className="text-xs text-slate-300 mt-0.5">
                    Koordinat aktif: Lat <strong className="font-mono text-white">{selectedLocation.loc.latitude}</strong>, Long <strong className="font-mono text-white">{selectedLocation.loc.longitude}</strong>. Zona Waktu WIB (UTC+{selectedLocation.loc.timeZone}).
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-2 w-full md:w-auto justify-end">
                <button
                  onClick={() => playPrayerChime('adhan_chime')}
                  className="w-full sm:w-auto px-4 py-2.5 bg-[#2D3748] hover:bg-slate-700 text-white border border-slate-600 rounded-xl text-xs font-bold flex items-center justify-center space-x-1.5 transition shadow-xs cursor-pointer active:scale-98"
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
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#EDF2F7] pb-3 gap-3">
              <div className="flex items-center space-x-2">
                <Calendar className="w-5 h-5 text-[#059669]" />
                <h3 className="font-bold text-[#1A202C] text-base sm:text-lg">
                  Tabel Jadwal Shalat: {monthlyTimes.monthName}
                </h3>
              </div>

              <div className="flex items-center space-x-2 self-start sm:self-auto">
                <button
                  onClick={() => setMonthOffset((prev) => prev - 1)}
                  className="p-2 rounded-lg border border-[#CBD5E0] hover:bg-[#F8FAFC] text-[#4A5568]"
                  title="Bulan Sebelumnya"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setMonthOffset(0)}
                  className="px-3 py-1.5 text-xs font-bold border border-[#CBD5E0] rounded-lg hover:bg-[#F8FAFC] text-[#4A5568]"
                >
                  Bulan Ini
                </button>
                <button
                  onClick={() => setMonthOffset((prev) => prev + 1)}
                  className="p-2 rounded-lg border border-[#CBD5E0] hover:bg-[#F8FAFC] text-[#4A5568]"
                  title="Bulan Berikutnya"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => window.print()}
                  className="px-3.5 py-1.5 bg-[#059669] hover:bg-[#047857] text-white rounded-xl text-xs font-bold flex items-center space-x-1.5 transition shadow-xs cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Cetak</span>
                </button>
              </div>
            </div>

            {/* Timetable scrollable grid */}
            <div className="overflow-x-auto -mx-4 sm:mx-0 px-4 sm:px-0">
              <table className="w-full text-xs text-left text-[#2D3748] min-w-[620px]">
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
