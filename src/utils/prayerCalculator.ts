import { PrayerTimes, PrayerKey } from '../types';

export type { PrayerKey };

// Standard Indonesian Prayer Time formula (Kemenag RI algorithm with astronomical calculations)
export interface GeoLocation {
  latitude: number;
  longitude: number;
  timeZone: number; // UTC offset, default +7 (WIB)
  elevation?: number;
  ihtiyatMinutes?: number; // default +2 minutes
  fajrAngle?: number; // default 20 deg (Kemenag RI)
  ishaAngle?: number; // default 18 deg (Kemenag RI)
}

// Desa Sudipayung, Kec. Ngampel, Kab. Kendal, Jawa Tengah
export const DEFAULT_LOCATION: GeoLocation = {
  latitude: -6.9585,
  longitude: 110.2052,
  timeZone: 7,
  elevation: 25,
  ihtiyatMinutes: 2,
  fajrAngle: 20.0,
  ishaAngle: 18.0,
};

// Helper: Julian Day from Gregorian Date
function getJulianDay(date: Date): number {
  let year = date.getFullYear();
  let month = date.getMonth() + 1;
  const day = date.getDate();

  if (month <= 2) {
    year -= 1;
    month += 12;
  }
  const A = Math.floor(year / 100);
  const B = 2 - A + Math.floor(A / 4);
  return Math.floor(365.25 * (year + 4716)) + Math.floor(30.6001 * (month + 1)) + day + B - 1524.5;
}

// Convert degrees to radians and vice versa
const degToRad = (deg: number) => (deg * Math.PI) / 180.0;
const radToDeg = (rad: number) => (rad * 180.0) / Math.PI;
const fixAngle = (a: number) => ((a % 360) + 360) % 360;

function formatTime(decimalHours: number): string {
  if (isNaN(decimalHours)) return '--:--';
  let totalMinutes = Math.round(decimalHours * 60);
  totalMinutes = ((totalMinutes % 1440) + 1440) % 1440;
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  const hStr = hours.toString().padStart(2, '0');
  const mStr = minutes.toString().padStart(2, '0');
  return `${hStr}:${mStr}`;
}

export function calculatePrayerTimes(date: Date, location = DEFAULT_LOCATION): PrayerTimes {
  const JD = getJulianDay(date);
  const d = JD - 2451545.0; // days since J2000.0

  // Mean anomaly and mean longitude of Sun
  const g = fixAngle(357.529 + 0.98560028 * d);
  const q = fixAngle(280.459 + 0.98564736 * d);
  const L = fixAngle(q + 1.915 * Math.sin(degToRad(g)) + 0.020 * Math.sin(degToRad(2 * g)));
  
  // Obliquity of ecliptic
  const epsilon = 23.439 - 0.00000036 * d;
  
  // Declination and Right Ascension of Sun
  const sinDelta = Math.sin(degToRad(epsilon)) * Math.sin(degToRad(L));
  const delta = radToDeg(Math.asin(sinDelta)); // Sun declination in degrees
  
  const alpha = radToDeg(Math.atan2(
    Math.cos(degToRad(epsilon)) * Math.sin(degToRad(L)),
    Math.cos(degToRad(L))
  ));
  
  // Equation of Time (EoT) in minutes
  const RA = fixAngle(alpha) / 15.0;
  const EoT = (fixAngle(q) / 15.0 - RA) * 60;

  // Solar noon (transit) in hours
  const noon = 12 + location.timeZone - location.longitude / 15.0 - (EoT / 60);

  const fajrAngle = location.fajrAngle ?? 20.0;
  const ishaAngle = location.ishaAngle ?? 18.0;
  const ihtiyat = (location.ihtiyatMinutes ?? 2) / 60; // default 2 minutes buffer
  const elevation = location.elevation ?? 25;

  const latRad = degToRad(location.latitude);
  const deltaRad = degToRad(delta);

  // Hour angle helper for a given solar altitude angle 'h' (in degrees above horizon)
  const hourAngleForAltitude = (h: number): number => {
    const sinH = Math.sin(degToRad(h));
    const cosH = (sinH - Math.sin(latRad) * Math.sin(deltaRad)) / (Math.cos(latRad) * Math.cos(deltaRad));
    if (cosH > 1) return 0;
    if (cosH < -1) return 12;
    return radToDeg(Math.acos(cosH)) / 15.0;
  };

  // Sun altitude for sunrise / sunset (accounting for refraction, solar disk radius, and elevation dip)
  const dip = 0.0347 * Math.sqrt(Math.max(0, elevation));
  const sunriseAltitude = -0.8333 - dip;

  const sunriseHA = hourAngleForAltitude(sunriseAltitude);
  const fajrHA = hourAngleForAltitude(-fajrAngle); // Sun 20° below horizon
  const ishaHA = hourAngleForAltitude(-ishaAngle); // Sun 18° below horizon
  const dhuhaHA = hourAngleForAltitude(4.5); // Sun 4.5° above horizon

  // Asr according to Imam Syafi'i / Kemenag RI:
  // Shadow length = 1 + tan(|latitude - declination|)
  // Solar altitude h_asr = arccot(1 + tan(|phi - delta|))
  const noonShadow = Math.tan(degToRad(Math.abs(location.latitude - delta)));
  const asrShadow = 1.0 + noonShadow;
  const asrAltitude = radToDeg(Math.atan(1.0 / asrShadow));
  const asrHA = hourAngleForAltitude(asrAltitude);

  // Calculate prayer times with Kemenag ihtiyat buffer
  const dhuhrDec = noon + (2 / 60); // 2 min after zenith (ihtiyat masuk waktu)
  const asrDec = noon + asrHA + ihtiyat;
  const maghribDec = noon + sunriseHA + ihtiyat;
  const isyaDec = noon + ishaHA + ihtiyat;
  const subuhDec = noon - fajrHA + ihtiyat;
  const terbitDec = noon - sunriseHA - (1 / 60);
  const imsakDec = subuhDec - (10 / 60); // 10 mins before Subuh
  const dhuhaDec = noon - dhuhaHA + ihtiyat;

  // Format date strings
  const yearStr = date.getFullYear();
  const monthStr = (date.getMonth() + 1).toString().padStart(2, '0');
  const dayStr = date.getDate().toString().padStart(2, '0');
  const dateKey = `${yearStr}-${monthStr}-${dayStr}`;

  return {
    date: dateKey,
    hijri: getIndonesianHijriDate(date),
    imsak: formatTime(imsakDec),
    subuh: formatTime(subuhDec),
    terbit: formatTime(terbitDec),
    dhuha: formatTime(dhuhaDec),
    dhuhr: formatTime(dhuhrDec),
    ashar: formatTime(asrDec),
    maghrib: formatTime(maghribDec),
    isya: formatTime(isyaDec),
  };
}

