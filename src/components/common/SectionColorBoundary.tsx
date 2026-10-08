import React from 'react';

export type TransitionVariant =
  | 'ivory-to-rani'
  | 'rani-to-haldi'
  | 'haldi-to-mehendi'
  | 'mehendi-to-indigo'
  | 'indigo-to-terracotta'
  | 'terracotta-to-night';

interface SectionColorBoundaryProps {
  variant: TransitionVariant;
  className?: string;
}

/**
 * SectionColorBoundary:
 * Creates organic, painterly color transitions between the distinct Indian
 * colour worlds of Kalaantara, avoiding abrupt hard-edge cuts and simulating
 * wet paint, botanical washes, and dyed textiles meeting.
 */
export const SectionColorBoundary: React.FC<SectionColorBoundaryProps> = ({
  variant,
  className = '',
}) => {
  if (variant === 'ivory-to-rani') {
    return (
      <div className={`relative w-full overflow-hidden select-none pointer-events-none -my-1 z-10 ${className}`} aria-hidden="true">
        <svg
          viewBox="0 0 1440 96"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-16 sm:h-24 block"
          preserveAspectRatio="none"
        >
          {/* Subtle rose/gulabi undertone wash */}
          <path
            d="M0 24 C240 64, 480 8, 720 48 C960 88, 1200 32, 1440 56 L1440 96 L0 96 Z"
            fill="#FBE4EE"
            fillOpacity="0.65"
          />
          {/* Primary organic flowing brush edge */}
          <path
            d="M0 48 C280 88, 520 28, 800 68 C1080 108, 1260 48, 1440 68 L1440 96 L0 96 Z"
            fill="#FCEDF3"
          />
          {/* Floating watercolor flecks */}
          <circle cx="280" cy="55" r="4" fill="#E54F88" fillOpacity="0.4" />
          <circle cx="820" cy="50" r="3" fill="#C83E70" fillOpacity="0.35" />
          <circle cx="1180" cy="45" r="5" fill="#E5A72C" fillOpacity="0.3" />
        </svg>
      </div>
    );
  }

  if (variant === 'rani-to-haldi') {
    return (
      <div className={`relative w-full overflow-hidden select-none pointer-events-none -my-1 z-10 ${className}`} aria-hidden="true">
        <svg
          viewBox="0 0 1440 96"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-16 sm:h-24 block"
          preserveAspectRatio="none"
        >
          {/* Warm saffron under-wash */}
          <path
            d="M0 20 C320 70, 640 10, 960 60 C1200 95, 1360 40, 1440 50 L1440 96 L0 96 Z"
            fill="#FEEAA2"
            fillOpacity="0.6"
          />
          {/* Haldi Yellow flowing wave */}
          <path
            d="M0 44 C260 16, 560 76, 880 36 C1160 84, 1320 32, 1440 58 L1440 96 L0 96 Z"
            fill="#FEF7DD"
          />
          {/* Marigold and Sindoor pigment specks */}
          <circle cx="420" cy="40" r="3.5" fill="#E8601C" fillOpacity="0.4" />
          <circle cx="980" cy="48" r="4" fill="#C83A25" fillOpacity="0.35" />
        </svg>
      </div>
    );
  }

  if (variant === 'haldi-to-mehendi') {
    return (
      <div className={`relative w-full overflow-hidden select-none pointer-events-none -my-1 z-10 ${className}`} aria-hidden="true">
        <svg
          viewBox="0 0 1440 96"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-16 sm:h-24 block"
          preserveAspectRatio="none"
        >
          {/* Olive-sage blend wash */}
          <path
            d="M0 32 C360 82, 720 18, 1080 62 C1260 84, 1380 42, 1440 48 L1440 96 L0 96 Z"
            fill="#E3ECD4"
            fillOpacity="0.7"
          />
          {/* Fresh Mehendi Green contour */}
          <path
            d="M0 52 C240 24, 600 84, 920 44 C1180 82, 1350 48, 1440 64 L1440 96 L0 96 Z"
            fill="#F0F5E9"
          />
          <circle cx="580" cy="56" r="3" fill="#65752F" fillOpacity="0.4" />
          <circle cx="1120" cy="52" r="4.5" fill="#315C42" fillOpacity="0.35" />
        </svg>
      </div>
    );
  }

  if (variant === 'mehendi-to-indigo') {
    return (
      <div className={`relative w-full overflow-hidden select-none pointer-events-none -my-1 z-10 ${className}`} aria-hidden="true">
        <svg
          viewBox="0 0 1440 110"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-20 sm:h-28 block"
          preserveAspectRatio="none"
        >
          {/* Deep peacock-indigo dye dip transition */}
          <path
            d="M0 36 C320 86, 680 16, 1020 66 C1240 96, 1380 42, 1440 50 L1440 110 L0 110 Z"
            fill="#1E2B4D"
            fillOpacity="0.8"
          />
          {/* Midnight Royal Indigo canvas */}
          <path
            d="M0 58 C260 26, 580 92, 900 48 C1160 88, 1340 52, 1440 68 L1440 110 L0 110 Z"
            fill="#141C30"
          />
          {/* Starlit gold and brass pigment flecks */}
          <circle cx="340" cy="62" r="2.5" fill="#F5B700" fillOpacity="0.6" />
          <circle cx="780" cy="70" r="3" fill="#B78A35" fillOpacity="0.5" />
          <circle cx="1220" cy="64" r="2" fill="#E54F88" fillOpacity="0.5" />
        </svg>
      </div>
    );
  }

  if (variant === 'indigo-to-terracotta') {
    return (
      <div className={`relative w-full overflow-hidden select-none pointer-events-none -my-1 z-10 ${className}`} aria-hidden="true">
        <svg
          viewBox="0 0 1440 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-18 sm:h-26 block"
          preserveAspectRatio="none"
        >
          {/* Warm dusty rose & clay under-layer */}
          <path
            d="M0 28 C300 78, 660 18, 1000 68 C1240 98, 1380 38, 1440 48 L1440 100 L0 100 Z"
            fill="#F0DDD3"
            fillOpacity="0.75"
          />
          {/* Warm Terracotta earthen ground */}
          <path
            d="M0 54 C280 22, 620 84, 940 44 C1200 86, 1360 48, 1440 62 L1440 100 L0 100 Z"
            fill="#F8ECE6"
          />
          {/* Clay & marigold sparks */}
          <circle cx="480" cy="58" r="4" fill="#A84A32" fillOpacity="0.4" />
          <circle cx="920" cy="52" r="3.5" fill="#E8601C" fillOpacity="0.4" />
        </svg>
      </div>
    );
  }

  // Terracotta to Midnight Night Footer
  return (
    <div className={`relative w-full overflow-hidden select-none pointer-events-none -my-1 z-10 ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 1440 90"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-16 sm:h-22 block"
        preserveAspectRatio="none"
      >
        <path
          d="M0 24 C340 74, 700 14, 1040 64 C1260 94, 1380 40, 1440 48 L1440 90 L0 90 Z"
          fill="#1C2130"
          fillOpacity="0.9"
        />
        <path
          d="M0 48 C280 20, 600 78, 920 40 C1180 82, 1340 46, 1440 58 L1440 90 L0 90 Z"
          fill="#121622"
        />
      </svg>
    </div>
  );
};
