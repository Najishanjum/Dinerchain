'use client';
import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { Search, MapPin, ChevronRight, Star, Shield, TrendingUp, Award, Zap, Users, ArrowRight } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import RestaurantCard from '@/components/restaurant/RestaurantCard';
import SolanaAnchorBadge from '@/components/shared/SolanaAnchorBadge';
import { restaurants } from '@/lib/mock-data';

function AnimatedCounter({ end, duration = 2000, prefix = '', suffix = '' }: { end: number; duration?: number; prefix?: string; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    let start = 0;
    const step = end / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) { setCount(end); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [end, duration]);
  return <span ref={ref}>{prefix}{count.toLocaleString()}{suffix}</span>;
}

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [cuisine, setCuisine] = useState('');
  const [date, setDate] = useState('');

  const featured = restaurants.slice(0, 4);
  const trending = restaurants.filter(r => r.tags.includes('Trending'));

  return (
    <div className="min-h-screen bg-primary-900">
      <Navbar />

      {/* Hero */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background Image (User's Sunset Image) */}
        <div
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat transition-transform duration-1000 scale-105"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=2000')" }}
        />

        {/* Overlays for readability and black/yellow theme */}
        <div className="absolute inset-0 z-0 bg-black/70" />
        <div className="absolute inset-0 z-0 bg-gradient-to-r from-black via-black/80 to-transparent" />
        <div className="absolute inset-0 z-0 bg-gradient-to-t from-primary-900 via-transparent to-transparent" />

        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent-500/20 rounded-full blur-[100px] animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-secondary-500/10 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '1s' }} />
        </div>

        {/* Side Chain Decorative Element */}
        <div className="absolute left-4 top-0 bottom-0 w-8 z-0 hidden lg:flex flex-col items-center justify-start opacity-30">
          {Array.from({ length: 30 }).map((_, i) => (
            <div key={i} className="flex flex-col items-center">
              <div className="w-4 h-8 rounded-full border-4 border-accent-500/50" />
              <div className="w-1 h-2 bg-accent-500/50" />
            </div>
          ))}
        </div>

        {/* Floating Elements */}
        <div className="absolute right-8 top-32 hidden lg:block animate-fade-in transition-all duration-700" style={{ animationDelay: '0.2s' }}>
          <div className="glass-dark border border-[#9945FF]/30 rounded-2xl p-4 w-56 shadow-[0_0_30px_rgba(153,69,255,0.2)]">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-[#9945FF]/20 flex items-center justify-center">
                <Shield size={18} className="text-[#9945FF]" />
              </div>
              <div>
                <div className="text-xs text-white/50">Anchor Program</div>
                <div className="text-sm font-semibold text-[#14F195]">PDA Escrow Locked</div>
              </div>
            </div>
            <div className="text-xs text-white/40">7xKX...AsU • 40 USDC</div>
          </div>
        </div>

        <div className="absolute right-32 top-64 hidden lg:block animate-fade-in transition-all duration-700" style={{ animationDelay: '0.4s' }}>
          <div className="glass-dark border border-[#14F195]/30 rounded-2xl p-4 w-48 shadow-[0_0_30px_rgba(20,241,149,0.15)]">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-2xl">🏆</span>
              <div>
                <div className="text-xs text-white/50">Metaplex NFT</div>
                <div className="text-sm font-semibold text-[#14F195]">Dining Passport</div>
              </div>
            </div>
            <div className="badge badge-gold w-full justify-center">Legendary</div>
          </div>
        </div>

        <div className="absolute left-16 bottom-40 hidden lg:block animate-fade-in transition-all duration-700" style={{ animationDelay: '0.6s' }}>
          <div className="glass-dark border border-white/10 rounded-2xl p-4 w-52">
            <div className="flex items-center gap-2 mb-2">
              <div className="text-[#14F195] text-sm">★★★★★</div>
            </div>
            <div className="text-sm font-medium mb-1">Verified Diner Review</div>
            <div className="text-xs text-white/50">&quot;Proof-of-dining NFT on Solana&quot; ✓</div>
          </div>
        </div>

        <div className="container relative z-10 pt-24 pb-16">
          <div className="max-w-3xl mx-auto text-center">
            <SolanaAnchorBadge variant="inline" />

            <h1 className="font-display text-5xl md:text-7xl font-bold leading-tight mb-6 tracking-tight">
              Book the table.<br />
              <span className="gradient-text-animated drop-shadow-[0_0_15px_rgba(255,215,0,0.5)]">Own the moment.</span>
            </h1>
            <p className="text-lg md:text-xl text-white/60 mb-8 max-w-2xl mx-auto leading-relaxed">
              Anchor PDA escrow prevents no-shows on Solana. Earn Metaplex dining NFTs for every meal. Only verified diners can leave reviews.
            </p>

            {/* Solana Anchor Banner */}
            <div className="mb-6">
              <SolanaAnchorBadge variant="hero" />
            </div>

            {/* Search Bar */}
            <div className="glass rounded-2xl p-3 flex flex-col md:flex-row gap-3 max-w-2xl mx-auto shadow-2xl">
              <div className="flex-1 flex items-center gap-2 px-3">
                <MapPin size={18} className="text-white/40 shrink-0" />
                <input
                  className="bg-transparent text-white placeholder-white/40 text-sm flex-1 outline-none"
                  placeholder="City or neighborhood..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <div className="w-px bg-white/10 hidden md:block" />
              <div className="flex-1 flex items-center gap-2 px-3">
                <Search size={18} className="text-white/40 shrink-0" />
                <input
                  className="bg-transparent text-white placeholder-white/40 text-sm flex-1 outline-none"
                  placeholder="Cuisine or restaurant..."
                  value={cuisine}
                  onChange={(e) => setCuisine(e.target.value)}
                />
              </div>
              <div className="w-px bg-white/10 hidden md:block" />
              <div className="flex-1 flex items-center gap-2 px-3">
                <input
                  type="date"
                  className="bg-transparent text-white/70 text-sm flex-1 outline-none"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
              </div>
              <Link href="/restaurants">
                <button className="btn-primary w-full md:w-auto whitespace-nowrap text-black font-bold">
                  <Search size={16} /> Search
                </button>
              </Link>
            </div>

            {/* Quick tags */}
            <div className="flex flex-wrap justify-center gap-2 mt-4">
              {['🍝 Italian', '🍣 Japanese', '🥩 Steakhouse', '🥗 Vegan', '🇫🇷 French'].map((tag) => (
                <Link key={tag} href="/restaurants">
                  <span className="glass text-white/60 hover:text-white text-xs px-3 py-1.5 rounded-full cursor-pointer transition-all hover:bg-white/10">
                    {tag}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 border-y border-white/08">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: 'Saved from No-Shows', value: 2100000, prefix: '$', icon: Shield, color: 'text-success' },
              { label: 'Verified Diners', value: 15000, suffix: '+', icon: Users, color: 'text-accent-500' },
              { label: 'Partner Restaurants', value: 1200, suffix: '+', icon: TrendingUp, color: 'text-secondary-500' },
              { label: 'NFTs Minted', value: 48500, suffix: '+', icon: Award, color: 'text-warning' },
            ].map(({ label, value, prefix, suffix, icon: Icon, color }) => (
              <div key={label} className="text-center">
                <Icon size={24} className={`${color} mx-auto mb-2`} />
                <div className={`text-3xl font-bold font-mono-price mb-1 ${color}`}>
                  <AnimatedCounter end={value} prefix={prefix ?? ''} suffix={suffix ?? ''} />
                </div>
                <div className="text-sm text-white/50">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Restaurants */}
      <section className="section">
        <div className="container">
          <div className="flex items-end justify-between mb-10">
            <div>
              <div className="badge badge-info mb-3">Featured</div>
              <h2 className="font-display text-4xl font-bold">Tonight&apos;s Best Tables</h2>
              <p className="text-white/50 mt-2">Curated picks with verified reviews and smart-contract deposits</p>
            </div>
            <Link href="/restaurants" className="hidden md:flex items-center gap-2 text-sm text-accent-500 hover:text-accent-300 transition-colors">
              View all <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map((r) => (
              <RestaurantCard key={r.id} restaurant={r} />
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section bg-primary-800/30">
        <div className="container">
          <div className="text-center mb-14">
            <div className="badge badge-purple mb-3">How It Works</div>
            <h2 className="font-display text-4xl font-bold mb-4">Dining reimagined on Solana</h2>
            <p className="text-white/50 max-w-xl mx-auto">Three simple steps powered by the Anchor program — the most trustworthy dining experience on-chain.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                icon: '💳',
                title: 'SOL/USDC Escrow Deposit',
                desc: 'An Anchor PDA escrow holds your SOL or USDC deposit. Auto-refunded on check-in via the Bitezy program, forfeited to the restaurant on no-show.',
                color: 'from-secondary-500/20 to-primary-300/20',
                badge: 'badge-error',
                badgeText: 'No-Show Prevention',
              },
              {
                step: '02',
                icon: '🍽️',
                title: 'Dine & Earn a Metaplex NFT',
                desc: 'Check in via QR code. After your meal, a "Proof of Dining" NFT is minted to your Solana wallet via Metaplex — your on-chain dining passport.',
                color: 'from-[#9945FF]/20 to-primary-300/20',
                badge: 'badge-info',
                badgeText: 'Metaplex Verified',
              },
              {
                step: '03',
                icon: '⭐',
                title: 'Leave a Verified Review',
                desc: 'Only real diners can review. Your Metaplex NFT unlocks the review portal — zero fake reviews, ever. The most trustworthy food ratings on Solana.',
                color: 'from-[#14F195]/10 to-secondary-500/20',
                badge: 'badge-warning',
                badgeText: 'NFT-Gated',
              },
            ].map(({ step, icon, title, desc, color, badge, badgeText }) => (
              <div key={step} className={`card hover-lift bg-gradient-to-br ${color} border-white/10`}>
                <div className="text-5xl mb-4">{icon}</div>
                <div className="text-6xl font-display font-bold text-white/05 -mt-12 -mr-2 text-right mb-2">{step}</div>
                <span className={`badge ${badge} mb-3`}>{badgeText}</span>
                <h3 className="text-xl font-semibold mb-3">{title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NFT Tiers */}
      <section className="section">
        <div className="container">
          <div className="text-center mb-14">
            <div className="badge badge-gold mb-3">Loyalty Program</div>
            <h2 className="font-display text-4xl font-bold mb-4">Earn your dining legacy</h2>
            <p className="text-white/50 max-w-xl mx-auto">Every meal builds your on-chain reputation. Unlock exclusive perks, VIP tables, and chef meet & greets.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { tier: 'Bronze', emoji: '🥉', label: 'Foodie', desc: '5 restaurants', perk: '5% off deposits', color: '#cd7f32', visited: 5 },
              { tier: 'Silver', emoji: '🥈', label: 'Gastronome', desc: '15 restaurants', perk: 'Free cancellation 1x/month', color: '#c0c0c0', visited: 15 },
              { tier: 'Gold', emoji: '🥇', label: 'Connoisseur', desc: '50 restaurants', perk: 'VIP tables & chef meets', color: '#ffd700', visited: 50 },
              { tier: 'Platinum', emoji: '💎', label: 'Insider', desc: 'Invite only', perk: 'Zero fees & private events', color: '#e5e4e2', visited: null },
            ].map(({ tier, emoji, label, desc, perk, color, visited }) => (
              <div key={tier} className="card hover-lift text-center border-white/10">
                <div className="text-4xl mb-3">{emoji}</div>
                <div className="text-lg font-bold mb-0.5" style={{ color }}>{tier}</div>
                <div className="text-xs text-white/40 uppercase tracking-widest mb-3">{label}</div>
                <div className="text-sm text-white/60 mb-4">{desc}</div>
                <div className="text-xs text-white/40 bg-white/05 rounded-lg p-2 leading-relaxed">{perk}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trending */}
      <section className="section bg-primary-800/30">
        <div className="container">
          <div className="flex items-end justify-between mb-10">
            <div>
              <div className="badge badge-error mb-3">🔥 Trending Now</div>
              <h2 className="font-display text-4xl font-bold">Most Booked This Week</h2>
            </div>
            <Link href="/restaurants" className="hidden md:flex items-center gap-2 text-sm text-accent-500 hover:text-accent-300 transition-colors">
              View all <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {restaurants.slice(0, 3).map((r) => (
              <RestaurantCard key={r.id} restaurant={r} featured />
            ))}
          </div>
        </div>
      </section>

      {/* Secondary Market CTA */}
      <section className="section">
        <div className="container">
          <div className="card border-accent-500/20 bg-gradient-to-br from-accent-500/10 to-primary-300/10 hover-lift">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              <div>
                <div className="badge badge-info mb-4">New Feature</div>
                <h2 className="font-display text-3xl font-bold mb-3">Can&apos;t make it? List your reservation.</h2>
                <p className="text-white/60 max-w-lg leading-relaxed">
                  Got a hot table but plans changed? List it on our marketplace. Someone else gets a coveted spot, you recoup your deposit — restaurant gets a cut too.
                </p>
              </div>
              <div className="flex flex-col gap-3 shrink-0">
                <Link href="/marketplace">
                  <button className="btn-accent whitespace-nowrap">
                    Browse Marketplace <ArrowRight size={16} />
                  </button>
                </Link>
                <Link href="/marketplace">
                  <button className="btn-secondary whitespace-nowrap justify-center text-sm">
                    List a Reservation
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section">
        <div className="container text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="font-display text-5xl font-bold mb-6">
              Ready to dine <span className="text-[#14F195]">on Solana</span>?
            </h2>
            <p className="text-white/60 text-lg mb-6">
              Join 15,000+ diners who&apos;ve made the switch to verified, trustworthy dining experiences on-chain.
            </p>
            <div className="mb-8">
              <SolanaAnchorBadge variant="card" />
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/restaurants">
                <button className="btn-primary text-base px-8 py-4">
                  Find a Table Tonight <ArrowRight size={18} />
                </button>
              </Link>
              <Link href="/auth">
                <button className="btn-secondary text-base px-8 py-4">
                  Create Free Account
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
