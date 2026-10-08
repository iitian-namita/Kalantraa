import React, { useState } from 'react';
import { TESTIMONIALS, FAQS } from '../../data/content';
import { MughalFloralMotif, WaxSeal } from '../common/DecorativeMotifs';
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
import { ChevronDown, Quote } from 'lucide-react';

export const TestimonialsEditorial: React.FC = () => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const dispatchTapes = ['washi-yellow' as const, 'washi-pink' as const, 'kraft' as const];

  return (
    <section
      id="patrons"
      className="py-24 md:py-32 world-terracotta border-b border-[#A84A32]/25 relative overflow-hidden"
    >
      {/* Background paint blobs */}
      <PaintBlob color="terracotta" className="w-80 h-80 absolute top-20 -left-16 -z-10 opacity-20" opacity={0.2} />
      <PaintSplatter color="kesar" className="absolute bottom-16 right-12 hidden md:block opacity-65" scale={1.1} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#A84A32]/30">
          <div>
            <div className="flex items-center gap-3">
              <HandDrawnCircle color="terracotta" badgeSize="w-8 h-8">
                <span className="text-xs text-[#A84A32]">06</span>
              </HandDrawnCircle>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#A84A32] font-semibold">
                PATRON DISPATCHES · TERRACOTTA ARCHIVE
              </span>
              <HandDrawnStar color="kesar" size={14} />
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl font-medium text-[#17130F] mt-2 balance-text relative">
              Words from{' '}
              <span className="relative inline-block">
                <span className="absolute -inset-x-2 bottom-1 h-7 -z-10">
                  <BrushStrokeHeading color="terracotta" variant="broad" opacity={0.35} />
                </span>
                <span>Celebrations Past</span>
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <PigmentSwatchTag pigmentCode="ARCHIVE" pigmentName="LETTERS & MEMOIRS" color="terracotta" />
            <span className="text-xs font-mono text-[#B78A35] uppercase tracking-widest hidden sm:inline">
              UDAIPUR · JAIPUR · DELHI
            </span>
          </div>
        </div>

        {/* Editorial Testimonials Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, idx) => (
            <div
              key={t.id}
              className="p-6 sm:p-8 bg-[#F8F0DC] border border-[#B78A35]/40 shadow-editorial-sm flex flex-col justify-between relative group hover:border-[#C83A25] transition-all chatpata-hover"
            >
              {/* Washi tape on top edge */}
              <PainterTape
                color={dispatchTapes[idx % dispatchTapes.length]}
                rotation={idx % 2 === 0 ? 'rotate-[-3deg]' : 'rotate-[2deg]'}
                className="w-16 h-5 absolute -top-2.5 left-8 z-10"
              />

              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs font-mono text-[#A84A32]">
                  <div className="flex items-center gap-2">
                    <span className="font-bold">DISPATCH No. 0{idx + 1}</span>
                    <span className="text-[10px] text-[#B78A35]">· VERIFIED</span>
                  </div>
                  <Quote className="w-5 h-5 text-[#B78A35]/60 group-hover:text-[#C83A25] transition-colors" />
                </div>

                <blockquote className="font-serif italic text-base sm:text-lg text-[#17130F] leading-relaxed">
                  “{t.quote}”
                </blockquote>
              </div>

              <div className="mt-6 pt-4 border-t border-[#B78A35]/25 space-y-1">
                <p className="font-serif font-semibold text-base text-[#17130F]">
                  {t.client}
                </p>
                <div className="text-xs font-mono text-[#17130F]/70 flex items-center justify-between">
                  <span>{t.location}</span>
                  <span className="text-[#C83A25] font-semibold">{t.year}</span>
                </div>
                <p className="text-[11px] font-sans text-[#B78A35] italic">
                  {t.event}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Studio FAQ / Queries Accordion */}
        <div className="mt-20 pt-16 border-t border-[#B78A35]/30 max-w-4xl mx-auto">
          <div className="text-center space-y-2 mb-10 relative">
            <span className="text-xs font-mono tracking-widest uppercase text-[#C83A25] font-semibold">
              ATELIER PROTOCOLS & QUERIES
            </span>
            <h3 className="font-serif text-3xl font-medium text-[#17130F] relative inline-block">
              Frequently Inquired Details
              <span className="block mt-1">
                <BrushUnderline color="haldi" width="w-48 mx-auto" />
              </span>
            </h3>
          </div>

          <div className="space-y-4">
            {FAQS.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div
                  key={index}
                  className="bg-[#F8F0DC] border border-[#B78A35]/40 shadow-editorial-sm transition-all chatpata-hover-subtle"
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    aria-expanded={isOpen}
                    className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C83A25]"
                  >
                    <span className="font-serif text-lg sm:text-xl font-medium text-[#17130F]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#B78A35] transition-transform duration-200 shrink-0 ${
                        isOpen ? 'rotate-180 text-[#C83A25]' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 sm:px-6 sm:pb-6 text-sm sm:text-base text-[#17130F]/85 font-sans leading-relaxed border-t border-[#B78A35]/20 pt-4 animate-in fade-in duration-150 relative">
                      <p>{faq.answer}</p>
                      <BotanicalAlpanaAccent variant="bud" color="sindoor" className="w-5 h-6 absolute bottom-2 right-3 opacity-30" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

