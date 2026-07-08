'use client';

import { cn } from '@/lib/utils';

interface IDBILogoProps {
  variant?: 'full' | 'icon';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function IDBILogo({ variant = 'full', size = 'md', className }: IDBILogoProps) {
  const sizes = {
    sm: { height: 'h-6', text: 'text-lg' },
    md: { height: 'h-8', text: 'text-xl' },
    lg: { height: 'h-10', text: 'text-2xl' },
  };

  const { height, text } = sizes[size];

  return (
    <div className={cn('flex items-center gap-2', className)}>
      <div className={cn('relative', height)}>
        <svg viewBox="0 0 40 40" fill="none" className="h-full w-auto">
          {/* IDBI Logo Mark */}
          <rect width="40" height="40" rx="8" fill="#0B7A65" />
          <path
            d="M12 10H16V30H12V10Z"
            fill="white"
          />
          <path
            d="M20 10H24L28 20L24 30H20L24 20L20 10Z"
            fill="#F58220"
          />
          <path
            d="M28 10H32L32 30H28V10Z"
            fill="white"
          />
        </svg>
      </div>
      {variant === 'full' && (
        <div className="flex flex-col leading-none">
          <span className={cn('font-bold text-idbi-primary tracking-tight', text)}>
            IDBI Bank
          </span>
        </div>
      )}
    </div>
  );
}

export function SutraLogo({ className }: { className?: string }) {
  return (
    <div className={cn('flex items-center gap-3', className)}>
      <div className="relative h-10 w-10">
        <svg viewBox="0 0 48 48" fill="none" className="h-full w-full">
          <rect width="48" height="48" rx="12" fill="url(#sutra-gradient)" />
          <path
            d="M14 12L24 18V30L14 24V12Z"
            fill="white"
            fillOpacity="0.9"
          />
          <path
            d="M34 12L24 18V30L34 24V12Z"
            fill="white"
            fillOpacity="0.6"
          />
          <path
            d="M14 24L24 30V36L14 30V24Z"
            fill="#F58220"
          />
          <path
            d="M34 24L24 30V36L34 30V24Z"
            fill="white"
            fillOpacity="0.8"
          />
          <defs>
            <linearGradient id="sutra-gradient" x1="0" y1="0" x2="48" y2="48">
              <stop stopColor="#0B7A65" />
              <stop offset="1" stopColor="#095c4e" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      <div className="flex flex-col">
        <span className="text-2xl font-bold text-idbi-primary tracking-tight">
          IDBI Sutra
        </span>
        <span className="text-xs text-muted-foreground font-medium">
          Credit Intelligence Platform
        </span>
      </div>
    </div>
  );
}
