import React, { useState, useMemo } from 'react';
import {
  DollarSign,
  TrendingUp,
  TrendingDown,
  Wallet,
  Download,
  Printer,
  Search,
  Filter,
  CheckCircle,
  FileText,
  PlusCircle,
  ShieldCheck,
  Building,
  Heart,
  Truck
} from 'lucide-react';
import { useMosque } from '../context/MosqueContext';
import { formatRupiah, formatDateIndo, formatShortDateIndo } from '../utils/formatters';

interface FinancialSectionProps {
  onOpenAddTransactionModal: () => void;
}

export const FinancialSection: React.FC<FinancialSectionProps> = ({ onOpenAddTransactionModal }) => {
  const {
    financialRecords,
    totalIncome,
    totalExpense,
    currentBalance,
    categoryBalances,
    isAdminLoggedIn,
    adminRole,
  } = useMosque();

  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'pemasukan' | 'pengeluaran'>('all');
  const [filterFund, setFilterFund] = useState<string>('all');

  const filteredRecords = useMemo(() => {
    return financialRecords.filter((rec) => {
      const matchType = filterType === 'all' || rec.type === filterType;
      const matchFund = filterFund === 'all' || rec.fundCategory === filterFund;
      const matchSearch =
        searchTerm === '' ||
        rec.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        rec.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        rec.recordedBy.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (rec.receiptNumber && rec.receiptNumber.toLowerCase().includes(searchTerm.toLowerCase()));

      return matchType && matchFund && matchSearch;
    });
  }, [financialRecords, filterType, filterFund, searchTerm]);

  // Export CSV
  const handleExportCSV = () => {
    const headers = ['ID', 'Tanggal', 'Tipe', 'Pos Kas', 'Kategori', 'Jumlah (Rp)', 'Keterangan', 'Petugas', 'No Kwitansi'];
    const rows = filteredRecords.map((r) => [
      r.id,
      r.date,
      r.type.toUpperCase(),
      `"${r.fundCategory}"`,
      `"${r.category}"`,
      r.amount,
      `"${r.description.replace(/"/g, '""')}"`,
      `"${r.recordedBy}"`,
      r.receiptNumber || '-',
    ]);

    const csvContent = [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `Laporan_Keuangan_Masjid_Baitussalam_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="laporan-keuangan" className="py-14 bg-[#F4F7F6] border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-[#E1F2EB] text-[#059669] text-xs font-bold mb-2">
              <ShieldCheck className="w-3.5 h-3.5 text-[#059669]" />
              <span>Transparansi Akuntabilitas Kas Umat 100% Terbuka</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1A202C] tracking-tight">
              Laporan Keuangan & Kas Masjid
            </h2>
            <p className="text-sm text-[#718096] mt-1 font-medium">
              Catatan mutasi pemasukan infaq, shadaqah, zakat, serta pengeluaran operasional dan pembangunan terverifikasi.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-2 self-start md:self-auto">
            <button
              id="fin-btn-tambah"
              onClick={onOpenAddTransactionModal}
              className="px-4 py-2.5 bg-[#059669] hover:bg-[#047857] text-white rounded-xl text-xs font-bold flex items-center space-x-1.5 shadow-sm transition active:scale-95 cursor-pointer"
              title="Tambah Catatan Pemasukan / Pengeluaran Kas & Edit"
            >
              <PlusCircle className="w-4 h-4" />
              <span>+ Tambah / Edit Kas</span>
            </button>

            <button
              onClick={handleExportCSV}
              className="px-3.5 py-2.5 bg-white hover:bg-[#F8FAFC] text-[#4A5568] hover:text-[#1A202C] rounded-xl text-xs font-bold flex items-center space-x-1.5 border border-[#CBD5E0] transition shadow-xs cursor-pointer"
              title="Unduh Data CSV"
            >
              <Download className="w-3.5 h-3.5 text-[#059669]" />
              <span className="hidden sm:inline">Unduh CSV</span>
            </button>

            <button
              onClick={() => window.print()}
              className="px-3.5 py-2.5 bg-white hover:bg-[#F8FAFC] text-[#4A5568] hover:text-[#1A202C] rounded-xl text-xs font-bold flex items-center space-x-1.5 border border-[#CBD5E0] transition shadow-xs cursor-pointer"
              title="Cetak Laporan"
            >
              <Printer className="w-3.5 h-3.5 text-[#4A5568]" />
              <span className="hidden sm:inline">Cetak</span>
            </button>
          </div>
        </div>

        {/* 3 Core Metric Summaries */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          
          {/* Card: Total Pemasukan */}
          <div className="p-5 rounded-2xl bg-white border border-[#E2E8F0] shadow-xs flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-[#718096] uppercase tracking-wider">
                Total Pemasukan Akumulatif
              </p>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#059669] mt-1 font-mono tracking-tight">
                {formatRupiah(totalIncome)}
              </h3>
              <p className="text-xs text-[#718096] mt-1 flex items-center space-x-1 font-medium">
                <TrendingUp className="w-3.5 h-3.5 text-[#059669]" />
                <span>Infaq, donasi, tromol & zakat</span>
              </p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-[#E1F2EB] text-[#059669] flex items-center justify-center shadow-xs">
              <TrendingUp className="w-6 h-6 text-[#059669]" />
            </div>
          </div>

          {/* Card: Total Pengeluaran */}
          <div className="p-5 rounded-2xl bg-white border border-[#E2E8F0] shadow-xs flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-[#718096] uppercase tracking-wider">
                Total Pengeluaran & Penyaluran
              </p>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#B91C1C] mt-1 font-mono tracking-tight">
                {formatRupiah(totalExpense)}
              </h3>
              <p className="text-xs text-[#718096] mt-1 flex items-center space-x-1 font-medium">
                <TrendingDown className="w-3.5 h-3.5 text-[#B91C1C]" />
                <span>Operasional, renovasi & santunan</span>
              </p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-[#FEE2E2] text-[#B91C1C] flex items-center justify-center shadow-xs">
              <TrendingDown className="w-6 h-6 text-[#B91C1C]" />
            </div>
          </div>

          {/* Card: Saldo Kas Aktif */}
          <div className="p-5 rounded-2xl bg-[#1A202C] text-white shadow-lg flex items-center justify-between border border-slate-700">
            <div>
              <p className="text-xs font-bold text-[#34D399] uppercase tracking-wider">
                Saldo Kas Bersih Aktif
              </p>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#F59E0B] mt-1 font-mono tracking-tight">
                {formatRupiah(currentBalance)}
              </h3>
              <p className="text-xs text-slate-300 mt-1 flex items-center space-x-1 font-medium">
                <CheckCircle className="w-3.5 h-3.5 text-[#34D399]" />
                <span>Tersedia di rekening & brankas kas</span>
              </p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-[#059669] text-white flex items-center justify-center shadow-xs">
              <Wallet className="w-6 h-6" />
            </div>
          </div>

        </div>

        {/* Breakdown 4 Pos Kas */}
        <div className="mb-8">
          <h3 className="text-xs font-bold text-[#718096] uppercase tracking-wider mb-3">
            Rincian Saldo Per Pos Anggaran Masjid
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            
            <div className="p-4 rounded-2xl border border-[#E2E8F0] bg-white hover:border-[#059669] transition shadow-xs">
              <div className="flex items-center space-x-2 text-xs font-bold text-[#1A202C] mb-1">
                <Building className="w-4 h-4 text-[#059669]" />
                <span>Kas Utama (Operasional)</span>
              </div>
              <p className="text-lg font-extrabold text-[#1A202C] font-mono">
                {formatRupiah(categoryBalances.kasUtama)}
              </p>
              <p className="text-[11px] text-[#718096]">Listrik, AC, honor & kebersihan</p>
            </div>

            <div className="p-4 rounded-2xl border border-[#E2E8F0] bg-white hover:border-[#059669] transition shadow-xs">
              <div className="flex items-center space-x-2 text-xs font-bold text-[#1A202C] mb-1">
                <Building className="w-4 h-4 text-[#F59E0B]" />
                <span>Kas Pembangunan</span>
              </div>
              <p className="text-lg font-extrabold text-[#1A202C] font-mono">
                {formatRupiah(categoryBalances.kasPembangunan)}
              </p>
              <p className="text-[11px] text-[#718096]">Renovasi wudhu & fasilitas difabel</p>
            </div>

            <div className="p-4 rounded-2xl border border-[#E2E8F0] bg-white hover:border-[#059669] transition shadow-xs">
              <div className="flex items-center space-x-2 text-xs font-bold text-[#1A202C] mb-1">
                <Heart className="w-4 h-4 text-rose-500" />
                <span>Kas Zakat & Yatim</span>
              </div>
              <p className="text-lg font-extrabold text-[#1A202C] font-mono">
                {formatRupiah(categoryBalances.kasZakatYatim)}
              </p>
              <p className="text-[11px] text-[#718096]">Santunan 45 anak yatim & dhuafa</p>
            </div>

            <div className="p-4 rounded-2xl border border-[#E2E8F0] bg-white hover:border-[#059669] transition shadow-xs">
              <div className="flex items-center space-x-2 text-xs font-bold text-[#1A202C] mb-1">
                <Truck className="w-4 h-4 text-sky-600" />
                <span>Kas Mobil Ambulance</span>
              </div>
              <p className="text-lg font-extrabold text-[#1A202C] font-mono">
                {formatRupiah(categoryBalances.kasAmbulance)}
              </p>
              <p className="text-[11px] text-[#718096]">BBM, servis & operasional siaga</p>
            </div>

          </div>
        </div>

        {/* Interactive Filter & Search Bar */}
        <div className="bg-white border border-[#E2E8F0] rounded-2xl p-4 mb-4 flex flex-col md:flex-row items-center justify-between gap-3 shadow-xs">
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-[#A0AEC0] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Cari transaksi, pos kas, atau kwitansi..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-xs bg-[#F8FAFC] border border-[#CBD5E0] rounded-xl focus:ring-2 focus:ring-[#059669] focus:outline-hidden"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            {/* Filter by Type */}
            <div className="flex items-center bg-[#F8FAFC] border border-[#CBD5E0] rounded-xl p-1 text-xs font-bold">
              <button
                onClick={() => setFilterType('all')}
                className={`px-2.5 py-1 rounded-lg transition ${
                  filterType === 'all' ? 'bg-[#059669] text-white shadow-xs' : 'text-[#4A5568]'
                }`}
              >
                Semua
              </button>
              <button
                onClick={() => setFilterType('pemasukan')}
                className={`px-2.5 py-1 rounded-lg transition ${
                  filterType === 'pemasukan' ? 'bg-[#059669] text-white shadow-xs' : 'text-[#4A5568]'
                }`}
              >
                Pemasukan
              </button>
              <button
                onClick={() => setFilterType('pengeluaran')}
                className={`px-2.5 py-1 rounded-lg transition ${
                  filterType === 'pengeluaran' ? 'bg-[#B91C1C] text-white shadow-xs' : 'text-[#4A5568]'
                }`}
              >
                Pengeluaran
              </button>
            </div>

            {/* Filter by Pos Kas */}
            <select
              value={filterFund}
              onChange={(e) => setFilterFund(e.target.value)}
              className="px-3 py-2 text-xs bg-[#F8FAFC] border border-[#CBD5E0] rounded-xl text-[#2D3748] font-bold focus:outline-hidden cursor-pointer"
            >
              <option value="all">Semua Pos Kas</option>
              <option value="Kas Utama (Operasional)">Kas Utama (Operasional)</option>
              <option value="Kas Pembangunan">Kas Pembangunan</option>
              <option value="Kas Zakat & Yatim">Kas Zakat & Yatim</option>
              <option value="Kas Ambulance">Kas Ambulance</option>
            </select>
          </div>
        </div>

        {/* Transaction Table */}
        <div className="bg-white rounded-2xl border border-[#E2E8F0] overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left text-[#2D3748]">
              <thead className="text-[11px] text-[#4A5568] uppercase bg-[#F8FAFC] font-bold border-b border-[#E2E8F0]">
                <tr>
                  <th className="px-4 py-3">Tanggal</th>
                  <th className="px-4 py-3">Tipe</th>
                  <th className="px-4 py-3">Pos & Kategori</th>
                  <th className="px-4 py-3">Deskripsi / Peruntukan</th>
                  <th className="px-4 py-3 text-right">Jumlah (Rp)</th>
                  <th className="px-4 py-3 text-center">Kwitansi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EDF2F7]">
                {filteredRecords.length > 0 ? (
                  filteredRecords.map((rec) => {
                    const isIncome = rec.type === 'pemasukan';
                    return (
                      <tr key={rec.id} className="hover:bg-[#F8FAFC] transition">
                        <td className="px-4 py-3 whitespace-nowrap font-semibold text-[#1A202C]">
                          {formatShortDateIndo(rec.date)}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <span
                            className={`inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                              isIncome
                                ? 'bg-[#E1F2EB] text-[#059669]'
                                : 'bg-[#FEE2E2] text-[#B91C1C]'
                            }`}
                          >
                            {isIncome ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                            <span>{isIncome ? 'MASUK' : 'KELUAR'}</span>
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <p className="font-bold text-[#1A202C]">{rec.category}</p>
                          <p className="text-[10px] text-[#718096]">{rec.fundCategory}</p>
                        </td>
                        <td className="px-4 py-3 text-[#4A5568] max-w-xs sm:max-w-md font-medium">
                          <p className="line-clamp-2">{rec.description}</p>
                          <p className="text-[10px] text-[#A0AEC0] mt-0.5">Petugas: {rec.recordedBy}</p>
                        </td>
                        <td
                          className={`px-4 py-3 text-right font-mono font-bold text-sm whitespace-nowrap ${
                            isIncome ? 'text-[#059669]' : 'text-[#B91C1C]'
                          }`}
                        >
                          {isIncome ? '+' : '-'} {formatRupiah(rec.amount)}
                        </td>
                        <td className="px-4 py-3 text-center whitespace-nowrap font-mono text-[10px] text-[#718096]">
                          {rec.receiptNumber ? (
                            <span className="px-2 py-0.5 rounded bg-[#F8FAFC] text-[#4A5568] border border-[#CBD5E0] font-bold">
                              {rec.receiptNumber}
                            </span>
                          ) : (
                            '-'
                          )}
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan={6} className="py-8 text-center text-[#718096] font-medium">
                      Tidak ada data transaksi yang cocok dengan filter.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </section>
  );
};
