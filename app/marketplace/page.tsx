'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Clock, Users, DollarSign, Star, Shield, ArrowRight, Filter, Search, TrendingUp, Zap } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { marketplaceListings } from '@/lib/mock-data';

export default function MarketplacePage() {
  const [search, setSearch] = useState('');
  const [showBuyModal, setShowBuyModal] = useState<string | null>(null);
  const [buying, setBuying] = useState(false);
  const [bought, setBought] = useState<string | null>(null);

  const filtered = marketplaceListings.filter(
    (l) =>
      !search ||
      l.restaurantName.toLowerCase().includes(search.toLowerCase()) ||
      l.cuisine.toLowerCase().includes(search.toLowerCase())
  );

  async function handleBuy(id: string) {
    setBuying(true);
    await new Promise((r) => setTimeout(r, 2000));
    setBuying(false);
    setBought(id);
    setShowBuyModal(null);
  }

  return (
    <div className="min-h-screen bg-primary-900">
      <Navbar />

      <div className="pt-24 pb-16">
        {/* Header */}
        <div className="container mb-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="badge badge-info mb-3">
                <Zap size={11} /> Reservation Marketplace
              </div>
              <h1 className="font-display text-4xl font-bold mb-2">
                Snag a <span className="gradient-text">Hot Table</span>
              </h1>
              <p className="text-white/50 max-w-xl">
                Can&apos;t get a reservation? Browse transferable bookings from other diners.
                Anchor program guarantees secure, instant transfer on Solana.
              </p>
            </div>

            {/* Search */}
            <div className="flex items-center gap-2 glass rounded-xl px-4 py-2.5 min-w-[260px]">
              <Search size={16} className="text-white/40" />
              <input
                className="bg-transparent text-white placeholder-white/40 text-sm flex-1 outline-none"
                placeholder="Search restaurant or cuisine..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* How it works bar */}
        <div className="container mb-10">
          <div className="card border-accent-500/20 bg-gradient-to-r from-accent-500/08 to-primary-300/08">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
              {[
                { icon: '🔍', title: 'Browse Listings', desc: 'Find available slots at sold-out restaurants' },
                { icon: '💳', title: 'Pay & Transfer', desc: 'Anchor program instant transfer on Solana — zero fraud, SOL/USDC' },
                { icon: '🍽️', title: 'Dine & Earn', desc: 'Check in, earn your NFT, leave a verified review' },
              ].map(({ icon, title, desc }) => (
                <div key={title} className="flex flex-col items-center gap-2">
                  <div className="text-2xl">{icon}</div>
                  <div className="font-semibold text-sm">{title}</div>
                  <div className="text-xs text-white/50">{desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Listings */}
        <div className="container">
          <div className="flex items-center justify-between mb-6">
            <p className="text-sm text-white/50">
              <span className="text-white font-semibold">{filtered.length}</span> listings available
            </p>
            <div className="flex gap-2">
              <span className="badge badge-warning">
                <Clock size={10} /> Expires soon
              </span>
              <span className="badge badge-success">Instant transfer</span>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-24">
              <div className="text-5xl mb-4">🎟️</div>
              <h3 className="text-xl font-semibold mb-2">No listings found</h3>
              <p className="text-white/50">Try a different search or check back soon</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((listing) => (
                <div key={listing.id} className="card hover-lift border-white/10 group">
                  {/* Restaurant Image */}
                  <div className="relative rounded-xl overflow-hidden mb-4" style={{ height: '160px' }}>
                    <img
                      src={listing.restaurantImage}
                      alt={listing.restaurantName}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-3">
                      <span className="badge badge-warning">
                        <Clock size={10} /> {listing.hoursLeft}h left
                      </span>
                    </div>
                    <div className="absolute top-3 right-3">
                      <span className="badge badge-success">Transferable</span>
                    </div>
                  </div>

                  {/* Info */}
                  <h3 className="font-semibold text-lg mb-1">{listing.restaurantName}</h3>
                  <div className="flex items-center gap-2 text-sm text-white/50 mb-4">
                    <span>{listing.cuisine}</span>
                    <span>·</span>
                    <span>{listing.date}</span>
                    <span>·</span>
                    <span>{listing.time}</span>
                  </div>

                  <div className="flex items-center gap-4 text-sm mb-4">
                    <div className="flex items-center gap-1.5 text-white/60">
                      <Users size={14} />
                      <span>{listing.partySize} guests</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-white/60">
                      <Shield size={14} className="text-accent-500" />
                      <span>Original deposit: <span className="font-mono-price text-white">${listing.originalDeposit}</span></span>
                    </div>
                  </div>

                  {/* Pricing breakdown */}
                  <div className="glass rounded-xl p-3 mb-4 space-y-1.5 text-xs">
                    <div className="flex justify-between">
                      <span className="text-white/50">Listing price</span>
                      <span className="font-mono-price font-bold">${listing.listingPrice}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-white/50">Platform fee (5%)</span>
                      <span className="font-mono-price text-white/60">-${listing.platformFee}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-white/50">Restaurant cut (15%)</span>
                      <span className="font-mono-price text-white/60">-${listing.restaurantCut}</span>
                    </div>
                    <div className="border-t border-white/08 pt-1.5 flex justify-between">
                      <span className="text-white/50">Seller receives</span>
                      <span className="font-mono-price font-bold text-success">${listing.sellerReceives}</span>
                    </div>
                  </div>

                  {/* Seller */}
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-7 h-7 rounded-full gradient-primary flex items-center justify-center text-xs font-bold">
                      {listing.seller.charAt(0)}
                    </div>
                    <div className="text-xs text-white/50">
                      <span className="text-white font-medium">{listing.seller}</span> · ⭐ {listing.sellerRating}
                    </div>
                  </div>

                  {bought === listing.id ? (
                    <div className="w-full py-3 rounded-xl bg-success/20 text-success text-sm font-semibold text-center">
                      ✓ Reservation Transferred!
                    </div>
                  ) : (
                    <button
                      className="btn-primary w-full justify-center py-3"
                      onClick={() => setShowBuyModal(listing.id)}
                    >
                      Buy for ${listing.listingPrice} <ArrowRight size={15} />
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* List your reservation CTA */}
        <div className="container mt-16">
          <div className="card border-secondary-500/20 bg-gradient-to-br from-secondary-500/10 to-primary-300/10 text-center py-12">
            <div className="text-4xl mb-4">🎟️</div>
            <h2 className="font-display text-2xl font-bold mb-3">Plans changed?</h2>
            <p className="text-white/60 mb-6 max-w-md mx-auto">
              List your reservation on the marketplace instead of forfeiting your deposit. Someone else gets a great table — you get your money back.
            </p>
            <Link href="/dashboard">
              <button className="btn-primary">
                List My Reservation <ArrowRight size={16} />
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* Buy Modal */}
      {showBuyModal && (() => {
        const listing = marketplaceListings.find((l) => l.id === showBuyModal)!;
        return (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setShowBuyModal(null)} />
            <div className="relative card max-w-md w-full z-10 animate-slide-up border-accent-500/20">
              <h2 className="font-display text-xl font-bold mb-1">Confirm Purchase</h2>
              <p className="text-white/50 text-sm mb-5">{listing.restaurantName} · {listing.date} · {listing.time}</p>

              <div className="glass rounded-xl p-4 mb-5 space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-white/60">You pay</span><span className="font-mono-price font-bold text-xl text-accent-500">${listing.listingPrice}</span></div>
                <div className="flex justify-between"><span className="text-white/60">Original deposit assumed</span><span className="font-mono-price">${listing.originalDeposit}</span></div>
                <div className="border-t border-white/08 pt-2 flex justify-between">
                  <span className="text-white/60 font-medium">Total cost to you</span>
                  <span className="font-mono-price font-bold text-white">${listing.listingPrice + listing.originalDeposit}</span>
                </div>
              </div>

              <div className="card border-success/20 bg-success/05 mb-5 text-xs text-white/60">
                <Shield size={13} className="text-success inline mr-1.5" />
                Anchor PDA guarantees instant transfer on Solana. If the restaurant rejects, full refund is automatic.
              </div>

              <div className="flex gap-3">
                <button className="btn-secondary flex-1 justify-center" onClick={() => setShowBuyModal(null)}>Cancel</button>
                <button
                  className="btn-primary flex-1 justify-center"
                  onClick={() => handleBuy(listing.id)}
                  disabled={buying}
                >
                  {buying ? (
                    <span className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Transferring...
                    </span>
                  ) : `Confirm — $${listing.listingPrice}`}
                </button>
              </div>
            </div>
          </div>
        );
      })()}

      <Footer />
    </div>
  );
}
