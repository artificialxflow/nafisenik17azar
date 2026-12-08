'use client';

import React from 'react';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  compact?: boolean;
  subtitle?: string;
}

export function BrandLogo({
  variant = 'dark',
  compact = false,
  subtitle = 'مزون و خانه مد',
}: BrandLogoProps) {
  const isLight = variant === 'light';

  return (
    <div className="inline-flex items-center gap-3 select-none">
      <div
        className={`relative flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border transition-all duration-300 ${
          isLight
            ? 'border-[#EBC9BE]/60 bg-white/15 shadow-sm'
            : 'border-[#F3D5E0] bg-gradient-to-br from-[#FFF5F8] via-[#FFFFFF] to-[#FCE7F3] shadow-[0_8px_20px_-10px_rgba(157,23,77,0.22)]'
        }`}
      >
        <svg viewBox="0 0 40 40" className="h-7 w-7" fill="none" aria-hidden="true">
          <path
            d="M12.5 13L16.2 16L20 10.5L23.8 16L27.5 13L25.6 18.2H14.4L12.5 13Z"
            stroke={isLight ? '#FBCFE8' : '#D49A89'}
            strokeWidth="1.4"
            strokeLinejoin="round"
            fill={isLight ? '#FBCFE8' : '#D49A89'}
            fillOpacity="0.22"
          />
          <circle cx="20" cy="8.7" r="1.2" fill={isLight ? '#FBCFE8' : '#D49A89'} />
          <path
            d="M20 20.5L28 27L20 33.5L12 27L20 20.5Z"
            stroke={isLight ? '#FFFFFF' : '#9D174D'}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M20 23.6L24.1 27L20 30.4L15.9 27L20 23.6Z"
            fill={isLight ? '#FFFFFF' : '#BE185D'}
            fillOpacity="0.2"
            stroke={isLight ? '#FFFFFF' : '#BE185D'}
            strokeWidth="1"
          />
          <circle cx="20" cy="27" r="1.5" fill={isLight ? '#FFFFFF' : '#9D174D'} />
        </svg>
      </div>

      {!compact && (
        <div className="flex flex-col leading-tight">
          <span
            className={`text-[15px] font-bold whitespace-nowrap ${
              isLight ? 'text-white' : 'text-[#27131D]'
            }`}
          >
            نفیسه نیک
          </span>
          {subtitle && (
            <span
              className={`text-[11px] font-medium whitespace-nowrap ${
                isLight ? 'text-[#FBCFE8]' : 'text-[#9D174D]'
              }`}
            >
              {subtitle}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
