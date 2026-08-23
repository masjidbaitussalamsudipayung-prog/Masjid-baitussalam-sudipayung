import React, { useState, useMemo } from 'react';
import {
  Image as ImageIcon,
  Heart,
  Calendar,
  MapPin,
  X,
  Share2,
  Download,
  Filter,
  Sparkles,
  PlusCircle,
  Edit3
} from 'lucide-react';
import { useMosque } from '../context/MosqueContext';
import { PhotoGalleryItem } from '../types';
import { formatDateIndo, generateWhatsAppLink } from '../utils/formatters';

const CATEGORIES = [
  'Semua',
  'Ramadhan Mubarak',
  'Idul Adha & Qurban',
  'Kajian & Tabligh',
  'Bakti Sosial & Santunan',
  'Tahfidz & TPA',
  'Pembangunan & Gotong Royong',
];

interface GallerySectionProps {
  onOpenAdminModal?: (tab?: any) => void;
}

export const GallerySection: React.FC<GallerySectionProps> = ({ onOpenAdminModal }) => {
  const { gallery, likePhoto } = useMosque();
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  const [activePhoto, setActivePhoto] = useState<PhotoGalleryItem | null>(null);

  const filteredGallery = useMemo(() => {
    if (selectedCategory === 'Semua') return gallery;
    return gallery.filter((item) => item.category === selectedCategory);
  }, [gallery, selectedCategory]);

  const handleSharePhoto = (item: PhotoGalleryItem) => {
    const msg = `*DOKUMENTASI MASJID BAITUSSALAM SUDIPAYUNG*\n\n📸 *${item.title}*\n🏷️ Kategori: ${item.category}\n📅 Tanggal: ${item.date}\n📍 Lokasi: ${item.location}\n\n"${item.caption}"\n\nLihat selengkapnya di website:\n${window.location.href}#galeri-dokumentasi`;
    const wa = generateWhatsAppLink('', msg);
    window.open(wa, '_blank');
  };

  return (
    <section id="galeri-dokumentasi" className="py-14 bg-[#F4F7F6] border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-[#E1F2EB] text-[#059669] text-xs font-bold mb-2">
              <ImageIcon className="w-3.5 h-3.5 text-[#059669]" />
              <span>Dokumentasi Visual & Memori Kegiatan Umat</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1A202C] tracking-tight">
              Galeri Foto Kegiatan & Pembangunan
            </h2>
            <p className="text-sm text-[#718096] mt-1 font-medium">
              Arsip momen kebersamaan, perayaan hari besar Islam, renovasi masjid, serta keceriaan santri.
            </p>
          </div>

          {/* Actions & Category Filter Chips */}
          <div className="flex flex-wrap items-center gap-2">
            {onOpenAdminModal && (
              <button
                onClick={() => onOpenAdminModal('gallery')}
                className="px-3.5 py-1.5 rounded-xl bg-[#059669] hover:bg-[#047857] text-white text-xs font-bold shadow-xs flex items-center space-x-1.5 transition cursor-pointer"
                title="Buka Form Upload Foto & Kelola Galeri"
              >
                <PlusCircle className="w-4 h-4" />
                <span>+ Upload / Edit Foto</span>
              </button>
            )}

            <div className="flex flex-wrap items-center gap-1.5 overflow-x-auto pb-1 max-w-full">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-[#059669] text-white shadow-xs'
                      : 'bg-white text-[#4A5568] border border-[#CBD5E0] hover:bg-[#F8FAFC]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGallery.map((item) => (
            <div
              key={item.id}
              className="group bg-white rounded-2xl border border-[#E2E8F0] overflow-hidden shadow-xs hover:shadow-md hover:border-[#059669] transition-all duration-300 flex flex-col justify-between"
            >
              {/* Photo Canvas */}
              <div
                onClick={() => setActivePhoto(item)}
                className="relative h-60 w-full overflow-hidden bg-slate-900 cursor-pointer"
              >
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A202C]/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <p className="text-white text-xs font-medium line-clamp-2">
                    {item.caption}
                  </p>
                </div>

                <div className="absolute top-3 left-3">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#1A202C]/90 text-[#34D399] text-[10px] font-bold uppercase tracking-wider backdrop-blur-xs">
                    {item.category}
                  </span>
                </div>
              </div>

              {/* Caption & Footer */}
              <div className="p-4 space-y-2.5">
                <h4
                  onClick={() => setActivePhoto(item)}
                  className="font-bold text-[#1A202C] text-sm leading-snug group-hover:text-[#059669] transition cursor-pointer"
                >
                  {item.title}
                </h4>

                <div className="flex items-center justify-between text-xs text-[#718096] pt-2 border-t border-[#EDF2F7]">
                  <div className="flex items-center space-x-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#A0AEC0]" />
                    <span className="font-medium">{item.date}</span>
                  </div>

                  <div className="flex items-center space-x-2">
                    {onOpenAdminModal && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenAdminModal('gallery');
                        }}
                        className="p-1 rounded-lg hover:bg-[#F8FAFC] text-[#A0AEC0] hover:text-[#059669] transition cursor-pointer"
                        title="Kelola & Edit Foto"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                    )}

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        likePhoto(item.id);
                      }}
                      className="flex items-center space-x-1 text-[#4A5568] hover:text-[#B91C1C] transition px-2 py-1 rounded-lg hover:bg-rose-50 cursor-pointer"
                      title="Suka Foto Ini"
                    >
                      <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
                      <span className="font-mono text-xs font-bold">{item.likes}</span>
                    </button>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSharePhoto(item);
                      }}
                      className="p-1 rounded-lg hover:bg-[#F8FAFC] text-[#A0AEC0] hover:text-[#1A202C] transition cursor-pointer"
                      title="Bagikan"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* LIGHTBOX MODAL */}
        {activePhoto && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A202C]/90 backdrop-blur-md animate-in fade-in duration-200">
            <div className="relative max-w-4xl w-full bg-[#1A202C] text-white rounded-2xl overflow-hidden shadow-2xl border border-slate-700 flex flex-col md:flex-row max-h-[90vh]">
              {/* Photo Display */}
              <div className="md:w-3/5 bg-black flex items-center justify-center relative overflow-hidden">
                <img
                  src={activePhoto.imageUrl}
                  alt={activePhoto.title}
                  className="max-h-[70vh] w-auto object-contain"
                />
              </div>

              {/* Sidebar Info */}
              <div className="md:w-2/5 p-6 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#059669] text-white text-xs font-bold">
                      {activePhoto.category}
                    </span>
                    <button
                      onClick={() => setActivePhoto(null)}
                      className="p-1.5 rounded-full bg-slate-800 hover:bg-slate-700 text-white transition font-bold"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <h3 className="font-extrabold text-lg text-white leading-snug">
                    {activePhoto.title}
                  </h3>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    {activePhoto.caption}
                  </p>

                  <div className="space-y-1.5 text-xs text-slate-400 pt-2 border-t border-slate-800">
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-3.5 h-3.5 text-[#F59E0B]" />
                      <span>Tanggal: {activePhoto.date}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-3.5 h-3.5 text-[#34D399]" />
                      <span>Lokasi: {activePhoto.location}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
                  <button
                    onClick={() => likePhoto(activePhoto.id)}
                    className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-rose-950 text-rose-300 border border-rose-800 text-xs font-bold"
                  >
                    <Heart className="w-4 h-4 fill-rose-400 text-rose-400" />
                    <span>{activePhoto.likes} Menyukai</span>
                  </button>

                  <button
                    onClick={() => handleSharePhoto(activePhoto)}
                    className="px-3.5 py-1.5 rounded-xl bg-[#059669] hover:bg-[#047857] text-white text-xs font-bold flex items-center space-x-1.5 shadow-sm"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    <span>Bagikan WA</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
