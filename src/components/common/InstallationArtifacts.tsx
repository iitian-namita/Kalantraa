import React from 'react';

/**
 * InstallationArtifacts:
 * Physical, spatial art-studio installation elements that populate Kalaantara.
 * These give the user the tactile sensation of walking through an actual Indian
 * art atelier with suspended specimen cards, raw silk swatches, resting brushes,
 * wooden palettes, and archival studio ephemera.
 */

// 1. Hanging Deckle-Edged Specimen Card on Jute/Moli Thread
export interface HangingSpecimenCardProps {
  number?: string;
  title: string;
  subtitle?: string;
  themeColor?: 'kumkum' | 'rani' | 'haldi' | 'mehendi' | 'indigo' | 'terracotta';
  threadLength?: number; // height in px of the suspended thread
  threadColor?: 'brass' | 'moli-red' | 'raw-jute' | 'indigo-thread';
  artVariant?: 'lotus' | 'jharokha' | 'paisley' | 'alpana';
  className?: string;
  rotation?: string;
}

export const HangingSpecimenCard: React.FC<HangingSpecimenCardProps> = ({
  number = 'SPECIMEN 07',
  title,
  subtitle = 'Jaipur Guild Archive',
  themeColor = 'kumkum',
  threadLength = 72,
  threadColor = 'brass',
  artVariant = 'lotus',
  className = '',
  rotation = 'rotate-[-2deg]',
}) => {
  const colorMap = {
    kumkum: { accent: '#C83A25', bg: '#FFF8E8', border: '#B78A35' },
    rani: { accent: '#C83E70', bg: '#FCEDF3', border: '#E54F88' },
    haldi: { accent: '#D89B21', bg: '#FEF7DD', border: '#FFAA00' },
    mehendi: { accent: '#65752F', bg: '#F0F5E9', border: '#315C42' },
    indigo: { accent: '#F5B700', bg: '#1A243B', border: '#B78A35' },
    terracotta: { accent: '#A84A32', bg: '#F8ECE6', border: '#A84A32' },
  };

  const threadStyles = {
    brass: 'border-[#B78A35]/70 bg-[#B78A35]/30',
    'moli-red': 'border-[#D92534]/80 bg-[#FFAA00]/40',
    'raw-jute': 'border-[#7C5A37]/70 bg-[#7C5A37]/30',
    'indigo-thread': 'border-[#3158A6]/80 bg-[#3158A6]/40',
  };

  const cfg = colorMap[themeColor];
  const isDark = themeColor === 'indigo';

  return (
    <div
      className={`inline-flex flex-col items-center select-none pointer-events-auto transform-gpu origin-top animate-sway-gentle hover:pause-animation ${className}`}
      style={{ willChange: 'transform' }}
    >
      {/* Suspended hanging thread */}
      <div
        className={`w-[1px] border-l ${threadStyles[threadColor]} relative`}
        style={{ height: `${threadLength}px` }}
      >
        {/* Tiny top anchor nail / pin */}
        <div className="absolute -top-1 -left-[3.5px] w-2 h-2 rounded-full bg-[#B78A35] shadow-xs" />
        {/* Tiny knot in the thread */}
        <div className="absolute top-1/2 -left-[2.5px] w-1.5 h-1.5 rounded-full bg-[#17130F]/40" />
      </div>

      {/* Brass grommet / eyelet loop */}
      <div className="-mt-1 relative z-10">
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
          <circle cx="6" cy="6" r="5" fill="#B78A35" stroke="#40261B" strokeWidth="0.8" />
          <circle cx="6" cy="6" r="2.2" fill={cfg.bg} />
        </svg>
      </div>

      {/* Physical Card Body */}
      <div
        className={`-mt-1.5 p-3 w-40 sm:w-44 shadow-installation border ${rotation} transition-transform duration-300 hover:rotate-0 hover:scale-105 deckle-edge`}
        style={{
          backgroundColor: cfg.bg,
          borderColor: `${cfg.border}66`,
          color: isDark ? '#FFF8E8' : '#17130F',
        }}
      >
        <div className="flex items-center justify-between pb-1.5 border-b border-[#B78A35]/25">
          <span className="font-mono text-[9px] uppercase tracking-widest opacity-70">
            {number}
          </span>
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{ backgroundColor: cfg.accent }}
          />
        </div>

        {/* Miniature Illustration Centerpiece */}
        <div className="py-2 flex justify-center">
          {artVariant === 'lotus' && (
            <svg width="40" height="28" viewBox="0 0 48 32" fill="none">
              <path
                d="M24 4 C22 12 18 20 12 24 C18 24 22 18 24 28 C26 18 30 24 36 24 C30 20 26 12 24 4 Z"
                fill={cfg.accent}
                fillOpacity="0.2"
                stroke={cfg.accent}
                strokeWidth="1.2"
              />
              <path
                d="M24 10 C23 16 20 22 16 25 C20 25 23 20 24 28"
                stroke={cfg.accent}
                strokeWidth="0.8"
              />
              <path
                d="M24 10 C25 16 28 22 32 25 C28 25 25 20 24 28"
                stroke={cfg.accent}
                strokeWidth="0.8"
              />
            </svg>
          )}

          {artVariant === 'jharokha' && (
            <svg width="34" height="34" viewBox="0 0 36 36" fill="none">
              <path
                d="M18 4 C13 8 7 14 7 22 L7 32 L29 32 L29 22 C29 14 23 8 18 4 Z"
                fill={cfg.accent}
                fillOpacity="0.15"
                stroke={cfg.accent}
                strokeWidth="1"
              />
              <circle cx="18" cy="18" r="4" stroke={cfg.accent} strokeWidth="0.8" />
              <line x1="18" y1="14" x2="18" y2="22" stroke={cfg.accent} strokeWidth="0.6" />
              <line x1="14" y1="18" x2="22" y2="18" stroke={cfg.accent} strokeWidth="0.6" />
            </svg>
          )}

          {artVariant === 'paisley' && (
            <svg width="36" height="30" viewBox="0 0 36 30" fill="none">
              <path
                d="M18 4 C26 4 30 11 30 18 C30 24 24 28 17 28 C10 28 6 23 6 17 C6 9 12 9 16 6 C17 5 17 4 18 4 Z"
                fill={cfg.accent}
                fillOpacity="0.2"
                stroke={cfg.accent}
                strokeWidth="1.1"
              />
              <circle cx="17" cy="18" r="3.5" stroke={cfg.accent} strokeWidth="0.8" />
            </svg>
          )}

          {artVariant === 'alpana' && (
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
              <circle cx="18" cy="18" r="14" stroke={cfg.accent} strokeWidth="0.8" strokeDasharray="2 2" />
              <circle cx="18" cy="18" r="8" fill={cfg.accent} fillOpacity="0.15" stroke={cfg.accent} strokeWidth="1" />
              <circle cx="18" cy="18" r="3" fill={cfg.accent} />
            </svg>
          )}
        </div>

        <div className="text-center pt-1">
          <p className="font-serif text-xs font-semibold leading-tight line-clamp-1">
            {title}
          </p>
          <p className="font-hand text-[10px] opacity-75 mt-0.5 text-[#B78A35]">
            {subtitle}
          </p>
        </div>
      </div>
    </div>
  );
};

