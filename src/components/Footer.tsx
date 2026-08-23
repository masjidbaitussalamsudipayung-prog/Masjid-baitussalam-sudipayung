import React from 'react';
import {
  Heart,
  Phone,
  Mail,
  MapPin,
  Clock,
  ShieldCheck,
  Youtube,
  Instagram,
  MessageSquare,
  Sparkles,
  ArrowUp
} from 'lucide-react';
import { useMosque } from '../context/MosqueContext';

interface FooterProps {
  onOpenAdminModal: () => void;
  onOpenDonationModal: () => void;
  onOpenRegistrationModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenAdminModal,
  onOpenDonationModal,
  onOpenRegistrationModal,
}) => {
  const { profile } = useMosque();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#1A202C] text-[#E2E8F0] pt-14 pb-8 border-t border-slate-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          
          {/* Col 1 & 2: Mosque Brand & Description */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-[#059669] text-white font-bold flex items-center justify-center shadow-md overflow-hidden shrink-0">
                {profile.logoUrl ? (
                  <img
                    src={profile.logoUrl}
                    alt={profile.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span>MB</span>
                )}
              </div>
              <div>
                <h3 className="font-extrabold text-white text-base tracking-tight">
                  {profile.name}
                </h3>
                <p className="text-xs text-[#34D399] font-semibold">
                  {profile.tagline}
                </p>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed max-w-sm">
              Pusat ibadah, pembinaan umat, pendidikan generasi Qur'ani, serta pemberdayaan sosial ekonomi masyarakat Sudipayung yang transparan, amanah, dan modern.
            </p>

            <div className="space-y-2 text-xs text-slate-300">
              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                <span>{profile.address}, {profile.kecamatan}, {profile.kota}, {profile.provinsi} ({profile.kodePos})</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-[#059669] shrink-0" />
                <span>Sekretariat: {profile.phone} | WA: {profile.whatsapp}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-[#059669] shrink-0" />
                <span>{profile.email}</span>
              </div>
            </div>
          </div>

          {/* Col 3: Layanan Darurat & Fasilitas */}
          <div className="space-y-3">
            <h4 className="font-bold text-white text-xs uppercase tracking-wider">
              Layanan Umat 24 Jam
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li className="flex items-center space-x-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#059669]" />
                <span>Mobil Jenazah & Ambulance</span>
              </li>
              <li className="flex items-center space-x-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#059669]" />
                <span>Ruang Shalat Ber-AC & Nyaman</span>
              </li>
              <li className="flex items-center space-x-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#059669]" />
                <span>TPA & Madrasah Diniyah</span>
              </li>
              <li className="flex items-center space-x-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#059669]" />
                <span>Klinik & Bank Darah Siaga</span>
              </li>
              <li className="flex items-center space-x-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#059669]" />
                <span>Wi-Fi Jamaah & Area Parkir Luas</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Navigasi Cepat */}
          <div className="space-y-3">
            <h4 className="font-bold text-white text-xs uppercase tracking-wider">
              Tautan Menu
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#jadwal-shalat" className="text-slate-300 hover:text-[#34D399] transition">
                  Jadwal Waktu Shalat
                </a>
              </li>
              <li>
                <a href="#laporan-keuangan" className="text-slate-300 hover:text-[#34D399] transition">
                  Laporan Kas Transparan
                </a>
              </li>
              <li>
                <a href="#donasi-infaq" className="text-slate-300 hover:text-[#34D399] transition">
                  Donasi & Infaq Online
                </a>
              </li>
              <li>
                <a href="#data-jamaah" className="text-slate-300 hover:text-[#34D399] transition">
                  Direktori Data Jamaah
                </a>
              </li>
              <li>
                <a href="#pengurus-dkm" className="text-slate-300 hover:text-[#34D399] transition">
                  Susunan Pengurus DKM
                </a>
              </li>
              <li>
                <a href="#kegiatan-kajian" className="text-slate-300 hover:text-[#34D399] transition">
                  Kajian & Khotbah Jum'at
                </a>
              </li>
              <li>
                <a href="#galeri-dokumentasi" className="text-slate-300 hover:text-[#34D399] transition">
                  Galeri Foto Dokumentasi
                </a>
              </li>
            </ul>
          </div>

          {/* Col 5: Akses Khusus Pengurus */}
          <div className="space-y-3">
            <h4 className="font-bold text-white text-xs uppercase tracking-wider">
              Dashboard Admin & DKM
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Dashboard untuk edit data, simpan catatan baru, dan hapus data website secara terpadu.
            </p>
            <button
              id="footer-btn-portal-dkm"
              onClick={onOpenAdminModal}
              className="w-full py-2.5 px-3 rounded-xl bg-[#2D3748] hover:bg-[#059669] text-white font-bold text-xs border border-slate-600 flex items-center justify-center space-x-1.5 transition shadow-xs cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4 text-[#34D399]" />
              <span>Buka Dashboard Edit & Hapus</span>
            </button>

            <button
              onClick={onOpenRegistrationModal}
              className="w-full py-2 px-3 rounded-xl bg-[#059669]/20 hover:bg-[#059669]/40 text-[#34D399] font-bold text-xs border border-[#059669]/40 flex items-center justify-center space-x-1.5 transition cursor-pointer"
            >
              <span>Daftar Anggota Baru</span>
            </button>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-slate-700 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <p>© {new Date().getFullYear()} DKM Masjid Baitussalam Sudipayung. Hak Cipta Dilindungi.</p>

          <div className="flex items-center space-x-4">
            <span className="text-[11px] text-slate-400 font-medium">Sistem Informasi Masjid Digital V3.0</span>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-xl bg-[#2D3748] hover:bg-[#059669] text-slate-300 hover:text-white transition border border-slate-600 cursor-pointer"
              title="Kembali ke atas"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
