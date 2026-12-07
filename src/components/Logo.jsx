import React from 'react';

export default function Logo({ size = 'default', showBadge = true, className = '' }) {
  const isLarge = size === 'large';
  const isSmall = size === 'small';

  return (
    <div className={`flex items-center gap-2.5 sm:gap-3 ${className}`}>
      {/* Royal Sapphire & Brushed Gold Crest — matches browser tab logo */}
      <div className="relative group cursor-pointer shrink-0">
        <div
          className={`relative flex items-center justify-center rounded-2xl bg-gradient-to-br from-[#FFF6CE] via-[#D4AF37] to-[#9A6B0C] p-[1.5px] shadow-md shadow-[#8C6207]/20 transition-transform duration-200 group-hover:scale-[1.03] ${
            isLarge ? 'h-13 w-13' : isSmall ? 'h-9 w-9' : 'h-11 w-11'
          }`}
        >
          <div className="flex h-full w-full items-center justify-center rounded-[14px] bg-gradient-to-br from-[#0E224D] to-[#050D21] p-1.5">
            <svg
              viewBox="0 0 64 64"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="h-full w-full"
            >
              <defs>
                <linearGradient id="fsLogoGold" x1="12" y1="8" x2="52" y2="56" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FFF5C8" />
                  <stop offset="45%" stopColor="#E5BE53" />
                  <stop offset="100%" stopColor="#A6740C" />
                </linearGradient>
              </defs>
              {/* Royal 5-Point Crown */}
              <path d="M16 25L20 14L32 21L44 14L48 25H16Z" fill="url(#fsLogoGold)" />
              <circle cx="20" cy="12.5" r="2.2" fill="#FFF7D6" />
              <circle cx="32" cy="10" r="2.6" fill="#FFF7D6" />
              <circle cx="44" cy="12.5" r="2.2" fill="#FFF7D6" />
              <rect x="16" y="27" width="32" height="3" rx="1.5" fill="url(#fsLogoGold)" />

              {/* Suite Concierge Golden Key */}
              <circle cx="23" cy="44" r="6" stroke="url(#fsLogoGold)" strokeWidth="3.5" />
              <circle cx="23" cy="44" r="2" fill="#FFF5C8" />
              <path
                d="M29 44H47M40 44V50.5M46 44V49"
                stroke="url(#fsLogoGold)"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Clean Luxury Wordmark */}
      <div className="flex flex-col leading-none">
        <div className="flex items-center gap-2">
          <span
            className={`font-serif font-extrabold tracking-[0.14em] text-slate-950 ${
              isLarge ? 'text-2xl sm:text-3xl' : isSmall ? 'text-lg' : 'text-lg sm:text-xl'
            }`}
          >
            FAMOUS<span className="gold-gradient-text ml-1">STAY</span>
          </span>

          {showBadge && (
            <span className="hidden 2xl:inline-flex items-center rounded-full border border-[#D4AF37]/40 bg-[#FFFDF5] px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[#8C6207]">
              Islamabad
            </span>
          )}
        </div>

        <p className="hidden sm:block mt-1 text-[10px] font-semibold tracking-wider text-slate-500 uppercase">
          Suites • Villas • AWAN Fleet
        </p>
      </div>
    </div>
  );
}