// 2. Raw Silk & Brocade Textile Swatch with Brass Safety Pin
export interface RawSilkSwatchPinProps {
  swatchName: string;
  fabricType: string;
  dyeHue: string; // hex
  pattern: 'bandhani' | 'zari-stripe' | 'ikat' | 'plain';
  className?: string;
  rotation?: string;
}

export const RawSilkSwatchPin: React.FC<RawSilkSwatchPinProps> = ({
  swatchName,
  fabricType,
  dyeHue,
  pattern,
  className = '',
  rotation = 'rotate-[3deg]',
}) => {
  return (
    <div
      className={`relative inline-block select-none shadow-installation ${rotation} hover:rotate-0 transition-transform duration-300 ${className}`}
    >
      {/* Brass Safety Pin at Top */}
      <div className="absolute -top-3 left-3 z-20 pointer-events-none drop-shadow-xs">
        <svg width="28" height="14" viewBox="0 0 28 14" fill="none">
          <path
            d="M2 10 C2 4, 8 2, 22 2 L25 4 L22 6 L8 6 C5 6, 4 8, 4 10 C4 12, 6 12, 8 12 L24 12"
            stroke="#B78A35"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <circle cx="24" cy="4" r="2.5" fill="#40261B" stroke="#B78A35" strokeWidth="0.8" />
        </svg>
      </div>

      {/* Fabric Swatch Body */}
      <div
        className="w-32 sm:w-36 h-28 relative p-2.5 overflow-hidden border border-black/10"
        style={{ backgroundColor: dyeHue }}
      >
        {/* Textile Weave Pattern Overlay */}
        {pattern === 'bandhani' && (
          <div className="absolute inset-0 opacity-40 mix-blend-screen pointer-events-none">
            <svg width="100%" height="100%">
              <pattern id="bandhani-dots" width="14" height="14" patternUnits="userSpaceOnUse">
                <circle cx="7" cy="7" r="2.2" fill="#FFF8E8" />
                <circle cx="7" cy="7" r="4" stroke="#FFF8E8" strokeWidth="0.7" strokeDasharray="1 1.5" />
              </pattern>
              <rect width="100%" height="100%" fill="url(#bandhani-dots)" />
            </svg>
          </div>
        )}

        {pattern === 'zari-stripe' && (
          <div className="absolute inset-0 opacity-45 mix-blend-overlay pointer-events-none">
            <svg width="100%" height="100%">
              <pattern id="zari-lines" width="10" height="10" patternUnits="userSpaceOnUse">
                <line x1="0" y1="0" x2="10" y2="10" stroke="#FFE79A" strokeWidth="1.2" />
              </pattern>
              <rect width="100%" height="100%" fill="url(#zari-lines)" />
            </svg>
          </div>
        )}

        {pattern === 'ikat' && (
          <div className="absolute inset-0 opacity-30 mix-blend-soft-light pointer-events-none">
            <svg width="100%" height="100%">
              <pattern id="ikat-weave" width="18" height="18" patternUnits="userSpaceOnUse">
                <path d="M0 9 L9 0 L18 9 L9 18 Z" fill="none" stroke="#FFF" strokeWidth="1.5" />
              </pattern>
              <rect width="100%" height="100%" fill="url(#ikat-weave)" />
            </svg>
          </div>
        )}

        {/* Frayed bottom threads simulation */}
        <div className="absolute -bottom-1 left-0 right-0 h-2 bg-gradient-to-b from-transparent to-black/20 pointer-events-none" />

        {/* Attached Studio Swatch Tag */}
        <div className="absolute bottom-2 left-2 right-2 bg-[#FFF8E8]/95 backdrop-blur-xs px-2 py-1 border border-[#B78A35]/30 shadow-xs">
          <p className="font-mono text-[8px] uppercase tracking-wider text-[#17130F]/70 font-semibold truncate">
            {fabricType}
          </p>
          <p className="font-serif text-[10px] text-[#17130F] font-bold truncate">
            {swatchName}
          </p>
        </div>
      </div>
    </div>
  );
};

