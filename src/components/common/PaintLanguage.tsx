import React from 'react';

export type DesiColor =
  | 'haldi'
  | 'kesar'
  | 'gulabi'
  | 'sindoor'
  | 'marigold'
  | 'mehendi'
  | 'peacock'
  | 'terracotta'
  | 'indigo'
  | 'brass';

export const DESI_PALETTE: Record<DesiColor, string> = {
  haldi: '#F5B700', // radiant turmeric yellow
  kesar: '#FFAA00', // deep saffron/sundown amber
  gulabi: '#E54F88', // vibrant Indian rani/gulabi pink
  sindoor: '#C83A25', // traditional cinnabar vermilion
  marigold: '#E8601C', // fresh genda phool deep orange
  mehendi: '#65752F', // fresh henna olive green
  peacock: '#0E7490', // rich peacock teal
  terracotta: '#A84A32', // fired clay earth
  indigo: '#243A67', // deep royal indigo
  brass: '#B78A35', // antique hammered brass
};

/**
 * BrushStrokeHeading:
 * An organic hand-painted brush stroke that sits behind or beneath words
 * with authentic tapered ends, dry-brush striations, and irregular texture.
 */
export const BrushStrokeHeading: React.FC<{
  color?: DesiColor | string;
  className?: string;
  variant?: 'broad' | 'slender' | 'swash' | 'oval' | 'slash';
  opacity?: number;
}> = ({
  color = 'haldi',
  className = 'w-full h-8',
  variant = 'broad',
  opacity = 0.82,
}) => {
  const fillColor = (DESI_PALETTE[color as DesiColor] || color);

  if (variant === 'slender') {
    return (
      <svg
        viewBox="0 0 320 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`pointer-events-none select-none ${className}`}
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M3 16 C30 8, 85 18, 140 13 C195 8, 255 17, 317 12 C285 20, 220 22, 160 20 C100 18, 45 24, 3 16 Z"
          fill={fillColor}
          fillOpacity={opacity}
        />
        {/* Dry brush bristle feathering */}
        <path
          d="M12 21 C60 17, 130 22, 210 18 C260 16, 298 22, 310 18"
          stroke={fillColor}
          strokeWidth="1.2"
          strokeOpacity={opacity * 0.7}
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (variant === 'swash') {
    return (
      <svg
        viewBox="0 0 280 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`pointer-events-none select-none ${className}`}
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M4 28 C28 12, 75 8, 135 14 C195 20, 238 9, 276 18 C252 34, 198 38, 132 32 C68 26, 28 38, 4 28 Z"
          fill={fillColor}
          fillOpacity={opacity}
        />
        <path
          d="M18 10 C55 6, 120 10, 185 8 C230 6, 260 12, 272 15"
          stroke={fillColor}
          strokeWidth="1.5"
          strokeOpacity={opacity * 0.6}
        />
      </svg>
    );
  }

  if (variant === 'oval') {
    return (
      <svg
        viewBox="0 0 200 60"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`pointer-events-none select-none ${className}`}
        aria-hidden="true"
      >
        <path
          d="M12 32 C10 16, 35 6, 95 7 C155 8, 192 18, 190 34 C188 50, 150 56, 92 55 C34 54, 14 48, 12 32 Z"
          fill={fillColor}
          fillOpacity={opacity}
        />
      </svg>
    );
  }

  if (variant === 'slash') {
    return (
      <svg
        viewBox="0 0 160 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`pointer-events-none select-none ${className}`}
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M6 30 C30 22, 75 14, 154 6 C138 18, 92 28, 6 30 Z"
          fill={fillColor}
          fillOpacity={opacity}
        />
      </svg>
    );
  }

  // Default: Broad highlighter wash with natural brush dry edges
  return (
    <svg
      viewBox="0 0 360 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none ${className}`}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {/* Primary broad stroke body */}
      <path
        d="M4 26 C28 14, 82 8, 160 12 C238 16, 305 10, 356 18 C338 36, 270 42, 178 38 C92 34, 32 44, 4 26 Z"
        fill={fillColor}
        fillOpacity={opacity}
      />
      {/* Secondary bristle overlap layer */}
      <path
        d="M18 18 C78 12, 165 16, 260 13 C312 11, 342 16, 352 20"
        stroke={fillColor}
        strokeWidth="2.5"
        strokeOpacity={opacity * 0.8}
        strokeLinecap="round"
      />
      {/* Dry brush tail flick */}
      <path
        d="M310 24 C328 22, 348 20, 358 19"
        stroke={fillColor}
        strokeWidth="1.5"
        strokeOpacity={opacity * 0.9}
        strokeLinecap="round"
      />
    </svg>
  );
};

/**
 * BrushUnderline:
 * Loose, handcrafted underline with authentic bristle dry-out
 */
export const BrushUnderline: React.FC<{
  color?: DesiColor | string;
  className?: string;
  width?: string;
}> = ({ color = 'sindoor', className = '', width = 'w-full' }) => {
  const strokeColor = DESI_PALETTE[color as DesiColor] || color;

  return (
    <svg
      viewBox="0 0 240 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none h-3 ${width} ${className}`}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M3 9 C45 4, 110 11, 175 6 C205 4, 228 8, 237 7"
        stroke={strokeColor}
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12 12 C60 9, 130 14, 195 10 C215 9, 230 11, 236 10"
        stroke={strokeColor}
        strokeWidth="1.2"
        strokeOpacity="0.75"
        strokeLinecap="round"
      />
    </svg>
  );
};

/**
 * HandDrawnCircle:
 * Imperfect double-loop inked circle for numbering (01, 02) or badges
 */
export const HandDrawnCircle: React.FC<{
  children?: React.ReactNode;
  color?: DesiColor | string;
  className?: string;
  badgeSize?: string;
}> = ({
  children,
  color = 'sindoor',
  className = '',
  badgeSize = 'w-10 h-10',
}) => {
  const strokeColor = DESI_PALETTE[color as DesiColor] || color;

  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${badgeSize} ${className}`}
    >
      <svg
        viewBox="0 0 60 60"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 w-full h-full pointer-events-none"
        aria-hidden="true"
      >
        {/* Loop 1: Main round stroke */}
        <path
          d="M30 6 C44 5, 54 16, 53 30 C52 44, 42 54, 28 53 C15 52, 6 42, 7 28 C8 15, 18 7, 32 7"
          stroke={strokeColor}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        {/* Loop 2: Loose overlap stroke */}
        <path
          d="M34 9 C47 9, 52 20, 50 32 C48 45, 38 52, 26 51 C14 50, 9 38, 10 26 C11 17, 20 9, 31 10"
          stroke={strokeColor}
          strokeWidth="1.2"
          strokeOpacity="0.7"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
      <div className="relative z-10 font-mono font-bold leading-none">
        {children}
      </div>
    </div>
  );
};

/**
 * PaintSplatter:
 * Organic micro-splatters simulating flicked watercolor or ink from an artist's brush
 */
export const PaintSplatter: React.FC<{
  color?: DesiColor | string;
  className?: string;
  scale?: number;
}> = ({ color = 'marigold', className = '', scale = 1 }) => {
  const fillColor = DESI_PALETTE[color as DesiColor] || color;

  return (
    <svg
      width={48 * scale}
      height={48 * scale}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none opacity-85 ${className}`}
      aria-hidden="true"
    >
      {/* Central paint drop with organic edge */}
      <circle cx="24" cy="22" r="4.5" fill={fillColor} />
      <path
        d="M24 17.5 C26 19, 28.5 22, 27 25 C25.5 28, 22 27, 21 24 C20 21, 22 18, 24 17.5 Z"
        fill={fillColor}
      />
      {/* Surrounding droplets */}
      <circle cx="34" cy="14" r="1.8" fill={fillColor} />
      <circle cx="38" cy="22" r="1.2" fill={fillColor} />
      <circle cx="32" cy="31" r="2.2" fill={fillColor} />
      <circle cx="16" cy="13" r="1.5" fill={fillColor} />
      <circle cx="12" cy="20" r="2.0" fill={fillColor} />
      <circle cx="14" cy="30" r="1.4" fill={fillColor} />
      <circle cx="23" cy="36" r="1.6" fill={fillColor} />
      <circle cx="28" cy="8" r="1.0" fill={fillColor} />
      <circle cx="8" cy="26" r="0.8" fill={fillColor} />
      <circle cx="41" cy="28" r="0.9" fill={fillColor} />
    </svg>
  );
};

