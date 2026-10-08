/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React, { useState } from 'react';
import { AtelierProvider } from './AtelierContext';
import { AdminDashboard } from './components/Admin/AdminDashboard';

import { Navbar } from './components/layout/Navbar';
import { HeroSection } from './components/sections/HeroSection';
import { StorySection } from './components/sections/StorySection';
import { ExperiencesSection } from './components/sections/ExperiencesSection';
import { ServicesSection } from './components/sections/ServicesSection';
import { HampersSection } from './components/sections/HampersSection';
import { FoundersSection } from './components/sections/FoundersSection';
import { TestimonialsEditorial } from './components/sections/TestimonialsEditorial';
import { EnquirySection } from './components/sections/EnquirySection';
import { Footer } from './components/layout/Footer';
import { SalonRoomTracker } from './components/common/SalonRoomTracker';

export default function App() {
  const currentPath = window.location.pathname;

  const [inquiryCelebrationType, setInquiryCelebrationType] = useState<string>(
    'Full Wedding Immersion'
  );

  const handleOpenInquiry = (celebrationType?: string) => {
    if (celebrationType) {
      setInquiryCelebrationType(celebrationType);
    }
    const formElement = document.getElementById('form-anchor') || document.getElementById('enquiry');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
      const nameInput = document.getElementById('client-name');
      if (nameInput) {
        setTimeout(() => nameInput.focus(), 600);
      }
    }
  };

  return (
    <AtelierProvider>
      {currentPath === '/admin' ? (
        <AdminDashboard />
      ) : (
        <div className="min-h-screen bg-[#FFF8E8] text-[#17130F] flex flex-col font-sans selection:bg-[#E5A72C]/30 selection:text-[#17130F]">
          <Navbar onOpenInquiry={() => handleOpenInquiry()} />

          <main className="flex-1">
            <HeroSection onOpenInquiry={() => handleOpenInquiry()} />
            <StorySection />
            <ExperiencesSection onOpenInquiry={handleOpenInquiry} />
            <ServicesSection onOpenInquiry={handleOpenInquiry} />
            <HampersSection onOpenInquiry={handleOpenInquiry} />
            <FoundersSection />
            <TestimonialsEditorial />
            <EnquirySection initialCelebrationType={inquiryCelebrationType} />
          </main>

          <Footer />
          <SalonRoomTracker />
        </div>
      )}
    </AtelierProvider>
  );
}