// 3. Artist Wooden Pigment Palette with Wet Oil/Lac Daubs
export interface ArtistPaintPaletteProps {
  className?: string;
  rotation?: string;
}

export const ArtistPaintPalette: React.FC<ArtistPaintPaletteProps> = ({
  className = '',
  rotation = 'rotate-[6deg]',
}) => {
  return (
    <div
      className={`relative inline-block select-none shadow-installation-deep ${rotation} hover:rotate-2 transition-transform duration-300 ${className}`}
    >
      <svg width="150" height="100" viewBox="0 0 150 100" fill="none" className="drop-shadow-md">
        {/* Wooden Kidney Palette Body */}
        <path
          d="M135 48 C145 75 115 95 75 95 C35 95 8 80 8 48 C8 20 40 8 80 8 C115 8 128 30 135 48 Z"
          fill="#D6A46A"
          stroke="#8B5A2B"
          strokeWidth="1.5"
        />
        {/* Woodgrain subtle path */}
        <path
          d="M20 50 C40 25 90 20 120 45"
          stroke="#B5814C"
          strokeWidth="1"
          strokeDasharray="2 3"
          opacity="0.4"
        />

        {/* Thumb Hole */}
        <circle cx="120" cy="55" r="10" fill="#FFF8E8" stroke="#8B5A2B" strokeWidth="1.2" />

        {/* Wet Paint Daub 1: Haldi / Turmeric Yellow */}
        <ellipse cx="32" cy="38" rx="8" ry="6" fill="#F5B700" />
        <ellipse cx="30" cy="36" rx="4" ry="2.5" fill="#FFE066" opacity="0.8" />

        {/* Wet Paint Daub 2: Sindoor / Vermilion */}
        <ellipse cx="54" cy="24" rx="9" ry="7" fill="#C83A25" />
        <ellipse cx="52" cy="22" rx="4.5" ry="3" fill="#FF6B52" opacity="0.75" />

        {/* Wet Paint Daub 3: Gulabi / Rani Pink */}
        <ellipse cx="80" cy="22" rx="8.5" ry="6.5" fill="#E54F88" />
        <ellipse cx="78" cy="20" rx="4" ry="2.5" fill="#FF8CB8" opacity="0.8" />

        {/* Wet Paint Daub 4: Mehendi Olive */}
        <ellipse cx="104" cy="30" rx="7.5" ry="6" fill="#65752F" />
        <ellipse cx="102" cy="28" rx="3.5" ry="2" fill="#9FB54E" opacity="0.7" />

        {/* Wet Paint Daub 5: Royal Indigo */}
        <ellipse cx="45" cy="62" rx="8" ry="6.5" fill="#1E2B4D" />
        <ellipse cx="43" cy="60" rx="3.5" ry="2" fill="#4B68A6" opacity="0.75" />

        {/* Wet Paint Daub 6: Bell Metal Gold / Brass */}
        <ellipse cx="74" cy="70" rx="8.5" ry="6" fill="#E5A72C" />
        <ellipse cx="72" cy="68" rx="4" ry="2" fill="#FFE599" opacity="0.9" />

        {/* Resting Wooden Paintbrush */}
        <g transform="rotate(-32 60 70)">
          {/* Wooden handle */}
          <path d="M-10 68 L110 68 L108 72 L-10 72 Z" fill="#8B4513" stroke="#4A2508" strokeWidth="0.6" />
          {/* Metal ferrule */}
          <rect x="90" y="67" width="12" height="6" fill="#C0C0C0" stroke="#707070" strokeWidth="0.5" />
          {/* Bristles with Alta Red tip */}
          <path d="M102 67 C108 67 114 69 116 70 C114 71 108 73 102 73 Z" fill="#D92534" />
        </g>
      </svg>
      <div className="text-center -mt-2">
        <span className="font-mono text-[8px] tracking-widest uppercase text-[#8B5A2B] bg-[#FFF8E8]/90 px-1.5 py-0.5 border border-[#B78A35]/30">
          Studio Pigment Set
        </span>
      </div>
    </div>
  );
};