/**
 * PaintBlob:
 * Fluid watercolor puddle / pigment wash sitting partially behind photographs or cards
 */
export const PaintBlob: React.FC<{
  color?: DesiColor | string;
  className?: string;
  opacity?: number;
}> = ({ color = 'gulabi', className = 'w-48 h-48', opacity = 0.22 }) => {
  const fillColor = DESI_PALETTE[color as DesiColor] || color;

  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <path
        d="M48 65 C68 25, 125 15, 155 45 C185 75, 195 125, 165 160 C135 195, 75 198, 42 168 C10 138, 28 105, 48 65 Z"
        fill={fillColor}
        fillOpacity={opacity}
      />
      {/* Secondary fluid ring */}
      <path
        d="M58 75 C75 42, 118 32, 145 56 C172 80, 178 120, 152 148 C126 176, 78 178, 52 152 C26 126, 40 102, 58 75 Z"
        stroke={fillColor}
        strokeWidth="1.5"
        strokeOpacity={opacity * 1.5}
        fill="none"
      />
    </svg>
  );
};

/**
 * PainterTape:
 * Textured semi-translucent studio tape (kraft paper or washi) with torn fibrous ends
 */
export const PainterTape: React.FC<{
  color?: 'kraft' | 'washi-yellow' | 'washi-pink' | 'washi-teal' | 'brass';
  className?: string;
  rotation?: string;
}> = ({
  color = 'kraft',
  className = 'w-20 h-6',
  rotation = 'rotate-[-2deg]',
}) => {
  const getColors = () => {
    switch (color) {
      case 'washi-yellow':
        return { bg: 'bg-[#F5B700]/70', border: 'border-[#F5B700]/90' };
      case 'washi-pink':
        return { bg: 'bg-[#E54F88]/65', border: 'border-[#E54F88]/85' };
      case 'washi-teal':
        return { bg: 'bg-[#0E7490]/65', border: 'border-[#0E7490]/85' };
      case 'brass':
        return { bg: 'bg-[#B78A35]/65', border: 'border-[#B78A35]/85' };
      case 'kraft':
      default:
        return { bg: 'bg-[#E8D4B0]/80', border: 'border-[#C2AA7D]/90' };
    }
  };

  const { bg, border } = getColors();

  return (
    <div
      className={`pointer-events-none select-none z-20 backdrop-blur-xs shadow-xs ${bg} border-y ${border} ${rotation} ${className}`}
      style={{
        clipPath:
          'polygon(0% 12%, 3% 0%, 97% 4%, 100% 14%, 98% 88%, 95% 100%, 4% 96%, 0% 86%)',
      }}
      aria-hidden="true"
    />
  );
};

