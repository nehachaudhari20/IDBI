import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Toaster } from '@/components/ui/sonner';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'IDBI Sutra - AI-Powered Credit Intelligence Platform for MSMEs',
  description:
    'Transform fragmented financial data into trusted lending intelligence through Financial Identity, Explainable Underwriting and Continuous Monitoring.',
  keywords: ['IDBI Bank', 'MSME', 'Credit Intelligence', 'Banking', 'Financial Health', 'AI Underwriting'],
  authors: [{ name: 'IDBI Bank' }],
  openGraph: {
    title: 'IDBI Sutra - AI-Powered Credit Intelligence Platform',
    description: 'Transform fragmented financial data into trusted lending intelligence.',
    type: 'website',
    locale: 'en_IN',
    siteName: 'IDBI Sutra',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className={inter.className}>
        {children}
        <Toaster position="top-right" richColors closeButton />
      </body>
    </html>
  );
}
