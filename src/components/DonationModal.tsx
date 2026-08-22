import React, { useState } from 'react';
import {
  X,
  Heart,
  QrCode,
  CreditCard,
  Building,
  CheckCircle,
  Copy,
  Download,
  Share2,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Printer,
  Check
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useMosque } from '../context/MosqueContext';
import { DonationTransaction } from '../types';
import { formatRupiah, generateWhatsAppLink } from '../utils/formatters';

interface DonationModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialCampaignId?: string;
}

const PRESET_AMOUNTS = [25000, 50000, 100000, 250000, 500000, 1000000];

export const DonationModal: React.FC<DonationModalProps> = ({
  isOpen,
  onClose,
  initialCampaignId,
}) => {
  const { campaigns, createDonation, profile } = useMosque();

  const [campaignId, setCampaignId] = useState<string>(
    initialCampaignId || (campaigns[0] ? campaigns[0].id : '')
  );
  const [amount, setAmount] = useState<number>(100000);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [donorName, setDonorName] = useState<string>('');
  const [isAnonymous, setIsAnonymous] = useState<boolean>(false);
  const [phone, setPhone] = useState<string>('');
  const [doaOrMessage, setDoaOrMessage] = useState<string>('');
  const [paymentMethod, setPaymentMethod] = useState<string>('QRIS');
  const [copiedBank, setCopiedBank] = useState<string | null>(null);

  // Step flow: 'form' -> 'payment' -> 'success'
  const [step, setStep] = useState<'form' | 'payment' | 'success'>('form');
  const [completedTx, setCompletedTx] = useState<DonationTransaction | null>(null);

  if (!isOpen) return null;

  const selectedCampaign = campaigns.find((c) => c.id === campaignId) || campaigns[0];
  const finalAmount = customAmount ? Number(customAmount) : amount;

  const bankAccounts = profile.bankAccounts || [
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

  const handleProceedToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!finalAmount || finalAmount < 10000) {
      alert('Nominal donasi minimal Rp 10.000');
      return;
    }
    if (!isAnonymous && !donorName.trim()) {
      alert('Silakan masukkan nama donatur atau centang Sembunyikan Nama (Hamba Allah).');
      return;
    }
    setStep('payment');
  };

  const handleConfirmPaymentSuccess = () => {
    const tx = createDonation({
      campaignId: selectedCampaign ? selectedCampaign.id : 'cmp-1',
      donorName: isAnonymous ? 'Hamba Allah' : donorName || 'Hamba Allah',
      isAnonymous,
      phone: phone || '-',
      amount: finalAmount,
      paymentMethod: (paymentMethod.includes('BSI')
        ? 'BSI Transfer'
        : paymentMethod.includes('BCA')
        ? 'BCA Transfer'
        : paymentMethod.includes('Mandiri')
        ? 'Mandiri Transfer'
        : 'QRIS') as DonationTransaction['paymentMethod'],
      doaOrMessage: doaOrMessage || undefined,
    });

    setCompletedTx(tx);
    setStep('success');

    // Trigger celebratory confetti
    try {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 },
      });
    } catch {
      // safe fallback
    }
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedBank(id);
    setTimeout(() => setCopiedBank(null), 2500);
  };

  const handleShareReceiptWA = () => {
    if (!completedTx) return;
    const msg = `*KWITANSI RESMI INFAQ / DONASI MASJID BAITUSSALAM SUDIPAYUNG*\n\n` +
      `No. Transaksi: ${completedTx.invoiceNumber}\n` +
      `Tanggal: ${completedTx.date} ${completedTx.time} WIB\n` +
      `Donatur: ${completedTx.donorName}\n` +
      `Program: ${completedTx.campaignTitle}\n` +
      `Nominal: ${formatRupiah(completedTx.amount)}\n` +
      `Metode: ${completedTx.paymentMethod}\n` +
      `Status: LUNAS / TERVERIFIKASI\n\n` +
      `Pesan/Doa: "${completedTx.doaOrMessage || 'Semoga berkah & bermanfaat.'}"\n\n` +
      `Jazakumullahu khairan katsiran.`;
    
    window.open(generateWhatsAppLink(profile.whatsapp || '6281234567890', msg), '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-[#E2E8F0] overflow-hidden my-auto max-h-[92vh] flex flex-col">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between px-5 py-4 bg-[#1A202C] text-white shrink-0">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#059669] flex items-center justify-center text-white">
              <Heart className="w-4 h-4 text-white fill-white" />
            </div>
            <div>
              <h3 className="font-bold text-sm sm:text-base">Infaq & Donasi Online</h3>
              <p className="text-[11px] text-slate-300">
                {step === 'form' && 'Langkah 1: Isi Data & Nominal'}
                {step === 'payment' && 'Langkah 2: Rekening & Kode QRIS'}
                {step === 'success' && 'Langkah 3: Kwitansi Resmi'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-4">
          
          {/* STEP 1: FORM */}
          {step === 'form' && (
            <form onSubmit={handleProceedToPayment} className="space-y-4">
              
              {/* Select Campaign */}
              <div>
                <label className="block text-xs font-bold text-[#2D3748] uppercase tracking-wider mb-1.5">
                  Pilih Program Kebaikan
                </label>
                <select
                  value={campaignId}
                  onChange={(e) => setCampaignId(e.target.value)}
                  className="w-full bg-[#F8FAFC] border border-[#CBD5E0] rounded-xl px-3.5 py-2.5 text-xs text-[#1A202C] font-semibold focus:ring-2 focus:ring-[#059669] focus:outline-hidden cursor-pointer"
                >
                  {campaigns.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.title} ({c.category})
                    </option>
                  ))}
                </select>
              </div>

              {/* Select Nominal */}
              <div>
                <label className="block text-xs font-bold text-[#2D3748] uppercase tracking-wider mb-1.5">
                  Pilih Nominal Infaq (Rp)
                </label>
                <div className="grid grid-cols-3 gap-2 mb-2">
                  {PRESET_AMOUNTS.map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => {
                        setAmount(amt);
                        setCustomAmount('');
                      }}
                      className={`py-2 px-1 text-center rounded-xl text-xs font-bold transition cursor-pointer ${
                        amount === amt && !customAmount
                          ? 'bg-[#059669] text-white shadow-xs'
                          : 'bg-[#F8FAFC] border border-[#E2E8F0] text-[#2D3748] hover:bg-[#EDF2F7]'
                      }`}
                    >
                      {formatRupiah(amt)}
                    </button>
                  ))}
                </div>

                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-[#718096]">
                    Rp
                  </span>
                  <input
                    type="number"
                    placeholder="Atau ketik nominal lainnya (min. 10.000)..."
                    value={customAmount}
                    onChange={(e) => setCustomAmount(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-[#F8FAFC] border border-[#CBD5E0] rounded-xl text-xs text-[#1A202C] font-mono focus:ring-2 focus:ring-[#059669] focus:outline-hidden font-bold"
                  />
                </div>
              </div>

              {/* Donor Name & Contact */}
              <div className="space-y-3 pt-1 border-t border-[#EDF2F7]">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-xs font-bold text-[#2D3748] uppercase tracking-wider">
                      Nama Donatur
                    </label>
                    <label className="flex items-center space-x-1.5 text-xs text-[#718096] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={isAnonymous}
                        onChange={(e) => setIsAnonymous(e.target.checked)}
                        className="rounded-sm text-[#059669] focus:ring-[#059669]"
                      />
                      <span className="text-[11px] font-medium">Hamba Allah (Anonim)</span>
                    </label>
                  </div>
                  {!isAnonymous && (
                    <input
                      type="text"
                      placeholder="Masukkan nama lengkap Anda..."
                      value={donorName}
                      onChange={(e) => setDonorName(e.target.value)}
                      className="w-full bg-[#F8FAFC] border border-[#CBD5E0] rounded-xl px-3.5 py-2 text-xs text-[#1A202C] focus:ring-2 focus:ring-[#059669] focus:outline-hidden font-semibold"
                    />
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#2D3748] uppercase tracking-wider mb-1">
                    Nomor WhatsApp (Untuk Kirim Kwitansi)
                  </label>
                  <input
                    type="tel"
                    placeholder="08123456789 (opsional)"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-[#F8FAFC] border border-[#CBD5E0] rounded-xl px-3.5 py-2 text-xs text-[#1A202C] focus:ring-2 focus:ring-[#059669] focus:outline-hidden font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#2D3748] uppercase tracking-wider mb-1">
                    Doa & Titipan Pesan (Opsional)
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Tuliskan doa atau hajat Anda, insya Allah diaminkan jamaah..."
                    value={doaOrMessage}
                    onChange={(e) => setDoaOrMessage(e.target.value)}
                    className="w-full bg-[#F8FAFC] border border-[#CBD5E0] rounded-xl px-3.5 py-2 text-xs text-[#1A202C] focus:ring-2 focus:ring-[#059669] focus:outline-hidden font-medium"
                  />
                </div>

                {/* Payment Method Selector */}
                <div>
                  <label className="block text-xs font-bold text-[#2D3748] uppercase tracking-wider mb-1.5">
                    Pilihan Kanal Pembayaran
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('QRIS')}
                      className={`p-3 rounded-xl border flex items-center space-x-2 text-xs font-bold transition cursor-pointer text-left ${
                        paymentMethod === 'QRIS'
                          ? 'border-[#059669] bg-[#E1F2EB] text-[#059669] ring-2 ring-emerald-500/30'
                          : 'border-[#CBD5E0] bg-white text-[#4A5568] hover:bg-[#F8FAFC]'
                      }`}
                    >
                      <QrCode className="w-4 h-4 text-[#059669] shrink-0" />
                      <div>
                        <p className="font-bold">QRIS Infaq</p>
                        <p className="text-[10px] text-[#718096]">E-Wallet & Semua M-Banking</p>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPaymentMethod('BSI Transfer')}
                      className={`p-3 rounded-xl border flex items-center space-x-2 text-xs font-bold transition cursor-pointer text-left ${
                        paymentMethod === 'BSI Transfer'
                          ? 'border-[#059669] bg-[#E1F2EB] text-[#059669] ring-2 ring-emerald-500/30'
                          : 'border-[#CBD5E0] bg-white text-[#4A5568] hover:bg-[#F8FAFC]'
                      }`}
                    >
                      <Building className="w-4 h-4 text-[#059669] shrink-0" />
                      <div>
                        <p className="font-bold">Transfer Bank (BSI/BCA/Mandiri)</p>
                        <p className="text-[10px] text-[#718096]">Salin Nomor Rekening</p>
                      </div>
                    </button>
                  </div>
                </div>
              </div>

              {/* Submit CTA */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3 bg-[#059669] hover:bg-[#047857] text-white font-bold text-sm rounded-xl shadow-md flex items-center justify-center space-x-2 transition active:scale-98 cursor-pointer"
                >
                  <span>Lanjut Pembayaran {formatRupiah(finalAmount)}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}

          {/* STEP 2: PAYMENT SCREEN */}
          {step === 'payment' && (
            <div className="space-y-4 text-center">
              <div className="p-3 bg-[#FEF3C7] border border-amber-300 rounded-xl text-left flex items-start space-x-2.5">
                <ShieldCheck className="w-5 h-5 text-[#D97706] shrink-0 mt-0.5" />
                <div className="text-xs text-[#92400E]">
                  <p className="font-bold">Rincian Pembayaran</p>
                  <p>
                    Nominal: <strong className="font-mono font-bold">{formatRupiah(finalAmount)}</strong> untuk program{' '}
                    <strong className="font-bold">{selectedCampaign?.title}</strong>.
                  </p>
                </div>
              </div>

              {paymentMethod === 'QRIS' ? (
                <div className="space-y-3">
                  <div className="bg-[#F4F7F6] border-2 border-[#059669] rounded-2xl p-4 sm:p-5 inline-block mx-auto shadow-inner text-center w-full max-w-sm">
                    <div className="flex items-center justify-between border-b border-slate-200 pb-2 mb-3">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#059669]">
                        QRIS Infaq Resmi Masjid
                      </span>
                      <span className="text-[9px] font-mono font-bold text-[#718096]">
                        {profile.qris?.nmid || 'NMID: ID1020038891044'}
                      </span>
                    </div>

                    {/* QRIS Code Box */}
                    <div className="w-48 h-48 bg-white border border-slate-300 rounded-xl p-2.5 mx-auto flex flex-col items-center justify-center relative shadow-xs">
                      <div className="w-full h-full bg-[radial-gradient(#1A202C_3px,transparent_3px)] [background-size:10px_10px] relative flex items-center justify-center">
                        <div className="absolute top-1 left-1 w-7 h-7 border-4 border-slate-900 rounded-md bg-white flex items-center justify-center">
                          <div className="w-2.5 h-2.5 bg-slate-900" />
                        </div>
                        <div className="absolute top-1 right-1 w-7 h-7 border-4 border-slate-900 rounded-md bg-white flex items-center justify-center">
                          <div className="w-2.5 h-2.5 bg-slate-900" />
                        </div>
                        <div className="absolute bottom-1 left-1 w-7 h-7 border-4 border-slate-900 rounded-md bg-white flex items-center justify-center">
                          <div className="w-2.5 h-2.5 bg-slate-900" />
                        </div>
                        <div className="w-10 h-10 rounded-xl bg-[#059669] text-white flex flex-col items-center justify-center font-black text-[9px] shadow-lg border-2 border-white z-10">
                          <span>QRIS</span>
                        </div>
                      </div>
                    </div>

                    <p className="text-xs font-bold text-[#1A202C] mt-2 uppercase tracking-tight">
                      {profile.qris?.merchantName || 'MASJID BAITUSSALAM'}
                    </p>
                    <p className="text-[10px] text-[#718096] font-medium mt-0.5">
                      Mendukung BCA Mobile, Livin Mandiri, BRImo, BSI Mobile, GoPay, OVO, ShopeePay, DANA, LinkAja.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-3 text-left">
                  <p className="text-xs text-[#718096] font-bold uppercase tracking-wider">
                    Pilih Nomor Rekening Tujuan:
                  </p>
                  <div className="space-y-2">
                    {bankAccounts.map((acc) => {
                      const isCopied = copiedBank === acc.id;
                      return (
                        <div
                          key={acc.id}
                          className="p-3 bg-[#F8FAFC] rounded-xl border border-[#CBD5E0] flex items-center justify-between gap-2"
                        >
                          <div className="min-w-0">
                            <div className="flex items-center space-x-1.5">
                              <span className="font-bold text-xs text-[#1A202C] truncate">
                                {acc.bankName}
                              </span>
                              <span className="text-[9px] bg-[#E1F2EB] text-[#059669] px-1.5 py-0.2 rounded font-bold">
                                {acc.category}
                              </span>
                            </div>
                            <p className="font-mono text-sm font-black text-[#059669] tracking-wider">
                              {acc.accountNumber}
                            </p>
                            <p className="text-[11px] text-[#718096] truncate">
                              a.n. {acc.accountHolder}
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() => handleCopy(acc.accountNumber.replace(/-/g, ''), acc.id)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center space-x-1 transition shrink-0 cursor-pointer ${
                              isCopied
                                ? 'bg-[#059669] text-white shadow-xs'
                                : 'bg-white hover:bg-[#E1F2EB] text-[#059669] border border-emerald-300'
                            }`}
                          >
                            {isCopied ? (
                              <>
                                <Check className="w-3.5 h-3.5" />
                                <span>Disalin!</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                <span>Salin No</span>
                              </>
                            )}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="flex space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setStep('form')}
                  className="flex-1 py-2.5 px-3 rounded-xl border border-[#CBD5E0] text-xs font-bold text-[#4A5568] hover:bg-[#F8FAFC] transition cursor-pointer"
                >
                  Kembali
                </button>

                <button
                  type="button"
                  onClick={handleConfirmPaymentSuccess}
                  className="flex-2 py-2.5 px-4 rounded-xl bg-[#059669] hover:bg-[#047857] text-white text-xs font-bold flex items-center justify-center space-x-1.5 shadow-md transition active:scale-98 cursor-pointer"
                >
                  <CheckCircle className="w-4 h-4 text-emerald-100" />
                  <span>Saya Sudah Transfer / Scan</span>
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: OFFICIAL DIGITAL RECEIPT */}
          {step === 'success' && completedTx && (
            <div className="space-y-4 text-center animate-in zoom-in-95 duration-200">
              <div className="w-12 h-12 bg-[#E1F2EB] text-[#059669] rounded-full flex items-center justify-center mx-auto shadow-sm">
                <CheckCircle className="w-7 h-7" />
              </div>

              <div className="space-y-1">
                <h4 className="font-extrabold text-base sm:text-lg text-[#1A202C]">Alhamdulillah, Donasi Diterima!</h4>
                <p className="text-xs text-[#718096] font-medium">
                  Jazakumullahu khairan katsiran. Infaq Anda telah tercatat pada buku kas transparan.
                </p>
              </div>

              {/* Printable Digital Receipt Card */}
              <div className="bg-[#F4F7F6] border-2 border-dashed border-[#059669] rounded-2xl p-4 text-left space-y-3 font-sans shadow-inner relative">
                <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2">
                  <div>
                    <h5 className="font-bold text-xs text-[#1A202C] uppercase tracking-wider">
                      Kwitansi Resmi {profile.name}
                    </h5>
                    <p className="text-[10px] text-[#718096] font-mono font-medium">
                      No: {completedTx.invoiceNumber}
                    </p>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-[#E1F2EB] text-[#059669] text-[10px] font-bold border border-emerald-300">
                    LUNAS / VERIFIED
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <span className="text-[#718096] text-[10px] block font-medium">Donatur</span>
                    <span className="font-bold text-[#1A202C]">{completedTx.donorName}</span>
                  </div>
                  <div>
                    <span className="text-[#718096] text-[10px] block font-medium">Waktu Transaksi</span>
                    <span className="font-bold text-[#1A202C] font-mono text-[11px]">
                      {completedTx.date} {completedTx.time} WIB
                    </span>
                  </div>
                  <div>
                    <span className="text-[#718096] text-[10px] block font-medium">Pos Donasi</span>
                    <span className="font-bold text-[#1A202C] truncate block">
                      {completedTx.campaignTitle}
                    </span>
                  </div>
                  <div>
                    <span className="text-[#718096] text-[10px] block font-medium">Jumlah Infaq</span>
                    <span className="font-bold font-mono text-[#059669] text-sm">
                      {formatRupiah(completedTx.amount)}
                    </span>
                  </div>
                </div>

                {completedTx.doaOrMessage && (
                  <div className="bg-white p-2.5 rounded-lg border border-[#E2E8F0] text-[11px] text-[#4A5568] italic font-medium">
                    "{completedTx.doaOrMessage}"
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={handleShareReceiptWA}
                  className="px-4 py-2.5 bg-[#059669] hover:bg-[#047857] text-white rounded-xl text-xs font-bold flex items-center space-x-1.5 shadow-sm transition cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Kirim ke WhatsApp</span>
                </button>

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="px-3.5 py-2.5 bg-white hover:bg-[#F8FAFC] text-[#2D3748] rounded-xl text-xs font-bold flex items-center space-x-1 border border-[#CBD5E0] transition cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Cetak</span>
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 bg-[#1A202C] hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition cursor-pointer"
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
