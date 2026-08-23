import React, { useState } from 'react';
import {
  Share2,
  Bell,
  MessageSquare,
  Send,
  CheckCircle,
  ExternalLink,
  Instagram,
  Youtube,
  MapPin,
  Sparkles,
  PhoneCall,
  Clock,
  ShieldCheck,
  PlusCircle,
  Edit3
} from 'lucide-react';
import { useMosque } from '../context/MosqueContext';
import { BROADCAST_TEMPLATES } from '../data/initialData';
import { generateWhatsAppLink, formatRupiah } from '../utils/formatters';

interface SocialAndNotificationSectionProps {
  onOpenAdminBroadcast?: () => void;
}

export const SocialAndNotificationSection: React.FC<SocialAndNotificationSectionProps> = ({
  onOpenAdminBroadcast,
}) => {
  const { profile, broadcasts, sendBroadcast, isAdminLoggedIn, adminRole, currentBalance } = useMosque();
  const [selectedTemplateIndex, setSelectedTemplateIndex] = useState(0);
  const [customPhoneTarget, setCustomPhoneTarget] = useState('');
  const [broadcastSuccess, setBroadcastSuccess] = useState(false);

  const currentTemplate = BROADCAST_TEMPLATES[selectedTemplateIndex];

  // Populate template variables
  const populatedMessage = currentTemplate.template
    .replace('[HARI, TANGGAL]', 'Sabtu malam Ahad, 29 Agustus 2026')
    .replace('[TANGGAL JUMAT]', '28 Agustus 2026')
    .replace('[NAMA KHATIB]', 'Prof. Dr. KH. Nasaruddin Umar, MA')
    .replace('[NAMA IMAM]', 'Ustadz Wildan Firdaus, Lc.')
    .replace('[TEMA KHOTBAH]', 'Membangun Peradaban dari Masjid')
    .replace('[JUMLAH]', '8.750.000')
    .replace('[SALDO]', formatRupiah(currentBalance))
    .replace('[TOTAL_MASUK]', '35.450.000')
    .replace('[TOTAL_KELUAR]', '28.950.000')
    .replace('[SALDO_AKHIR]', formatRupiah(currentBalance))
    .replace('[URL_WEBSITE]', window.location.href)
    .replace('[TANGGAL]', '30 Agustus 2026')
    .replace('[NAMA ALMARHUM]', 'Ibu Hj. Aminah binti Syamsudin')
    .replace('[ALAMAT / RT RW]', 'RT 02 / RW 04 Sudipayung')
    .replace('[WAKTU]', 'Pukul 06.00 WIB')
    .replace('[WAKTU SHALAT]', 'Dzuhur')
    .replace('[NAMA TPU]', 'TPU Muslim Sudipayung');

  const handleSendBroadcastWA = () => {
    const waLink = generateWhatsAppLink(customPhoneTarget || profile.whatsapp, populatedMessage);
    window.open(waLink, '_blank');

    sendBroadcast({
      title: currentTemplate.title,
      message: populatedMessage,
      targetGroup: currentTemplate.target as any,
      priority: 'Tinggi',
      channel: 'WhatsApp',
      sentBy: isAdminLoggedIn ? `Pengurus (${adminRole})` : 'Sekretariat DKM',
    });

    setBroadcastSuccess(true);
    setTimeout(() => setBroadcastSuccess(false), 3000);
  };

  return (
    <section className="py-14 bg-white border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-[#E1F2EB] text-[#059669] text-xs font-bold mb-2">
              <Share2 className="w-3.5 h-3.5 text-[#059669]" />
              <span>Multi-Channel Social Hub & Notifikasi Otomatis</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1A202C] tracking-tight">
              Penyebaran Informasi & Koordinasi Pengurus
            </h2>
            <p className="text-sm text-[#718096] mt-1 font-medium">
              Integrasi media sosial resmi serta generator pesan broadcast otomatis untuk kemudahan koordinasi DKM dan warga.
            </p>
          </div>

          {onOpenAdminBroadcast && (
            <button
              onClick={onOpenAdminBroadcast}
              className="px-4 py-2.5 rounded-xl bg-[#059669] hover:bg-[#047857] text-white font-bold text-xs shadow-xs flex items-center space-x-2 transition self-start md:self-auto shrink-0 cursor-pointer"
              title="Buka Form Tambah Pengumuman & Kelola Siaran Informasi"
            >
              <PlusCircle className="w-4 h-4" />
              <span>+ Buat & Edit Pengumuman</span>
            </button>
          )}
        </div>

        {/* 2-Column Grid: Social Media Channels & Automated Broadcast Generator */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Social Media Links & Community Channels */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-base font-extrabold text-[#1A202C]">
              Kanal Komunikasi & Media Sosial Resmi
            </h3>

            {/* WhatsApp Community */}
            <a
              href={`https://wa.me/6281234567890?text=${encodeURIComponent(
                'Assalamu’alaikum DKM Masjid Baitussalam Sudipayung, saya ingin bergabung ke Grup WhatsApp Jamaah.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-2xl bg-[#E1F2EB]/50 hover:bg-[#E1F2EB] border border-emerald-200/80 shadow-xs flex items-center justify-between transition group"
            >
              <div className="flex items-center space-x-3.5">
                <div className="w-12 h-12 rounded-xl bg-[#059669] text-white flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
                  <MessageSquare className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-[#1A202C] text-sm">Grup WhatsApp Jamaah & Info Kajian</h4>
                  <p className="text-xs text-[#718096]">Update harian jadwal, khotbah & infaq</p>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-[#059669] group-hover:translate-x-1 transition-transform" />
            </a>

            {/* YouTube Live */}
            <a
              href={profile.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-2xl bg-rose-50/50 hover:bg-rose-100/80 border border-rose-200 shadow-xs flex items-center justify-between transition group"
            >
              <div className="flex items-center space-x-3.5">
                <div className="w-12 h-12 rounded-xl bg-[#EF4444] text-white flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
                  <Youtube className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-[#1A202C] text-sm">Official YouTube Live Stream</h4>
                  <p className="text-xs text-[#718096]">Siaran kajian akbar & rekaman tausiyah</p>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-rose-700 group-hover:translate-x-1 transition-transform" />
            </a>

            {/* Instagram */}
            <a
              href={profile.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-2xl bg-purple-50/50 hover:bg-purple-100/80 border border-purple-200 shadow-xs flex items-center justify-between transition group"
            >
              <div className="flex items-center space-x-3.5">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 text-white flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
                  <Instagram className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-[#1A202C] text-sm">Instagram @masjidbaitussalam</h4>
                  <p className="text-xs text-[#718096]">Infografis hadits, poster kajian & quotes</p>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-purple-700 group-hover:translate-x-1 transition-transform" />
            </a>

            {/* Google Maps Coordinates */}
            <div className="p-4 rounded-2xl bg-[#1A202C] text-white shadow-md border border-slate-700 space-y-2">
              <div className="flex items-center space-x-2 text-[#34D399] font-bold text-xs">
                <MapPin className="w-4 h-4" />
                <span>Titik Koordinat GPS Masjid Baitussalam</span>
              </div>
              <p className="text-xs text-slate-300">
                {profile.address}, {profile.kota} (Kode Pos: {profile.kodePos})
              </p>
              <div className="pt-1 flex items-center justify-between">
                <span className="font-mono text-[11px] text-[#F59E0B] font-bold">
                  Lat: {profile.coordinates.lat}, Lng: {profile.coordinates.lng}
                </span>
                <a
                  href={`https://maps.google.com/?q=${profile.coordinates.lat},${profile.coordinates.lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-[#34D399] hover:text-white font-bold flex items-center space-x-1"
                >
                  <span>Buka Google Maps</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Automated Broadcast Dispatcher */}
          <div className="lg:col-span-7 bg-[#F4F7F6] border border-[#E2E8F0] rounded-2xl p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
              <div className="flex items-center space-x-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#059669] text-white flex items-center justify-center shadow-xs">
                  <Send className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-[#1A202C] text-base">
                    Pusat Siaran Pesan & Notifikasi DKM
                  </h3>
                  <p className="text-xs text-[#718096]">
                    Template pesan terformat otomatis untuk WhatsApp grup pengurus & warga.
                  </p>
                </div>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#E1F2EB] text-[#059669] border border-emerald-200">
                Auto-Format
              </span>
            </div>

            {/* Template Selector Tabs */}
            <div>
              <label className="block text-xs font-bold text-[#2D3748] uppercase tracking-wider mb-1.5">
                Pilih Jenis Pesan Siaran
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {BROADCAST_TEMPLATES.map((tmpl, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedTemplateIndex(idx)}
                    className={`p-2.5 rounded-xl text-left text-xs font-bold border transition cursor-pointer ${
                      selectedTemplateIndex === idx
                        ? 'bg-[#059669] text-white border-[#059669] shadow-xs'
                        : 'bg-white text-[#2D3748] border-[#CBD5E0] hover:bg-[#F8FAFC]'
                    }`}
                  >
                    <p className="truncate">{tmpl.title}</p>
                    <span
                      className={`text-[9px] uppercase tracking-wider font-semibold ${
                        selectedTemplateIndex === idx ? 'text-emerald-100' : 'text-[#718096]'
                      }`}
                    >
                      Target: {tmpl.target}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Formatted Message Preview */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-[#2D3748] uppercase tracking-wider">
                Pratinjau Pesan Terformat (Siap Kirim)
              </label>
              <div className="bg-white border border-[#CBD5E0] rounded-xl p-3.5 font-mono text-xs text-[#1A202C] whitespace-pre-wrap max-h-48 overflow-y-auto shadow-inner leading-relaxed">
                {populatedMessage}
              </div>
            </div>

            {/* Target Phone & Send Button */}
            <div className="space-y-3 pt-1">
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="tel"
                  placeholder="Kirim ke No WA / Grup (Kosongkan untuk Broadcast Umum)..."
                  value={customPhoneTarget}
                  onChange={(e) => setCustomPhoneTarget(e.target.value)}
                  className="flex-1 bg-white border border-[#CBD5E0] rounded-xl px-3 py-2 text-xs text-[#1A202C] focus:ring-2 focus:ring-[#059669] focus:outline-hidden font-medium"
                />

                <button
                  onClick={handleSendBroadcastWA}
                  className="px-5 py-2.5 bg-[#059669] hover:bg-[#047857] text-white font-bold text-xs rounded-xl shadow-sm flex items-center justify-center space-x-1.5 transition active:scale-98 shrink-0 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Kirim Broadcast via WhatsApp</span>
                </button>
              </div>

              {broadcastSuccess && (
                <div className="p-2.5 rounded-xl bg-[#E1F2EB] text-[#059669] border border-emerald-300 text-xs font-bold flex items-center space-x-2 animate-in fade-in">
                  <CheckCircle className="w-4 h-4 text-[#059669]" />
                  <span>Pesan siaran berhasil dikirim dan dicatat pada log aktivitas DKM!</span>
                </div>
              )}
            </div>

            {/* Recent Broadcast Log */}
            <div className="pt-2 border-t border-[#E2E8F0] space-y-2">
              <h4 className="font-bold text-xs text-[#2D3748] uppercase tracking-wider">
                Riwayat Siaran Terakhir:
              </h4>
              <div className="space-y-1.5">
                {broadcasts.slice(0, 2).map((bc) => (
                  <div
                    key={bc.id}
                    className="bg-white p-2.5 rounded-xl border border-[#E2E8F0] flex items-center justify-between text-xs"
                  >
                    <div>
                      <span className="font-bold text-[#1A202C]">{bc.title}</span>
                      <span className="text-[10px] text-[#718096] block font-medium">
                        Target: {bc.targetGroup} — Oleh: {bc.sentBy}
                      </span>
                    </div>
                    <span className="font-mono text-[10px] text-[#059669] font-bold">
                      {bc.sentDate}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