// 4. Dangling Bamboo Kalam / Calligraphy Brush on Jute Thread
export interface DanglingKalamProps {
  threadLength?: number;
  className?: string;
}

export const DanglingKalam: React.FC<DanglingKalamProps> = ({
  threadLength = 60,
  className = '',
}) => {
  return (
    <div
      className={`inline-flex flex-col items-center select-none pointer-events-auto transform-gpu origin-top animate-sway-subtle hover:pause-animation ${className}`}
    >
      {/* Jute string */}
      <div
        className="w-[1px] border-l border-[#8B5A2B]/60 relative"
        style={{ height: `${threadLength}px` }}
      >
        <div className="absolute -top-1 -left-[3px] w-1.5 h-1.5 rounded-full bg-[#B78A35]" />
      </div>

      {/* Tied string knot around brush head */}
      <div className="-mt-0.5 w-3 h-2 border-t-2 border-b-2 border-[#8B5A2B] bg-[#E8C28A] relative z-10" />

      {/* Bamboo Kalam pen silhouette */}
      <svg width="22" height="110" viewBox="0 0 22 110" fill="none" className="drop-shadow-md -mt-1">
        {/* Bamboo shaft with natural segment ridges */}
        <path
          d="M8 0 L14 0 L13 85 L9 85 Z"
          fill="#CCA066"
          stroke="#7A4E1D"
          strokeWidth="0.8"
        />
        <line x1="8" y1="28" x2="14" y2="28" stroke="#5C3B16" strokeWidth="1" />
        <line x1="8.5" y1="58" x2="13.5" y2="58" stroke="#5C3B16" strokeWidth="1" />

        {/* Hand-carved angled reed nib */}
        <path
          d="M9 85 L13 85 L12 106 L10 108 L9 106 Z"
          fill="#40261B"
        />
        {/* Wet Indigo ink dip on the nib */}
        <path
          d="M9.5 98 L12.5 98 L11.5 107 L10.5 107 Z"
          fill="#1E2B4D"
        />
      </svg>
      <span className="font-mono text-[7px] tracking-widest text-[#7A4E1D] mt-1 uppercase opacity-75">
        Kalam No. 02
      </span>
    </div>
  );
};

