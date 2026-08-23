/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { MosqueProvider } from './context/MosqueContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PrayerTimesSection } from './components/PrayerTimesSection';
import { FinancialSection } from './components/FinancialSection';
import { DonationSection } from './components/DonationSection';
import { JamaahSection } from './components/JamaahSection';
import { DkmBoardSection } from './components/DkmBoardSection';
import { EventsSection } from './components/EventsSection';
import { GallerySection } from './components/GallerySection';
import { SocialAndNotificationSection } from './components/SocialAndNotificationSection';
import { Footer } from './components/Footer';
import { DonationModal } from './components/DonationModal';
import { RegistrationModal } from './components/RegistrationModal';
import { AdminPortalModal, AdminTabType } from './components/AdminPortalModal';

const MosqueAppContent: React.FC = () => {
  const [isDonationModalOpen, setIsDonationModalOpen] = useState(false);
  const [selectedCampaignId, setSelectedCampaignId] = useState<string | undefined>(undefined);
  const [isRegistrationModalOpen, setIsRegistrationModalOpen] = useState(false);
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  const [adminInitialTab, setAdminInitialTab] = useState<AdminTabType | undefined>(undefined);

  const handleOpenDonation = (campaignId?: string) => {
    setSelectedCampaignId(campaignId);
    setIsDonationModalOpen(true);
  };

  const handleOpenRegistration = () => {
    setIsRegistrationModalOpen(true);
  };

  const handleOpenAdmin = (tab?: AdminTabType) => {
    if (tab) {
      setAdminInitialTab(tab);
    }
    setIsAdminModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F4F7F6] text-[#2D3748] selection:bg-[#059669] selection:text-white font-sans antialiased">
      {/* Top Sticky Navigation Bar */}
      <Navbar
        onOpenDonationModal={() => handleOpenDonation()}
        onOpenRegistrationModal={handleOpenRegistration}
        onOpenAdminModal={handleOpenAdmin}
      />

      {/* Main Content Sections */}
      <main className="relative">
        {/* 1. Hero & Real-Time Next Prayer Countdown */}
        <HeroSection
          onOpenDonationModal={() => handleOpenDonation()}
          onOpenRegistrationModal={handleOpenRegistration}
        />

        {/* 2. Jadwal Shalat Kemenag RI & Imsakiyah */}
        <PrayerTimesSection />

        {/* 3. Laporan Keuangan Transparan & Buku Kas */}
        <FinancialSection onOpenAddTransactionModal={() => handleOpenAdmin('finance')} />

        {/* 4. Sistem Donasi Online, QRIS & Kalkulator Zakat */}
        <DonationSection
          onOpenDonationModal={handleOpenDonation}
          onOpenAdminModal={handleOpenAdmin}
        />

        {/* 5. Direktori Data Jamaah, Bank Darah & Kartu Digital */}
        <JamaahSection
          onOpenRegistrationModal={handleOpenRegistration}
          onOpenAdminModal={handleOpenAdmin}
        />

        {/* 6. Susunan Pengurus DKM & Dewan Kemakmuran */}
        <DkmBoardSection onOpenAdminModal={() => handleOpenAdmin('pengurus')} />

        {/* 7. Kegiatan, Majelis Ta'lim, RSVP & Khotbah Jum'at */}
        <EventsSection onOpenAdminModal={handleOpenAdmin} />

        {/* 7. Galeri Foto Dokumentasi & Lightbox */}
        <GallerySection onOpenAdminModal={handleOpenAdmin} />

        {/* 8. Integrasi Media Sosial & Pusat Siaran Notifikasi Pengurus */}
        <SocialAndNotificationSection onOpenAdminBroadcast={() => handleOpenAdmin('announcements')} />
      </main>

      {/* Footer */}
      <Footer
        onOpenAdminModal={handleOpenAdmin}
        onOpenDonationModal={() => handleOpenDonation()}
        onOpenRegistrationModal={handleOpenRegistration}
      />

      {/* Interactive Global Modals */}
      <DonationModal
        isOpen={isDonationModalOpen}
        onClose={() => setIsDonationModalOpen(false)}
        initialCampaignId={selectedCampaignId}
      />

      <RegistrationModal
        isOpen={isRegistrationModalOpen}
        onClose={() => setIsRegistrationModalOpen(false)}
      />

      <AdminPortalModal
        isOpen={isAdminModalOpen}
        onClose={() => setIsAdminModalOpen(false)}
        initialTab={adminInitialTab}
      />
    </div>
  );
};

export default function App() {
  return (
    <MosqueProvider>
      <MosqueAppContent />
    </MosqueProvider>
  );
}
