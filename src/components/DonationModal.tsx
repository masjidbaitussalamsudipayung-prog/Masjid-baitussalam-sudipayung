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
  Printer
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
  const [paymentMethod, setPaymentMethod] = useState<DonationTransaction['paymentMethod']>('QRIS');
  const [copiedBank, setCopiedBank] = useState<string | null>(null);

  // Step flow: 'form' -> 'payment' -> 'success'
  const [step, setStep] = useState<'form' | 'payment' | 'success'>('form');
  const [completedTx, setCompletedTx] = useState<DonationTransaction | null>(null);

  if (!isOpen) return null;

  const selectedCampaign = campaigns.find((c) => c.id === campaignId) || campaigns[0];
  const finalAmount = customAmount ? Number(customAmount) : amount;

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
      campaignId: campaignId || selectedCampaign?.id || 'cmp-1',
      donorName: isAnonymous ? 'Hamba Allah' : donorName,
      isAnonymous,
      phone: phone || '08123456789',
      amount: finalAmount,
      paymentMethod,
      doaOrMessage: doaOrMessage || 'Semoga barakah untuk masjid dan seluruh jamaah.',
    });

    setCompletedTx(tx);
    setStep('success');

    // Trigger celebration confetti
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
      });
    } catch {
      // ignore
    }
  };

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedBank(label);
    setTimeout(() => setCopiedBank(null), 2000);
  };

  const handleShareReceiptWA = () => {
    if (!completedTx) return;
    const msg = `*BUKTI KWITANSI DONASI DIGITAL*\nMasjid Baitussalam Sudipayung\n\nNo. Kwitansi: ${completedTx.invoiceNumber}\nDonatur: ${completedTx.donorName}\nJumlah: ${formatRupiah(completedTx.amount)}\nPeruntukan: ${completedTx.campaignTitle}\nMetode: ${completedTx.paymentMethod}\nTanggal: ${completedTx.date} ${completedTx.time} WIB\n\n_"Jazakumullahu khairan katsiran atas sedekah jariyah Anda."_`;
    const waLink = generateWhatsAppLink(completedTx.phone || profile.whatsapp, msg);
    window.open(waLink, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A202C]/80 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white text-[#1A202C] rounded-2xl w-full max-w-xl shadow-2xl border border-[#E2E8F0] overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Modal Header */}
        <div className="bg-[#1A202C] text-white p-5 flex items-center justify-between border-b border-slate-700">
          <div className="flex items-center space-x-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#059669] flex items-center justify-center text-white shadow-sm">
              <Heart className="w-5 h-5 fill-white" />
            </div>
            <div>
              <h3 className="font-bold text-base sm:text-lg">Donasi & Infaq Online</h3>
              <p className="text-xs text-slate-300">Kanal Resmi Masjid Baitussalam Sudipayung</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-slate-800 hover:bg-slate-700 text-white transition cursor-pointer font-bold"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-5">
          
          {/* STEP 1: FORM INPUT */}
          {step === 'form' && (
            <form onSubmit={handleProceedToPayment} className="space-y-4">
              
              {/* Campaign Selector */}
              <div>
                <label className="block text-xs font-bold text-[#2D3748] uppercase tracking-wider mb-1.5">
                  Pilih Program / Pos Donasi
                </label>
                <select
                  value={campaignId}
                  onChange={(e) => setCampaignId(e.target.value)}
                  className="w-full bg-white border border-[#CBD5E0] rounded-xl px-3.5 py-2.5 text-sm font-semibold text-[#1A202C] focus:ring-2 focus:ring-[#059669] focus:outline-hidden cursor-pointer"
                >
                  {campaigns.map((c) => (
                    <option key={c.id} value={c.id}>
                      [{c.category}] {c.title}
                    </option>
                  ))}
                </select>
              </div>

              {/* Nominal Presets */}
              <div>
                <label className="block text-xs font-bold text-[#2D3748] uppercase tracking-wider mb-1.5">
                  Pilih Nominal Infaq (Rp)
                </label>
                <div className="grid grid-cols-3 gap-2 mb-2.5">
                  {PRESET_AMOUNTS.map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => {
                        setAmount(amt);
                        setCustomAmount('');
                      }}
                      className={`py-2 px-2 rounded-xl text-xs font-bold font-mono transition border cursor-pointer ${
                        amount === amt && !customAmount
                          ? 'bg-[#059669] text-white border-[#059669] shadow-xs'
                          : 'bg-white text-[#2D3748] border-[#CBD5E0] hover:bg-[#F8FAFC]'
                      }`}
                    >
                      {formatRupiah(amt)}
                    </button>
                  ))}
                </div>

                <input
                  type="number"
                  placeholder="Atau ketik nominal kustom (minimal Rp 10.000)..."
                  value={customAmount}
                  onChange={(e) => setCustomAmount(e.target.value)}
                  className="w-full bg-white border border-[#CBD5E0] rounded-xl px-3.5 py-2 text-xs font-mono text-[#1A202C] focus:ring-2 focus:ring-[#059669] focus:outline-hidden"
                />
              </div>

              {/* Donor Data */}
              <div className="space-y-3 pt-1">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-xs font-bold text-[#2D3748] uppercase tracking-wider">
                      Nama Donatur
                    </label>
                    <label className="flex items-center space-x-1.5 text-xs text-[#718096] font-medium cursor-pointer">
                      <input
                        type="checkbox"
                        checked={isAnonymous}
                        onChange={(e) => setIsAnonymous(e.target.checked)}
                        className="rounded text-[#059669] focus:ring-[#059669]"
                      />
                      <span>Hamba Allah (Anonim)</span>
                    </label>
                  </div>
                  {!isAnonymous && (
                    <input
                      type="text"
                      placeholder="Contoh: H. Bambang & Keluarga"
                      value={donorName}
                      onChange={(e) => setDonorName(e.target.value)}
                      required={!isAnonymous}
                      className="w-full bg-white border border-[#CBD5E0] rounded-xl px-3.5 py-2 text-xs text-[#1A202C] focus:ring-2 focus:ring-[#059669] focus:outline-hidden font-medium"
                    />
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#2D3748] uppercase tracking-wider mb-1">
                    No. WhatsApp (Untuk Pengiriman Kwitansi Digital)
                  </label>
                  <input
                    type="tel"
                    placeholder="08123456789"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-white border border-[#CBD5E0] rounded-xl px-3.5 py-2 text-xs text-[#1A202C] focus:ring-2 focus:ring-[#059669] focus:outline-hidden font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#2D3748] uppercase tracking-wider mb-1">
                    Pesan / Doa / Niat Khusus (Opsional)
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Tuliskan doa atau hajat Anda, insya Allah diaminkan jamaah..."
                    value={doaOrMessage}
                    onChange={(e) => setDoaOrMessage(e.target.value)}
                    className="w-full bg-white border border-[#CBD5E0] rounded-xl px-3.5 py-2 text-xs text-[#1A202C] focus:ring-2 focus:ring-[#059669] focus:outline-hidden font-medium"
                  />
                </div>

                {/* Payment Method Selector */}
                <div>
                  <label className="block text-xs font-bold text-[#2D3748] uppercase tracking-wider mb-1.5">
                    Metode Pembayaran
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('QRIS')}
                      className={`p-3 rounded-xl border flex items-center space-x-2 text-xs font-bold transition cursor-pointer ${
                        paymentMethod === 'QRIS'
                          ? 'border-[#059669] bg-[#E1F2EB] text-[#059669] ring-2 ring-emerald-500/30'
                          : 'border-[#CBD5E0] bg-white text-[#4A5568] hover:bg-[#F8FAFC]'
                      }`}
                    >
                      <QrCode className="w-4 h-4 text-[#059669]" />
                      <span>QRIS (Semua E-Wallet/M-Banking)</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPaymentMethod('BSI Transfer')}
                      className={`p-3 rounded-xl border flex items-center space-x-2 text-xs font-bold transition cursor-pointer ${
                        paymentMethod === 'BSI Transfer'
                          ? 'border-[#059669] bg-[#E1F2EB] text-[#059669] ring-2 ring-emerald-500/30'
                          : 'border-[#CBD5E0] bg-white text-[#4A5568] hover:bg-[#F8FAFC]'
                      }`}
                    >
                      <Building className="w-4 h-4 text-[#059669]" />
                      <span>Bank Syariah Indonesia (BSI)</span>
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
            <div className="space-y-5 text-center">
              <div className="p-3 bg-[#FEF3C7] border border-amber-300 rounded-xl text-left flex items-start space-x-2.5">
                <ShieldCheck className="w-5 h-5 text-[#D97706] shrink-0 mt-0.5" />
                <div className="text-xs text-[#92400E]">
                  <p className="font-bold">Konfirmasi Donasi</p>
                  <p>
                    Nominal: <strong className="font-mono font-bold">{formatRupiah(finalAmount)}</strong> untuk program{' '}
                    <strong className="font-bold">{selectedCampaign?.title}</strong>.
                  </p>
                </div>
              </div>

              {paymentMethod === 'QRIS' ? (
                <div className="space-y-3">
                  <div className="bg-[#F4F7F6] border-2 border-[#059669] rounded-2xl p-5 inline-block mx-auto shadow-inner text-center">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#059669] mb-2">
                      QRIS Standar Nasional Indonesia
                    </p>
                    {/* Simulated dynamic QRIS code box */}
                    <div className="w-48 h-48 bg-white border border-slate-300 rounded-xl p-3 mx-auto flex flex-col items-center justify-center relative shadow-xs">
                      <div className="w-full h-full bg-[radial-gradient(#059669_2px,transparent_2px)] [background-size:12px_12px] flex items-center justify-center relative">
                        <div className="absolute inset-2 border-4 border-slate-900 rounded-lg pointer-events-none" />
                        <div className="w-10 h-10 rounded-lg bg-[#059669] text-white flex items-center justify-center font-bold text-xs shadow-md border-2 border-white">
                          QRIS
                        </div>
                      </div>
                    </div>
                    <p className="text-[11px] font-mono font-bold text-[#1A202C] mt-2">
                      NMID: ID10202688991122
                    </p>
                    <p className="text-[10px] text-[#718096] font-medium">
                      Bisa di-scan via GoPay, OVO, Dana, ShopeePay, BCA, Livin, BSI Mobile, dll.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-3 text-left">
                  <div className="p-4 rounded-xl bg-[#F4F7F6] border border-[#E2E8F0] space-y-2">
                    <p className="text-xs text-[#718096] font-semibold">Rekening Resmi Tujuan:</p>
                    <div className="flex items-center justify-between p-3 bg-white rounded-xl border border-[#CBD5E0]">
                      <div>
                        <p className="font-bold text-sm text-[#1A202C]">Bank Syariah Indonesia (BSI)</p>
                        <p className="font-mono text-base font-bold text-[#059669]">7145009988</p>
                        <p className="text-xs text-[#718096]">a.n. Masjid Baitussalam Sudipayung</p>
                      </div>
                      <button
                        onClick={() => handleCopy('7145009988', 'bsi')}
                        className="px-3 py-1.5 bg-[#E1F2EB] hover:bg-emerald-200 text-[#059669] rounded-lg text-xs font-bold flex items-center space-x-1 border border-emerald-300 cursor-pointer"
                      >
                        <Copy className="w-3.5 h-3.5" />
                        <span>{copiedBank === 'bsi' ? 'Disalin!' : 'Salin'}</span>
                      </button>
                    </div>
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
            <div className="space-y-5 text-center animate-in zoom-in-95 duration-200">
              <div className="w-14 h-14 bg-[#E1F2EB] text-[#059669] rounded-full flex items-center justify-center mx-auto shadow-sm">
                <CheckCircle className="w-8 h-8" />
              </div>

              <div className="space-y-1">
                <h4 className="font-extrabold text-lg text-[#1A202C]">Alhamdulillah, Donasi Diterima!</h4>
                <p className="text-xs text-[#718096] font-medium">
                  Jazakumullahu khairan katsiran. Donasi Anda telah tercatat pada buku kas transparan.
                </p>
              </div>

              {/* Printable Digital Receipt Card */}
              <div className="bg-[#F4F7F6] border-2 border-dashed border-[#059669] rounded-xl p-4 sm:p-5 text-left space-y-3 font-sans shadow-inner relative">
                <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2">
                  <div>
                    <h5 className="font-bold text-xs text-[#1A202C] uppercase tracking-wider">
                      Kwitansi Resmi Masjid Baitussalam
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
              <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
                <button
                  onClick={handleShareReceiptWA}
                  className="px-4 py-2 bg-[#059669] hover:bg-[#047857] text-white rounded-xl text-xs font-bold flex items-center space-x-1.5 shadow-sm transition cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Kirim Kwitansi ke WhatsApp</span>
                </button>

                <button
                  onClick={() => window.print()}
                  className="px-3.5 py-2 bg-white hover:bg-[#F8FAFC] text-[#2D3748] rounded-xl text-xs font-bold flex items-center space-x-1 border border-[#CBD5E0] transition cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Cetak</span>
                </button>

                <button
                  onClick={onClose}
                  className="px-4 py-2 bg-[#1A202C] hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition cursor-pointer"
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