// 5. Taped Physical Studio Note Scrap
export interface StudioNoteScrapProps {
  noteText: string;
  author?: string;
  tapeColor?: 'yellow' | 'pink' | 'kraft';
  paperBg?: string;
  className?: string;
  rotation?: string;
}

export const StudioNoteScrap: React.FC<StudioNoteScrapProps> = ({
  noteText,
  author = 'Studio Journal',
  tapeColor = 'yellow',
  paperBg = '#FFF8E8',
  className = '',
  rotation = 'rotate-[-3deg]',
}) => {
  const tapeStyles = {
    yellow: 'bg-[#F5B700]/70 border-b border-[#D89B21]/50',
    pink: 'bg-[#E54F88]/60 border-b border-[#C83E70]/50',
    kraft: 'bg-[#C2A379]/80 border-b border-[#8C6D45]/50',
  };

  return (
    <div
      className={`relative inline-block select-none shadow-installation ${rotation} hover:rotate-0 transition-transform duration-300 ${className}`}
    >
      {/* Top washi tape strip holding paper */}
      <div
        className={`absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-5 z-20 shadow-2xs ${tapeStyles[tapeColor]}`}
        style={{
          clipPath: 'polygon(0% 10%, 4% 0%, 96% 0%, 100% 12%, 98% 90%, 94% 100%, 6% 100%, 0% 88%)',
        }}
      />

      {/* Note paper body */}
      <div
        className="w-40 sm:w-48 p-3.5 border border-[#B78A35]/30 deckle-edge text-[#17130F]"
        style={{ backgroundColor: paperBg }}
      >
        <p className="font-hand text-xs sm:text-sm leading-relaxed text-[#17130F]/90">
          "{noteText}"
        </p>
        <div className="mt-2 pt-1 border-t border-[#B78A35]/20 flex items-center justify-between">
          <span className="font-mono text-[8px] uppercase tracking-widest text-[#B78A35]">
            {author}
          </span>
          <span className="text-[10px] text-[#C83A25]">✦</span>
        </div>
      </div>
    </div>
  );
};

// 6. Suspended Gilded Jharokha Arch Miniature (for Hampers / Indigo gallery)
export interface SuspendedJharokhaMiniatureProps {
  className?: string;
  threadLength?: number;
}

