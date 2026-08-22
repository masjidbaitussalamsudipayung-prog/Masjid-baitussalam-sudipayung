import React from 'react';
import {
  ShieldCheck,
  UserCheck,
  Phone,
  MessageCircle,
  Mail,
  Award,
  Calendar,
  Lock,
  ChevronRight,
  Sparkles
} from 'lucide-react';
import { useMosque } from '../context/MosqueContext';
import { DKMStaff } from '../types';

interface DkmBoardSectionProps {
  onOpenAdminModal: () => void;
}

export const DkmBoardSection: React.FC<DkmBoardSectionProps> = ({ onOpenAdminModal }) => {
  const { dkmStaff, profile, isAdminLoggedIn, adminRole } = useMosque();

  const getRoleBadgeColor = (roleType: DKMStaff['roleType']) => {
    switch (roleType) {
      case 'Ketua':
        return 'bg-[#059669] text-white';
      case 'Wakil':
        return 'bg-emerald-700 text-white';
      case 'Bendahara':
        return 'bg-amber-600 text-white';
      case 'Sekretaris':
        return 'bg-blue-600 text-white';
      case 'Seksi Dakwah':
        return 'bg-teal-700 text-white';
      case 'Marbot':
        return 'bg-slate-700 text-white';
      default:
        return 'bg-[#E1F2EB] text-[#059669]';
    }
  };

  const getRoleDescription = (roleType: DKMStaff['roleType']) => {
    switch (roleType) {
      case 'Ketua':
        return 'Penanggung jawab umum arah kebijakan, koordinasi dewan syariah, dan hubungan kemitraan ummat.';
      case 'Wakil':
        return 'Membantu koordinasi operasional harian, program strategis, dan kelancaran kegiatan peribadatan.';
      case 'Sekretaris':
        return 'Administrasi persuratan, perizinan, pendataan jamaah digital, dan dokumentasi siaran masjid.';
      case 'Bendahara':
        return 'Pengelolaan pembukuan kas, transparansi infaq/donasi, audit berkala, dan alokasi dana program.';
      case 'Seksi Dakwah':
        return 'Penyusunan jadwal khatib Jum\'at, kurikulum kajian majelis ta\'lim, dan kegiatan PHBI tahunan.';
      case 'Marbot':
        return 'Pemeliharaan kebersihan ruang shalat, kesiapan fasilitas wudhu/sound system, dan operasional harian.';
      default:
        return 'Pengurus aktif dalam pelayanan kemakmuran ibadah dan kemaslahatan jamaah.';
    }
  };

  return (
    <section id="pengurus-dkm" className="py-14 bg-white border-b border-[#E2E8F0] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-[#E1F2EB] text-[#059669] text-xs font-bold mb-2">
              <ShieldCheck className="w-3.5 h-3.5 text-[#059669]" />
              <span>Amanah & Struktur Organisasi Kemaslahatan Ummat</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1A202C] tracking-tight">
              Susunan Pengurus DKM Baitussalam
            </h2>
            <p className="text-sm text-[#718096] mt-1 font-medium max-w-2xl">
              Dewan Kemakmuran Masjid (DKM) periode 2024 - 2029 yang mengemban amanah pelayanan ibadah, pengelolaan dana transparan, dan pemberdayaan jamaah Sudipayung.
            </p>
          </div>

          <div className="flex items-center space-x-3 self-start md:self-auto shrink-0">
            {isAdminLoggedIn ? (
              <button
                onClick={onOpenAdminModal}
                className="px-4 py-2.5 rounded-xl bg-[#059669] hover:bg-[#047857] text-white font-bold text-xs shadow-sm flex items-center space-x-2 transition cursor-pointer active:scale-98"
                title="Buka Dashboard untuk Edit & Tambah Pengurus"
              >
                <ShieldCheck className="w-4 h-4 text-amber-300" />
                <span>Edit & Kelola Pengurus ({adminRole})</span>
              </button>
            ) : (
              <button
                onClick={onOpenAdminModal}
                className="px-4 py-2.5 rounded-xl bg-[#1A202C] hover:bg-slate-800 text-white font-bold text-xs shadow-sm flex items-center space-x-2 transition cursor-pointer active:scale-98"
              >
                <Lock className="w-3.5 h-3.5 text-amber-400" />
                <span>Dashboard & Edit Pengurus</span>
              </button>
            )}
          </div>
        </div>

        {/* Board Members Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {dkmStaff.map((staff) => (
            <div
              key={staff.id}
              className="group bg-[#F4F7F6] border border-[#E2E8F0] hover:border-[#059669]/50 rounded-2xl p-5 shadow-xs transition-all duration-200 hover:shadow-md flex flex-col justify-between"
            >
              <div>
                {/* Header with Photo and Title */}
                <div className="flex items-start space-x-4 mb-4">
                  <div className="relative shrink-0">
                    <img
                      src={staff.imageUrl}
                      alt={staff.name}
                      referrerPolicy="no-referrer"
                      className="w-16 h-16 rounded-2xl object-cover border-2 border-white shadow-sm"
                      onError={(e) => {
                        // Fallback avatar
                        (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(staff.name)}&background=059669&color=fff&size=128`;
                      }}
                    />
                    <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-[#059669] rounded-full border-2 border-white flex items-center justify-center text-white text-[10px]">
                      <UserCheck className="w-3 h-3" />
                    </div>
                  </div>

                  <div className="flex-1 min-w-0">
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider mb-1 ${getRoleBadgeColor(
                        staff.roleType
                      )}`}
                    >
                      {staff.title}
                    </span>
                    <h3 className="font-extrabold text-sm sm:text-base text-[#1A202C] leading-snug line-clamp-2">
                      {staff.name}
                    </h3>
                    <p className="text-[11px] text-[#718096] font-medium flex items-center mt-0.5">
                      <Calendar className="w-3 h-3 mr-1 text-[#059669]" />
                      <span>Masa Khidmat: {staff.term}</span>
                    </p>
                  </div>
                </div>

                {/* Role Duties Description */}
                <div className="p-3 rounded-xl bg-white border border-[#E2E8F0] text-xs text-[#4A5568] leading-relaxed mb-4">
                  {getRoleDescription(staff.roleType)}
                </div>
              </div>

              {/* Footer with Contact Action */}
              <div className="pt-3 border-t border-[#E2E8F0] flex items-center justify-between">
                <div className="text-[11px] text-[#718096] font-mono">
                  {staff.phone}
                </div>

                <a
                  href={`https://wa.me/${staff.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
                    `Assalamu'alaikum Warahmatullahi Wabarakatuh, Yth. ${staff.title} Bapak ${staff.name} Masjid Baitussalam Sudipayung...`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-[#E1F2EB] hover:bg-[#059669] text-[#059669] hover:text-white font-bold text-xs transition cursor-pointer"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Hubungi WA</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Legal & Governance Notice Banner */}
        <div className="mt-8 p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-[#1A202C] to-slate-800 text-white border border-slate-700 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <h4 className="font-extrabold text-sm sm:text-base text-white">
                Transparansi & Akuntabilitas Terbuka DKM Baitussalam
              </h4>
            </div>
            <p className="text-xs text-slate-300 max-w-2xl font-normal">
              Seluruh laporan keuangan kas, infaq tromol, dan penyaluran santunan dipublikasikan secara real-time dan terbuka untuk seluruh jamaah dan warga Sudipayung.
            </p>
          </div>

          <div className="flex items-center space-x-2 shrink-0">
            <a
              href="#laporan-keuangan"
              className="px-4 py-2 rounded-xl bg-[#059669] hover:bg-[#047857] text-white text-xs font-bold transition flex items-center space-x-1 shadow-sm"
            >
              <span>Lihat Buku Kas Terbuka</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
