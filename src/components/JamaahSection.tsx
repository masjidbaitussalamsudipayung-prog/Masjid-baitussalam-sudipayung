import React, { useState, useMemo } from 'react';
import {
  Users,
  UserPlus,
  Search,
  Filter,
  ShieldCheck,
  CreditCard,
  Phone,
  MapPin,
  Heart,
  Droplet,
  Download,
  Printer,
  Sparkles,
  QrCode,
  CheckCircle,
  Briefcase,
  Edit3,
  PlusCircle
} from 'lucide-react';
import { useMosque } from '../context/MosqueContext';
import { JamaahMember } from '../types';
import { maskPhoneNumber, formatShortDateIndo } from '../utils/formatters';

interface JamaahSectionProps {
  onOpenRegistrationModal: () => void;
  onOpenAdminModal?: (tab?: any) => void;
}

export const JamaahSection: React.FC<JamaahSectionProps> = ({
  onOpenRegistrationModal,
  onOpenAdminModal,
}) => {
  const { jamaahMembers, isAdminLoggedIn, adminRole } = useMosque();

  const [searchTerm, setSearchTerm] = useState('');
  const [filterRt, setFilterRt] = useState<string>('all');
  const [filterBlood, setFilterBlood] = useState<string>('all');
  const [filterRole, setFilterRole] = useState<string>('all');
  const [selectedMemberForCard, setSelectedMemberForCard] = useState<JamaahMember | null>(null);

  // Statistics
  const bloodStats = useMemo(() => {
    const counts: Record<string, number> = { A: 0, B: 0, AB: 0, O: 0 };
    jamaahMembers.forEach((jm) => {
      if (counts[jm.bloodType] !== undefined) counts[jm.bloodType]++;
    });
    return counts;
  }, [jamaahMembers]);

  const filteredMembers = useMemo(() => {
    return jamaahMembers.filter((jm) => {
      const matchRt = filterRt === 'all' || jm.rt === filterRt;
      const matchBlood = filterBlood === 'all' || jm.bloodType === filterBlood;
      const matchRole = filterRole === 'all' || jm.communityRole === filterRole;
      const matchSearch =
        searchTerm === '' ||
        jm.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        jm.nkj.toLowerCase().includes(searchTerm.toLowerCase()) ||
        jm.occupation.toLowerCase().includes(searchTerm.toLowerCase()) ||
        jm.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
        jm.volunteeringInterests.some((v) => v.toLowerCase().includes(searchTerm.toLowerCase()));

      return matchRt && matchBlood && matchRole && matchSearch;
    });
  }, [jamaahMembers, filterRt, filterBlood, filterRole, searchTerm]);

  return (
    <section id="data-jamaah" className="py-14 bg-[#F4F7F6] border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-[#E1F2EB] text-[#059669] text-xs font-bold mb-2">
              <Users className="w-3.5 h-3.5 text-[#059669]" />
              <span>Sistem Database Keanggotaan Jamaah Terpadu</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1A202C] tracking-tight">
              Direktori & Manajemen Data Jamaah
            </h2>
            <p className="text-sm text-[#718096] mt-1 font-medium">
              Pengelolaan data warga masjid terstruktur, bank donor darah darurat, dan kartu identitas digital.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 self-start md:self-auto shrink-0">
            {onOpenAdminModal && (
              <button
                id="jamaah-btn-kelola-admin"
                onClick={() => onOpenAdminModal('jamaah')}
                className="px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-[#1A202C] border border-[#CBD5E0] font-bold text-xs shadow-xs flex items-center space-x-1.5 transition cursor-pointer"
                title="Buka Panel Edit & Kelola Database Jamaah"
              >
                <Edit3 className="w-4 h-4 text-[#059669]" />
                <span>Edit & Kelola Jamaah</span>
              </button>
            )}

            <button
              id="jamaah-btn-daftar"
              onClick={onOpenRegistrationModal}
              className="px-5 py-2.5 rounded-xl bg-[#059669] hover:bg-[#047857] text-white font-bold text-xs shadow-sm flex items-center space-x-2 transition-all hover:scale-102 shrink-0 active:scale-98 cursor-pointer"
            >
              <UserPlus className="w-4 h-4" />
              <span>Pendaftaran Anggota Baru</span>
            </button>
          </div>
        </div>

        {/* 4 Summary Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-8">
          
          <div className="p-4 rounded-2xl bg-white border border-[#E2E8F0] shadow-xs flex items-center space-x-3.5">
            <div className="w-11 h-11 rounded-xl bg-[#E1F2EB] text-[#059669] flex items-center justify-center shrink-0">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-[#718096] font-bold">Total Anggota</p>
              <h3 className="text-xl font-extrabold text-[#1A202C] font-mono">
                {jamaahMembers.length} Jamaah
              </h3>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-[#E2E8F0] shadow-xs flex items-center space-x-3.5">
            <div className="w-11 h-11 rounded-xl bg-[#FEE2E2] text-[#B91C1C] flex items-center justify-center shrink-0">
              <Droplet className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-[#718096] font-bold">Bank Donor Darah</p>
              <div className="flex items-center space-x-2 text-xs font-mono font-bold text-[#1A202C]">
                <span>A:{bloodStats.A}</span>
                <span>B:{bloodStats.B}</span>
                <span>AB:{bloodStats.AB}</span>
                <span>O:{bloodStats.O}</span>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-[#E2E8F0] shadow-xs flex items-center space-x-3.5">
            <div className="w-11 h-11 rounded-xl bg-[#FEF3C7] text-[#D97706] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-[#718096] font-bold">Pengurus DKM & Remaja</p>
              <h3 className="text-xl font-extrabold text-[#1A202C] font-mono">
                {jamaahMembers.filter((j) => j.communityRole.includes('Pengurus') || j.communityRole.includes('Remaja')).length} Petugas
              </h3>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-[#E2E8F0] shadow-xs flex items-center space-x-3.5">
            <div className="w-11 h-11 rounded-xl bg-[#E1F2EB] text-[#059669] flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-[#718096] font-bold">Relawan Siaga</p>
              <h3 className="text-xl font-extrabold text-[#1A202C] font-mono">
                {jamaahMembers.filter((j) => j.volunteeringInterests.length > 0).length} Orang
              </h3>
            </div>
          </div>

        </div>

        {/* Filter & Search Toolbar */}
        <div className="bg-white border border-[#E2E8F0] rounded-2xl p-4 mb-5 flex flex-col md:flex-row items-center justify-between gap-3 shadow-xs">
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-[#A0AEC0] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Cari nama, profesi, keahlian relawan..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-xs bg-[#F8FAFC] border border-[#CBD5E0] rounded-xl focus:ring-2 focus:ring-[#059669] focus:outline-hidden"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            {/* Filter RT */}
            <select
              value={filterRt}
              onChange={(e) => setFilterRt(e.target.value)}
              className="px-3 py-2 text-xs bg-[#F8FAFC] border border-[#CBD5E0] rounded-xl text-[#2D3748] font-bold focus:outline-hidden cursor-pointer"
            >
              <option value="all">Semua Wilayah RT</option>
              <option value="01">RT 01</option>
              <option value="02">RT 02</option>
              <option value="03">RT 03</option>
              <option value="04">RT 04</option>
              <option value="05">RT 05</option>
            </select>

            {/* Filter Blood Type */}
            <select
              value={filterBlood}
              onChange={(e) => setFilterBlood(e.target.value)}
              className="px-3 py-2 text-xs bg-[#F8FAFC] border border-[#CBD5E0] rounded-xl text-[#2D3748] font-bold focus:outline-hidden cursor-pointer"
            >
              <option value="all">Semua Gol. Darah</option>
              <option value="A">Golongan A</option>
              <option value="B">Golongan B</option>
              <option value="AB">Golongan AB</option>
              <option value="O">Golongan O</option>
            </select>

            {/* Filter Role */}
            <select
              value={filterRole}
              onChange={(e) => setFilterRole(e.target.value)}
              className="px-3 py-2 text-xs bg-[#F8FAFC] border border-[#CBD5E0] rounded-xl text-[#2D3748] font-bold focus:outline-hidden cursor-pointer"
            >
              <option value="all">Semua Peran Komunitas</option>
              <option value="Jamaah Tetap">Jamaah Tetap</option>
              <option value="Pengurus DKM">Pengurus DKM</option>
              <option value="Remaja Masjid (RISMA)">Remaja Masjid (RISMA)</option>
              <option value="Ibu-ibu Pengajian">Ibu-ibu Pengajian</option>
            </select>
          </div>
        </div>

        {/* Directory Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredMembers.map((member) => (
            <div
              key={member.id}
              className="bg-white border border-[#E2E8F0] rounded-2xl p-4 hover:border-[#059669] hover:shadow-sm transition flex flex-col justify-between"
            >
              <div className="space-y-2.5">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-xl bg-[#059669] text-white font-bold text-sm flex items-center justify-center shadow-xs">
                      {member.fullName.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-bold text-[#1A202C] text-sm leading-tight">
                        {member.fullName}
                      </h4>
                      <p className="text-[11px] font-mono text-[#059669] font-bold">
                        {member.nkj}
                      </p>
                    </div>
                  </div>

                  <span className="px-2 py-0.5 rounded-full bg-[#FEE2E2] text-[#B91C1C] border border-rose-200 text-[10px] font-bold font-mono">
                    Gol: {member.bloodType}
                  </span>
                </div>

                <div className="space-y-1 text-xs text-[#4A5568] pt-2 border-t border-[#EDF2F7]">
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-3.5 h-3.5 text-[#A0AEC0] shrink-0" />
                    <span className="truncate font-medium">
                      {member.address} (RT {member.rt} / RW {member.rw})
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Briefcase className="w-3.5 h-3.5 text-[#A0AEC0] shrink-0" />
                    <span className="truncate font-medium">{member.occupation}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Phone className="w-3.5 h-3.5 text-[#A0AEC0] shrink-0" />
                    <span className="font-mono text-[11px] font-semibold">
                      {isAdminLoggedIn ? member.phone : maskPhoneNumber(member.phone)}
                    </span>
                  </div>
                </div>

                {/* Volunteer Interests */}
                {member.volunteeringInterests.length > 0 && (
                  <div className="flex flex-wrap gap-1 pt-1">
                    {member.volunteeringInterests.map((interest, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded-md bg-[#E1F2EB] text-[#059669] text-[10px] font-bold border border-emerald-200/60"
                      >
                        {interest}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Action */}
              <div className="mt-4 pt-3 border-t border-[#EDF2F7] flex items-center justify-between gap-2">
                <span className="text-[10px] text-[#718096] font-bold truncate">
                  {member.communityRole}
                </span>

                <div className="flex items-center space-x-1.5 shrink-0">
                  {onOpenAdminModal && (
                    <button
                      onClick={() => onOpenAdminModal('jamaah')}
                      className="p-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-[#059669] rounded-lg text-xs font-bold transition cursor-pointer"
                      title="Edit Peran & Data Anggota"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                  )}

                  <button
                    onClick={() => setSelectedMemberForCard(member)}
                    className="px-2.5 py-1.5 bg-[#E1F2EB] hover:bg-emerald-100 text-[#059669] rounded-xl text-xs font-bold flex items-center space-x-1 border border-emerald-200 transition cursor-pointer"
                  >
                    <CreditCard className="w-3.5 h-3.5 text-[#059669]" />
                    <span className="hidden sm:inline">Kartu</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* DIGITAL ID CARD POPUP MODAL */}
        {selectedMemberForCard && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A202C]/80 backdrop-blur-xs animate-in fade-in duration-200">
            <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-[#E2E8F0] space-y-4">
              <div className="flex items-center justify-between border-b border-[#EDF2F7] pb-3">
                <h3 className="font-bold text-[#1A202C] text-sm">
                  Kartu Tanda Anggota Jamaah Digital
                </h3>
                <button
                  onClick={() => setSelectedMemberForCard(null)}
                  className="p-1 text-[#A0AEC0] hover:text-[#1A202C] font-bold"
                >
                  ✕
                </button>
              </div>

              {/* Digital Badge Layout */}
              <div className="relative rounded-2xl bg-[#1A202C] text-white p-5 shadow-lg border border-slate-700 overflow-hidden space-y-4">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#F59E0B]/10 rounded-full blur-xl pointer-events-none" />

                <div className="flex items-center justify-between border-b border-slate-700 pb-3">
                  <div className="flex items-center space-x-2">
                    <div className="w-7 h-7 rounded-lg bg-[#059669] flex items-center justify-center text-white font-bold text-xs">
                      MB
                    </div>
                    <div>
                      <h4 className="font-extrabold text-xs tracking-tight">MASJID BAITUSSALAM</h4>
                      <p className="text-[9px] text-[#34D399]">SUDIPAYUNG, KAB. SEMARANG</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#F59E0B] text-[#1A202C]">
                    ANGGOTA RESMI
                  </span>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 rounded-2xl bg-[#059669] border-2 border-[#F59E0B] flex items-center justify-center text-white text-2xl font-bold shrink-0 shadow-md">
                    {selectedMemberForCard.fullName.charAt(0)}
                  </div>
                  <div className="overflow-hidden">
                    <h5 className="font-bold text-base text-white truncate">
                      {selectedMemberForCard.fullName}
                    </h5>
                    <p className="font-mono text-xs text-[#F59E0B] font-bold">
                      {selectedMemberForCard.nkj}
                    </p>
                    <p className="text-xs text-slate-300 mt-0.5">
                      {selectedMemberForCard.communityRole}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 bg-[#2D3748] p-2.5 rounded-xl text-center text-xs border border-slate-700">
                  <div>
                    <span className="text-[9px] text-slate-400 block uppercase font-bold">Gol. Darah</span>
                    <span className="font-mono font-bold text-[#F87171] text-sm">
                      {selectedMemberForCard.bloodType}
                    </span>
                  </div>
                  <div>
                    <span className="text-[9px] text-slate-400 block uppercase font-bold">Wilayah</span>
                    <span className="font-bold text-white text-xs">
                      RT {selectedMemberForCard.rt} / RW {selectedMemberForCard.rw}
                    </span>
                  </div>
                  <div>
                    <span className="text-[9px] text-slate-400 block uppercase font-bold">Terdaftar</span>
                    <span className="font-mono text-[#34D399] text-[11px] font-bold">
                      {formatShortDateIndo(selectedMemberForCard.registeredDate)}
                    </span>
                  </div>
                </div>

                {/* QR Code bottom validation */}
                <div className="pt-1 flex items-center justify-between text-[10px] text-slate-400 font-mono">
                  <span>VERIFIED DIGITAL ID</span>
                  <span>BARCODE: {selectedMemberForCard.nkj}</span>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex items-center justify-end space-x-2 pt-2">
                <button
                  onClick={() => window.print()}
                  className="px-4 py-2 bg-[#059669] hover:bg-[#047857] text-white rounded-xl text-xs font-bold flex items-center space-x-1.5 shadow-xs"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Cetak Kartu</span>
                </button>
                <button
                  onClick={() => setSelectedMemberForCard(null)}
                  className="px-4 py-2 bg-[#F8FAFC] hover:bg-[#EDF2F7] text-[#4A5568] border border-[#CBD5E0] rounded-xl text-xs font-bold"
                >
                  Tutup
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
