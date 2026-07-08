'use client';

import { cn, getHealthColor } from '@/lib/utils';

interface HealthScoreGaugeProps {
  score: number;
  size?: 'sm' | 'md' | 'lg';
}

export function HealthScoreGauge({ score, size = 'md' }: HealthScoreGaugeProps) {
  const sizes = {
    sm: { ring: 120, stroke: 8, text: 'text-2xl', sub: 'text-xs' },
    md: { ring: 160, stroke: 12, text: 'text-4xl', sub: 'text-sm' },
    lg: { ring: 200, stroke: 16, text: 'text-5xl', sub: 'text-base' },
  };

  const { ring, stroke, text, sub } = sizes[size];
  const radius = (ring - stroke) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (score / 100) * circumference;

  const getScoreColor = (s: number) => {
    if (s >= 80) return { stroke: '#10b981', bg: '#ecfdf5' };
    if (s >= 60) return { stroke: '#f59e0b', bg: '#fffbeb' };
    if (s >= 40) return { stroke: '#f97316', bg: '#fff7ed' };
    return { stroke: '#ef4444', bg: '#fef2f2' };
  };

  const colors = getScoreColor(score);

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width={ring} height={ring} className="transform -rotate-90">
        {/* Background circle */}
        <circle
          cx={ring / 2}
          cy={ring / 2}
          r={radius}
          fill="none"
          stroke="#f3f4f6"
          strokeWidth={stroke}
        />
        {/* Progress circle */}
        <circle
          cx={ring / 2}
          cy={ring / 2}
          r={radius}
          fill="none"
          stroke={colors.stroke}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeWidth={stroke}
          strokeLinecap="round"
          className="transition-all duration-1000 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className={cn('font-bold', text, getHealthColor(score))}>{score}</span>
        <span className={cn('text-gray-500', sub)}>Overall Health</span>
      </div>
    </div>
  );
}

interface MiniScoreRingProps {
  score: number;
  label: string;
}

export function MiniScoreRing({ score, label }: MiniScoreRingProps) {
  const size = 60;
  const stroke = 6;
  const radius = (size - stroke) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (score / 100) * circumference;

  const getScoreColor = (s: number) => {
    if (s >= 80) return { stroke: '#10b981', bg: 'bg-emerald-50' };
    if (s >= 60) return { stroke: '#f59e0b', bg: 'bg-amber-50' };
    if (s >= 40) return { stroke: '#f97316', bg: 'bg-orange-50' };
    return { stroke: '#ef4444', bg: 'bg-red-50' };
  };

  const colors = getScoreColor(score);

  return (
    <div className={cn('flex flex-col items-center p-4 rounded-xl', colors.bg)}>
      <div className="relative">
        <svg width={size} height={size} className="transform -rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#e5e7eb"
            strokeWidth={stroke}
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={colors.stroke}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeWidth={stroke}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-lg font-bold text-gray-900">{score}</span>
        </div>
      </div>
      <span className="text-xs text-gray-600 mt-2 text-center">{label}</span>
    </div>
  );
}
