import React, { useEffect, useState } from 'react';
import { DESI_PALETTE, HandDrawnStar } from './PaintLanguage';

export interface SalonRoom {
  id: string;
  number: string;
  name: string;
  colorName: string;
  hex: string;
  bgHex: string;
  mood: string;
  targetId: string;
}

export const SALON_ROOMS: SalonRoom[] = [
  {
    id: 'salon-ivory',
    number: '01',
    name: 'Ivory & Kumkum',
    colorName: 'Handmade Paper',
    hex: '#C83A25',
    bgHex: '#FFF8E8',
    mood: 'Archival Beginning',
    targetId: 'hero',
  },
  {
    id: 'salon-rani',
    number: '02',
    name: 'Rani Gulabi',
    colorName: 'Royal Textile',
    hex: '#D81B60',
    bgHex: '#FCEDF3',
    mood: 'Celebration & Joy',
    targetId: 'story',
  },
  {
    id: 'salon-haldi',
    number: '03',
    name: 'Haldi & Saffron',
    colorName: 'Sunlit Turmeric',
    hex: '#E5A72C',
    bgHex: '#FEF7DD',
    mood: 'Warmth & Ritual',
    targetId: 'experiences',
  },
  {
    id: 'salon-mehendi',
    number: '04',
    name: 'Mehendi & Botanical',
    colorName: 'Living Foliage',
    hex: '#65752F',
    bgHex: '#F0F5E9',
    mood: 'Herbal Craft',
    targetId: 'services',
  },
  {
    id: 'salon-indigo',
    number: '05',
    name: 'Royal Neel & Indigo',
    colorName: 'Midnight Gallery',
    hex: '#243A67',
    bgHex: '#141C30',
    mood: 'Textiles & Nocturne',
    targetId: 'hampers',
  },
  {
    id: 'salon-terracotta',
    number: '06',
    name: 'Terracotta & Marigold',
    colorName: 'Earthen Hearth',
    hex: '#A84A32',
    bgHex: '#F8ECE6',
    mood: 'Clay & Sacred Fire',
    targetId: 'founders',
  },
];

export const SalonRoomTracker: React.FC = () => {
  const [activeSalonIndex, setActiveSalonIndex] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight * 0.45;
      
      for (let i = SALON_ROOMS.length - 1; i >= 0; i--) {
        const el = document.getElementById(SALON_ROOMS[i].targetId);
        if (el) {
          const top = el.offsetTop;
          if (scrollPosition >= top) {
            setActiveSalonIndex(i);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const currentRoom = SALON_ROOMS[activeSalonIndex];

  const scrollToRoom = (targetId: string) => {
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <aside
      aria-label="Atelier Salon Room Navigator"
      className="fixed bottom-6 right-4 sm:right-6 z-40 select-none print:hidden"
    >
      <div
        className="bg-[#FFF8E8]/95 backdrop-blur-md border border-[#B78A35]/50 shadow-editorial transition-all duration-300"
        style={{
          borderLeft: `4px solid ${currentRoom.hex}`,
        }}
      >
        {/* Compact summary bar */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="px-3.5 py-2.5 flex items-center gap-3 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C83A25]"
          title="Explore Atelier Colour Worlds"
          aria-expanded={isExpanded}
        >
          <div className="relative">
            <span
              className="w-3 h-3 rounded-full inline-block shadow-xs transition-colors duration-300 animate-pulse"
              style={{ backgroundColor: currentRoom.hex }}
            />
          </div>

          <div className="flex flex-col">
            <div className="flex items-center gap-1.5 text-[9px] font-mono tracking-widest uppercase text-[#B78A35]">
              <span>SALON {currentRoom.number}</span>
              <span>·</span>
              <span className="text-[#17130F]/60">{currentRoom.colorName}</span>
            </div>
            <span className="font-serif text-xs font-semibold text-[#17130F] tracking-wide">
              {currentRoom.name}
            </span>
          </div>

          <div className="pl-1 text-[#B78A35] text-xs">
            {isExpanded ? '−' : '+'}
          </div>
        </button>

        {/* Expanded Salon Room Tour Drawer */}
        {isExpanded && (
          <div className="p-3.5 border-t border-[#B78A35]/25 bg-[#F8F0DC]/95 space-y-2 animate-in fade-in duration-200 min-w-[240px]">
            <div className="flex items-center justify-between text-[9px] font-mono tracking-wider uppercase text-[#A84A32] pb-1 border-b border-[#B78A35]/20">
              <span>ATELIER COLOUR JOURNEY</span>
              <HandDrawnStar color="kesar" size={10} />
            </div>

            <div className="space-y-1">
              {SALON_ROOMS.map((room, idx) => {
                const isSelected = idx === activeSalonIndex;
                return (
                  <button
                    key={room.id}
                    onClick={() => {
                      scrollToRoom(room.targetId);
                      setIsExpanded(false);
                    }}
                    className={`w-full px-2.5 py-1.5 text-left flex items-center justify-between gap-2 text-xs transition-colors cursor-pointer border ${
                      isSelected
                        ? 'bg-[#17130F] text-[#FFF8E8] border-[#17130F]'
                        : 'bg-[#FFF8E8]/70 hover:bg-[#FFF8E8] border-transparent text-[#17130F]'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className="w-2 h-2 rounded-full inline-block shrink-0"
                        style={{ backgroundColor: room.hex }}
                      />
                      <span className="font-serif tracking-wide">{room.name}</span>
                    </div>
                    <span className="font-mono text-[9px] opacity-70">
                      {room.number}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};
