import React from 'react';
import { useAtelier } from '../../AtelierContext';
import { ArrowDown, Sparkles } from 'lucide-react';
import {
  MughalFloralMotif,
  MarigoldBlossom,
  PostageStamp,
  HandwrittenNote,
} from '../common/DecorativeMotifs';
import {
  BrushStrokeHeading,
  BrushUnderline,
  PaintBlob,
  PainterTape,
  PaintSplatter,
  StudioRegistrationCross,
  DoodleArrow,
  PigmentSwatchTag,
  HandDrawnStar,
} from '../common/PaintLanguage';
import { SectionColorBoundary } from '../common/SectionColorBoundary';
import {
  HangingSpecimenCard,
  StudioNoteScrap,
} from '../common/InstallationArtifacts';

interface HeroSectionProps {
  onOpenInquiry: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenInquiry }) => {
  const { siteContent } = useAtelier(); // <--- CMS Live Context Data
  const hero = siteContent?.hero || {};

  return (
    <section id="hero" className="relative pt-20 pb-8 md:pt-28 md:pb-10 overflow-hidden world-ivory border-b border-[#B78A35]/25">
      {/* Decorative background watermark-free geometric motif */}
      <div
        className="absolute top-12 right-10 opacity-10 pointer-events-none hidden lg:block"
        aria-hidden="true"
      >
        <svg width="400" height="400" viewBox="0 0 100 100" fill="none">
          <circle cx="50" cy="50" r="45" stroke="#B78A35" strokeWidth="0.5" />
          <circle cx="50" cy="50" r="35" stroke="#C83A25" strokeWidth="0.5" strokeDasharray="2 2" />
          <circle cx="50" cy="50" r="25" stroke="#B78A35" strokeWidth="0.5" />
        </svg>
      </div>

      {/* Floating Paint Splatters in Hero Margins */}
      <PaintSplatter color="sindoor" className="absolute top-28 left-8 hidden md:block" scale={1.2} />
      <PaintSplatter color="haldi" className="absolute top-52 right-16 hidden lg:block" scale={0.9} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Right Side Floating Lotus Logo (Bigger and Centered) */}
        <div className="absolute top-[-30px] right-[10px] lg:top-[-35px] lg:right-[40px] z-0 opacity-90 hidden md:block">
          <img
            src="/logo.png"
            alt="Kalaantara Motif"
            className="w-[200px] h-[200px] lg:w-[270px] lg:h-[270px] object-contain hover:scale-105 transition-transform duration-700"
          />
        </div>
        
        {/* Top Editorial Kicker & Stamps Ribbon */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#B78A35]/25 relative">
          <div className="flex items-center gap-3">
            <img
              src="/kalaantara_wordmark.png"
              alt="कलाantara"
              className="inline-block h-6 sm:h-7 w-auto object-contain align-middle mr-2"
            />
            <span className="text-xs font-mono text-[#B78A35] tracking-widest uppercase">
              · Contemporary Indian Art House · Vol. VII
            </span>
          </div>
          
          <div className="hidden sm:flex items-center gap-4 text-xs font-mono tracking-widest uppercase text-[#17130F]/70">
            <PigmentSwatchTag pigmentCode="BATCH 07" pigmentName="KESAR HALDI" color="kesar" />
            <span>Jaipur</span>
            <span>·</span>
            <span>New Delhi</span>
            <span>·</span>
            <span>Global Destinations</span>
          </div>
        </div>

        {/* Maximalist Editorial Collage Main Grid */}
        <div className="mt-10 lg:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Oversized Typography & Editorial Manifesto */}
          <div className="lg:col-span-7 relative z-10 space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#A84A32]">
              <Sparkles className="w-3.5 h-3.5 text-[#E5A72C]" />
              <span>Desi Maximalism × Luxury Editorial</span>
              <HandDrawnStar color="gulabi" size={14} />
            </div>

            <h1 className="font-serif text-[clamp(2.75rem,6.5vw,5.75rem)] leading-[1.0] font-medium text-[#17130F] tracking-[-0.01em] balance-text relative">
              {hero.titlePart1 || "Where celebrations"} <br />
              <span className="relative inline-block my-1">
                <span className="absolute -inset-x-3 -inset-y-1 -z-10 flex items-center">
                  <BrushStrokeHeading color="haldi" variant="broad" opacity={0.6} className="w-full h-12 sm:h-16" />
                </span>
                <span className="italic font-normal text-[#C83A25] relative">
                  {hero.titleHighlight || "become living"}
                </span>
              </span>{' '}
              <br />
              <span className="relative inline-block">
                <span>{hero.titlePart2 || "Indian art."}</span>
                <span className="absolute -bottom-2 left-0 right-0 h-3 pointer-events-none">
                  <BrushUnderline color="sindoor" width="w-full" />
                </span>
              </span>
            </h1>

            <p className="max-w-xl text-base md:text-lg text-[#17130F]/85 font-sans leading-relaxed pt-2">
              {hero.subtitle || "In an age of generic banquet halls and synthetic floral arches, Kalaantara restores celebration to its sacred lineage."}
            </p>

            {/* CTAs & Hand-signed Annotation */}
            <div className="pt-4 flex flex-col sm:flex-row sm:items-center gap-4 relative">
              <button
                onClick={onOpenInquiry}
                className="px-8 py-3.5 bg-[#C83A25] hover:bg-[#A91F32] text-[#FFF8E8] font-serif text-sm tracking-[0.14em] uppercase transition-all shadow-editorial hover:translate-x-0.5 hover:-translate-y-0.5 active:translate-y-0 text-center focus-visible:outline-2 focus-visible:outline-[#17130F] cursor-pointer hover:shadow-editorial-vermilion relative group"
              >
                <span>Commission an Atelier</span>
              </button>

              <a
                href="#experiences"
                className="px-6 py-3.5 bg-[#FFF8E8] hover:bg-[#F8F0DC] border border-[#17130F] text-[#17130F] font-sans text-xs tracking-widest uppercase transition-colors text-center shadow-editorial-sm flex items-center justify-center gap-2 hover:border-[#C83A25]"
              >
                <span>View Experiences</span>
                <ArrowDown className="w-3.5 h-3.5 text-[#B78A35]" />
              </a>

              <DoodleArrow
                color="sindoor"
                direction="down-right"
                label="curated 2026/27 suite"
                className="hidden xl:inline-flex ml-2"
              />
            </div>

            {/* Floating Washi-tape Note */}
            <div className="pt-2">
              <HandwrittenNote
                text="Zero synthetic floral foam. Only native desi blooms, raw brass, and living textiles."
                author="Atelier Creed"
                rotation="rotate-[-1.5deg]"
                className="max-w-md chatpata-hover"
              />
            </div>
          </div>

          {/* Right Column: Multi-Layered Editorial Collage Artwork */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0">
            {/* Painterly watercolor puddle behind the frame */}
            <PaintBlob
              color="gulabi"
              className="w-72 h-72 sm:w-96 sm:h-96 absolute -top-12 -right-12 -z-10 opacity-30"
              opacity={0.3}
            />
            <PaintBlob
              color="haldi"
              className="w-48 h-48 absolute -bottom-10 -left-10 -z-10 opacity-25"
              opacity={0.25}
            />

            {/* Background offset card representing archival paper mat */}
            <div className="relative mx-auto max-w-md lg:max-w-none chatpata-hover-subtle">
              {/* Studio Registration Crosshair */}
              <StudioRegistrationCross
                color="#B78A35"
                size={18}
                className="absolute -top-6 left-4 z-20"
              />

              {/* Layer 1: Terracotta Offset Backing Mat */}
              <div
                className="absolute -top-3 -left-3 w-full h-full bg-[#A84A32]/20 border border-[#B78A35]/40 rounded-none transform rotate-[1.5deg] pointer-events-none"
                aria-hidden="true"
              />

              {/* Layer 2: Primary Jharokha Arch Framing */}
              <div className="relative bg-[#17130F] p-3 border-2 border-[#B78A35] shadow-editorial overflow-hidden">
                <div
                  className="relative overflow-hidden w-full h-[380px] sm:h-[460px] bg-[#17130F]"
                  style={{
                    clipPath:
                      'polygon(0% 16%, 15% 8%, 35% 2.5%, 50% 0%, 65% 2.5%, 85% 8%, 100% 16%, 100% 100%, 0% 100%)',
                  }}
                >
                  <img
                    src="/src/assets/images/hero_kalaantara_editorial_1790863862429.jpg"
                    alt="Kalaantara bespoke celebration still life with brass urli, raw silks and marigolds"
                    className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#17130F]/85 via-transparent to-black/20 pointer-events-none" />

                  {/* Overlaid caption inside frame */}
                  <div className="absolute bottom-4 left-4 right-4 text-[#FFF8E8] flex items-end justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[10px] font-mono tracking-widest uppercase text-[#E5A72C]">
                          Plate No. 01 · Ritual Scenography
                        </span>
                        <span className="text-[9px] font-mono text-[#F8F0DC]/60">· [JAIPUR COURTYARD]</span>
                      </div>
                      <p className="font-serif text-base italic text-[#F8F0DC] mt-0.5">
                        Urli of Desi Gulab & Amber Light
                      </p>
                    </div>
                    <MughalFloralMotif className="w-8 h-8 opacity-80" color="#E5A72C" />
                  </div>
                </div>
              </div>

              {/* Layer 3: Overlapping Vintage Postage Stamp */}
              <div className="absolute -top-6 -left-6 z-20 hidden sm:block transform rotate-[5deg] hover:rotate-0 transition-transform">
                <PostageStamp
                  city="JAIPUR"
                  year="1928"
                  subject="KALAANTARA"
                  price="12 ANNAS"
                  className="shadow-editorial"
                />
              </div>

              {/* Layer 4: Studio Note Scrap */}
              <div className="absolute -bottom-8 -right-8 z-30 hidden sm:block">
                <StudioNoteScrap
                  noteText="Wasli paper prepared in Sanganer with sun-bleached cotton rag & wheat starch."
                  author="Guild Paper Specimen"
                  tapeColor="kraft"
                  rotation="rotate-[-3deg]"
                />
              </div>

              {/* Layer 5: Floating Marigold Blossom Badge */}
              <div
                className="absolute -top-6 -right-6 z-20 animate-pulse hover:rotate-45 transition-transform"
                title="Genda Phool — Sacred Celebration Blossom"
              >
                <MarigoldBlossom className="w-16 h-16 filter drop-shadow-md" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Organic Painterly Transition from Ivory into Rani Pink */}
      <div className="mt-8">
        <SectionColorBoundary variant="ivory-to-rani" />
      </div>
    </section>
  );
};