export const SuspendedJharokhaMiniature: React.FC<SuspendedJharokhaMiniatureProps> = ({
  className = '',
  threadLength = 80,
}) => {
  return (
    <div
      className={`inline-flex flex-col items-center select-none pointer-events-auto transform-gpu origin-top animate-sway-subtle hover:pause-animation ${className}`}
    >
      {/* Gold metallic thread */}
      <div
        className="w-[1px] border-l border-[#FFAA00]/80 relative"
        style={{ height: `${threadLength}px` }}
      >
        <div className="absolute -top-1 -left-[3px] w-2 h-2 rounded-full bg-[#FFAA00] shadow-xs" />
      </div>

      {/* Gilded Arch Frame */}
      <div className="-mt-1 p-2 bg-[#1A243B] border-2 border-[#B78A35] shadow-installation-deep rotate-[2deg] hover:rotate-0 transition-transform">
        <svg width="44" height="60" viewBox="0 0 44 60" fill="none">
          {/* Intricate Mughal Arch Silhouette */}
          <path
            d="M4 56 L4 24 C4 14 12 6 22 2 C32 6 40 14 40 24 L40 56 Z"
            fill="#121A2C"
            stroke="#B78A35"
            strokeWidth="1.2"
          />
          <path
            d="M8 56 L8 26 C8 18 14 11 22 8 C30 11 36 18 36 26 L36 56 Z"
            stroke="#FFAA00"
            strokeWidth="0.8"
            strokeDasharray="1.5 1.5"
          />
          {/* Gold Leaf Sun in Arch */}
          <circle cx="22" cy="24" r="5" fill="#F5B700" />
          <circle cx="22" cy="24" r="7" stroke="#FFAA00" strokeWidth="0.6" />
          {/* Lower lattice jali pattern */}
          <line x1="12" y1="42" x2="32" y2="42" stroke="#B78A35" strokeWidth="0.8" />
          <line x1="12" y1="48" x2="32" y2="48" stroke="#B78A35" strokeWidth="0.8" />
        </svg>
        <span className="block text-center font-mono text-[7px] text-[#FFAA00] mt-1 tracking-widest uppercase">
          Jharokha 01
        </span>
      </div>
    </div>
  );
};

// 7. Auspicious Brass Ghungroo / Bell Ribbon
export interface AuspiciousBellRibbonProps {
  className?: string;
  ribbonLength?: number;
}

export const AuspiciousBellRibbon: React.FC<AuspiciousBellRibbonProps> = ({
  className = '',
  ribbonLength = 55,
}) => {
  return (
    <div
      className={`inline-flex flex-col items-center select-none pointer-events-auto transform-gpu origin-top animate-sway-gentle hover:pause-animation ${className}`}
    >
      {/* Sacred Kalava / Moli Red & Yellow Thread */}
      <div
        className="w-[2px] bg-gradient-to-b from-[#C83A25] via-[#E5A72C] to-[#C83A25] relative"
        style={{ height: `${ribbonLength}px` }}
      >
        <div className="absolute -top-1 -left-[3px] w-2 h-2 rounded-full bg-[#B78A35]" />
      </div>

      {/* Brass Ghungroo Bell */}
      <svg width="22" height="26" viewBox="0 0 22 26" fill="none" className="drop-shadow-md -mt-0.5">
        <path
          d="M11 2 C6 2 4 8 4 14 C4 20 2 22 1 23 L21 23 C20 22 18 20 18 14 C18 8 16 2 11 2 Z"
          fill="#D4AF37"
          stroke="#7A5210"
          strokeWidth="1"
        />
        <circle cx="11" cy="24" r="2.5" fill="#40261B" />
        {/* Ring on top */}
        <circle cx="11" cy="3" r="2" stroke="#7A5210" strokeWidth="1" />
      </svg>
      <span className="font-mono text-[7px] text-[#A84A32] uppercase tracking-widest mt-0.5">
        Auspicious Entry
      </span>
    </div>
  );
};