/**
 * StudioRegistrationCross:
 * Precision studio registration tick marks / crop crosshairs
 */
export const StudioRegistrationCross: React.FC<{
  color?: string;
  className?: string;
  size?: number;
}> = ({ color = '#B78A35', className = '', size = 16 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`pointer-events-none select-none ${className}`}
    aria-hidden="true"
  >
    <line x1="8" y1="1" x2="8" y2="15" stroke={color} strokeWidth="1" />
    <line x1="1" y1="8" x2="15" y2="8" stroke={color} strokeWidth="1" />
    <circle cx="8" cy="8" r="4" stroke={color} strokeWidth="0.8" fill="none" />
  </svg>
);

/**
 * DoodleArrow:
 * Hand-inked curved arrow pointing to CTAs, annotations, or details
 */
export const DoodleArrow: React.FC<{
  color?: DesiColor | string;
  className?: string;
  direction?: 'down-right' | 'down-left' | 'curved-left' | 'curved-right';
  label?: string;
}> = ({
  color = 'sindoor',
  className = '',
  direction = 'down-right',
  label,
}) => {
  const strokeColor = DESI_PALETTE[color as DesiColor] || color;

  return (
    <div
      className={`inline-flex items-center gap-2 select-none pointer-events-none ${className}`}
    >
      {label && direction.includes('right') && (
        <span className="font-hand text-sm text-[#A84A32] italic tracking-wide">
          {label}
        </span>
      )}

      <svg
        width="44"
        height="32"
        viewBox="0 0 44 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={direction.includes('left') ? 'scale-x-[-1]' : ''}
        aria-hidden="true"
      >
        {/* Curved hand-drawn shaft */}
        <path
          d="M4 6 C16 4, 32 10, 36 22"
          stroke={strokeColor}
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />
        {/* Hand-inked arrow head */}
        <path
          d="M26 21 C31 23, 36 22, 38 23 C37 19, 36 14, 34 11"
          stroke={strokeColor}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>

      {label && direction.includes('left') && (
        <span className="font-hand text-sm text-[#A84A32] italic tracking-wide">
          {label}
        </span>
      )}
    </div>
  );
};

