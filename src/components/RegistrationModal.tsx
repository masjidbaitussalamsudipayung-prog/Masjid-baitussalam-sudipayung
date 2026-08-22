import React, { useState } from 'react';
import {
  X,
  UserPlus,
  CheckCircle,
  CreditCard,
  Printer,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Droplet
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useMosque } from '../context/MosqueContext';
import { JamaahMember } from '../types';

interface RegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const VOLUNTEER_OPTIONS = [
  'Kajian & Dakwah',
  'Dokumentasi & IT',
  'Kesehatan & Medis',
  'Ambulance & Tanggap Darurat',
  'Pengurusan Jenazah',
  'Dapur Umum & Logistik',
  'Pendidikan Anak / TPA',
  'Kebersihan & Pemeliharaan',
  'Keamanan & Parkir',
];

export const RegistrationModal: React.FC<RegistrationModalProps> = ({ isOpen, onClose }) => {
  const { registerJamaah } = useMosque();

  const [fullName, setFullName] = useState('');
  const [nik, setNik] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [gender, setGender] = useState<'Laki-laki' | 'Perempuan'>('Laki-laki');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [bloodType, setBloodType] = useState<JamaahMember['bloodType']>('O');
  const [address, setAddress] = useState('');
  const [rt, setRt] = useState('03');
  const [rw, setRw] = useState('04');
  const [occupation, setOccupation] = useState('');
  const [communityRole, setCommunityRole] = useState<JamaahMember['communityRole']>('Jamaah Tetap');
  const [selectedVolunteering, setSelectedVolunteering] = useState<string[]>([]);
  const [emergencyName, setEmergencyName] = useState('');
  const [emergencyPhone, setEmergencyPhone] = useState('');

  const [registeredMember, setRegisteredMember] = useState<JamaahMember | null>(null);

  if (!isOpen) return null;

  const handleToggleVolunteer = (item: string) => {
    setSelectedVolunteering((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !address.trim()) {
      alert('Mohon lengkapi Nama Lengkap, No. WhatsApp, dan Alamat Rumah.');
      return;
    }

    const member = registerJamaah({
      fullName: fullName.trim(),
      nik: nik.trim() || undefined,
      phone: phone.trim(),
      email: email.trim() || undefined,
      gender,
      dateOfBirth: dateOfBirth || undefined,
      bloodType,
      address: address.trim(),
      rt,
      rw,
      occupation: occupation.trim() || 'Warga Sudipayung',
      communityRole,
      volunteeringInterests: selectedVolunteering,
      emergencyContactName: emergencyName.trim() || undefined,
      emergencyContactPhone: emergencyPhone.trim() || undefined,
    });

    setRegisteredMember(member);

    try {
      confetti({
        particleCount: 90,
        spread: 80,
        origin: { y: 0.6 },
      });
    } catch {
      // ignore
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A202C]/80 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white text-[#1A202C] rounded-2xl w-full max-w-2xl shadow-2xl border border-[#E2E8F0] overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Modal Header */}
        <div className="bg-[#1A202C] text-white p-5 flex items-center justify-between border-b border-slate-700">
          <div className="flex items-center space-x-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#059669] flex items-center justify-center text-white shadow-sm">
              <UserPlus className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base sm:text-lg">
                Pendaftaran Anggota Jamaah Digital
              </h3>
              <p className="text-xs text-slate-300">Masjid Baitussalam Sudipayung</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-slate-800 hover:bg-slate-700 text-white transition cursor-pointer font-bold"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-5">
          
          {!registeredMember ? (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              
              <div className="p-3 bg-[#E1F2EB] border border-emerald-300 rounded-xl flex items-start space-x-2.5">
                <ShieldCheck className="w-5 h-5 text-[#059669] shrink-0 mt-0.5" />
                <p className="text-[#065F46] leading-relaxed font-medium">
                  Data Anda tersimpan secara aman dalam database kependudukan masjid untuk memudahkan koordinasi kegiatan, kartu digital, santunan, serta kesiapsiagaan donor darah dan ambulans.
                </p>
              </div>

              {/* Personal Data */}
              <div className="space-y-3">
                <h4 className="font-bold text-[#1A202C] text-sm border-b border-[#E2E8F0] pb-1">
                  1. Identitas Pribadi
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-[#2D3748] uppercase mb-1">
                      Nama Lengkap & Gelar *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: H. Ahmad Syukron, M.Pd"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full bg-white border border-[#CBD5E0] rounded-xl px-3 py-2 text-xs text-[#1A202C] focus:ring-2 focus:ring-[#059669] focus:outline-hidden font-medium"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-[#2D3748] uppercase mb-1">
                      Nomor Induk Kependudukan (NIK - Opsional)
                    </label>
                    <input
                      type="text"
                      placeholder="332201..."
                      value={nik}
                      onChange={(e) => setNik(e.target.value)}
                      className="w-full bg-white border border-[#CBD5E0] rounded-xl px-3 py-2 text-xs text-[#1A202C] focus:ring-2 focus:ring-[#059669] focus:outline-hidden font-medium"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block font-bold text-[#2D3748] uppercase mb-1">
                      No. WhatsApp Aktif *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="08123456789"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-white border border-[#CBD5E0] rounded-xl px-3 py-2 text-xs text-[#1A202C] focus:ring-2 focus:ring-[#059669] focus:outline-hidden font-medium"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-[#2D3748] uppercase mb-1">
                      Jenis Kelamin
                    </label>
                    <select
                      value={gender}
                      onChange={(e) => setGender(e.target.value as any)}
                      className="w-full bg-white border border-[#CBD5E0] rounded-xl px-3 py-2 text-xs text-[#1A202C] focus:ring-2 focus:ring-[#059669] focus:outline-hidden font-medium"
                    >
                      <option value="Laki-laki">Laki-laki</option>
                      <option value="Perempuan">Perempuan</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-bold text-[#2D3748] uppercase mb-1 flex items-center space-x-1">
                      <Droplet className="w-3 h-3 text-rose-600" />
                      <span>Golongan Darah</span>
                    </label>
                    <select
                      value={bloodType}
                      onChange={(e) => setBloodType(e.target.value as any)}
                      className="w-full bg-white border border-[#CBD5E0] rounded-xl px-3 py-2 text-xs text-[#1A202C] focus:ring-2 focus:ring-[#059669] focus:outline-hidden font-bold"
                    >
                      <option value="A">Golongan A</option>
                      <option value="B">Golongan B</option>
                      <option value="AB">Golongan AB</option>
                      <option value="O">Golongan O</option>
                      <option value="Belum Tahu">Belum Tahu</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-[#2D3748] uppercase mb-1">
                      Profesi / Pekerjaan
                    </label>
                    <input
                      type="text"
                      placeholder="Contoh: Guru, Wiraswasta, Dokter, Mahasiswa"
                      value={occupation}
                      onChange={(e) => setOccupation(e.target.value)}
                      className="w-full bg-white border border-[#CBD5E0] rounded-xl px-3 py-2 text-xs text-[#1A202C] focus:ring-2 focus:ring-[#059669] focus:outline-hidden font-medium"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-[#2D3748] uppercase mb-1">
                      Peran Komunitas Masjid
                    </label>
                    <select
                      value={communityRole}
                      onChange={(e) => setCommunityRole(e.target.value as any)}
                      className="w-full bg-white border border-[#CBD5E0] rounded-xl px-3 py-2 text-xs text-[#1A202C] focus:ring-2 focus:ring-[#059669] focus:outline-hidden font-medium"
                    >
                      <option value="Jamaah Tetap">Jamaah Tetap</option>
                      <option value="Remaja Masjid (RISMA)">Remaja Masjid (RISMA)</option>
                      <option value="Ibu-ibu Pengajian">Ibu-ibu Pengajian</option>
                      <option value="Pengurus DKM">Pengurus DKM</option>
                      <option value="Mustahiq">Mustahiq (Penerima Manfaat)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Address & Residence */}
              <div className="space-y-3 pt-2">
                <h4 className="font-bold text-[#1A202C] text-sm border-b border-[#E2E8F0] pb-1">
                  2. Alamat & Domisili
                </h4>

                <div>
                  <label className="block font-bold text-[#2D3748] uppercase mb-1">
                    Alamat Rumah / Nama Jalan *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Jl. Sudipayung Raya No. 15"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full bg-white border border-[#CBD5E0] rounded-xl px-3 py-2 text-xs text-[#1A202C] focus:ring-2 focus:ring-[#059669] focus:outline-hidden font-medium"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-[#2D3748] uppercase mb-1">
                      Wilayah RT
                    </label>
                    <select
                      value={rt}
                      onChange={(e) => setRt(e.target.value)}
                      className="w-full bg-white border border-[#CBD5E0] rounded-xl px-3 py-2 text-xs text-[#1A202C] focus:ring-2 focus:ring-[#059669] focus:outline-hidden font-medium"
                    >
                      <option value="01">RT 01</option>
                      <option value="02">RT 02</option>
                      <option value="03">RT 03</option>
                      <option value="04">RT 04</option>
                      <option value="05">RT 05</option>
                      <option value="06">RT 06</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-bold text-[#2D3748] uppercase mb-1">
                      Wilayah RW
                    </label>
                    <select
                      value={rw}
                      onChange={(e) => setRw(e.target.value)}
                      className="w-full bg-white border border-[#CBD5E0] rounded-xl px-3 py-2 text-xs text-[#1A202C] focus:ring-2 focus:ring-[#059669] focus:outline-hidden font-medium"
                    >
                      <option value="04">RW 04 (Sudipayung)</option>
                      <option value="03">RW 03</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Volunteering Interests */}
              <div className="space-y-2 pt-2">
                <h4 className="font-bold text-[#1A202C] text-sm border-b border-[#E2E8F0] pb-1">
                  3. Minat Kontribusi & Relawan (Opsional)
                </h4>
                <p className="text-[11px] text-[#718096] font-medium">
                  Pilih bidang kegiatan yang bersedia Anda bantu jika masjid membutuhkan relawan:
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-1">
                  {VOLUNTEER_OPTIONS.map((opt) => {
                    const isChecked = selectedVolunteering.includes(opt);
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => handleToggleVolunteer(opt)}
                        className={`p-2 rounded-xl text-left border transition flex items-center space-x-1.5 cursor-pointer ${
                          isChecked
                            ? 'bg-[#059669] text-white border-[#059669] shadow-xs'
                            : 'bg-white text-[#2D3748] border-[#CBD5E0] hover:bg-[#F8FAFC]'
                        }`}
                      >
                        <span className={`w-3.5 h-3.5 rounded flex items-center justify-center text-[9px] font-bold border ${isChecked ? 'bg-white text-[#059669]' : 'border-slate-400'}`}>
                          {isChecked ? '✓' : ''}
                        </span>
                        <span className="text-[11px] font-semibold truncate">{opt}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Emergency Contact */}
              <div className="space-y-3 pt-2">
                <h4 className="font-bold text-[#1A202C] text-sm border-b border-[#E2E8F0] pb-1">
                  4. Kontak Darurat (Opsional)
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="Nama Kerabat / Suami / Istri"
                    value={emergencyName}
                    onChange={(e) => setEmergencyName(e.target.value)}
                    className="w-full bg-white border border-[#CBD5E0] rounded-xl px-3 py-2 text-xs text-[#1A202C] focus:ring-2 focus:ring-[#059669] focus:outline-hidden font-medium"
                  />
                  <input
                    type="tel"
                    placeholder="No. HP Kontak Darurat"
                    value={emergencyPhone}
                    onChange={(e) => setEmergencyPhone(e.target.value)}
                    className="w-full bg-white border border-[#CBD5E0] rounded-xl px-3 py-2 text-xs text-[#1A202C] focus:ring-2 focus:ring-[#059669] focus:outline-hidden font-medium"
                  />
                </div>
              </div>

              {/* Submit CTA */}
              <div className="pt-3">
                <button
                  type="submit"
                  className="w-full py-3 bg-[#059669] hover:bg-[#047857] text-white font-bold text-sm rounded-xl shadow-md flex items-center justify-center space-x-2 transition active:scale-98 cursor-pointer"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>Daftarkan & Terbitkan Kartu Jamaah Digital</span>
                </button>
              </div>
            </form>
          ) : (
            <div className="space-y-5 text-center animate-in zoom-in-95 duration-200">
              <div className="w-14 h-14 bg-[#E1F2EB] text-[#059669] rounded-full flex items-center justify-center mx-auto shadow-sm">
                <CheckCircle className="w-8 h-8" />
              </div>

              <div className="space-y-1">
                <h4 className="font-extrabold text-lg text-[#1A202C]">
                  Selamat Datang, {registeredMember.fullName}!
                </h4>
                <p className="text-xs text-[#718096] font-medium">
                  Pendaftaran Anda berhasil. Kartu Tanda Anggota Jamaah Digital Anda telah aktif resmi.
                </p>
              </div>

              {/* Digital Card Preview */}
              <div className="relative rounded-2xl bg-[#1A202C] text-white p-5 shadow-2xl border border-slate-700 overflow-hidden text-left space-y-4 max-w-md mx-auto">
                <div className="flex items-center justify-between border-b border-slate-700 pb-2">
                  <div>
                    <h5 className="font-bold text-xs">MASJID BAITUSSALAM</h5>
                    <p className="text-[9px] text-[#34D399] font-mono font-bold">
                      KARTU TANDA JAMAAH RESMI
                    </p>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#059669] text-white">
                    AKTIF
                  </span>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="w-14 h-14 rounded-xl bg-[#059669] border border-emerald-400 flex items-center justify-center text-2xl font-bold text-white shrink-0">
                    {registeredMember.fullName.charAt(0)}
                  </div>
                  <div>
                    <h6 className="font-bold text-sm text-white">{registeredMember.fullName}</h6>
                    <p className="font-mono text-xs text-[#F59E0B] font-bold">
                      NKJ: {registeredMember.nkj}
                    </p>
                    <p className="text-[11px] text-slate-300">
                      RT {registeredMember.rt} / RW {registeredMember.rw} — {registeredMember.occupation}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between text-[10px] text-slate-300 bg-slate-900/60 p-2.5 rounded-xl border border-slate-700">
                  <span>Golongan Darah: <strong className="text-rose-400 font-mono font-bold">{registeredMember.bloodType}</strong></span>
                  <span>Peran: <strong className="text-white font-semibold">{registeredMember.communityRole}</strong></span>
                </div>
              </div>

              <div className="flex items-center justify-center space-x-2 pt-2">
                <button
                  onClick={() => window.print()}
                  className="px-4 py-2 bg-[#059669] hover:bg-[#047857] text-white rounded-xl text-xs font-bold flex items-center space-x-1.5 shadow-xs cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Cetak / Simpan Kartu</span>
                </button>
                <button
                  onClick={onClose}
                  className="px-4 py-2 bg-[#1A202C] hover:bg-slate-800 text-white rounded-xl text-xs font-bold cursor-pointer"
                >
                  Selesai
                </button>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
