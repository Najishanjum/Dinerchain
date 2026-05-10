'use client';
import Link from 'next/link';
import { Utensils, Globe, Share2, Link2, Code2 } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-white/08 bg-primary-900/80 backdrop-blur-sm mt-20">
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl gradient-primary flex items-center justify-center">
                <Utensils size={18} className="text-white" />
              </div>
              <span className="font-display font-bold text-xl">
                Bite<span className="gradient-text">zy</span>
              </span>
            </div>
            <p className="text-sm text-white/50 leading-relaxed mb-6">
              The future of restaurant reservations on Solana. Anchor-secured PDA escrow, Metaplex dining NFTs, and zero fake bookings.
            </p>
            <div className="flex gap-3">
              {[Globe, Share2, Link2, Code2].map((Icon, i) => (
                <button key={i} className="w-9 h-9 rounded-xl glass flex items-center justify-center hover:bg-white/10 transition-colors">
                  <Icon size={16} className="text-white/60" />
                </button>
              ))}
            </div>
          </div>

          {/* Platform */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-widest text-white/40 mb-4">Platform</h4>
            <ul className="space-y-3">
              {['Browse Restaurants', 'Reservation Marketplace', 'NFT Achievements', 'Verified Reviews', 'For Restaurant Owners'].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-sm text-white/60 hover:text-white transition-colors">{item}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-widest text-white/40 mb-4">Company</h4>
            <ul className="space-y-3">
              {['About Us', 'Blog', 'Careers', 'Press Kit', 'Partner Program', 'Contact'].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-sm text-white/60 hover:text-white transition-colors">{item}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-widest text-white/40 mb-4">Stay in the loop</h4>
            <p className="text-sm text-white/50 mb-4">Get early access updates and exclusive dining drops.</p>
            <div className="flex flex-col gap-2">
              <input className="input text-sm" placeholder="your@email.com" />
              <button className="btn-primary justify-center text-sm py-2.5">Subscribe</button>
            </div>
            <div className="mt-6">
              <p className="text-xs text-white/30 uppercase tracking-widest mb-3">Powered by</p>
              <div className="flex items-center gap-2 bg-black/40 w-fit px-4 py-2 rounded-xl border border-white/05">
                <img 
                  src="https://upload.wikimedia.org/wikipedia/en/b/b9/Solana_logo.png" 
                  alt="Solana" 
                  className="h-5 object-contain" 
                  onError={(e) => { e.currentTarget.src = "https://cryptologos.cc/logos/solana-sol-logo.png"; }}
                />
                <span className="font-display font-bold tracking-widest text-sm text-white/90">SOLANA</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/08 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/30">© 2026 Bitezy. All rights reserved.</p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((item) => (
              <Link key={item} href="#" className="text-sm text-white/30 hover:text-white/60 transition-colors">{item}</Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
