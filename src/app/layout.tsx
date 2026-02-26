import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Aurora Luxe Travel | Beyond First Class',
  description:
    'Ultra-premium, concierge-level travel experiences crafted for the world\'s most discerning voyagers. Private jets, superyachts, Michelin trails, and bespoke itineraries.',
  keywords: ['luxury travel', 'concierge travel', 'private jet', 'superyacht', 'bespoke itinerary', 'aurora luxe'],
  openGraph: {
    title: 'Aurora Luxe Travel | Beyond First Class',
    description:
      'Ultra-premium, concierge-level travel experiences crafted for the world\'s most discerning voyagers.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Aurora Luxe Travel',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Aurora Luxe Travel | Beyond First Class',
    description:
      'Ultra-premium, concierge-level travel experiences crafted for the world\'s most discerning voyagers.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
