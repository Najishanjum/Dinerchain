import type { Metadata } from 'next';
import { Outfit, Cormorant_Garamond, DM_Mono } from 'next/font/google';
import './globals.css';
import Chatbot from '@/components/shared/Chatbot';

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
});

const dmMono = DM_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-dm-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Bitezy — Solana Restaurant Reservations',
  description:
    'Book tables with Anchor program deposits on Solana. Earn Metaplex dining NFTs. Leave verified reviews. The future of restaurant reservations on-chain.',
  keywords: 'restaurant reservations, solana, anchor program, NFT dining, no-show prevention, verified reviews, USDC, SPL token',
  openGraph: {
    title: 'Bitezy — Solana Restaurant Reservations',
    description: 'Book tables with Anchor PDA escrow on Solana. Earn Metaplex dining NFTs.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${outfit.variable} ${cormorant.variable} ${dmMono.variable}`}>
      <body className="bg-primary-900 text-white antialiased">
        {children}
        <Chatbot />
      </body>
    </html>
  );
}
