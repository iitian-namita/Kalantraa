import React from 'react';

/**
 * Mughal Floral Motif: High-craft vector inspired by Rajasthani miniature borders and jaalis
 */
export const MughalFloralMotif: React.FC<{ className?: string; color?: string }> = ({
  className = 'w-12 h-12',
  color = '#B78A35',
}) => (
  <svg
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M50 15 C55 30 70 38 85 40 C70 46 62 60 60 75 C54 60 40 55 25 55 C40 45 45 30 50 15 Z"
      fill={color}
      opacity="0.9"
    />
    <circle cx="50" cy="50" r="7" fill="#C83A25" />
    <circle cx="50" cy="20" r="3" fill="#E5A72C" />
    <circle cx="80" cy="45" r="3" fill="#E5A72C" />
    <circle cx="60" cy="75" r="3" fill="#E5A72C" />
    <circle cx="28" cy="52" r="3" fill="#E5A72C" />
    {/* Delicate vines */}
    <path
      d="M50 50 C42 68 35 80 20 85"
      stroke={color}
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path
      d="M50 50 C58 68 65 80 80 85"
      stroke={color}
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <circle cx="20" cy="85" r="2.5" fill="#65752F" />
    <circle cx="80" cy="85" r="2.5" fill="#65752F" />
  </svg>
);

/**
 * Stylized Marigold Blossom (Genda Phool)
 */
export const MarigoldBlossom: React.FC<{ className?: string }> = ({
  className = 'w-10 h-10',
}) => (
  <svg
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Outer petal ring */}
    {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
      <ellipse
        key={deg}
        cx="50"
        cy="22"
        rx="8"
        ry="15"
        fill="#C83A25"
        opacity="0.85"
        transform={`rotate(${deg} 50 50)`}
      />
    ))}
    {/* Mid petal ring */}
    {[15, 45, 75, 105, 135, 165, 195, 225, 255, 285, 315, 345].map((deg) => (
      <ellipse
        key={deg}
        cx="50"
        cy="30"
        rx="7"
        ry="12"
        fill="#E5A72C"
        transform={`rotate(${deg} 50 50)`}
      />
    ))}
    {/* Core */}
    <circle cx="50" cy="50" r="14" fill="#D89B21" />
    <circle cx="50" cy="50" r="8" fill="#A84A32" />
  </svg>
);

/**
 * Postage Stamp with perforated edges and postal cancellation mark
 */
export const PostageStamp: React.FC<{
  city?: string;
  year?: string;
  subject?: string;
  price?: string;
  className?: string;
}> = ({
  city = 'JAIPUR',
  year = '1928',
  subject = 'ROYAL ATELIER',
  price = '20 ANNAS',
  className = '',
}) => (
  <div
    className={`relative inline-block p-2 bg-[#FFF8E8] border border-[#B78A35]/40 shadow-sm text-center select-none ${className}`}
    style={{
      backgroundImage:
        'radial-gradient(circle, transparent 3px, #FFF8E8 3.5px)',
      backgroundSize: '10px 10px',
      backgroundPosition: '-5px -5px',
    }}
  >
    <div className="border border-[#17130F]/20 p-2.5 bg-[#FFF8E8] flex flex-col items-center justify-between min-w-[110px] min-h-[130px]">
      <div className="flex items-center justify-between w-full text-[9px] font-sans font-semibold tracking-widest text-[#B78A35]">
        <span>{city}</span>
        <span>{year}</span>
      </div>

      <div className="my-1.5 p-1 rounded-full border border-[#C83A25]/40 flex items-center justify-center">
        <MughalFloralMotif className="w-8 h-8" color="#C83A25" />
      </div>

      <div className="w-full">
        <div className="text-[10px] font-serif font-bold uppercase tracking-wider text-[#17130F]">
          {subject}
        </div>
        <div className="text-[8px] font-mono tracking-widest text-[#A84A32]">
          {price}
        </div>
      </div>

      {/* Diagonal faux cancellation stamp line */}
      <div
        className="absolute inset-0 pointer-events-none flex items-center justify-center"
        aria-hidden="true"
      >
        <div className="w-24 h-6 border-y border-[#243A67]/40 rotate-[-22deg] flex items-center justify-center">
          <span className="text-[7px] font-mono tracking-widest text-[#243A67]/60 uppercase">
            ATELIER ARCHIVE
          </span>
        </div>
      </div>
    </div>
  </div>
);

