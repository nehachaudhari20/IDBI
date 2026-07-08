'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronDown, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { IDBILogo } from '@/components/idbi-logo';
import { cn } from '@/lib/utils';

const navItems = [
  {
    label: 'Personal',
    href: '/personal',
    hasDropdown: true,
    items: ['Savings Account', 'Current Account', 'Fixed Deposits', 'Loans', 'Cards'],
  },
  {
    label: 'Corporate',
    href: '/corporate',
    hasDropdown: true,
    items: ['Business Banking', 'Trade Finance', 'Treasury', 'Cash Management'],
  },
  {
    label: 'MSME',
    href: '/msme',
    highlight: true,
  },
  {
    label: 'Loans',
    href: '/loans',
    hasDropdown: true,
    items: ['Business Loan', 'Working Capital', 'Equipment Finance', 'Term Loan'],
  },
  {
    label: 'Services',
    href: '/services',
    hasDropdown: true,
    items: ['Digital Banking', 'Mobile Banking', 'UPI', 'Internet Banking'],
  },
  {
    label: 'About',
    href: '/about',
  },
];

export function PublicNavbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <IDBILogo variant="full" size="md" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => item.hasDropdown && setActiveDropdown(item.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  href={item.href}
                  className={cn(
                    'px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 flex items-center gap-1',
                    item.highlight
                      ? 'text-idbi-primary bg-idbi-primary/5'
                      : 'text-gray-600 hover:text-idbi-primary hover:bg-gray-50'
                  )}
                >
                  {item.label}
                  {item.hasDropdown && <ChevronDown className="w-4 h-4" />}
                </Link>

                {/* Dropdown */}
                {item.hasDropdown && activeDropdown === item.label && (
                  <div className="absolute top-full left-0 mt-1 w-48 bg-white rounded-xl shadow-lg border border-gray-100 py-2 animate-fade-in">
                    {item.items?.map((subItem) => (
                      <Link
                        key={subItem}
                        href={`${item.href}/${subItem.toLowerCase().replace(/\s+/g, '-')}`}
                        className="block px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-idbi-primary transition-colors"
                      >
                        {subItem}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Right Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <Link href="/auth/signin">
              <Button variant="ghost" className="text-gray-600">
                Login
              </Button>
            </Link>
            <Link href="/auth/signup">
              <Button className="bg-idbi-primary hover:bg-idbi-primary-dark text-white rounded-lg px-6">
                Apply Now
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 animate-fade-in">
          <div className="px-4 py-4 space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={cn(
                  'block px-4 py-3 rounded-lg text-sm font-medium',
                  item.highlight
                    ? 'text-idbi-primary bg-idbi-primary/5'
                    : 'text-gray-600 hover:bg-gray-50'
                )}
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-4 space-y-2">
              <Link href="/auth/signin" onClick={() => setIsMenuOpen(false)}>
                <Button variant="outline" className="w-full">
                  Login
                </Button>
              </Link>
              <Link href="/auth/signup" onClick={() => setIsMenuOpen(false)}>
                <Button className="w-full bg-idbi-primary hover:bg-idbi-primary-dark">
                  Apply Now
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
