import React, { useState } from 'react';
import {
  Heart,
  QrCode,
  CreditCard,
  Building,
  CheckCircle,
  Clock,
  Sparkles,
  Calculator,
  ArrowRight,
  TrendingUp,
  Users,
  AlertCircle,
  Copy,
  Check,
  Download,
  ExternalLink,
  ShieldCheck,
  Send,
  PlusCircle,
  Edit3
} from 'lucide-react';
import { useMosque } from '../context/MosqueContext';
import { formatRupiah, formatNumber, formatDateIndo, generateWhatsAppLink } from '../utils/formatters';

interface DonationSectionProps {
  onOpenDonationModal: (campaignId?: string) => void;
  onOpenAdminModal?: (tab?: any) => void;
}

export const DonationSection: React.FC<DonationSectionProps> = ({
  onOpenDonationModal,
  onOpenAdminModal,
}) => {
  const { campaigns, transactions, profile } = useMosque();

  // Copy state
  const [copiedAccount, setCopiedAccount] = useState<string | null>(null);

  // Zakat Calculator State
  const [zakatTab, setZakatTab] = useState<'penghasilan' | 'mal'>('penghasilan');
  const [monthlyIncome, setMonthlyIncome] = useState<number>(8500000);
  const [otherIncome, setOtherIncome] = useState<number>(1000000);
  const [monthlyDebt, setMonthlyDebt] = useState<number>(1500000);

  const [goldPrice] = useState<number>(1450000); // Rp 1.450.000 / gram
  const [wealthTotal, setWealthTotal] = useState<number>(150000000);

  // Nisab 85 gram gold per year = (85 * 1.450.000) / 12 per month ~ 10.270.833
  const monthlyNisab = (85 * goldPrice) / 12;
  const yearlyNisab = 85 * goldPrice;

  // Zakat calculation
  const netMonthlyIncome = Math.max(0, monthlyIncome + otherIncome - monthlyDebt);
  const isIncomeNisabMet = netMonthlyIncome >= monthlyNisab;
  const calculatedIncomeZakat = isIncomeNisabMet ? netMonthlyIncome * 0.025 : 0;

  const isWealthNisabMet = wealthTotal >= yearlyNisab;
  const calculatedWealthZakat = isWealthNisabMet ? wealthTotal * 0.025 : 0;

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedAccount(id);
    setTimeout(() => setCopiedAccount(null), 2500);
  };

  const defaultBankAccounts = profile.bankAccounts || [
    {
      id: 'acc-1',
      bankName: 'Bank Syariah Indonesia (BSI)',
      accountNumber: '7145009988',
      accountHolder: 'Masjid Baitussalam Sudipayung',
      category: 'Kas Utama'
    },
    {
      id: 'acc-2',
      bankName: 'Bank Central Asia (BCA)',
      accountNumber: '2468135790',
      accountHolder: 'DKM Baitussalam Sudipayung',
      category: 'Pembangunan'
    },
    {
      id: 'acc-3',
      bankName: 'Bank Mandiri',
      accountNumber: '1370098765432',
      accountHolder: 'Masjid Baitussalam Sudipayung',
      category: 'Zakat & Yatim'
    },
    {
      id: 'acc-4',
      bankName: 'Bank Rakyat Indonesia (BRI)',
      accountNumber: '0123-01-004455-50-8',
      accountHolder: 'Masjid Baitussalam',
      category: 'Ambulance'
    }
  ];

  return (
    <section id="donasi-infaq" className="py-10 sm:py-16 bg-[#1A202C] text-white relative overflow-hidden border-b border-slate-800 scroll-mt-14">
      {/* Background subtle accent */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#059669]/10 blur-3xl rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-[#F59E0B]/10 blur-3xl rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
        
        {/* 1. Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-[#059669]/20 text-[#34D399] text-xs font-bold mb-2 border border-[#059669]/40">
              <Heart className="w-3.5 h-3.5 text-[#F87171] fill-[#F87171]" />
              <span>Sistem Donasi & Infaq Digital Resmi</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
              Tebar Kebaikan & Amal Jariyah
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl font-medium">
              Salurkan infaq, shadaqah, zakat, dan wakaf Anda melalui kanal pembayaran digital terverifikasi dengan konfirmasi kwitansi resmi instan.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 self-start md:self-auto">
            <a
              href="#rekening-qris"
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold text-xs flex items-center space-x-1.5 transition"
            >
              <QrCode className="w-4 h-4 text-[#34D399]" />
              <span>Lihat Rekening & QRIS</span>
            </a>
            <button
              onClick={() => onOpenDonationModal()}
              className="px-5 py-2.5 rounded-xl bg-[#059669] hover:bg-[#047857] text-white font-bold text-xs shadow-md flex items-center space-x-2 transition-all hover:scale-102 cursor-pointer active:scale-98"
            >
              <Heart className="w-4 h-4 text-rose-200 fill-rose-200" />
              <span>Donasi Online Cepat</span>
            </button>
          </div>
        </div>

        {/* 2. REKENING & QRIS SHOWCASE BANNER (Jawaban Langsung untuk Posisi Rekening & QRIS) */}
        <div id="rekening-qris" className="scroll-mt-20 rounded-3xl bg-gradient-to-br from-[#2D3748] to-[#1E293B] border-2 border-[#059669]/60 p-5 sm:p-8 shadow-xl relative overflow-hidden">
          <div className="flex flex-col lg:flex-row items-stretch gap-8">
            
            {/* Left: QRIS Card */}
            <div className="lg:w-5/12 bg-[#1A202C] rounded-2xl p-5 sm:p-6 border border-slate-700 flex flex-col justify-between items-center text-center space-y-4 shadow-inner">
              <div className="w-full flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center space-x-2">
                  <QrCode className="w-5 h-5 text-[#34D399]" />
                  <span className="font-bold text-white text-sm">QRIS Infaq Masjid</span>
                </div>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-[#059669] text-white">
                  Semua E-Wallet
                </span>
              </div>

              {/* QRIS Code Box */}
              <div className="bg-white p-4 rounded-2xl border-4 border-slate-200 shadow-md w-full max-w-[260px] mx-auto flex flex-col items-center">
                <div className="w-full flex items-center justify-between mb-2">
                  <span className="font-extrabold text-[#1A202C] text-[11px] tracking-tight">QRIS</span>
                  <span className="text-[9px] text-[#718096] font-bold">NMID: {profile.qris?.nmid || 'ID1020038891044'}</span>
                </div>
                
                {/* Visual QR Pattern Container */}
                <div className="relative w-44 h-44 sm:w-48 sm:h-48 bg-white border border-slate-300 rounded-xl p-2 flex items-center justify-center overflow-hidden">
                  <div className="w-full h-full bg-[radial-gradient(#1A202C_3px,transparent_3px)] [background-size:10px_10px] relative flex items-center justify-center">
                    {/* Corners */}
                    <div className="absolute top-1 left-1 w-8 h-8 border-4 border-slate-900 rounded-md bg-white flex items-center justify-center">
                      <div className="w-3 h-3 bg-slate-900 rounded-xs" />
                    </div>
                    <div className="absolute top-1 right-1 w-8 h-8 border-4 border-slate-900 rounded-md bg-white flex items-center justify-center">
                      <div className="w-3 h-3 bg-slate-900 rounded-xs" />
                    </div>
                    <div className="absolute bottom-1 left-1 w-8 h-8 border-4 border-slate-900 rounded-md bg-white flex items-center justify-center">
                      <div className="w-3 h-3 bg-slate-900 rounded-xs" />
                    </div>
                    
                    {/* Center Logo */}
                    <div className="w-12 h-12 rounded-xl bg-[#059669] text-white flex flex-col items-center justify-center font-black text-[10px] shadow-lg border-2 border-white z-10">
                      <span>QRIS</span>
                    </div>
                  </div>
                </div>

                <div className="mt-2 text-center">
                  <p className="font-bold text-[#1A202C] text-xs uppercase tracking-tight">
                    {profile.qris?.merchantName || 'MASJID BAITUSSALAM'}
                  </p>
                  <p className="text-[10px] text-[#718096] font-medium">
                    BCA, Mandiri, BSI, BRI, GoPay, OVO, Dana, ShopeePay
                  </p>
                </div>
              </div>

              {/* QR Actions */}
              <div className="w-full flex items-center justify-center gap-2 pt-2">
                <button
                  onClick={() => onOpenDonationModal()}
                  className="w-full py-2.5 px-4 rounded-xl bg-[#059669] hover:bg-[#047857] text-white font-bold text-xs flex items-center justify-center space-x-1.5 transition cursor-pointer shadow-xs active:scale-98"
                >
                  <Heart className="w-3.5 h-3.5 fill-white" />
                  <span>Donasi Pakai QRIS</span>
                </button>
              </div>
            </div>

            {/* Right: Bank Accounts List */}
            <div className="lg:w-7/12 flex flex-col justify-between space-y-4">
              <div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2 gap-2">
                  <div className="flex items-center space-x-2">
                    <CreditCard className="w-5 h-5 text-[#F59E0B]" />
                    <h3 className="text-lg font-bold text-white tracking-tight">
                      Daftar Rekening Resmi Bank
                    </h3>
                  </div>
                  <div className="flex items-center space-x-2">
                    {onOpenAdminModal && (
                      <button
                        onClick={() => onOpenAdminModal('profile')}
                        className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-emerald-400 text-[11px] font-bold border border-slate-700 transition flex items-center space-x-1 cursor-pointer"
                        title="Edit Rekening & QRIS"
                      >
                        <Edit3 className="w-3 h-3 text-[#34D399]" />
                        <span>Edit Rekening / QRIS</span>
                      </button>
                    )}
                    <span className="text-[11px] font-bold text-[#34D399] bg-[#059669]/20 px-2.5 py-0.5 rounded-full border border-[#059669]/40">
                      Bebas Biaya Admin
                    </span>
                  </div>
                </div>
                <p className="text-xs text-slate-300 font-medium mb-4">
                  Silakan salin nomor rekening bank resmi di bawah untuk transfer manual atau melalui ATM / Mobile Banking:
                </p>

                {/* Bank Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {defaultBankAccounts.map((acc) => {
                    const isCopied = copiedAccount === acc.id;
                    return (
                      <div
                        key={acc.id}
                        className="bg-[#1A202C] border border-slate-700 hover:border-[#059669] rounded-2xl p-4 transition-all flex flex-col justify-between space-y-2 group"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-[#34D399] tracking-tight truncate">
                            {acc.bankName}
                          </span>
                          <span className="text-[9px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-slate-800 text-amber-400 border border-slate-700">
                            {acc.category}
                          </span>
                        </div>

                        <div>
                          <div className="font-mono text-base sm:text-lg font-black text-white tracking-wider flex items-center justify-between">
                            <span>{acc.accountNumber}</span>
                          </div>
                          <p className="text-[11px] text-slate-400 truncate">
                            a.n. <strong className="text-slate-200">{acc.accountHolder}</strong>
                          </p>
                        </div>

                        <button
                          onClick={() => handleCopy(acc.accountNumber.replace(/-/g, ''), acc.id)}
                          className={`w-full py-2 px-3 rounded-xl text-xs font-bold transition flex items-center justify-center space-x-1.5 cursor-pointer ${
                            isCopied
                              ? 'bg-[#059669] text-white shadow-xs'
                              : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
                          }`}
                        >
                          {isCopied ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              <span>No. Rekening Tersalin!</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5 text-slate-400 group-hover:text-white" />
                              <span>Salin Nomor Rekening</span>
                            </>
                          )}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Confirmation WhatsApp Box */}
              <div className="bg-[#1A202C]/80 border border-slate-700 rounded-2xl p-3.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
                <div className="flex items-center space-x-2.5">
                  <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-[#34D399] flex items-center justify-center shrink-0">
                    <Send className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-bold text-white">Sudah Transfer Infaq / Donasi?</p>
                    <p className="text-[11px] text-slate-400">Konfirmasi bukti transfer ke Admin Bendahara untuk diterbitkan Kwitansi Digital Resmi.</p>
                  </div>
                </div>

                <a
                  href={`https://wa.me/${profile.whatsapp?.replace(/[^0-9]/g, '') || '6281234567890'}?text=${encodeURIComponent(
                    `Assalamu’alaikum Bendahara ${profile.name} Sudipayung, saya ingin konfirmasi transfer infaq/donasi.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 bg-[#059669] hover:bg-[#047857] text-white rounded-xl font-bold text-xs flex items-center space-x-1.5 transition whitespace-nowrap self-stretch sm:self-auto justify-center"
                >
                  <span>Konfirmasi via WhatsApp</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

            </div>

          </div>
        </div>

        {/* 3. Campaign Cards Grid */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-3">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-white">Program Infaq & Wakaf Pilihan</h3>
              <p className="text-xs text-slate-300">Pilih program yang ingin Anda dukung secara spesifik.</p>
            </div>

            {onOpenAdminModal && (
              <button
                onClick={() => onOpenAdminModal('donasi')}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-[#34D399] border border-emerald-500/40 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition self-start sm:self-auto cursor-pointer"
                title="Buka Form Tambah Program Donasi Baru & Edit Campaign"
              >
                <PlusCircle className="w-4 h-4 text-[#34D399]" />
                <span>+ Tambah & Kelola Program</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {campaigns.map((camp) => {
              const percent = Math.min(100, Math.round((camp.collectedAmount / camp.targetAmount) * 100));
              return (
                <div
                  key={camp.id}
                  className="rounded-2xl bg-[#2D3748] border border-slate-700 hover:border-[#059669] transition-all flex flex-col justify-between overflow-hidden shadow-md group"
                >
                  <div>
                    {/* Campaign Image */}
                    <div className="relative h-44 w-full overflow-hidden bg-slate-900">
                      <img
                        src={camp.imageUrl}
                        alt={camp.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#2D3748] via-transparent to-transparent opacity-90" />
                      
                      <div className="absolute top-3 left-3 flex items-center space-x-1.5">
                        <span className="px-2.5 py-0.5 rounded-full bg-[#1A202C]/90 text-[#34D399] text-[10px] font-bold uppercase tracking-wider backdrop-blur-xs border border-emerald-600/40">
                          {camp.category}
                        </span>
                        {camp.isUrgent && (
                          <span className="px-2.5 py-0.5 rounded-full bg-[#E53E3E] text-white text-[10px] font-bold uppercase tracking-wider animate-pulse">
                            Mendesak
                          </span>
                        )}
                      </div>

                      {onOpenAdminModal && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onOpenAdminModal('donasi');
                          }}
                          className="absolute top-3 right-3 p-1.5 rounded-lg bg-[#1A202C]/80 hover:bg-[#1A202C] text-slate-200 hover:text-emerald-400 backdrop-blur-xs border border-slate-700 transition cursor-pointer"
                          title="Edit Campaign Ini"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>

                    {/* Campaign Content */}
                    <div className="p-4 space-y-3">
                      <h3 className="font-bold text-white text-base leading-snug line-clamp-2 group-hover:text-[#34D399] transition">
                        {camp.title}
                      </h3>
                      <p className="text-xs text-slate-300 line-clamp-2 font-normal leading-relaxed">
                        {camp.description}
                      </p>

                      {/* Progress Bar */}
                      <div className="space-y-1.5 pt-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-[#34D399] font-bold">{percent}% Terkumpul</span>
                          <span className="text-slate-400 font-mono text-[11px]">
                            Target: {formatRupiah(camp.targetAmount)}
                          </span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-slate-700 overflow-hidden">
                          <div
                            className="h-full bg-[#059669] rounded-full transition-all duration-700"
                            style={{ width: `${percent}%` }}
                          />
                        </div>
                        <div className="flex items-center justify-between text-xs pt-1">
                          <span className="font-mono font-extrabold text-[#F59E0B]">
                            {formatRupiah(camp.collectedAmount)}
                          </span>
                          <span className="text-[11px] text-slate-400 flex items-center space-x-1 font-medium">
                            <Users className="w-3 h-3 text-slate-400" />
                            <span>{camp.donorCount} Donatur</span>
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card CTA */}
                  <div className="p-4 pt-0 space-y-2">
                    <button
                      onClick={() => onOpenDonationModal(camp.id)}
                      className="w-full py-2.5 px-3 rounded-xl bg-[#059669] hover:bg-[#047857] text-white font-bold text-xs transition flex items-center justify-center space-x-1.5 shadow-sm active:scale-98 cursor-pointer"
                    >
                      <span>Salurkan Infaq Program Ini</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 4. 2-Column: Zakat Calculator & Live Donatur Feed */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Zakat Calculator Module */}
          <div className="lg:col-span-7 bg-[#2D3748] rounded-2xl p-6 border border-slate-700 shadow-md">
            <div className="flex items-center justify-between border-b border-slate-700 pb-4 mb-4">
              <div className="flex items-center space-x-2.5">
                <div className="w-10 h-10 rounded-xl bg-[#F59E0B]/20 text-[#F59E0B] flex items-center justify-center border border-[#F59E0B]/30">
                  <Calculator className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-white text-base sm:text-lg">
                    Kalkulator Zakat Maal & Profesi
                  </h3>
                  <p className="text-xs text-slate-300 font-medium">
                    Hitung kewajiban zakat 2.5% sesuai standar fikih dan nisab emas terkini.
                  </p>
                </div>
              </div>

              {/* Tab Selector */}
              <div className="bg-[#1A202C] p-1 rounded-xl flex items-center text-xs font-bold">
                <button
                  onClick={() => setZakatTab('penghasilan')}
                  className={`px-3 py-1.5 rounded-lg transition ${
                    zakatTab === 'penghasilan'
                      ? 'bg-[#059669] text-white shadow-xs'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Profesi
                </button>
                <button
                  onClick={() => setZakatTab('mal')}
                  className={`px-3 py-1.5 rounded-lg transition ${
                    zakatTab === 'mal'
                      ? 'bg-[#059669] text-white shadow-xs'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Maal / Harta
                </button>
              </div>
            </div>

            {zakatTab === 'penghasilan' ? (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-slate-300 font-bold mb-1">
                      Penghasilan Utama Per Bulan (Rp)
                    </label>
                    <input
                      type="number"
                      value={monthlyIncome}
                      onChange={(e) => setMonthlyIncome(Number(e.target.value))}
                      className="w-full bg-[#1A202C] border border-slate-700 rounded-xl px-3 py-2 text-sm text-white font-mono focus:border-[#059669] focus:outline-hidden"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-300 font-bold mb-1">
                      Bonus / Pendapatan Lain (Rp)
                    </label>
                    <input
                      type="number"
                      value={otherIncome}
                      onChange={(e) => setOtherIncome(Number(e.target.value))}
                      className="w-full bg-[#1A202C] border border-slate-700 rounded-xl px-3 py-2 text-sm text-white font-mono focus:border-[#059669] focus:outline-hidden"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-slate-300 font-bold mb-1">
                    Pengeluaran Pokok / Hutang Jatuh Tempo (Rp)
                  </label>
                  <input
                    type="number"
                    value={monthlyDebt}
                    onChange={(e) => setMonthlyDebt(Number(e.target.value))}
                    className="w-full bg-[#1A202C] border border-slate-700 rounded-xl px-3 py-2 text-sm text-white font-mono focus:border-[#059669] focus:outline-hidden"
                  />
                </div>

                {/* Calculation Result */}
                <div className="p-4 rounded-2xl bg-[#1A202C] border border-[#059669]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <span className="text-[11px] text-slate-400 uppercase tracking-wider block font-bold">
                      Kewajiban Zakat Profesi Per Bulan (2.5%)
                    </span>
                    <span className="text-2xl font-black font-mono text-[#F59E0B]">
                      {formatRupiah(calculatedIncomeZakat)}
                    </span>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      Nisab Bulanan: {formatRupiah(monthlyNisab)} ({isIncomeNisabMet ? '✅ Wajib Zakat' : '⚠️ Belum mencapai nisab, disunnahkan Infaq'})
                    </p>
                  </div>

                  <button
                    onClick={() => onOpenDonationModal()}
                    className="px-4 py-2 bg-[#059669] hover:bg-[#047857] text-white rounded-xl text-xs font-bold transition shadow-xs whitespace-nowrap self-start sm:self-auto cursor-pointer"
                  >
                    Bayar Zakat Sekarang
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div>
                  <label className="block text-xs text-slate-300 font-bold mb-1">
                    Total Tabungan, Emas, Saham & Harta yang Mengendap 1 Tahun (Rp)
                  </label>
                  <input
                    type="number"
                    value={wealthTotal}
                    onChange={(e) => setWealthTotal(Number(e.target.value))}
                    className="w-full bg-[#1A202C] border border-slate-700 rounded-xl px-3 py-2 text-sm text-white font-mono focus:border-[#059669] focus:outline-hidden"
                  />
                </div>

                <div className="p-4 rounded-2xl bg-[#1A202C] border border-[#059669]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <span className="text-[11px] text-slate-400 uppercase tracking-wider block font-bold">
                      Kewajiban Zakat Maal Per Tahun (2.5%)
                    </span>
                    <span className="text-2xl font-black font-mono text-[#F59E0B]">
                      {formatRupiah(calculatedWealthZakat)}
                    </span>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      Nisab Tahunan (85g Emas): {formatRupiah(yearlyNisab)} ({isWealthNisabMet ? '✅ Wajib Zakat' : '⚠️ Belum mencapai nisab'})
                    </p>
                  </div>

                  <button
                    onClick={() => onOpenDonationModal()}
                    className="px-4 py-2 bg-[#059669] hover:bg-[#047857] text-white rounded-xl text-xs font-bold transition shadow-xs whitespace-nowrap self-start sm:self-auto cursor-pointer"
                  >
                    Bayar Zakat Maal
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right: Live Donatur Wall & Doa Jamaah */}
          <div className="lg:col-span-5 bg-[#2D3748] rounded-2xl p-6 border border-slate-700 shadow-md space-y-4">
            <div className="flex items-center justify-between border-b border-slate-700 pb-3">
              <div className="flex items-center space-x-2">
                <Heart className="w-5 h-5 text-[#F87171] fill-[#F87171]" />
                <h3 className="font-bold text-white text-base">Doa & Jejak Kebaikan Jamaah</h3>
              </div>
              <span className="text-[11px] text-[#34D399] font-bold px-2 py-0.5 rounded-full bg-[#1A202C] border border-emerald-800">
                Live Feed
              </span>
            </div>

            <div className="space-y-3 max-h-[340px] overflow-y-auto pr-1">
              {transactions.slice(0, 5).map((tx) => (
                <div
                  key={tx.id}
                  className="p-3.5 rounded-2xl bg-[#1A202C] border border-slate-700 space-y-1.5"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-[#34D399]">
                      {tx.isAnonymous ? 'Hamba Allah' : tx.donorName}
                    </span>
                    <span className="font-mono text-[#F59E0B] font-bold">
                      {formatRupiah(tx.amount)}
                    </span>
                  </div>

                  <p className="text-xs text-slate-300 font-normal italic">
                    "{tx.doaOrMessage || 'Semoga berkah dan bermanfaat untuk kemakmuran masjid.'}"
                  </p>

                  <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1 border-t border-slate-800">
                    <span className="truncate max-w-[200px]">{tx.campaignTitle}</span>
                    <span className="font-mono">{tx.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