/**
 * Handwritten Note: Tactile margin annotation with washi-tape aesthetic
 */
export const HandwrittenNote: React.FC<{
  text: string;
  author?: string;
  rotation?: string;
  className?: string;
}> = ({
  text,
  author,
  rotation = 'rotate-[-2deg]',
  className = '',
}) => (
  <div
    className={`relative inline-block px-4 py-2.5 bg-[#F8F0DC] border border-[#B78A35]/30 text-[#17130F] shadow-editorial-sm transition-transform duration-200 hover:rotate-0 ${rotation} ${className}`}
  >
    {/* Faux washi tape strip at top */}
    <div
      className="absolute -top-2 left-1/2 -translate-x-1/2 w-12 h-3.5 bg-[#E5A72C]/40 backdrop-blur-xs rotate-[1deg] border-x border-[#17130F]/10 pointer-events-none"
      aria-hidden="true"
    />
    <p className="font-hand text-base md:text-lg leading-snug text-[#A84A32] italic">
      {text}
    </p>
    {author && (
      <span className="block mt-1 text-right font-hand text-xs text-[#17130F]/70">
        — {author}
      </span>
    )}
  </div>
);

/**
 * Wax Seal with embossed seal design
 */
export const WaxSeal: React.FC<{
  label?: string;
  className?: string;
}> = ({ label = 'क', className = 'w-12 h-12' }) => (
  <div
    className={`relative inline-flex items-center justify-center rounded-full bg-[#A91F32] shadow-md border-2 border-[#C83A25] ${className}`}
    style={{
      boxShadow:
        'inset 0 2px 4px rgba(255,255,255,0.25), 0 4px 8px rgba(23,19,15,0.3)',
    }}
    aria-hidden="true"
  >
    <div className="w-4/5 h-4/5 rounded-full border border-[#FFF8E8]/40 flex items-center justify-center">
      <span className="font-serif font-bold text-white text-base select-none">
        {label}
      </span>
    </div>
  </div>
);

/**
 * Indian Floral Hairline Divider
 */
export const IndianHairlineDivider: React.FC<{
  className?: string;
  accent?: string;
}> = ({ className = 'my-8', accent = '#B78A35' }) => (
  <div className={`flex items-center justify-center gap-3 w-full ${className}`} aria-hidden="true">
    <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#B78A35]/40 to-[#B78A35]/80" />
    <div className="flex items-center gap-1.5 text-[#B78A35]">
      <span className="w-1.5 h-1.5 rotate-45 bg-[#C83A25]" />
      <span className="w-2 h-2 rotate-45 border border-[#B78A35]" />
      <span className="w-1.5 h-1.5 rotate-45 bg-[#C83A25]" />
    </div>
    <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#B78A35]/40 to-[#B78A35]/80" />
  </div>
);

/**
 * Arch Scalloped Window Mask for photography
 */
export const ArchImageContainer: React.FC<{
  src: string;
  alt: string;
  className?: string;
  overlayText?: string;
}> = ({ src, alt, className = 'w-full h-80', overlayText }) => (
  <div className={`relative overflow-hidden border border-[#B78A35]/40 bg-[#17130F] ${className}`}>
    <div
      className="w-full h-full relative"
      style={{
        clipPath:
          'polygon(0% 18%, 15% 9%, 35% 3%, 50% 0%, 65% 3%, 85% 9%, 100% 18%, 100% 100%, 0% 100%)',
      }}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        referrerPolicy="no-referrer"
        className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#17130F]/80 via-transparent to-black/20 pointer-events-none" />
      {overlayText && (
        <div className="absolute bottom-3 left-4 right-4 text-[#FFF8E8] font-serif text-sm italic tracking-wide">
          {overlayText}
        </div>
      )}
    </div>
  </div>
);
