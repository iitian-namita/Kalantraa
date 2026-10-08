import React, { useState } from 'react';
import { useAtelier } from '../../AtelierContext';
import { CheckoutModal } from '../common/CheckoutModal';
import { MughalFloralMotif, WaxSeal, HandwrittenNote } from '../common/DecorativeMotifs';
import {
  BrushStrokeHeading,
  BrushUnderline,
  HandDrawnCircle,
  PainterTape,
  PaintSplatter,
  PaintBlob,
  PigmentSwatchTag,
  StudioRegistrationCross,
  HandDrawnStar,
} from '../common/PaintLanguage';
import { SectionColorBoundary } from '../common/SectionColorBoundary';
import { SuspendedJharokhaMiniature } from '../common/InstallationArtifacts';
import { X, Check, Package, Gift, Tag } from 'lucide-react';

interface HampersSectionProps {
  onOpenInquiry: (hamperName?: string) => void;
}

export const HampersSection: React.FC<HampersSectionProps> = ({
  onOpenInquiry,
}) => {
  const { products } = useAtelier();
  const [selectedHamper, setSelectedHamper] = useState<any | null>(null);
  
  // Checkout Modal States
  const [selectedProduct, setSelectedProduct] = useState<any | null>(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  const hamperArtAccents = [
    { tape: 'washi-yellow' as const, color: 'kesar' as const, pigment: 'BELL METAL & KESAR' },
    { tape: 'washi-pink' as const, color: 'gulabi' as const, pigment: 'RAW CHANDERI & LAC' },
    { tape: 'washi-teal' as const, color: 'peacock' as const, pigment: 'SHEESHAM & INDIGO' },
  ];

  return (
    <section
      id="hampers"
      className="pt-0 pb-16 world-indigo border-b border-[#B78A35]/30 relative overflow-hidden text-[#FFF8E8]"
    >
      {/* Installation Art: Suspended Gilded Jharokha Miniature */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 z-20 pointer-events-auto hidden lg:block">
        <SuspendedJharokhaMiniature threadLength={50} />
      </div>

      <PaintBlob color="indigo" className="w-96 h-96 absolute top-12 -left-16 -z-10 opacity-40" opacity={0.4} />
      <PaintSplatter color="haldi" className="absolute bottom-28 right-8 hidden lg:block opacity-75" scale={1.2} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative pt-4">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#B78A35]/30">
          <div>
            <div className="flex items-center gap-3">
              <HandDrawnCircle color="kesar" badgeSize="w-8 h-8">
                <span className="text-xs text-[#F5B700]">04</span>
              </HandDrawnCircle>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#F5B700] font-semibold">
                HEIRLOOM TROUSSEAU · ROYAL NEEL
              </span>
              <HandDrawnStar color="kesar" size={14} />
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl font-medium text-[#FFF8E8] mt-2 balance-text relative">
              Artisan{' '}
              <span className="relative inline-block">
                <span className="absolute -inset-x-2 bottom-1 h-7 -z-10">
                  <BrushStrokeHeading color="kesar" variant="broad" opacity={0.35} />
                </span>
                <span>Gift Caskets</span>
              </span>
            </h2>
            <p className="font-serif italic text-base sm:text-lg text-[#F5B700] mt-1">
              “Gifts that look like they were made by someone who actually knows you.”
            </p>
          </div>

          <p className="max-w-md text-xs sm:text-sm font-sans text-[#FFF8E8]/75 leading-relaxed">
            Encased in hand-hammered brass, antique Chanderi weaves, and aged Sheesham wood, our gift suites are cherished long after the wedding season concludes.
          </p>
        </div>

        {/* Live Products Grid from Admin Panel */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((hamper: any, idx: number) => {
            const accent = hamperArtAccents[idx % hamperArtAccents.length];

            return (
              <div
                key={hamper.id}
                className={`group relative border shadow-editorial transition-all duration-300 flex flex-col justify-between overflow-hidden chatpata-hover ${
                  hamper.isAvailable ? 'bg-[#FFF8E8] border-[#B78A35]/50' : 'bg-stone-200 border-stone-400 opacity-80'
                }`}
              >
                {/* Painter's tape on corner */}
                <PainterTape
                  color={accent.tape}
                  rotation={idx % 2 === 0 ? 'rotate-[-4deg]' : 'rotate-[3deg]'}
                  className="w-16 h-5 absolute -top-2 right-8 z-20"
                />

                {/* Top Bar with Price Tag & Edition */}
                <div className="p-4 border-b border-[#B78A35]/20 flex items-center justify-between bg-[#F8F0DC]/70">
                  <div className="flex items-center gap-2">
                    <HandDrawnCircle color={accent.color} badgeSize="w-6 h-6">
                      <span className="text-[10px] text-[#17130F]">{idx + 1}</span>
                    </HandDrawnCircle>
                    <span className="text-[10px] font-mono tracking-widest uppercase text-[#B78A35]">
                      {hamper.edition || 'Atelier Edition'}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    {Number(hamper.discount) > 0 && (
                      <span className="text-[10px] font-mono bg-red-600 text-white px-1.5 py-0.5 rounded font-bold">
                        {hamper.discount}% OFF
                      </span>
                    )}
                    <span className="font-serif font-bold text-base text-[#17130F]">
                      {hamper.price}
                    </span>
                  </div>
                </div>

                {/* Tactile Product Image */}
                <div className="relative p-4 pb-0">
                  <div className="relative overflow-hidden aspect-[4/3] bg-[#17130F] border border-[#B78A35]/30">
                    <img
                      src={hamper.image}
                      alt={hamper.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#17130F]/80 via-transparent to-transparent pointer-events-none" />

                    {!hamper.isAvailable && (
                      <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                        <span className="px-4 py-2 bg-red-700 text-white font-mono text-xs uppercase tracking-widest font-bold">
                          Currently Unavailable
                        </span>
                      </div>
                    )}

                    <div className="absolute top-3 right-3 transition-transform duration-300 group-hover:scale-110">
                      <WaxSeal label="क" className="w-9 h-9" />
                    </div>

                    <div className="absolute bottom-2 left-3 text-[#FFF8E8] text-[10px] font-mono tracking-wider uppercase">
                      {hamper.materials || hamper.colors}
                    </div>
                  </div>
                </div>

                {/* Description & Contents Snippet */}
                <div className="p-6 space-y-4 flex-1 flex flex-col justify-between text-[#17130F]">
                  <div>
                    <h3 className="font-serif text-2xl font-medium group-hover:text-[#C83A25] transition-colors">
                      {hamper.name}
                    </h3>

                    <p className="mt-2 text-xs sm:text-sm text-[#17130F]/80 font-sans leading-relaxed">
                      {hamper.description || "Crafted with temple brass, heirloom textiles, and exquisite artisanal details."}
                    </p>

                    {hamper.contents && hamper.contents.length > 0 && (
                      <div className="mt-4 pt-3 border-t border-[#B78A35]/20 space-y-1.5">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-mono uppercase tracking-widest text-[#A84A32] block">
                            KEY INCLUSIONS
                          </span>
                        </div>
                        <ul className="text-xs text-[#17130F]/75 space-y-1 font-sans">
                          {hamper.contents.slice(0, 3).map((item: string, itemIdx: number) => (
                            <li key={itemIdx} className="flex items-start gap-1.5 truncate">
                              <span className="text-[#C83A25]">·</span>
                              <span className="truncate">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  {/* Card Action Buttons */}
                  <div className="pt-4 border-t border-[#B78A35]/30 flex items-center gap-2">
                    <button
                      onClick={() => setSelectedHamper(hamper)}
                      className="flex-1 py-2.5 px-3 bg-[#17130F] hover:bg-[#C83A25] text-[#FFF8E8] text-xs font-mono uppercase tracking-wider transition-colors text-center cursor-pointer"
                    >
                      Inspect Casket
                    </button>
                    
                    <button
                      onClick={() => {
                        const numericPrice = parseInt(hamper.price.replace(/[^0-9]/g, '')) || 4500;
                        setSelectedProduct({
                          id: hamper.id,
                          title: hamper.name,
                          price: numericPrice,
                          image: hamper.image,
                          colors: [hamper.colors || 'Kesar Gold']
                        });
                        setIsCheckoutOpen(true);
                      }}
                      disabled={!hamper.isAvailable}
                      className={`py-2.5 px-3 text-xs font-mono uppercase tracking-wider transition-colors flex items-center gap-1 ${
                        hamper.isAvailable 
                          ? 'bg-[#FFF8E8] hover:bg-[#F8F0DC] border border-[#17130F] text-[#17130F] cursor-pointer' 
                          : 'bg-stone-300 text-stone-500 cursor-not-allowed border border-stone-400'
                      }`}
                      title="Order Now"
                    >
                      <Gift className="w-3.5 h-3.5" /> Order
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center relative">
          <HandwrittenNote
            text="“Each casket is numbered and signed with a hand-calligraphed parchment scroll.”"
            author="Master Artisan Guild, Jaipur"
            rotation="rotate-[-1deg]"
            className="chatpata-hover inline-block"
          />
        </div>
      </div>

      {/* Inspect Hamper Modal Detail Drawer */}
      {selectedHamper && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="relative w-full max-w-2xl bg-[#FFF8E8] border-2 border-[#B78A35] shadow-editorial p-6 sm:p-8 max-h-[90vh] overflow-y-auto text-[#17130F]">
            <PainterTape color="washi-yellow" rotation="rotate-[-3deg]" className="w-20 h-5 absolute -top-2 left-6 z-20" />
            <StudioRegistrationCross color="#B78A35" className="absolute bottom-4 right-4 opacity-50" />

            <button
              onClick={() => setSelectedHamper(null)}
              className="absolute top-4 right-4 p-2 text-[#17130F] hover:text-[#C83A25] border border-[#B78A35]/40 hover:bg-[#F8F0DC] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 text-xs font-mono tracking-widest uppercase text-[#C83A25]">
              <Package className="w-4 h-4" />
              <span>ARCHIVAL SPECIFICATION SHEET · JAIPUR ATELIER</span>
            </div>

            <h3 className="font-serif text-3xl font-medium mt-2">
              {selectedHamper.name}
            </h3>
            <p className="font-serif italic text-base text-[#A84A32]">
              {selectedHamper.edition || 'Atelier Edition'} · {selectedHamper.price}
            </p>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="overflow-hidden aspect-video border border-[#B78A35]/40 bg-[#17130F]">
                <img
                  src={selectedHamper.image}
                  alt={selectedHamper.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-3 bg-[#F8F0DC] border border-[#B78A35]/30 space-y-2 text-xs font-mono">
                <div>
                  <span className="text-[#B78A35] uppercase block">COLORS & THEME</span>
                  <span className="text-[#17130F] font-sans">{selectedHamper.colors}</span>
                </div>
                <div>
                  <span className="text-[#B78A35] uppercase block">AVAILABILITY</span>
                  <span className="text-[#17130F] font-sans">{selectedHamper.isAvailable ? 'In Stock / Active' : 'Sold Out'}</span>
                </div>
              </div>
            </div>

            <p className="mt-4 text-sm text-[#17130F]/85 font-sans leading-relaxed">
              {selectedHamper.description || "A masterwork of traditional Indian celebratory arts, custom curated for your momentous occasions."}
            </p>

            {selectedHamper.contents && selectedHamper.contents.length > 0 && (
              <div className="mt-6 pt-4 border-t border-[#B78A35]/30 space-y-2">
                <span className="text-xs font-mono uppercase tracking-widest text-[#B78A35] font-semibold block">
                  COMPLETE INCLUSIONS & ARTIFACTS
                </span>
                <ul className="space-y-2">
                  {selectedHamper.contents.map((item: string, idx: number) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-[#17130F]/90 font-sans">
                      <Check className="w-4 h-4 text-[#C83A25] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-8 pt-4 border-t border-[#B78A35]/30 flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => {
                   const numericPrice = parseInt(selectedHamper.price.replace(/[^0-9]/g, '')) || 4500;
                   setSelectedHamper(null);
                   setSelectedProduct({
                     id: selectedHamper.id,
                     title: selectedHamper.name,
                     price: numericPrice,
                     image: selectedHamper.image,
                     colors: [selectedHamper.colors || 'Kesar Gold']
                   });
                   setIsCheckoutOpen(true);
                }}
                className="flex-1 py-3 px-6 bg-[#C83A25] hover:bg-[#A91F32] text-[#FFF8E8] font-serif text-sm tracking-widest uppercase transition-colors shadow-editorial text-center cursor-pointer"
              >
                Commission This Casket Suite
              </button>
              <button
                onClick={() => setSelectedHamper(null)}
                className="py-3 px-6 bg-[#FFF8E8] hover:bg-[#F8F0DC] border border-[#17130F] text-[#17130F] text-xs font-mono uppercase tracking-wider cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        product={selectedProduct}
      />

      <div className="mt-0">
        <SectionColorBoundary variant="indigo-to-terracotta" />
      </div>
    </section>
  );
};