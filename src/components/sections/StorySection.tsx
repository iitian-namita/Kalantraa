import React from 'react';
import { MughalFloralMotif, HandwrittenNote, IndianHairlineDivider } from '../common/DecorativeMotifs';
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
} from '../common/PaintLanguage';
import { SectionColorBoundary } from '../common/SectionColorBoundary';
import {
  DanglingKalam,
  RawSilkSwatchPin,
} from '../common/InstallationArtifacts';
import { BRAND } from '../../data/content';

export const StorySection: React.FC = () => {
  return (
    <section id="story" className="pt-0 pb-16 md:pb-20 world-rani border-b border-[#C83E70]/30 relative overflow-hidden">
      {/* Installation Art: Dangling Bamboo Reed Kalam Pen on Jute Thread */}
      <div className="absolute top-0 left-6 sm:left-14 lg:left-20 z-0 pointer-events-none hidden md:block">
        <DanglingKalam threadLength={65} />
      </div>

      {/* Background soft paint blob and registration marks */}
      <PaintBlob
        color="gulabi"
        className="w-96 h-96 absolute -top-20 -left-20 -z-10 opacity-30"
        opacity={0.3}
      />
      <PaintSplatter color="gulabi" className="absolute top-1/2 -right-4 hidden lg:block opacity-70" scale={1.2} />

      {/* Subtle border framing container with elevated z-index */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-4">
        {/* Editorial Chapter Heading */}
        <div className="flex items-center justify-between pb-6 border-b border-[#B78A35]/30 relative z-10">
          <div className="flex items-center gap-3 relative z-10">
            <HandDrawnCircle color="sindoor" badgeSize="w-8 h-8">
              <span className="text-xs text-[#C83A25]">01</span>
            </HandDrawnCircle>
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#17130F] font-semibold relative z-10">
              THE IDEA & MANIFESTO
            </span>
          </div>

          <div className="flex items-center gap-3">
            <PigmentSwatchTag pigmentCode="ATELIER TEST" pigmentName="BAGRU INDIGO" color="indigo" className="hidden sm:inline-flex" />
            <span className="font-serif italic text-sm text-[#B78A35] hidden sm:block">
              Artisanal Scenography & Living Lineage
            </span>
          </div>
        </div>

        {/* Asymmetrical 2-Column Editorial Spread */}
        <div className="mt-12 lg:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Visual Artifact with Handwritten Margin Notes */}
          <div className="lg:col-span-5 space-y-6 relative">
            <PainterTape
              color="washi-yellow"
              rotation="rotate-[-6deg]"
              className="w-20 h-6 absolute -top-3 left-6 z-20"
            />
            <StudioRegistrationCross color="#C83A25" className="absolute top-2 -right-3 z-20 hidden sm:block" />

            <div className="relative p-2 bg-[#FFF8E8] border border-[#B78A35]/60 shadow-editorial chatpata-hover">
              <div className="absolute top-8 -left-6 sm:-left-10 z-20 hidden sm:block pointer-events-auto">
                <RawSilkSwatchPin
                  swatchName="Rani Gulabi Brocade"
                  fabricType="Kinkhwab · Varanasi Guild"
                  dyeHue="#C83E70"
                  pattern="bandhani"
                  rotation="rotate-[-4deg]"
                />
              </div>

              <div className="relative overflow-hidden aspect-[4/5] bg-[#17130F]">
                <img
                  src="/src/assets/images/experience_royal_darbar_1790863915748.jpg"
                  alt="Evening starlit Indian courtyard baithak designed by Kalaantara"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#17130F]/90 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-4 right-4 text-[#FFF8E8]">
                  <p className="text-[10px] font-mono tracking-widest text-[#E5A72C] uppercase">
                    ARCHIVE RECORD · COURTYARD STUDY
                  </p>
                  <p className="font-serif text-sm italic text-[#FFF8E8] mt-1">
                    "When light touches hammered brass, memory turns golden."
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-2 relative">
              <HandwrittenNote
                text="“A wedding is not a temporary stage set; it is an ephemeral sanctuary where ancestry meets tomorrow.”"
                author="Shubhi, Aastha & Yuvika"
                rotation="rotate-[-2deg]"
                className="w-full chatpata-hover"
              />
              <BotanicalAlpanaAccent
                variant="marigold"
                color="mehendi"
                className="w-10 h-10 absolute -bottom-5 right-2 opacity-75"
              />
            </div>
          </div>

          {/* Right Column: High-Grade Editorial Typography & Manifesto */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#17130F] leading-[1.15] balance-text">
                We believe celebrations deserve to be remembered as{' '}
                <span className="relative inline-block">
                  <span className="absolute -inset-x-2 bottom-1 h-6 -z-10">
                    <BrushStrokeHeading color="haldi" variant="broad" opacity={0.55} />
                  </span>
                  <span className="italic font-normal text-[#C83A25] underline decoration-[#B78A35]/40 decoration-1 underline-offset-8">
                    living art.
                  </span>
                </span>
              </h2>

              <div className="flex items-center gap-3 pt-1">
                <p className="text-xs font-mono tracking-widest uppercase text-[#B78A35]">
                  {BRAND.established}
                </p>
                <span className="text-stone-300">·</span>
                <span className="text-xs font-mono text-[#A84A32] italic">
                  [ Studio Handbook Entry 01 ]
                </span>
              </div>
            </div>

            <div className="text-base sm:text-lg text-[#17130F]/85 font-sans leading-relaxed space-y-5">
              <p className="first-letter:text-6xl first-letter:font-serif first-letter:font-bold first-letter:text-[#C83A25] first-letter:float-left first-letter:mr-4 first-letter:mt-1">
                {BRAND.manifestoLead}
              </p>
              <p>
                {BRAND.manifestoBody}
              </p>
              <p>
                Every element we place—from the weight of hand-penned rag paper invitations to the slow flicker of sesame-oil diyas—is grounded in an insistence on human touch. We work directly with generational masters: block printers from Bagru, bell-metal casters from Tikamgarh, and master calligraphers who still grind indigo and soot by hand.
              </p>
            </div>

            <div className="p-6 bg-[#FFF8E8] border-l-4 border-[#C83A25] border-y border-r border-[#B78A35]/30 shadow-editorial-sm relative chatpata-hover-subtle">
              <PainterTape
                color="kraft"
                rotation="rotate-[2deg]"
                className="w-16 h-5 absolute -top-2.5 right-6 z-10"
              />
              <blockquote className="font-serif italic text-xl sm:text-2xl text-[#17130F] leading-snug">
                “To celebrate with maximalism is not to overwhelm the senses; it is to offer every sense a sacred feast of texture, scent, and shadow.”
              </blockquote>
              <div className="mt-3 flex items-center justify-between text-xs font-mono text-[#A84A32] tracking-wider uppercase">
                <span>The Kalaantara Principle</span>
                <MughalFloralMotif className="w-5 h-5" color="#C83A25" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-[#B78A35]/25">
              <div className="p-3 bg-[#FFF8E8]/70 border border-[#B78A35]/20 shadow-xs hover:border-[#C83A25] transition-colors">
                <div className="flex items-center gap-2 mb-2">
                  <HandDrawnCircle color="sindoor" badgeSize="w-7 h-7">
                    <span className="text-[11px] text-[#C83A25]">01</span>
                  </HandDrawnCircle>
                  <span className="text-xs font-mono text-[#C83A25] block uppercase tracking-widest font-semibold">
                    SENSORIAL
                  </span>
                </div>
                <p className="text-xs text-[#17130F]/75 mt-1 leading-normal">
                  Authentic fragrances of native khus, chameli, and sandalwood in place of aerosol synthetics.
                </p>
              </div>

              <div className="p-3 bg-[#FFF8E8]/70 border border-[#B78A35]/20 shadow-xs hover:border-[#B78A35] transition-colors">
                <div className="flex items-center gap-2 mb-2">
                  <HandDrawnCircle color="haldi" badgeSize="w-7 h-7">
                    <span className="text-[11px] text-[#17130F]">02</span>
                  </HandDrawnCircle>
                  <span className="text-xs font-mono text-[#B78A35] block uppercase tracking-widest font-semibold">
                    HEIRLOOM
                  </span>
                </div>
                <p className="text-xs text-[#17130F]/75 mt-1 leading-normal">
                  Direct patronage to over 40 traditional artisan families across Rajasthan, Bengal, and Kashmir.
                </p>
              </div>

              <div className="p-3 bg-[#FFF8E8]/70 border border-[#B78A35]/20 shadow-xs hover:border-[#0E7490] transition-colors">
                <div className="flex items-center gap-2 mb-2">
                  <HandDrawnCircle color="peacock" badgeSize="w-7 h-7">
                    <span className="text-[11px] text-[#0E7490]">03</span>
                  </HandDrawnCircle>
                  <span className="text-xs font-mono text-[#243A67] block uppercase tracking-widest font-semibold">
                    SPATIAL
                  </span>
                </div>
                <p className="text-xs text-[#17130F]/75 mt-1 leading-normal">
                  Proportion, shade, acoustic warmth, and unhurried movement designed for human intimacy.
                </p>
              </div>
            </div>
          </div>
        </div>

        <IndianHairlineDivider className="mt-16" />
      </div>

      <div className="mt-0">
        <SectionColorBoundary variant="rani-to-haldi" />
      </div>
    </section>
  );
};