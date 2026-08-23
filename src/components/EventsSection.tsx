import React, { useState } from 'react';
import {
  Calendar,
  Clock,
  MapPin,
  User,
  Share2,
  Tv,
  CheckCircle,
  Users,
  ChevronRight,
  BookOpen,
  Sparkles,
  ExternalLink,
  PlusCircle,
  Edit3
} from 'lucide-react';
import { useMosque } from '../context/MosqueContext';
import { EventItem, FridaySchedule } from '../types';
import { generateWhatsAppLink, formatDateIndo } from '../utils/formatters';

interface EventsSectionProps {
  onOpenAdminModal?: (tab?: any) => void;
}

export const EventsSection: React.FC<EventsSectionProps> = ({ onOpenAdminModal }) => {
  const { events, fridaySchedules, rsvpEvent, profile } = useMosque();

  const [selectedEventForRsvp, setSelectedEventForRsvp] = useState<EventItem | null>(null);
  const [rsvpName, setRsvpName] = useState('');
  const [rsvpPhone, setRsvpPhone] = useState('');
  const [rsvpCount, setRsvpCount] = useState(1);
  const [rsvpSuccess, setRsvpSuccess] = useState(false);

  const [streamingEvent, setStreamingEvent] = useState<EventItem | null>(null);

  const handleShareWA = (event: EventItem) => {
    const msg = `*UNDANGAN KAJIAN ISLAM - MASJID BAITUSSALAM SUDIPAYUNG*\n\n📖 *${event.title}*\n🎙️ *Narasumber*: ${event.speaker}\n📅 *Waktu*: ${event.date}, ${event.time}\n📍 *Tempat*: ${event.location}\n👥 *Peserta*: ${event.targetAudience}\n\n${event.description}\n\nInformasi & Konfirmasi Kehadiran:\n${window.location.href}#kegiatan-kajian\n\n_Bantu sebarkan kebaikan ini, semoga menjadi amal jariyah._`;
    const waLink = generateWhatsAppLink('', msg);
    window.open(waLink, '_blank');
  };

  const handleShareFridayWA = (schedule: FridaySchedule) => {
    const msg = `*JADWAL SHALAT JUM'AT MASJID BAITUSSALAM SUDIPAYUNG*\n📅 *${schedule.date}*\n⏰ *Waktu*: ${schedule.time}\n\n🎙️ *Khatib*: ${schedule.khatib}\n🕋 *Imam*: ${schedule.imam}\n📢 *Muadzin*: ${schedule.muadzin}\n📖 *Tema*: ${schedule.theme}\n\nMari hadir lebih awal dan merapatkan shaf shalat.`;
    const waLink = generateWhatsAppLink('', msg);
    window.open(waLink, '_blank');
  };

  const handleSubmitRsvp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEventForRsvp || !rsvpName.trim() || !rsvpPhone.trim()) return;

    const ok = rsvpEvent(selectedEventForRsvp.id, rsvpName.trim(), rsvpPhone.trim(), rsvpCount);
    if (ok) {
      setRsvpSuccess(true);
      setTimeout(() => {
        setRsvpSuccess(false);
        setSelectedEventForRsvp(null);
        setRsvpName('');
        setRsvpPhone('');
        setRsvpCount(1);
      }, 2000);
    } else {
      alert('Maaf, kuota kajian telah penuh.');
    }
  };

  return (
    <section id="kegiatan-kajian" className="py-14 bg-white border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-[#E1F2EB] text-[#059669] text-xs font-bold mb-2">
              <Calendar className="w-3.5 h-3.5 text-[#059669]" />
              <span>Agenda Peribadatan & Majelis Ta'lim</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1A202C] tracking-tight">
              Kegiatan, Kajian & Khotbah Jum'at
            </h2>
            <p className="text-sm text-[#718096] mt-1 font-medium">
              Jadwal khutbah rutin, kajian tafsir, tabligh akbar, serta kegiatan kepemudaan dan TPA anak-anak.
            </p>
          </div>
        </div>

        {/* Khotbah Jum'at Schedule Banner Box */}
        <div className="mb-12 bg-[#1A202C] text-white rounded-2xl p-6 sm:p-8 shadow-lg border border-slate-700 relative overflow-hidden">
          <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-[#F59E0B]/10 rounded-full blur-2xl pointer-events-none" />

          <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-700 pb-4 mb-6 gap-3">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-[#059669] flex items-center justify-center text-white font-bold">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-extrabold text-base sm:text-lg text-white">
                  Jadwal Petugas Khotbah Jum'at
                </h3>
                <p className="text-xs text-[#34D399] font-medium">Rotasi Khatib, Imam & Muadzin Terjadwal</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              {onOpenAdminModal && (
                <button
                  onClick={() => onOpenAdminModal('friday')}
                  className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-emerald-400 text-xs font-bold border border-slate-700 transition flex items-center space-x-1.5 cursor-pointer"
                  title="Buka Form Edit & Kelola Jadwal Petugas Shalat Jum'at"
                >
                  <Edit3 className="w-3.5 h-3.5 text-[#34D399]" />
                  <span>Edit Petugas Jum'at</span>
                </button>
              )}
              <span className="hidden sm:inline-block px-3 py-1 rounded-full bg-[#F59E0B] text-[#1A202C] font-extrabold text-xs uppercase tracking-wider">
                Adzan 11:45 WIB
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {fridaySchedules.map((item, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-[#2D3748] border border-slate-700 flex flex-col justify-between space-y-3 hover:border-[#059669] transition"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-[#F59E0B]">{item.date}</span>
                    <span className="text-[10px] text-[#34D399] font-mono font-bold">{item.time}</span>
                  </div>

                  <div className="space-y-1">
                    <p className="text-xs text-slate-300 font-medium">Khatib Jum'at:</p>
                    <h4 className="font-bold text-sm text-white leading-snug">{item.khatib}</h4>
                  </div>

                  <div className="text-xs text-emerald-200/90 italic bg-[#1A202C] p-2.5 rounded-xl border border-slate-700">
                    "{item.theme}"
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-300 pt-1">
                    <div>
                      <span className="text-slate-400 block text-[9px] uppercase font-bold">Imam</span>
                      <span className="font-bold text-white truncate block">{item.imam}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[9px] uppercase font-bold">Muadzin</span>
                      <span className="font-bold text-white truncate block">{item.muadzin}</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => handleShareFridayWA(item)}
                  className="w-full py-2 rounded-xl bg-[#059669]/20 hover:bg-[#059669] text-[#34D399] hover:text-white text-xs font-bold flex items-center justify-center space-x-1.5 transition border border-[#059669]/40"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Bagikan ke WA</span>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Events Grid */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-3">
          <h3 className="text-lg sm:text-xl font-extrabold text-[#1A202C] flex items-center space-x-2">
            <span>Kajian Majelis Ta'lim & Kegiatan Terdekat</span>
          </h3>

          {onOpenAdminModal && (
            <button
              onClick={() => onOpenAdminModal('events')}
              className="px-4 py-2 rounded-xl bg-white hover:bg-slate-50 text-[#059669] border border-emerald-300 font-bold text-xs shadow-xs flex items-center space-x-1.5 transition self-start sm:self-auto cursor-pointer"
              title="Buka Form Tambah Agenda Kajian & Edit Data"
            >
              <PlusCircle className="w-4 h-4 text-[#059669]" />
              <span>+ Tambah & Kelola Kajian</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {events.map((event) => {
            return (
              <div
                key={event.id}
                className="bg-white rounded-2xl border border-[#E2E8F0] hover:border-[#059669] transition-all shadow-xs hover:shadow-md overflow-hidden flex flex-col sm:flex-row"
              >
                {/* Event Thumbnail */}
                <div className="sm:w-48 h-48 sm:h-auto relative shrink-0 bg-slate-900">
                  <img
                    src={event.flyerUrl || 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&auto=format&fit=crop&q=80'}
                    alt={event.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#1A202C]/90 text-white text-[10px] font-bold uppercase tracking-wider backdrop-blur-xs">
                      {event.category}
                    </span>
                  </div>

                  {onOpenAdminModal && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenAdminModal('events');
                      }}
                      className="absolute top-3 right-3 p-1.5 rounded-lg bg-white/90 hover:bg-white text-slate-700 hover:text-emerald-600 shadow-xs transition cursor-pointer"
                      title="Edit Agenda Ini"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {/* Event Details */}
                <div className="p-5 flex flex-col justify-between flex-1 space-y-3">
                  <div className="space-y-2">
                    <h4 className="font-extrabold text-[#1A202C] text-base leading-snug">
                      {event.title}
                    </h4>

                    <div className="flex items-center space-x-2 text-xs text-[#059669] font-bold">
                      <User className="w-3.5 h-3.5 text-[#059669]" />
                      <span>{event.speaker}</span>
                    </div>

                    <div className="space-y-1 text-xs text-[#718096]">
                      <div className="flex items-center space-x-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#A0AEC0] shrink-0" />
                        <span className="font-medium">{formatDateIndo(event.date)} ({event.time})</span>
                      </div>
                      <div className="flex items-center space-x-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#A0AEC0] shrink-0" />
                        <span className="truncate font-medium">{event.location}</span>
                      </div>
                    </div>

                    <p className="text-xs text-[#4A5568] line-clamp-2 leading-relaxed">
                      {event.description}
                    </p>
                  </div>

                  {/* Footer & Actions */}
                  <div className="pt-3 border-t border-[#EDF2F7] flex items-center justify-between gap-2">
                    <div className="text-[11px] text-[#718096] font-medium">
                      <Users className="w-3.5 h-3.5 text-[#A0AEC0] inline mr-1" />
                      <span>{event.registeredCount} Jamaah</span>
                    </div>

                    <div className="flex items-center space-x-1.5">
                      {onOpenAdminModal && (
                        <button
                          onClick={() => onOpenAdminModal('events')}
                          title="Edit Kegiatan"
                          className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs transition cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                      )}

                      <button
                        onClick={() => handleShareWA(event)}
                        title="Bagikan ke WhatsApp"
                        className="p-2 rounded-xl bg-[#F8FAFC] hover:bg-[#EDF2F7] text-[#4A5568] text-xs transition border border-[#CBD5E0] cursor-pointer"
                      >
                        <Share2 className="w-3.5 h-3.5" />
                      </button>

                      {event.isOnlineStreaming && (
                        <button
                          onClick={() => setStreamingEvent(event)}
                          className="px-3 py-1.5 rounded-xl bg-[#FEE2E2] hover:bg-rose-100 text-[#B91C1C] text-xs font-bold flex items-center space-x-1 border border-rose-200 transition cursor-pointer"
                        >
                          <Tv className="w-3.5 h-3.5" />
                          <span>Live</span>
                        </button>
                      )}

                      <button
                        onClick={() => setSelectedEventForRsvp(event)}
                        className="px-3.5 py-1.5 rounded-xl bg-[#059669] hover:bg-[#047857] text-white text-xs font-bold transition shadow-xs active:scale-95 cursor-pointer"
                      >
                        Daftar Hadir
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* RSVP POPUP MODAL */}
        {selectedEventForRsvp && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A202C]/80 backdrop-blur-xs animate-in fade-in duration-200">
            <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-[#E2E8F0] space-y-4">
              <div className="flex items-center justify-between border-b border-[#EDF2F7] pb-3">
                <div>
                  <h4 className="font-bold text-[#1A202C] text-sm">Pendaftaran Hadir Kajian</h4>
                  <p className="text-xs text-[#718096] truncate max-w-xs">{selectedEventForRsvp.title}</p>
                </div>
                <button
                  onClick={() => setSelectedEventForRsvp(null)}
                  className="p-1 text-[#A0AEC0] hover:text-[#1A202C] font-bold"
                >
                  ✕
                </button>
              </div>

              {rsvpSuccess ? (
                <div className="py-6 text-center space-y-2">
                  <CheckCircle className="w-12 h-12 text-[#059669] mx-auto animate-bounce" />
                  <h5 className="font-bold text-base text-[#1A202C]">Pendaftaran Berhasil!</h5>
                  <p className="text-xs text-[#4A5568]">
                    Konfirmasi kursi kehadiran Anda telah tersimpan. Sampai jumpa di Masjid Baitussalam.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmitRsvp} className="space-y-3 text-xs">
                  <div>
                    <label className="block font-bold text-[#2D3748] uppercase mb-1">Nama Lengkap</label>
                    <input
                      type="text"
                      required
                      placeholder="Nama Anda / Keluarga"
                      value={rsvpName}
                      onChange={(e) => setRsvpName(e.target.value)}
                      className="w-full bg-[#F8FAFC] border border-[#CBD5E0] rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-[#059669] focus:outline-hidden font-medium"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-[#2D3748] uppercase mb-1">No. WhatsApp</label>
                    <input
                      type="tel"
                      required
                      placeholder="08123456789"
                      value={rsvpPhone}
                      onChange={(e) => setRsvpPhone(e.target.value)}
                      className="w-full bg-[#F8FAFC] border border-[#CBD5E0] rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-[#059669] focus:outline-hidden font-medium"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-[#2D3748] uppercase mb-1">Jumlah Peserta Hadir</label>
                    <select
                      value={rsvpCount}
                      onChange={(e) => setRsvpCount(Number(e.target.value))}
                      className="w-full bg-[#F8FAFC] border border-[#CBD5E0] rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-[#059669] focus:outline-hidden font-bold cursor-pointer"
                    >
                      <option value={1}>1 Orang (Sendiri)</option>
                      <option value={2}>2 Orang</option>
                      <option value={3}>3 Orang</option>
                      <option value={4}>4 Orang</option>
                      <option value={5}>5 Orang (Rombongan Keluarga)</option>
                    </select>
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full py-2.5 bg-[#059669] hover:bg-[#047857] text-white font-bold rounded-xl text-xs shadow-sm transition"
                    >
                      Konfirmasi Kehadiran
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        )}

        {/* LIVE STREAMING POPUP MODAL */}
        {streamingEvent && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A202C]/85 backdrop-blur-xs animate-in fade-in duration-200">
            <div className="bg-[#1A202C] text-white rounded-2xl max-w-2xl w-full p-5 shadow-2xl border border-slate-700 space-y-3">
              <div className="flex items-center justify-between border-b border-slate-700 pb-3">
                <div className="flex items-center space-x-2">
                  <span className="w-3 h-3 rounded-full bg-[#EF4444] animate-ping" />
                  <h4 className="font-bold text-sm">Live Streaming Kajian Masjid Baitussalam</h4>
                </div>
                <button
                  onClick={() => setStreamingEvent(null)}
                  className="p-1 text-slate-400 hover:text-white font-bold"
                >
                  ✕
                </button>
              </div>

              {/* Video Player Mockup */}
              <div className="relative aspect-video rounded-xl bg-black overflow-hidden flex flex-col items-center justify-center border border-slate-800">
                <img
                  src={streamingEvent.flyerUrl || ''}
                  alt={streamingEvent.title}
                  className="w-full h-full object-cover opacity-40 blur-xs"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center space-y-3">
                  <div className="w-16 h-16 rounded-full bg-[#EF4444]/90 text-white flex items-center justify-center shadow-lg border-2 border-white/20">
                    <Tv className="w-8 h-8" />
                  </div>
                  <div>
                    <h5 className="font-extrabold text-base text-white">{streamingEvent.title}</h5>
                    <p className="text-xs text-slate-300 mt-1">
                      Siaran Langsung Official YouTube @masjidbaitussalamsudipayung
                    </p>
                  </div>
                  <a
                    href={streamingEvent.streamUrl || profile.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-xl bg-[#EF4444] hover:bg-red-700 text-white font-bold text-xs flex items-center space-x-1.5 shadow-md"
                  >
                    <span>Buka Live YouTube Channel</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-slate-400 pt-1">
                <span>Pembicara: {streamingEvent.speaker}</span>
                <span className="text-[#34D399] font-bold">1080p Full HD Studio Audio</span>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
