'use client';

import React, { useState } from 'react';
import Image from 'next/image';

interface CoutureMediaProps {
  src: string;
  alt: string;
  aspectClass?: string;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
  caption?: string;
}

export function CoutureMedia({
  src,
  alt,
  aspectClass = 'aspect-[3/4]',
  className = '',
  imageClassName = '',
  priority = false,
  caption,
}: CoutureMediaProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br from-[#FFF1F6] via-[#FFF9FB] to-[#FCE7F3] ${aspectClass} ${className}`}
    >
      {!hasError ? (
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={`object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] ${imageClassName}`}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
          <svg viewBox="0 0 64 64" className="mb-3 h-12 w-12" fill="none" aria-hidden="true">
            <rect
              x="6"
              y="6"
              width="52"
              height="52"
              rx="18"
              stroke="#D49A89"
              strokeWidth="1.4"
              strokeDasharray="3 3"
            />
            <path
              d="M22 23L27 27L32 20L37 27L42 23L39.5 30H24.5L22 23Z"
              stroke="#D49A89"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            <path d="M32 33L42 42L32 51L22 42L32 33Z" stroke="#9D174D" strokeWidth="1.5" />
            <circle cx="32" cy="42" r="2.2" fill="#9D174D" />
          </svg>
          <span className="text-xs font-medium text-[#7E5A6B]">{caption || alt}</span>
          <span className="mt-1 text-[11px] text-[#9D174D]">مزون نفیسه نیک</span>
        </div>
      )}
    </div>
  );
}
