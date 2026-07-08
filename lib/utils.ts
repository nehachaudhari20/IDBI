import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatCompactCurrency(amount: number): string {
  if (amount >= 10000000) {
    return `₹${(amount / 10000000).toFixed(1)}Cr`;
  }
  if (amount >= 100000) {
    return `₹${(amount / 100000).toFixed(1)}L`;
  }
  return formatCurrency(amount);
}

export function formatPercentage(value: number): string {
  return `${value.toFixed(1)}%`;
}

export function formatDate(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(d);
}

export function formatRelativeDate(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  const now = new Date();
  const diff = now.getTime() - d.getTime();
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));

  if (days === 0) return 'Today';
  if (days === 1) return 'Yesterday';
  if (days < 7) return `${days} days ago`;
  if (days < 30) return `${Math.floor(days / 7)} weeks ago`;
  return formatDate(d);
}

export function getHealthColor(score: number): string {
  if (score >= 80) return 'text-emerald-600';
  if (score >= 60) return 'text-amber-600';
  if (score >= 40) return 'text-orange-600';
  return 'text-red-600';
}

export function getHealthBgColor(score: number): string {
  if (score >= 80) return 'bg-emerald-50';
  if (score >= 60) return 'bg-amber-50';
  if (score >= 40) return 'bg-orange-50';
  return 'bg-red-50';
}

export function getRiskBadge(risk: string): { variant: string; label: string } {
  switch (risk) {
    case 'low':
      return { variant: 'bg-emerald-100 text-emerald-700', label: 'Low Risk' };
    case 'medium':
      return { variant: 'bg-amber-100 text-amber-700', label: 'Medium Risk' };
    case 'high':
      return { variant: 'bg-orange-100 text-orange-700', label: 'High Risk' };
    case 'critical':
      return { variant: 'bg-red-100 text-red-700', label: 'Critical' };
    default:
      return { variant: 'bg-gray-100 text-gray-700', label: 'Unknown' };
  }
}

export function getStatusBadge(status: string): { variant: string; label: string } {
  switch (status) {
    case 'pending':
      return { variant: 'bg-gray-100 text-gray-700', label: 'Pending' };
    case 'under_review':
      return { variant: 'bg-blue-100 text-blue-700', label: 'Under Review' };
    case 'approved':
      return { variant: 'bg-emerald-100 text-emerald-700', label: 'Approved' };
    case 'rejected':
      return { variant: 'bg-red-100 text-red-700', label: 'Rejected' };
    case 'clarification_needed':
      return { variant: 'bg-amber-100 text-amber-700', label: 'Clarification Needed' };
    default:
      return { variant: 'bg-gray-100 text-gray-700', label: status };
  }
}
