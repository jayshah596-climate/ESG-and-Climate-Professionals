import type { Metadata } from 'next';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { ThemeProvider } from '@/components/ThemeProvider';

export const metadata: Metadata = {
  title: {
    default: 'ESG & Climate Portfolio Hub',
    template: '%s | ESG & Climate Portfolio Hub',
  },
  description:
    'Discover and connect with leading ESG and climate professionals worldwide. Browse portfolios from climate risk analysts, sustainable finance specialists, net zero strategists, and more.',
  keywords: [
    'ESG professionals',
    'climate risk',
    'sustainable finance',
    'TCFD',
    'net zero',
    'carbon markets',
    'ESG consultant',
    'climate data scientist',
    'CSRD',
    'ISSB',
  ],
  openGraph: {
    type: 'website',
    title: 'ESG & Climate Portfolio Hub',
    description: 'Discover top ESG and climate professionals worldwide.',
    siteName: 'ESG & Climate Portfolio Hub',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ESG & Climate Portfolio Hub',
    description: 'Discover top ESG and climate professionals worldwide.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <ThemeProvider>
          <div className="min-h-screen flex flex-col bg-[var(--color-bg)]">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
