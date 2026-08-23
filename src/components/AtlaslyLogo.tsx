import React from 'react';

export interface AtlaslyLogoProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | number;
  showWordmark?: boolean;
  showTagline?: boolean;
  taglineText?: string;
  variant?: 'vector' | 'badge' | 'minimal' | 'monochrome';
  className?: string;
  textClassName?: string;
  onClick?: () => void;
  animated?: boolean;
}

export const AtlaslyLogo: React.FC<AtlaslyLogoProps> = ({
  size = 'md',
  showWordmark = true,
  showTagline = false,
  taglineText = 'CURATED EXPEDITIONS',
  variant = 'vector',
  className = '',
  textClassName = '',
  onClick,
  animated = true,
}) => {
  // Compute pixel dimensions for icon
  const getIconSize = () => {
    if (typeof size === 'number') return size;
    switch (size) {
      case 'xs': return 24;
      case 'sm': return 32;
      case 'md': return 40;
      case 'lg': return 48;
      case 'xl': return 64;
      default: return 40;
    }
  };

  const getTextSizeClass = () => {
    if (typeof size === 'number') {
      if (size < 32) return 'text-base';
      if (size < 44) return 'text-xl';
      return 'text-2xl';
    }
    switch (size) {
      case 'xs': return 'text-sm';
      case 'sm': return 'text-base';
      case 'md': return 'text-xl';
      case 'lg': return 'text-2xl';
      case 'xl': return 'text-3xl';
      default: return 'text-xl';
    }
  };

  const iconPx = getIconSize();

  return (
    <div
      onClick={onClick}
      className={`group inline-flex items-center gap-3 select-none ${onClick ? 'cursor-pointer' : ''} ${className}`}
      role={onClick ? 'button' : 'banner'}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => (e.key === 'Enter' || e.key === ' ') && onClick() : undefined}
      aria-label="Atlasly"
    >
      {/* Luxury Vector Icon Mark */}
      <div 
        className={`relative flex items-center justify-center shrink-0 transition-transform duration-300 ${
          animated ? 'group-hover:scale-105 group-hover:rotate-2' : ''
        }`}
        style={{ width: `${iconPx}px`, height: `${iconPx}px` }}
      >
        <svg
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full drop-shadow-[0_2px_8px_rgba(30,64,175,0.25)] dark:drop-shadow-[0_2px_12px_rgba(96,165,250,0.35)]"
        >
          <defs>
            {/* Sapphire Blue Gradient */}
            <linearGradient id="atlaslyBlueGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2563eb" />
              <stop offset="50%" stopColor="#1d4ed8" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>

            {/* Radiant Gold Gradient for Compass Star & Astrolabe */}
            <linearGradient id="atlaslyGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fde047" />
              <stop offset="40%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#d97706" />
            </linearGradient>

            {/* Subtle Horizon Glow */}
            <linearGradient id="atlaslyGlowGrad" x1="50%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#1e3a8a" stopOpacity="0.2" />
            </linearGradient>

            {/* Inner Ring Glow Filter */}
            <filter id="atlaslySoftGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="2" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Background Rounded Shield / Tile */}
          <rect
            x="4"
            y="4"
            width="92"
            height="92"
            rx="24"
            fill="url(#atlaslyBlueGrad)"
            stroke="rgba(255,255,255,0.15)"
            strokeWidth="2"
          />

          {/* Subtle Astrolabe & Latitude Meridian Lines (Atlas Concept) */}
          <circle
            cx="50"
            cy="50"
            r="35"
            stroke="url(#atlaslyGlowGrad)"
            strokeWidth="1.2"
            strokeDasharray="2 3"
            opacity="0.45"
          />
          <ellipse
            cx="50"
            cy="50"
            rx="35"
            ry="14"
            stroke="#93c5fd"
            strokeWidth="1"
            strokeOpacity="0.3"
            transform="rotate(-25 50 50)"
          />
          <ellipse
            cx="50"
            cy="50"
            rx="14"
            ry="35"
            stroke="#93c5fd"
            strokeWidth="1"
            strokeOpacity="0.3"
            transform="rotate(-25 50 50)"
          />

          {/* Stylized Architectural Apex "A" Form (Atlas Mount & Waypoint) */}
          {/* Left leg of 'A' */}
          <path
            d="M 50 18 L 22 76 L 33 76 L 50 38 Z"
            fill="url(#atlaslyGoldGrad)"
            opacity="0.95"
          />
          {/* Right leg of 'A' with depth shadow */}
          <path
            d="M 50 18 L 50 38 L 67 76 L 78 76 Z"
            fill="#d97706"
            opacity="0.9"
          />
          <path
            d="M 50 18 L 78 76 L 68 76 L 50 35 Z"
            fill="url(#atlaslyGoldGrad)"
          />

          {/* Compass Crossbar / Horizon Bridge forming the crossbar of 'A' */}
          <path
            d="M 31 56 L 69 56 L 66 62 L 34 62 Z"
            fill="#ffffff"
            opacity="0.95"
          />

          {/* North Star / Navigational Diamond at Apex */}
          <path
            d="M 50 14 L 54 22 L 50 30 L 46 22 Z"
            fill="#ffffff"
            filter="url(#atlaslySoftGlow)"
          />
          <path
            d="M 42 22 L 50 18 L 58 22 L 50 26 Z"
            fill="#fef08a"
          />

          {/* Golden Waypoint Beacon at Center */}
          <circle cx="50" cy="59" r="3.5" fill="#f59e0b" stroke="#ffffff" strokeWidth="1.5" />

          {/* Sleek Cardinal Dots */}
          <circle cx="50" cy="8" r="1.5" fill="#fde047" opacity="0.8" />
          <circle cx="92" cy="50" r="1.5" fill="#93c5fd" opacity="0.6" />
          <circle cx="50" cy="92" r="1.5" fill="#93c5fd" opacity="0.6" />
          <circle cx="8" cy="50" r="1.5" fill="#93c5fd" opacity="0.6" />
        </svg>
      </div>

      {/* Wordmark and Optional Sub-brand Tagline */}
      {showWordmark && (
        <div className="flex flex-col justify-center">
          <div className="flex items-center gap-1">
            <span
              className={`font-sans font-black tracking-tight text-stone-900 transition-colors dark:text-white ${getTextSizeClass()} ${textClassName}`}
            >
              Atlasly
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-amber-500 self-baseline mt-1.5 transition-transform group-hover:scale-125" />
          </div>

          {showTagline && (
            <span className="text-[9px] font-bold tracking-[0.2em] text-stone-500 uppercase dark:text-stone-400 -mt-0.5">
              {taglineText}
            </span>
          )}
        </div>
      )}
    </div>
  );
};

export default AtlaslyLogo;
