import React from 'react';
import { SERVICES } from '../../data/content';
import { MughalFloralMotif, HandwrittenNote } from '../common/DecorativeMotifs';
import {
  BrushStrokeHeading,
  BrushUnderline,
  HandDrawnCircle,
  PaintBlob,
  PainterTape,
  PaintSplatter,
  BotanicalAlpanaAccent,
  PigmentSwatchTag,
  StudioRegistrationCross,
  HandDrawnStar,
} from '../common/PaintLanguage';
import { SectionColorBoundary } from '../common/SectionColorBoundary';
import { Sparkles, ArrowUpRight } from 'lucide-react';

interface ServicesSectionProps {
  onOpenInquiry: (serviceName?: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onOpenInquiry,
}) => {
  const serviceAccents = [
    { color: 'sindoor' as const, tape: 'washi-yellow' as const, pigment: 'HALDI & ALTA' },
    { color: 'mehendi' as const, tape: 'kraft' as const, pigment: 'MEHENDI & GULAB' },
    { color: 'peacock' as const, tape: 'washi-teal' as const, pigment: 'INDIGO & TIKAMGARH' },
    { color: 'gulabi' as const, tape: 'washi-pink' as const, pigment: 'KUMKUM & CHANDERI' },
  ];

  return (
    <section
      id="services"
      className="pt-0 pb-16 md:pb-20 world-mehendi border-b border-[#65752F]/30 relative overflow-hidden"
    >
      <PaintBlob color="mehendi" className="w-96 h-96 absolute -bottom-16 -left-20 -z-10 opacity-25" opacity={0.25} />
      <PaintSplatter color="mehendi" className="absolute top-24 right-10 hidden md:block opacity-65" scale={1.1} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative pt-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#B78A35]/30">
          <div>
            <div className="flex items-center gap-3">
              <HandDrawnCircle color="haldi" badgeSize="w-8 h-8">
                <span className="text-xs text-[#17130F]">03</span>
              </HandDrawnCircle>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#C83A25] font-semibold">
                STUDIO DISCIPLINES
              </span>
              <HandDrawnStar color="sindoor" size={14} />
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl font-medium text-[#17130F] mt-2 balance-text relative">
              Atelier Services &{' '}
              <span className="relative inline-block">
                <span className="absolute -inset-x-2 bottom-1 h-7 -z-10">
                  <BrushStrokeHeading color="gulabi" variant="broad" opacity={0.35} />
                </span>
                <span>Scenography</span>
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-3 relative z-10">
            <HandwrittenNote
              text="“Every commission is bespoke, authored once, never cloned.”"
              author="Studio Guild"
              rotation="rotate-[1.5deg]"
              className="hidden lg:inline-block chatpata-hover"
            />
          </div>
        </div>

        <div className="mt-12 space-y-12">
          {SERVICES.map((service, index) => {
            const isEven = index % 2 === 0;
            const accent = serviceAccents[index % serviceAccents.length];

            return (
              <div
                key={service.id}
                className={`p-6 sm:p-10 border transition-all relative chatpata-hover ${
                  isEven
                    ? 'bg-[#F8F0DC] border-[#B78A35]/50 shadow-editorial'
                    : 'bg-[#FFF8E8] border-[#17130F]/40 shadow-editorial-sm'
                }`}
              >
                <PainterTape
                  color={accent.tape}
                  rotation={isEven ? 'rotate-[3deg]' : 'rotate-[-2deg]'}
                  className="w-20 h-5 absolute -top-2.5 right-12 z-20"
                />

                <StudioRegistrationCross
                  color="#B78A35"
                  className="absolute bottom-3 right-3 hidden sm:block opacity-60"
                  size={14}
                />

                <div className="flex flex-wrap items-center justify-between pb-4 border-b border-[#B78A35]/30 text-xs font-mono">
                  <div className="flex items-center gap-3">
                    <HandDrawnCircle color={accent.color} badgeSize="w-8 h-8">
                      <span className="text-xs text-[#17130F]">{service.number}</span>
                    </HandDrawnCircle>
                    <span className="text-stone-400">/</span>
                    <span className="tracking-widest uppercase text-[#17130F]/80 font-semibold">
                      {service.visualTag}
                    </span>
                    <PigmentSwatchTag
                      pigmentCode={`MAT. 0${index + 1}`}
                      pigmentName={accent.pigment}
                      color={accent.color}
                      className="hidden md:inline-flex"
                    />
                  </div>

                  <span className="text-[#B78A35] tracking-widest uppercase hidden sm:block">
                    KALAANTARA ATELIER ARCHIVE · DISCIPLINE {service.number}
                  </span>
                </div>

                <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-7 space-y-4">
                    <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#17130F]">
                      {service.title}
                    </h3>
                    <p className="font-serif italic text-base text-[#A84A32]">
                      {service.subtitle}
                    </p>
                    <p className="text-sm sm:text-base text-[#17130F]/85 font-sans leading-relaxed">
                      {service.description}
                    </p>

                    <div className="pt-2">
                      <button
                        onClick={() => onOpenInquiry(service.title)}
                        className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] text-[#C83A25] hover:text-[#17130F] font-semibold border-b border-[#C83A25] pb-0.5 group focus-visible:outline-2 focus-visible:outline-[#C83A25] cursor-pointer"
                      >
                        <span>Commission This Discipline</span>
                        <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </button>
                    </div>
                  </div>

                  <div className="lg:col-span-5 p-5 bg-[#FFF8E8] border border-[#B78A35]/30 space-y-3 relative shadow-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-mono tracking-widest text-[#B78A35] uppercase font-semibold">
                        CORE DELIVERABLES
                      </span>
                      <MughalFloralMotif className="w-5 h-5" color="#C83A25" />
                    </div>

                    <ul className="space-y-2 text-xs sm:text-sm font-sans text-[#17130F]/80">
                      {service.deliverables.map((deliv, dIdx) => (
                        <li key={dIdx} className="flex items-start gap-2">
                          <span className="text-[#C83A25] font-serif font-bold">·</span>
                          <span>{deliv}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="pt-1 flex justify-end">
                      <BotanicalAlpanaAccent variant="paisley" color={accent.color} className="w-7 h-8 opacity-40" />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-0">
        <SectionColorBoundary variant="mehendi-to-indigo" />
      </div>
    </section>
  );
};