/**
 * BotanicalAlpanaAccent:
 * Hand-sketched line-art botanical drawing (marigold blossom, mango leaf, vine)
 */
export const BotanicalAlpanaAccent: React.FC<{
  color?: DesiColor | string;
  className?: string;
  variant?: 'marigold' | 'paisley' | 'bud';
}> = ({ color = 'mehendi', className = 'w-12 h-12', variant = 'marigold' }) => {
  const strokeColor = DESI_PALETTE[color as DesiColor] || color;

  if (variant === 'paisley') {
    return (
      <svg
        viewBox="0 0 60 70"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`pointer-events-none select-none ${className}`}
        aria-hidden="true"
      >
        <path
          d="M30 65 C12 65, 8 48, 12 34 C16 20, 28 10, 42 6 C48 4, 52 8, 48 14 C44 20, 34 24, 34 32 C34 40, 48 45, 45 55 C42 62, 36 65, 30 65 Z"
          stroke={strokeColor}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <circle cx="28" cy="45" r="4" stroke={strokeColor} strokeWidth="1.2" />
        <circle cx="28" cy="45" r="1.5" fill={strokeColor} />
      </svg>
    );
  }

  if (variant === 'bud') {
    return (
      <svg
        viewBox="0 0 50 60"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`pointer-events-none select-none ${className}`}
        aria-hidden="true"
      >
        <path
          d="M25 56 C25 40, 20 30, 16 18 C24 22, 28 22, 36 18 C32 30, 27 40, 25 56 Z"
          stroke={strokeColor}
          strokeWidth="1.5"
          fill="none"
        />
        <circle cx="25" cy="14" r="5" stroke={strokeColor} strokeWidth="1.2" />
      </svg>
    );
  }

  // Marigold bloom line sketch
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      {[0, 45, 90, 135].map((deg) => (
        <ellipse
          key={deg}
          cx="32"
          cy="32"
          rx="12"
          ry="24"
          stroke={strokeColor}
          strokeWidth="1.2"
          strokeDasharray="2 1.5"
          transform={`rotate(${deg} 32 32)`}
        />
      ))}
      <circle cx="32" cy="32" r="5" stroke={strokeColor} strokeWidth="1.5" fill="#E5A72C" fillOpacity="0.4" />
    </svg>
  );
};

/**
 * PigmentSwatchTag:
 * Tiny artist swatch record label with paint blob and catalogue reference
 */
export const PigmentSwatchTag: React.FC<{
  pigmentName: string;
  pigmentCode: string;
  color: DesiColor | string;
  className?: string;
}> = ({ pigmentName, pigmentCode, color, className = '' }) => {
  const dotColor = DESI_PALETTE[color as DesiColor] || color;

  return (
    <div
      className={`inline-flex items-center gap-2 px-2.5 py-1 bg-[#FFF8E8] border border-[#B78A35]/35 shadow-xs select-none ${className}`}
    >
      <span
        className="w-2.5 h-2.5 rounded-full inline-block shrink-0 shadow-xs"
        style={{ backgroundColor: dotColor }}
        aria-hidden="true"
      />
      <span className="text-[9px] font-mono tracking-widest text-[#17130F]/80 uppercase">
        {pigmentCode} · {pigmentName}
      </span>
    </div>
  );
};

/**
 * HandDrawnStar:
 * Hand-inked star accent
 */
export const HandDrawnStar: React.FC<{
  color?: DesiColor | string;
  className?: string;
  size?: number;
}> = ({ color = 'kesar', className = '', size = 18 }) => {
  const strokeColor = DESI_PALETTE[color as DesiColor] || color;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none inline-block ${className}`}
      aria-hidden="true"
    >
      <path
        d="M12 2 C12.5 7, 16 11, 22 12 C16 13, 12.5 17, 12 22 C11.5 17, 8 13, 2 12 C8 11, 11.5 7, 12 2 Z"
        fill={strokeColor}
        fillOpacity="0.85"
      />
    </svg>
  );
};
