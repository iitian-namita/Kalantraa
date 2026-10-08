import React from 'react';
import { FOUNDERS } from '../../data/content';
import { MughalFloralMotif, HandwrittenNote, PostageStamp } from '../common/DecorativeMotifs';
import {
  BrushStrokeHeading,
  BrushUnderline,
  HandDrawnCircle,
  PaintBlob,
  PainterTape,
  PaintSplatter,
  PigmentSwatchTag,
  StudioRegistrationCross,
  BotanicalAlpanaAccent,
  HandDrawnStar,
} from '../common/PaintLanguage';
import { StudioNoteScrap } from '../common/InstallationArtifacts';
import { Compass, Feather } from 'lucide-react';

export const FoundersSection: React.FC = () => {
  const shubhi = FOUNDERS[0];
  const aastha = FOUNDERS[1];
  const yuvika = FOUNDERS[2];

  return (
    <section
      id="founders"
      className="py-24 md:py-32 world-terracotta border-b border-[#A84A32]/25 relative overflow-hidden"
    >
      {/* Installation Art: Studio Note Scrap pinned in center gallery clearance between title and intro */}
      <div className="hidden xl:block absolute top-8 left-[48%] -translate-x-1/2 z-20 pointer-events-auto">
        <StudioNoteScrap
          noteText="Three founders, one canvas — hand-painted pieces, curated experiences, and bespoke celebration scenography."
          author="Kalaantara Founders · Mumbai"
          tapeColor="pink"
          rotation="rotate-[-2deg]"
        />
      </div>

      {/* Background paint blobs */}
      <PaintBlob color="terracotta" className="w-96 h-96 absolute -top-16 -right-20 -z-10 opacity-20" opacity={0.2} />
      <PaintSplatter color="kesar" className="absolute top-1/3 left-4 hidden lg:block opacity-70" scale={1.1} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#A84A32]/30">
          <div>
            <div className="flex items-center gap-3">
              <HandDrawnCircle color="terracotta" badgeSize="w-8 h-8">
                <span className="text-xs text-[#A84A32]">05</span>
              </HandDrawnCircle>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#A84A32] font-semibold">
                THE PEOPLE BEHIND KALAANTARA
              </span>
              <HandDrawnStar color="kesar" size={14} />
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl font-medium text-[#17130F] mt-2 balance-text relative">
              Three Founders,{' '}
              <span className="relative inline-block">
                <span className="absolute -inset-x-2 bottom-1 h-7 -z-10">
                  <BrushStrokeHeading color="terracotta" variant="broad" opacity={0.35} />
                </span>
                <span>One Canvas</span>
              </span>
            </h2>
          </div>

          <p className="max-w-md text-xs sm:text-sm font-sans text-[#17130F]/70 leading-relaxed">
            Founded &amp; hand-run by Shubhi Upadhyay, Aastha Shah, and Yuvika Dhamne — sitting with every client, understanding budget, theme, and guests to build a custom formula.
          </p>
        </div>

        {/* Asymmetrical Studio Roster Profiles */}
        <div className="mt-14 space-y-20">
          {/* Profile 1: Shubhi Upadhyay — Co-Founder & Creative Director */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left: Magazine Portrait with Deckle Matte (Cols 1-5) */}
            <div className="lg:col-span-5 relative">
              {/* Washi tape on portrait top edge */}
              <PainterTape
                color="washi-yellow"
                rotation="rotate-[-7deg]"
                className="w-24 h-6 absolute -top-3 left-8 z-30"
              />
              <StudioRegistrationCross color="#C83A25" className="absolute -top-4 -right-2 z-20 hidden sm:block" />

              <div className="relative p-3 bg-[#FFF8E8] border-2 border-[#C83A25] shadow-editorial chatpata-hover">
                <div className="relative overflow-hidden aspect-[3/4] bg-[#17130F]">
                  <img
                    src={shubhi.portrait}
                    alt={shubhi.name}
                    className="w-full h-full object-cover grayscale-15 hover:grayscale-0 transition-all duration-700 hover:scale-105"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#17130F]/80 via-transparent to-transparent pointer-events-none" />

                  <div className="absolute top-3 left-3 px-2 py-1 bg-[#FFF8E8]/90 text-[10px] font-mono tracking-widest uppercase text-[#A91F32]">
                    CO-FOUNDER 01
                  </div>

                  <div className="absolute bottom-3 left-3 right-3 text-[#FFF8E8]">
                    <span className="text-[10px] font-mono tracking-widest text-[#E5A72C] uppercase block">
                      {shubhi.yearJoined}
                    </span>
                    <p className="font-serif text-lg text-[#FFF8E8] font-medium">
                      {shubhi.name}
                    </p>
                  </div>
                </div>
              </div>

              {/* Offset Handwritten Note */}
              <div className="absolute -bottom-6 -right-4 z-10 max-w-[260px] hidden sm:block">
                <HandwrittenNote
                  text={shubhi.handwrittenNote}
                  author="Shubhi U."
                  rotation="rotate-[2deg]"
                  className="chatpata-hover"
                />
              </div>
            </div>

            {/* Right: Editorial Biography & Lineage (Cols 6-12) */}
            <div className="lg:col-span-7 space-y-6 lg:pl-6">
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#C83A25]">
                    <Feather className="w-3.5 h-3.5" />
                    <span>{shubhi.discipline}</span>
                  </div>
                  <PigmentSwatchTag pigmentCode="ATELIER 01" pigmentName="CREATIVE DIRECTION" color="sindoor" />
                </div>

                <h3 className="font-serif text-3xl sm:text-4xl font-medium text-[#17130F]">
                  {shubhi.name}
                </h3>
                <p className="font-serif italic text-lg text-[#A84A32]">
                  {shubhi.role}
                </p>
              </div>

              <p className="text-base sm:text-lg text-[#17130F]/85 font-sans leading-relaxed">
                {shubhi.bio}
              </p>

              <div className="p-4 bg-[#FFF8E8] border border-[#B78A35]/30 text-xs font-mono space-y-2 relative shadow-xs">
                <div className="flex items-center justify-between text-[#B78A35]">
                  <span>CORE ATELIER FOCUS</span>
                  <span>MUMBAI · PAN-INDIA</span>
                </div>
                <p className="text-[#17130F]/80 font-sans text-xs">
                  Artistic vision, bespoke hand-painted gifting hampers, visual branding, custom canvas &amp; calligraphy workshops, and curated experiential guest engagements.
                </p>
                <BotanicalAlpanaAccent variant="marigold" color="mehendi" className="w-6 h-6 absolute bottom-2 right-2 opacity-50" />
              </div>

              {/* Mobile fallback for handwritten quote */}
              <div className="sm:hidden pt-2">
                <HandwrittenNote
                  text={shubhi.handwrittenNote}
                  author="Shubhi U."
                  rotation="rotate-[-1deg]"
                  className="w-full"
                />
              </div>
            </div>
          </div>

          {/* Profile 2: Yuvika Dhamne — Co-Founder · Logistics & Planning (Inverted Asymmetric Treatment) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pt-10 border-t border-[#B78A35]/25">
            {/* Left: Editorial Biography & Philosophy (Cols 1-7 on desktop) */}
            <div className="lg:col-span-7 space-y-6 order-2 lg:order-1 lg:pr-6">
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#243A67]">
                    <Compass className="w-3.5 h-3.5 text-[#3158A6]" />
                    <span>{yuvika.discipline}</span>
                  </div>
                  <PigmentSwatchTag pigmentCode="ATELIER 02" pigmentName="LOGISTICS & PLANNING" color="kesar" />
                </div>

                <h3 className="font-serif text-3xl sm:text-4xl font-medium text-[#17130F]">
                  {yuvika.name}
                </h3>
                <p className="font-serif italic text-lg text-[#243A67]">
                  {yuvika.role}
                </p>
              </div>

              <p className="text-base sm:text-lg text-[#17130F]/85 font-sans leading-relaxed">
                {yuvika.bio}
              </p>

              <div className="p-4 bg-[#FFF8E8] border border-[#B78A35]/30 text-xs font-mono space-y-2 relative shadow-xs">
                <div className="flex items-center justify-between text-[#243A67]">
                  <span>LOGISTICS &amp; OPERATIONAL MASTERY</span>
                  <span>MUMBAI · PAN-INDIA DELIVERY</span>
                </div>
                <p className="text-[#17130F]/80 font-sans text-xs">
                  Ensuring custom-crafted hampers, curated event installations, and sensory gift boxes arrive safely and impeccably on schedule to any pin code across India.
                </p>
              </div>

              {/* Mobile fallback for handwritten quote */}
              <div className="sm:hidden pt-2">
                <HandwrittenNote
                  text={yuvika.handwrittenNote}
                  author="Yuvika D."
                  rotation="rotate-[1deg]"
                  className="w-full"
                />
              </div>
            </div>

            {/* Right: Architectural Portrait with Postage Stamp Frame (Cols 8-12 on desktop) */}
            <div className="lg:col-span-5 relative order-1 lg:order-2">
              {/* Kraft tape strip */}
              <PainterTape
                color="kraft"
                rotation="rotate-[6deg]"
                className="w-24 h-6 absolute -top-3 right-8 z-30"
              />
              <StudioRegistrationCross color="#243A67" className="absolute -top-4 -left-2 z-20 hidden sm:block" />

              <div className="relative p-3 bg-[#FFF8E8] border-2 border-[#243A67] shadow-editorial chatpata-hover">
                <div className="relative overflow-hidden aspect-[3/4] bg-[#17130F]">
                  <img
                    src={yuvika.portrait}
                    alt={yuvika.name}
                    className="w-full h-full object-cover grayscale-15 hover:grayscale-0 transition-all duration-700 hover:scale-105"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#17130F]/80 via-transparent to-transparent pointer-events-none" />

                  <div className="absolute top-3 left-3 px-2 py-1 bg-[#FFF8E8]/90 text-[10px] font-mono tracking-widest uppercase text-[#243A67]">
                    CO-FOUNDER 02
                  </div>

                  <div className="absolute bottom-3 left-3 right-3 text-[#FFF8E8]">
                    <span className="text-[10px] font-mono tracking-widest text-[#E5A72C] uppercase block">
                      {yuvika.yearJoined}
                    </span>
                    <p className="font-serif text-lg text-[#FFF8E8] font-medium">
                      {yuvika.name}
                    </p>
                  </div>
                </div>
              </div>

              {/* Offset Handwritten Note */}
              <div className="absolute -bottom-6 -left-4 z-10 max-w-[260px] hidden sm:block">
                <HandwrittenNote
                  text={yuvika.handwrittenNote}
                  author="Yuvika D."
                  rotation="rotate-[-2deg]"
                  className="chatpata-hover"
                />
              </div>
            </div>
          </div>

          {/* Profile 3: Aastha Shah — Co-Founder · Finance & Operations (Third Principal Profile) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pt-10 border-t border-[#B78A35]/25">
            {/* Left: Magazine Portrait with Deckle Matte (Cols 1-5) */}
            <div className="lg:col-span-5 relative">
              <PainterTape
                color="washi-yellow"
                rotation="rotate-[-4deg]"
                className="w-24 h-6 absolute -top-3 left-8 z-30"
              />
              <StudioRegistrationCross color="#15803D" className="absolute -top-4 -right-2 z-20 hidden sm:block" />

              <div className="relative p-3 bg-[#FFF8E8] border-2 border-[#15803D] shadow-editorial chatpata-hover">
                <div className="relative overflow-hidden aspect-[3/4] bg-[#17130F]">
                  <img
                    src={aastha.portrait}
                    alt={aastha.name}
                    className="w-full h-full object-cover grayscale-15 hover:grayscale-0 transition-all duration-700 hover:scale-105"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#17130F]/80 via-transparent to-transparent pointer-events-none" />

                  <div className="absolute top-3 left-3 px-2 py-1 bg-[#FFF8E8]/90 text-[10px] font-mono tracking-widest uppercase text-[#15803D]">
                    CO-FOUNDER 03
                  </div>

                  <div className="absolute bottom-3 left-3 right-3 text-[#FFF8E8]">
                    <span className="text-[10px] font-mono tracking-widest text-[#E5A72C] uppercase block">
                      {aastha.yearJoined}
                    </span>
                    <p className="font-serif text-lg text-[#FFF8E8] font-medium">
                      {aastha.name}
                    </p>
                  </div>
                </div>
              </div>

              {/* Offset Handwritten Note */}
              <div className="absolute -bottom-6 -right-4 z-10 max-w-[260px] hidden sm:block">
                <HandwrittenNote
                  text={aastha.handwrittenNote}
                  author="Aastha S."
                  rotation="rotate-[2deg]"
                  className="chatpata-hover"
                />
              </div>
            </div>

            {/* Right: Editorial Biography & Lineage (Cols 6-12) */}
            <div className="lg:col-span-7 space-y-6 lg:pl-6">
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#15803D]">
                    <Feather className="w-3.5 h-3.5" />
                    <span>{aastha.discipline}</span>
                  </div>
                  <PigmentSwatchTag pigmentCode="ATELIER 03" pigmentName="FINANCE & OPERATIONS" color="mehendi" />
                </div>

                <h3 className="font-serif text-3xl sm:text-4xl font-medium text-[#17130F]">
                  {aastha.name}
                </h3>
                <p className="font-serif italic text-lg text-[#15803D]">
                  {aastha.role}
                </p>
              </div>

              <p className="text-base sm:text-lg text-[#17130F]/85 font-sans leading-relaxed">
                {aastha.bio}
              </p>

              <div className="p-4 bg-[#FFF8E8] border border-[#B78A35]/30 text-xs font-mono space-y-2 relative shadow-xs">
                <div className="flex items-center justify-between text-[#15803D]">
                  <span>FINANCIAL &amp; CLIENT GOVERNANCE</span>
                  <span>MUMBAI STUDIO</span>
                </div>
                <p className="text-[#17130F]/80 font-sans text-xs">
                  Managing project finances, transparent client budgeting, vendor relations, and ensuring every custom celebration experience is executed with mathematical precision.
                </p>
                <BotanicalAlpanaAccent variant="marigold" color="kesar" className="w-6 h-6 absolute bottom-2 right-2 opacity-50" />
              </div>

              {/* Mobile fallback for handwritten quote */}
              <div className="sm:hidden pt-2">
                <HandwrittenNote
                  text={aastha.handwrittenNote}
                  author="Aastha S."
                  rotation="rotate-[-1deg]"
                  className="w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

