import React, { useState } from 'react';
import { InquiryFormData } from '../../types';
import { queueSubmission } from '../../lib/webhook';
import { MughalFloralMotif, MarigoldBlossom, HandwrittenNote, WaxSeal } from '../common/DecorativeMotifs';
import {
  BrushStrokeHeading,
  BrushUnderline,
  HandDrawnCircle,
  PaintBlob,
  PainterTape,
  PaintSplatter,
  PigmentSwatchTag,
  StudioRegistrationCross,
  DoodleArrow,
  BotanicalAlpanaAccent,
  HandDrawnStar,
} from '../common/PaintLanguage';
import { SectionColorBoundary } from '../common/SectionColorBoundary';
import { AuspiciousBellRibbon } from '../common/InstallationArtifacts';
import { Send, CheckCircle2, Sparkles, Phone, Mail, MapPin } from 'lucide-react';

interface EnquirySectionProps {
  initialCelebrationType?: string;
}

export const EnquirySection: React.FC<EnquirySectionProps> = ({
  initialCelebrationType = '',
}) => {
  const [formData, setFormData] = useState<InquiryFormData>({
    name: '',
    email: '',
    phone: '',
    celebrationType: initialCelebrationType || 'Full Wedding Immersion',
    date: '',
    city: '',
    guestCount: 'Under 150 (Intimate)',
    colors: '',
    vision: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSubmitError('');
    try {
      await queueSubmission({
        source: 'celebration-enquiry',
        ...formData,
      });
      setSubmitted(true);
    } catch (error) {
      console.error('Unable to submit celebration enquiry:', error);
      setSubmitError('We could not send your enquiry. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="enquiry" className="pt-0 pb-16 md:pb-20 world-terracotta relative overflow-hidden text-[#27140D]">
      {/* Installation Art: Auspicious Kalava Thread & Brass Ghungroo Bell */}
      <div className="absolute top-0 right-4 sm:right-8 lg:right-12 z-20 pointer-events-auto hidden md:block">
        <AuspiciousBellRibbon ribbonLength={42} />
      </div>

      {/* Background paint splashes */}
      <PaintBlob color="terracotta" className="w-96 h-96 absolute top-10 -right-24 -z-10 opacity-20" opacity={0.2} />
      <PaintSplatter color="haldi" className="absolute top-1/2 left-8 hidden lg:block opacity-65" scale={1.2} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative pt-4">
        {/* Emotional Art-Magazine Closing CTA Banner */}
        <div className="relative p-8 sm:p-14 bg-[#17130F] text-[#FFF8E8] border-2 border-[#B78A35] shadow-editorial mb-20 overflow-hidden chatpata-hover-subtle">
          {/* Tape strip on banner edge */}
          <PainterTape color="washi-yellow" rotation="rotate-[-4deg]" className="w-24 h-6 absolute -top-3 right-12 z-20" />

          {/* Subtle background motif */}
          <div
            className="absolute top-0 right-0 translate-x-1/4 -translate-y-1/4 opacity-20 pointer-events-none"
            aria-hidden="true"
          >
            <MarigoldBlossom className="w-96 h-96" />
          </div>

          <div className="relative z-10 max-w-3xl space-y-6">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.25em] text-[#E5A72C]">
              <Sparkles className="w-4 h-4 text-[#C83A25]" />
              <span>COMMISSION AN ATELIER · 2026/2027 ENROLMENT</span>
              <HandDrawnStar color="kesar" size={14} />
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-medium leading-[1.08] text-[#FFF8E8] balance-text">
              Let's make something <br />
              <span className="relative inline-block my-1">
                <span className="absolute -inset-x-3 -inset-y-1 -z-10 flex items-center">
                  <BrushStrokeHeading color="kesar" variant="broad" opacity={0.5} className="w-full h-12 sm:h-16" />
                </span>
                <span className="italic font-normal text-[#E5A72C] relative">
                  worth remembering
                </span>
              </span>{' '}
              for generations.
            </h2>

            <p className="text-sm sm:text-base text-[#F8F0DC]/80 font-sans leading-relaxed max-w-xl">
              Because celebrations are not logistics exercises. They are the living monuments of love, legacy, and Indian artistic heritage.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href="#form-anchor"
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#C83A25] hover:bg-[#A91F32] text-[#FFF8E8] font-serif text-sm tracking-[0.14em] uppercase transition-all shadow-editorial hover:translate-x-0.5 hover:-translate-y-0.5 active:translate-y-0 text-center cursor-pointer"
              >
                <span>Start a Conversation</span>
                <span className="font-serif text-base">→</span>
              </a>

              <DoodleArrow
                direction="down-right"
                label="Directly reviewed by Shubhi, Aastha & Yuvika"
                color="kesar"
                className="hidden sm:inline-flex text-[#E5A72C]"
              />
            </div>
          </div>
        </div>

        {/* The Stationery Enquiry Form (Two Columns) */}
        <div
          id="form-anchor"
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start"
        >
          {/* Left Column: Emotional Invitation & Atelier Coordinates (Cols 1-5) */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <HandDrawnCircle color="sindoor" badgeSize="w-8 h-8">
                  <span className="text-xs text-[#C83A25]">07</span>
                </HandDrawnCircle>
                <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#C83A25] font-semibold">
                  THE COMMENCEMENT
                </span>
              </div>

              <h3 className="font-serif text-3xl sm:text-5xl font-medium text-[#17130F] leading-tight">
                Tell us what you're <br />
                <span className="relative inline-block">
                  <span className="italic font-normal text-[#C83A25]">
                    celebrating.
                  </span>
                  <span className="block mt-1">
                    <BrushUnderline color="sindoor" width="w-full" />
                  </span>
                </span>
              </h3>

              <div className="pt-2">
                <HandwrittenNote
                  text="“Don't worry about stages or suppliers yet. Just tell us the feeling, and we will compose the rest.”"
                  author="Shubhi, Aastha & Yuvika"
                  rotation="rotate-[-2deg]"
                  className="w-full chatpata-hover"
                />
              </div>
            </div>

            {/* Atelier Direct Channels */}
            <div className="p-6 bg-[#F8F0DC] border border-[#B78A35]/40 shadow-editorial-sm space-y-4 relative chatpata-hover-subtle">
              <PainterTape color="kraft" rotation="rotate-[3deg]" className="w-16 h-5 absolute -top-2.5 right-6 z-10" />

              <span className="text-xs font-mono uppercase tracking-widest text-[#B78A35] block font-semibold">
                ATELIER CORRESPONDENCE
              </span>

              <div className="space-y-3 text-sm text-[#17130F]/90 font-sans">
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#C83A25] shrink-0 mt-1" />
                  <div>
                    <span className="font-semibold block">Curatorial Desk</span>
                    <a
                      href="mailto:atelier@kalaantara.com"
                      className="text-xs font-mono text-[#A84A32] hover:underline"
                    >
                      atelier@kalaantara.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#C83A25] shrink-0 mt-1" />
                  <div>
                    <span className="font-semibold block">Private Concierge</span>
                    <span className="text-xs font-mono text-[#17130F]/70">
                      +91 (0141) 298-4820 · Jaipur Studio
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#C83A25] shrink-0 mt-1" />
                  <div>
                    <span className="font-semibold block">Physical Salons</span>
                    <span className="text-xs font-mono text-[#17130F]/70">
                      C-Scheme, Jaipur · Sundar Nagar, New Delhi
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Beautiful Paper Form (Cols 6-12) */}
          <div className="lg:col-span-7 bg-[#FFF8E8] border-2 border-[#B78A35] p-6 sm:p-10 shadow-editorial relative">
            {/* Washi tape on ledger corner */}
            <PainterTape color="washi-yellow" rotation="rotate-[-6deg]" className="w-24 h-6 absolute -top-3 right-10 z-20" />
            <StudioRegistrationCross color="#B78A35" className="absolute -top-3 left-6 z-20 opacity-70" />

            {submitted ? (
              <div className="py-12 text-center space-y-5 animate-in fade-in duration-300">
                <div className="inline-flex p-3 rounded-full bg-[#FFF8E8] border-2 border-[#65752F] text-[#65752F]">
                  <CheckCircle2 className="w-10 h-10 text-[#65752F]" />
                </div>

                <h4 className="font-serif text-3xl font-medium text-[#17130F]">
                  Your Dispatch has Reached the Atelier.
                </h4>

                <p className="max-w-md mx-auto text-sm sm:text-base text-[#17130F]/80 font-sans leading-relaxed">
                  Thank you, <span className="font-semibold text-[#17130F]">{formData.name}</span>. Shubhi, Aastha, or Yuvika will personally review your celebration details and reply with an initial curatorial dossier within 24-48 hours.
                </p>

                <div className="pt-4">
                  <WaxSeal label="क" className="w-14 h-14 mx-auto" />
                </div>

                <div className="pt-4">
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: '',
                        email: '',
                        phone: '',
                        celebrationType: 'Full Wedding Immersion',
                        date: '',
                        city: '',
                        guestCount: 'Under 150 (Intimate)',
                        colors: '',
                        vision: '',
                      });
                    }}
                    className="px-6 py-2.5 border border-[#17130F] text-xs font-mono uppercase tracking-wider text-[#17130F] hover:bg-[#F8F0DC] cursor-pointer"
                  >
                    Send Another Dispatch
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-[#B78A35]/30">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono uppercase tracking-widest text-[#B78A35] font-semibold">
                      CONFIDENTIAL CELEBRATION INQUIRY
                    </span>
                    <span className="text-[10px] font-mono text-[#A84A32]">· [2026/2027 ENROLMENT]</span>
                  </div>
                  <MughalFloralMotif className="w-6 h-6" color="#C83A25" />
                </div>

                {/* Name & Email Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="client-name"
                      className="block text-xs font-mono tracking-wider uppercase text-[#17130F]"
                    >
                      Your Name <span className="text-[#C83A25]">*</span>
                    </label>
                    <input
                      id="client-name"
                      type="text"
                      required
                      placeholder="e.g. Maharani Gayatri / Dev Varma"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-[#F8F0DC] border border-[#B78A35]/40 text-[#17130F] text-sm font-sans focus:outline-none focus:border-[#C83A25] focus:ring-1 focus:ring-[#C83A25] transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="client-email"
                      className="block text-xs font-mono tracking-wider uppercase text-[#17130F]"
                    >
                      Email Address <span className="text-[#C83A25]">*</span>
                    </label>
                    <input
                      id="client-email"
                      type="email"
                      required
                      placeholder="e.g. dev@domain.com"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-[#F8F0DC] border border-[#B78A35]/40 text-[#17130F] text-sm font-sans focus:outline-none focus:border-[#C83A25] focus:ring-1 focus:ring-[#C83A25] transition-colors"
                    />
                  </div>
                </div>

                {/* Phone & Celebration Type */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="client-phone"
                      className="block text-xs font-mono tracking-wider uppercase text-[#17130F]"
                    >
                      Telephone / WhatsApp <span className="text-[#C83A25]">*</span>
                    </label>
                    <input
                      id="client-phone"
                      type="tel"
                      required
                      placeholder="+91 98200 00000"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-[#F8F0DC] border border-[#B78A35]/40 text-[#17130F] text-sm font-sans focus:outline-none focus:border-[#C83A25] focus:ring-1 focus:ring-[#C83A25] transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="celebration-type"
                      className="block text-xs font-mono tracking-wider uppercase text-[#17130F]"
                    >
                      Nature of Celebration
                    </label>
                    <select
                      id="celebration-type"
                      value={formData.celebrationType}
                      onChange={(e) =>
                        setFormData({ ...formData, celebrationType: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-[#F8F0DC] border border-[#B78A35]/40 text-[#17130F] text-sm font-sans focus:outline-none focus:border-[#C83A25] focus:ring-1 focus:ring-[#C83A25] transition-colors"
                    >
                      <option value="Full Wedding Immersion">
                        Full Wedding Immersion (Multi-Day)
                      </option>
                      <option value="Intimate Baithak / Sangeet">
                        Intimate Baithak / Sangeet Scenography
                      </option>
                      <option value="Heirloom Hampers & Gifting">
                        Heirloom Hampers & Trousseau Curation
                      </option>
                      <option value="Stationery & Calligraphy Suite">
                        Stationery & Calligraphy Suite
                      </option>
                      <option value="Milestone Jubilee / Private Soirée">
                        Milestone Jubilee / Private Soirée
                      </option>
                    </select>
                  </div>
                </div>

                {/* City & Estimated Date */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="celebration-city"
                      className="block text-xs font-mono tracking-wider uppercase text-[#17130F]"
                    >
                      Celebration City / Venue
                    </label>
                    <input
                      id="celebration-city"
                      type="text"
                      placeholder="e.g. Udaipur, Jaipur, Lake Como, Delhi"
                      value={formData.city}
                      onChange={(e) =>
                        setFormData({ ...formData, city: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-[#F8F0DC] border border-[#B78A35]/40 text-[#17130F] text-sm font-sans focus:outline-none focus:border-[#C83A25] focus:ring-1 focus:ring-[#C83A25] transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="celebration-date"
                      className="block text-xs font-mono tracking-wider uppercase text-[#17130F]"
                    >
                      Approximate Date / Season
                    </label>
                    <input
                      id="celebration-date"
                      type="text"
                      placeholder="e.g. November 2026 / Spring 2027"
                      value={formData.date}
                      onChange={(e) =>
                        setFormData({ ...formData, date: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-[#F8F0DC] border border-[#B78A35]/40 text-[#17130F] text-sm font-sans focus:outline-none focus:border-[#C83A25] focus:ring-1 focus:ring-[#C83A25] transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="celebration-colors"
                    className="block text-xs font-mono tracking-wider uppercase text-[#17130F]"
                  >
                    Preferred Colours / Palette
                  </label>
                  <input
                    id="celebration-colors"
                    type="text"
                    placeholder="e.g. Sindoor red, kesar gold, and ivory"
                    value={formData.colors}
                    onChange={(e) =>
                      setFormData({ ...formData, colors: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-[#F8F0DC] border border-[#B78A35]/40 text-[#17130F] text-sm font-sans focus:outline-none focus:border-[#C83A25] focus:ring-1 focus:ring-[#C83A25] transition-colors"
                  />
                </div>

                {/* Vision / Notes */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="celebration-vision"
                    className="block text-xs font-mono tracking-wider uppercase text-[#17130F]"
                  >
                    Your Vision, Traditions & Aesthetic Desires
                  </label>
                  <textarea
                    id="celebration-vision"
                    rows={4}
                    placeholder="Tell us about the atmosphere you wish to evoke, family traditions to honor, native blooms, or specific colors you cherish..."
                    value={formData.vision}
                    onChange={(e) =>
                      setFormData({ ...formData, vision: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-[#F8F0DC] border border-[#B78A35]/40 text-[#17130F] text-sm font-sans focus:outline-none focus:border-[#C83A25] focus:ring-1 focus:ring-[#C83A25] transition-colors resize-y"
                  />
                </div>

                {/* Submit Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 px-8 bg-[#C83A25] hover:bg-[#A91F32] disabled:opacity-60 text-[#FFF8E8] font-serif text-sm tracking-[0.16em] uppercase transition-all shadow-editorial flex items-center justify-center gap-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#17130F] hover:shadow-editorial-vermilion"
                  >
                    {loading ? (
                      <span>TRANSMITTING DISPATCH...</span>
                    ) : (
                      <>
                        <span>TRANSMIT CELEBRATION DISPATCH</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                  {submitError && (
                    <p role="alert" className="text-center text-sm text-[#A91F32] mt-3">
                      {submitError}
                    </p>
                  )}
                  <p className="text-center text-[10px] font-mono tracking-wider uppercase text-[#17130F]/60 mt-2.5">
                    Your details are sent to our enquiry system so we can respond to your request.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Organic Painterly Transition from Terracotta into Midnight Night */}
      <div className="mt-0">
        <SectionColorBoundary variant="terracotta-to-night" />
      </div>
    </section>
  );
};