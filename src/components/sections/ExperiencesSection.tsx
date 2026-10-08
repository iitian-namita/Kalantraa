import React, { useState } from 'react';
import { EXPERIENCES } from '../../data/content';
import { MughalFloralMotif, WaxSeal } from '../common/DecorativeMotifs';
import {
  BrushStrokeHeading,
  BrushUnderline,
  HandDrawnCircle,
  PaintBlob,
  PainterTape,
  PaintSplatter,
  DoodleArrow,
  PigmentSwatchTag,
  HandDrawnStar,
} from '../common/PaintLanguage';
import { SectionColorBoundary } from '../common/SectionColorBoundary';
import { MapPin, Sparkles, Check, ArrowRight } from 'lucide-react';

interface ExperiencesSectionProps {
  onOpenInquiry: (experienceTitle?: string) => void;
}

export const ExperiencesSection: React.FC<ExperiencesSectionProps> = ({
  onOpenInquiry,
}) => {
  const [activeExpId, setActiveExpId] = useState(EXPERIENCES[0].id);
  const activeExp = EXPERIENCES.find((e) => e.id === activeExpId) || EXPERIENCES[0];

  const experiencePigments: Record<string, { code: string; name: string; color: any }> = {
    'royal-darbar': { code: 'PIGMENT 01', name: 'AMBER & LAC', color: 'kesar' },
    'haveli-sangeet': { code: 'PIGMENT 02', name: 'GULABI & GULAL', color: 'gulabi' },
    'vedic-mandap': { code: 'PIGMENT 03', name: 'HALDI & SIKANDAR', color: 'haldi' },
    'sufi-mehfil': { code: 'PIGMENT 04', name: 'ROYAL INDIGO & ITTAR', color: 'peacock' },
  };

  const currentPigment = experiencePigments[activeExp.id] || {
    code: 'PIGMENT 01',
    name: 'HERITAGE SHADE',
    color: 'haldi',
  };

  return (
    <section
      id="experiences"
      className="pt-0 pb-16 md:pb-20 world-haldi border-b border-[#E5A72C]/30 relative overflow-hidden"
    >
      {/* Background paint blobs */}
      <PaintBlob
        color="peacock"
        className="w-80 h-80 absolute top-10 right-10 -z-10 opacity-20"
        opacity={0.2}
      />
      <PaintSplatter color="marigold" className="absolute bottom-20 left-12 hidden lg:block opacity-75" scale={1.2} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative pt-4">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#B78A35]/30">
          <div>
            <div className="flex items-center gap-3">
              <HandDrawnCircle color="peacock" badgeSize="w-8 h-8">
                <span className="text-xs text-[#0E7490]">02</span>
              </HandDrawnCircle>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#C83A25] font-semibold">
                LIVING CELEBRATIONS
              </span>
              <HandDrawnStar color="haldi" size={14} />
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl font-medium text-[#17130F] mt-2 balance-text relative">
              Curated{' '}
              <span className="relative inline-block">
                <span className="absolute -inset-x-2 bottom-1 h-7 -z-10">
                  <BrushStrokeHeading color="peacock" variant="broad" opacity={0.35} />
                </span>
                <span>Immersion</span>
              </span>{' '}
              Experiences
            </h2>
          </div>

          <div className="space-y-2 max-w-md">
            <PigmentSwatchTag
              pigmentCode={currentPigment.code}
              pigmentName={currentPigment.name}
              color={currentPigment.color}
            />
            <p className="text-xs sm:text-sm font-sans text-[#17130F]/70 leading-relaxed">
              Each experience is conceived as a collectible spatial suite—choreographed with indigenous acoustics, heritage aromas, and bespoke illumination.
            </p>
          </div>
        </div>

        {/* Interactive Selector Tabs (Interactive filter control allowed with functional buttons) */}
        <div className="mt-8 flex flex-wrap gap-2 pb-2 border-b border-[#B78A35]/20">
          {EXPERIENCES.map((exp, index) => {
            const isSelected = exp.id === activeExpId;
            return (
              <button
                key={exp.id}
                onClick={() => setActiveExpId(exp.id)}
                className={`px-5 py-2.5 text-xs font-mono tracking-wider uppercase transition-all flex items-center gap-2 border cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C83A25] relative ${
                  isSelected
                    ? 'bg-[#17130F] text-[#FFF8E8] border-[#17130F] shadow-editorial-sm'
                    : 'bg-[#FFF8E8] text-[#17130F] border-[#B78A35]/40 hover:bg-[#F8F0DC] hover:border-[#17130F]'
                }`}
              >
                <span className={isSelected ? 'text-[#E5A72C]' : 'text-[#C83A25]'}>
                  0{index + 1}.
                </span>
                <span className="font-medium whitespace-nowrap">{exp.title}</span>
                {isSelected && (
                  <span className="absolute -bottom-1 left-2 right-2 h-1 pointer-events-none">
                    <BrushUnderline color="haldi" width="w-full" />
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Featured Experience Immersion Showcase */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Left Column: Visual Presentation with Arch / Stamp Details (Cols 1-7) */}
          <div className="lg:col-span-7 relative">
            {/* Painterly washi tape accent on top edge */}
            <PainterTape
              color="washi-yellow"
              rotation="rotate-[3deg]"
              className="w-24 h-6 absolute -top-3 left-10 z-30"
            />
            <PaintSplatter color="sindoor" className="absolute -bottom-4 -left-4 z-20" scale={0.8} />

            <div className="relative p-3 bg-[#FFF8E8] border-2 border-[#B78A35] shadow-editorial h-full flex flex-col justify-between chatpata-hover">
              <div className="relative overflow-hidden aspect-[16/10] bg-[#17130F]">
                <img
                  src={activeExp.image}
                  alt={activeExp.title}
                  className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#17130F]/90 via-transparent to-black/30 pointer-events-none" />

                {/* Location Badge */}
                <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#FFF8E8]/90 backdrop-blur-xs text-[#17130F] text-xs font-mono tracking-wider uppercase border border-[#B78A35]/50">
                  <MapPin className="w-3.5 h-3.5 text-[#C83A25]" />
                  <span>{activeExp.location}</span>
                </div>

                {/* Wax Seal Badge */}
                <div className="absolute top-4 right-4">
                  <WaxSeal label="क" className="w-11 h-11" />
                </div>

                {/* Bottom Overlay Title */}
                <div className="absolute bottom-4 left-4 right-4 text-[#FFF8E8]">
                  <span className="text-xs font-mono uppercase tracking-widest text-[#E5A72C]">
                    {activeExp.category}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#FFF8E8] mt-0.5">
                    {activeExp.title}
                  </h3>
                </div>
              </div>

              {/* Atmosphere Deck */}
              <div className="mt-4 pt-4 border-t border-[#B78A35]/30 flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-[#17130F]/80">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-[#C83A25]" />
                  <span>ATMOSPHERE: {activeExp.atmosphere}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono text-[#B78A35] uppercase italic">Handmade scenography</span>
                  <MughalFloralMotif className="w-6 h-6 opacity-70" color="#B78A35" />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Curatorial Dossier & Elements Breakdown (Cols 8-12) */}
          <div className="lg:col-span-5 flex flex-col justify-between p-6 sm:p-8 bg-[#F8F0DC] border border-[#B78A35]/40 shadow-editorial-sm space-y-6 relative chatpata-hover-subtle">
            <PainterTape
              color="kraft"
              rotation="rotate-[-2deg]"
              className="w-16 h-5 absolute -top-2.5 right-8 z-10"
            />

            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs font-mono tracking-widest text-[#A84A32] uppercase">
                <span>SCENOGRAPHIC SUITE</span>
                <span className="text-[#65752F] font-bold">100% ARTISAN CRAFTED</span>
              </div>

              <h4 className="font-serif text-2xl sm:text-3xl font-medium text-[#17130F]">
                {activeExp.subtitle}
              </h4>

              <p className="text-sm sm:text-base text-[#17130F]/85 font-sans leading-relaxed">
                {activeExp.description}
              </p>

              {/* Elements List */}
              <div className="pt-3 border-t border-[#B78A35]/25 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono tracking-widest text-[#B78A35] uppercase block font-semibold">
                    CRAFT ELEMENTS & ARTISANAL DETAILS
                  </span>
                  <span className="text-[10px] font-mono text-[#C83A25]">DESI ATELIER</span>
                </div>
                <ul className="space-y-2">
                  {activeExp.elements.map((elem) => (
                    <li
                      key={elem}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-[#17130F]/90 font-sans"
                    >
                      <Check className="w-4 h-4 text-[#C83A25] shrink-0 mt-0.5" />
                      <span>{elem}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Action Trigger */}
            <div className="pt-6 border-t border-[#B78A35]/30">
              <button
                onClick={() => onOpenInquiry(activeExp.title)}
                className="w-full py-3.5 px-6 bg-[#17130F] hover:bg-[#C83A25] text-[#FFF8E8] font-serif text-sm tracking-[0.14em] uppercase transition-all shadow-editorial flex items-center justify-center gap-2 group cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C83A25] hover:shadow-editorial-vermilion"
              >
                <span>Request {activeExp.title}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <div className="flex items-center justify-center gap-2 mt-2.5">
                <DoodleArrow direction="down-right" label="Customized for intimate and milestone gatherings" color="terracotta" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Organic Painterly Transition from Haldi Yellow into Mehendi Green */}
      <div className="mt-0">
        <SectionColorBoundary variant="haldi-to-mehendi" />
      </div>
    </section>
  );
};