// Convert Gregorian to Hijri Indonesian localized format
export function getIndonesianHijriDate(date: Date): string {
  try {
    const islamicMonths = [
      'Muharram', 'Safar', 'Rabiul Awwal', 'Rabiul Akhir',
      'Jumadil Awwal', 'Jumadil Akhir', 'Rajab', 'Syaban',
      'Ramadhan', 'Syawwal', 'Dzulqadah', 'Dzulhijjah'
    ];
    
    // Use Intl.DateTimeFormat for accurate Islamic calendar
    const formatter = new Intl.DateTimeFormat('id-u-ca-islamic-umalqura', {
      day: 'numeric',
      month: 'numeric',
      year: 'numeric'
    });
    
    const parts = formatter.formatToParts(date);
    let day = '1';
    let monthIdx = 0;
    let year = '1448';
    
    for (const p of parts) {
      if (p.type === 'day') day = p.value;
      if (p.type === 'month') {
        const mNum = parseInt(p.value, 10);
        if (!isNaN(mNum) && mNum >= 1 && mNum <= 12) {
          monthIdx = mNum - 1;
        }
      }
      if (p.type === 'year') year = p.value;
    }
    
    return `${day} ${islamicMonths[monthIdx]} ${year} H`;
  } catch {
    // Fallback formula
    return `28 Sya'ban 1448 H`;
  }
}

export interface NextPrayerInfo {
  currentPrayer: PrayerKey;
  nextPrayer: PrayerKey;
  nextPrayerName: string;
  nextPrayerTime: string;
  remainingSeconds: number;
  formattedCountdown: string;
  progressPercent: number;
}

export const PRAYER_NAMES_ID: Record<PrayerKey, string> = {
  imsak: 'Imsak',
  subuh: 'Subuh',
  terbit: 'Terbit / Syuruq',
  dhuha: 'Dhuha',
  dhuhr: 'Dzuhur',
  ashar: 'Ashar',
  maghrib: 'Maghrib',
  isya: 'Isya',
};

export const MAIN_PRAYER_KEYS: PrayerKey[] = ['subuh', 'dhuhr', 'ashar', 'maghrib', 'isya'];

export function getNextPrayer(prayerTimes: PrayerTimes, now = new Date()): NextPrayerInfo {
  const currentMinutes = now.getHours() * 60 + now.getMinutes() + now.getSeconds() / 60;
  
  const parseMin = (tStr: string) => {
    const [h, m] = tStr.split(':').map(Number);
    return h * 60 + m;
  };

  const scheduleOrder: PrayerKey[] = ['subuh', 'terbit', 'dhuha', 'dhuhr', 'ashar', 'maghrib', 'isya'];
  
  const prayerMinuteMap: { key: PrayerKey; mins: number }[] = scheduleOrder.map((key) => ({
    key,
    mins: parseMin(prayerTimes[key]),
  }));

  let nextPrayerItem = prayerMinuteMap.find((item) => item.mins > currentMinutes);
  let currentPrayerKey: PrayerKey = 'isya';

  for (let i = prayerMinuteMap.length - 1; i >= 0; i--) {
    if (currentMinutes >= prayerMinuteMap[i].mins) {
      currentPrayerKey = prayerMinuteMap[i].key;
      break;
    }
  }

  let remainingMinutes = 0;
  let nextKey: PrayerKey;
  let nextTime: string;

  if (!nextPrayerItem) {
    // After Isya: Next is tomorrow's Subuh
    nextKey = 'subuh';
    nextTime = prayerTimes.subuh;
    const tomorrowSubuhMins = 24 * 60 + parseMin(prayerTimes.subuh);
    remainingMinutes = tomorrowSubuhMins - currentMinutes;
  } else {
    nextKey = nextPrayerItem.key;
    nextTime = prayerTimes[nextKey];
    remainingMinutes = nextPrayerItem.mins - currentMinutes;
  }

  const remainingSeconds = Math.max(0, Math.floor(remainingMinutes * 60));
  const hrs = Math.floor(remainingSeconds / 3600);
  const mins = Math.floor((remainingSeconds % 3600) / 60);
  const secs = remainingSeconds % 60;

  const formattedCountdown = `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;

  // Progress for bar (assume 4-6 hr gap)
  const progressPercent = Math.min(100, Math.max(0, 100 - (remainingSeconds / (4 * 3600)) * 100));

  return {
    currentPrayer: currentPrayerKey,
    nextPrayer: nextKey,
    nextPrayerName: PRAYER_NAMES_ID[nextKey],
    nextPrayerTime: nextTime,
    remainingSeconds,
    formattedCountdown,
    progressPercent,
  };
}
