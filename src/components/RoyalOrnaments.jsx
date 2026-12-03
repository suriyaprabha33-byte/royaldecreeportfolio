import React from 'react';

export function CornerFiligree({ className = '', position = 'top-left' }) {
  const rotations = {
    'top-left': 'rotate-0',
    'top-right': 'rotate-90',
    'bottom-right': 'rotate-180',
    'bottom-left': '-rotate-90',
  };

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${rotations[position]} ${className}`}
    >
      <path
        d="M4 56V16C4 9.37258 9.37258 4 16 4H56"
        stroke="url(#goldGradCorner)"
        strokeWidth="1.5"
      />
      <path
        d="M11 46V20C11 15.0294 15.0294 11 20 11H46"
        stroke="url(#goldGradCorner)"
        strokeWidth="0.9"
        strokeOpacity="0.7"
      />
      <path
        d="M4 18C10 18 18 10 18 4"
        stroke="url(#goldGradCorner)"
        strokeWidth="1.2"
      />
      <circle cx="11" cy="11" r="2.3" fill="#D4AF37" />
      <path
        d="M24 4L27 7L24 10L21 7L24 4Z"
        fill="#F3E5AB"
        fillOpacity="0.85"
      />
      <path
        d="M4 24L7 27L10 24L7 21L4 24Z"
        fill="#F3E5AB"
        fillOpacity="0.85"
      />
      <defs>
        <linearGradient id="goldGradCorner" x1="4" y1="4" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F3E5AB" />
          <stop offset="0.5" stopColor="#D4AF37" />
          <stop offset="1" stopColor="#8A6518" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function RoyalDivider({ className = '', label }) {
  return (
    <div className={`flex items-center justify-center gap-4 ${className}`} aria-hidden={!label}>
      <div className="h-px flex-1 max-w-[160px] bg-gradient-to-r from-transparent via-[#D4AF37]/60 to-[#D4AF37]" />
      <div className="flex items-center gap-2.5">
        <span className="h-1.5 w-1.5 rotate-45 bg-[#C0C5CE]/80" />
        <svg viewBox="0 0 36 24" className="w-7 h-5 text-[#D4AF37]" fill="none">
          <path
            d="M18 2L22.5 9.5L32 12L22.5 14.5L18 22L13.5 14.5L4 12L13.5 9.5L18 2Z"
            stroke="currentColor"
            strokeWidth="1.2"
            fill="currentColor"
            fillOpacity="0.18"
          />
          <circle cx="18" cy="12" r="2.2" fill="#F3E5AB" />
        </svg>
        {label && (
          <span className="font-cinzel text-[11px] tracking-[0.28em] uppercase text-[#D4AF37]">
            {label}
          </span>
        )}
        <span className="h-1.5 w-1.5 rotate-45 bg-[#C0C5CE]/80" />
      </div>
      <div className="h-px flex-1 max-w-[160px] bg-gradient-to-l from-transparent via-[#D4AF37]/60 to-[#D4AF37]" />
    </div>
  );
}

export function SectionHeader({ folio, title, blackletterAccent, subtitle }) {
  return (
    <div className="text-center max-w-3xl mx-auto mb-14 md:mb-16 px-4">
      <div className="inline-flex items-center gap-3 mb-4">
        <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#D4AF37]" />
        <span className="font-cinzel text-xs md:text-sm tracking-[0.35em] uppercase text-[#D4AF37]">
          {folio}
        </span>
        <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#D4AF37]" />
      </div>
      <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-wide leading-tight mb-4">
        {blackletterAccent && (
          <span className="font-blackletter text-[#D4AF37] font-normal mr-3 text-4xl sm:text-6xl md:text-7xl align-baseline">
            {blackletterAccent}
          </span>
        )}
        <span className="font-royal text-gold-foil">{title}</span>
      </h2>
      {subtitle && (
        <p className="font-serif-body text-lg sm:text-xl text-[#D6C8AA] italic leading-relaxed max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
      <RoyalDivider className="mt-7" />
    </div>
  );
}

export function RoyalWaxSeal({
  size = 112,
  variant = 'crimson',
  monogram = 'S',
  ringText = 'SURIYA • ROYAL DECREE • FDE • ',
  onClick,
  className = '',
  interactive = false,
  ...props
}) {
  const surfaceClass =
    variant === 'gold' ? 'gold-wax-seal-surface text-[#2C1E05]' : 'wax-seal-surface text-[#F3E5AB]';

  const Tag = interactive ? 'button' : 'div';

  return (
    <Tag
      type={interactive ? 'button' : undefined}
      onClick={onClick}
      aria-label={interactive ? 'Replay Royal Wax Seal Decree Animation' : 'Royal Wax Seal Crest'}
      style={{ width: size, height: size }}
      className={`relative rounded-full flex items-center justify-center select-none ${
        interactive ? 'cursor-pointer transition-transform duration-300 hover:scale-105 active:scale-95' : ''
      } ${className}`}
      {...props}
    >
      {/* Organic wax outer rim */}
      <svg
        viewBox="0 0 120 120"
        className="absolute inset-0 w-full h-full drop-shadow-[0_10px_24px_rgba(0,0,0,0.75)]"
        aria-hidden="true"
      >
        <path
          d="M60 3C68 3 74 6 81 8C89 10 97 12 103 19C109 25 111 33 114 41C117 49 118 57 116 66C114 74 114 82 108 90C103 97 96 104 88 108C80 113 71 116 61 117C51 118 42 114 34 110C25 106 17 100 12 92C7 84 4 75 3 65C2 55 4 46 8 37C11 28 15 19 23 14C31 8 40 6 49 4C53 3 56 3 60 3Z"
          fill={variant === 'gold' ? '#8B6914' : '#580C0C'}
        />
      </svg>

      {/* Inner embossed disc */}
      <div
        className={`relative w-[82%] h-[82%] rounded-full flex items-center justify-center border ${
          variant === 'gold' ? 'border-[#FFF4C7]/60' : 'border-[#D4AF37]/45'
        } ${surfaceClass}`}
      >
        {/* Subtle circular engraved text */}
        <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full animate-[spin_36s_linear_infinite]">
          <defs>
            <path
              id={`sealPath-${variant}-${size}`}
              d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
            />
          </defs>
          <text
            fill={variant === 'gold' ? '#3B2806' : '#F3E5AB'}
            fillOpacity="0.82"
            fontSize="6.7"
            fontFamily="Cinzel, serif"
            letterSpacing="2.2"
          >
            <textPath href={`#sealPath-${variant}-${size}`}>{ringText}</textPath>
          </text>
        </svg>

        {/* Inner crest border */}
        <div
          className={`w-[54%] h-[54%] rounded-full border flex items-center justify-center ${
            variant === 'gold'
              ? 'border-[#3B2806]/50 bg-[#E6C567]/30'
              : 'border-[#D4AF37]/55 bg-[#4B0B0B]/70'
          }`}
        >
          <span
            className={`font-blackletter leading-none select-none ${
              size >= 100 ? 'text-3xl' : 'text-xl'
            } ${variant === 'gold' ? 'text-[#2C1E05]' : 'text-[#F3E5AB]'}`}
          >
            {monogram}
          </span>
        </div>
      </div>
    </Tag>
  );
}
