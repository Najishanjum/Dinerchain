'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Calendar, Clock, Users, QrCode, Star, Award, Settings as SettingsIcon, ChevronRight, TrendingUp, Shield, Check, X, AlertCircle, Heart, Wallet as WalletIcon, ExternalLink } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { nftAchievements, reviews, restaurants } from '@/lib/mock-data';
import { useAppStore } from '@/store/useAppStore';
import RestaurantCard from '@/components/restaurant/RestaurantCard';

const tabs = ['Upcoming', 'Past', 'Favorites', 'Wallet', 'Reviews', 'NFTs', 'Settings'] as const;
type Tab = typeof tabs[number];

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, { cls: string; label: string; icon: React.ReactNode }> = {
    CONFIRMED: { cls: 'badge-success', label: 'Confirmed', icon: <Check size={10} /> },
    PENDING: { cls: 'badge-warning', label: 'Pending', icon: <Clock size={10} /> },
    COMPLETED: { cls: 'badge-info', label: 'Completed', icon: <Check size={10} /> },
    NO_SHOW: { cls: 'badge-error', label: 'No-Show', icon: <X size={10} /> },
    CANCELLED: { cls: 'badge-error', label: 'Cancelled', icon: <X size={10} /> },
  };
  const { cls, label, icon } = map[status] ?? { cls: 'badge-info', label: status, icon: null };
  return <span className={`badge ${cls}`}>{icon}{label}</span>;
}

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<Tab>('Upcoming');
  const { user, reservations, favorites, transactions, updateUser } = useAppStore();

  const upcoming = reservations.filter((r) => ['CONFIRMED', 'PENDING'].includes(r.status));
  const past = reservations.filter((r) => ['COMPLETED', 'NO_SHOW', 'CANCELLED'].includes(r.status));
  const earnedNFTs = nftAchievements.filter((n) => n.earned);
  const lockedNFTs = nftAchievements.filter((n) => !n.earned);
  const favoriteRestaurants = restaurants.filter(r => favorites.includes(r.id));

  const [editProfile, setEditProfile] = useState({ name: user?.name || '', email: user?.email || '', avatar: user?.avatar || '' });

  const tierProgress = {
    Bronze: { min: 0, max: 5, next: 'Silver' },
    Silver: { min: 5, max: 15, next: 'Gold' },
    Gold: { min: 15, max: 50, next: 'Platinum' },
    Platinum: { min: 50, max: 50, next: null },
  };
  const tier = user?.tier ?? 'Silver';
  const prog = tierProgress[tier];
  const pct = Math.min(100, ((user?.visitCount ?? 0) / prog.max) * 100);

  const rarityColors: Record<string, string> = {
    Common: 'badge-info',
    Uncommon: 'badge-success',
    Rare: 'badge-purple',
    Epic: 'badge-warning',
    Legendary: 'badge-gold',
  };

  return (
    <div className="min-h-screen bg-primary-900">
      <Navbar />

      <div className="pt-24 pb-16">
        <div className="container">
          {/* Profile Header */}
          <div className="card border-white/10 mb-8 bg-gradient-to-br from-primary-300/10 to-secondary-500/10">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 relative">
              <div className="w-20 h-20 rounded-2xl overflow-hidden gradient-primary flex items-center justify-center text-3xl font-bold shrink-0">
                {user?.avatar ? (
                  <img src={user.avatar} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                  user?.name.charAt(0)
                )}
              </div>
              <div className="flex-1">
                <h1 className="font-display text-2xl font-bold mb-1">{user?.name}</h1>
                <div className="flex flex-wrap items-center gap-3 text-sm text-white/60 mb-3">
                  <span>{user?.email}</span>
                  <span>·</span>
                  <span>{user?.visitCount} restaurants visited</span>
                  <span>·</span>
                  <span>{user?.reviewCount} reviews</span>
                </div>
                {/* Tier */}
                <div className="flex items-center gap-3">
                  <span className={`badge badge-gold font-bold text-sm`}>
                    {tier === 'Bronze' ? '🥉' : tier === 'Silver' ? '🥈' : tier === 'Gold' ? '🥇' : '💎'} {tier} Tier
                  </span>
                  <div className="flex-1 max-w-48">
                    <div className="flex justify-between text-xs text-white/40 mb-1">
                      <span>{user?.visitCount} visits</span>
                      <span>{prog.next ? `${prog.max} for ${prog.next}` : 'Max tier'}</span>
                    </div>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4 text-center shrink-0">
                <div>
                  <div className="text-2xl font-bold text-accent-500">{user?.nftCount}</div>
                  <div className="text-xs text-white/40">NFTs</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-warning">{user?.reviewCount}</div>
                  <div className="text-xs text-white/40">Reviews</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-success">${user?.totalSpent}</div>
                  <div className="text-xs text-white/40">Spent</div>
                </div>
              </div>

              {/* Personal QR Code for Check-in */}
              <div className="hidden md:flex flex-col items-center justify-center p-3 bg-white/05 rounded-xl border border-white/10 shrink-0">
                <img 
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=80x80&data=${encodeURIComponent(user?.name || 'User')}&color=ffffff&bgcolor=000000`} 
                  alt="Check-in QR" 
                  className="w-16 h-16 rounded-md mb-2 mix-blend-screen opacity-90"
                />
                <div className="text-[10px] font-mono-price text-white/50 uppercase tracking-widest flex items-center gap-1">
                  <QrCode size={10} /> Check-in ID
                </div>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-1 glass rounded-xl p-1 mb-8 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-2.5 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                  activeTab === tab ? 'gradient-primary text-white shadow' : 'text-white/50 hover:text-white'
                }`}
              >
                {tab}
                {tab === 'Upcoming' && upcoming.length > 0 && (
                  <span className="ml-2 bg-secondary-500 text-white text-xs rounded-full px-1.5 py-0.5">{upcoming.length}</span>
                )}
              </button>
            ))}
          </div>

          {/* Upcoming Reservations */}
          {activeTab === 'Upcoming' && (
            <div className="space-y-4 animate-fade-in">
              {upcoming.length === 0 ? (
                <div className="text-center py-20">
                  <div className="text-5xl mb-4">📅</div>
                  <h3 className="text-xl font-semibold mb-2">No upcoming reservations</h3>
                  <p className="text-white/50 mb-6">Discover restaurants and book your next table</p>
                  <Link href="/restaurants"><button className="btn-primary">Browse Restaurants</button></Link>
                </div>
              ) : upcoming.map((res) => (
                <div key={res.id} className="card hover-lift border-white/10">
                  <div className="flex flex-col sm:flex-row gap-4">
                    <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0">
                      <img src={res.restaurantImage} alt={res.restaurantName} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-3 mb-2">
                        <div>
                          <h3 className="font-semibold text-lg">{res.restaurantName}</h3>
                          <div className="flex items-center gap-3 text-sm text-white/60">
                            <span className="flex items-center gap-1"><Calendar size={13} />{res.date}</span>
                            <span className="flex items-center gap-1"><Clock size={13} />{res.time}</span>
                            <span className="flex items-center gap-1"><Users size={13} />{res.partySize} guests</span>
                          </div>
                        </div>
                        <StatusBadge status={res.status} />
                      </div>
                      <div className="flex items-center gap-2 mb-3">
                        <Shield size={13} className="text-accent-500" />
                        <span className="text-sm text-white/60">Deposit: <span className="font-mono-price text-accent-500 font-semibold">${res.deposit}</span></span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {/* QR Code display */}
                        <div className="flex items-center gap-2 glass rounded-lg px-3 py-1.5 text-xs font-mono-price text-white/60">
                          <QrCode size={13} /> {res.qrCode}
                        </div>
                        <a 
                          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(res.address || res.restaurantName)}`} 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="btn-secondary text-xs py-1.5 px-3 inline-flex items-center"
                        >
                          Get Directions
                        </a>
                        <button className="text-xs px-3 py-1.5 rounded-lg border border-error/30 text-error hover:bg-error/10 transition-colors">Cancel</button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Past Reservations */}
          {activeTab === 'Past' && (
            <div className="space-y-4 animate-fade-in">
              {past.map((res) => (
                <div key={res.id} className="card border-white/08 hover-lift">
                  <div className="flex flex-col sm:flex-row gap-4">
                    <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0">
                      <img src={res.restaurantImage} alt={res.restaurantName} className="w-full h-full object-cover opacity-80" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-3 mb-1">
                        <h3 className="font-semibold">{res.restaurantName}</h3>
                        <StatusBadge status={res.status} />
                      </div>
                      <div className="flex items-center gap-3 text-sm text-white/50 mb-2">
                        <span>{res.date}</span>
                        <span>{res.time}</span>
                        <span>{res.partySize} guests</span>
                      </div>
                      {res.status === 'COMPLETED' && (
                        <Link href={`/restaurants/${res.restaurantId}`}>
                          <button className="flex items-center gap-1.5 text-xs text-accent-500 hover:text-accent-300 transition-colors">
                            <Star size={12} className="fill-current" /> Leave Verified Review
                          </button>
                        </Link>
                      )}
                      {res.status === 'NO_SHOW' && (
                        <div className="flex items-center gap-2 text-xs text-error">
                          <AlertCircle size={12} />
                          <span>Deposit of ${res.deposit} was sent to the restaurant</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Favorites */}
          {activeTab === 'Favorites' && (
            <div className="space-y-6 animate-fade-in">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-2xl font-bold">Your Saved Restaurants</h2>
                <div className="badge badge-info">{favorites.length} Saved</div>
              </div>
              {favoriteRestaurants.length === 0 ? (
                <div className="text-center py-20 text-white/50">No saved restaurants yet.</div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {favoriteRestaurants.map(r => <RestaurantCard key={r.id} restaurant={r} />)}
                </div>
              )}
            </div>
          )}

          {/* Wallet / Transactions */}
          {activeTab === 'Wallet' && (
            <div className="space-y-6 animate-fade-in">
              <div className="flex items-center justify-between mb-2">
                <h2 className="font-display text-2xl font-bold">Transaction History</h2>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-[#14F195] animate-pulse" />
                  <div className="badge" style={{ background: '#9945FF22', color: '#9945FF', border: '1px solid #9945FF44' }}>Solana Network</div>
                </div>
              </div>
              <div className="card bg-primary-800/50 border-white/05 overflow-hidden p-0">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm whitespace-nowrap">
                    <thead className="bg-white/05 text-white/50">
                      <tr>
                        <th className="p-4 font-medium">Type</th>
                        <th className="p-4 font-medium">Restaurant</th>
                        <th className="p-4 font-medium">Amount</th>
                        <th className="p-4 font-medium">Date</th>
                        <th className="p-4 font-medium text-right">Tx Hash</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/05">
                      {transactions.map(tx => (
                        <tr key={tx.id} className="hover:bg-white/05 transition-colors">
                          <td className="p-4">
                            {tx.type === 'DEPOSIT' && <span className="badge badge-info">Deposit</span>}
                            {tx.type === 'REFUND' && <span className="badge badge-success">Refund</span>}
                            {tx.type === 'FORFEIT' && <span className="badge badge-error">Forfeited</span>}
                          </td>
                          <td className="p-4 font-medium">{tx.restaurantName}</td>
                          <td className="p-4 font-mono-price text-accent-500">${tx.amount} USDC</td>
                          <td className="p-4 text-white/60">{tx.date}</td>
                          <td className="p-4 text-right">
                            <a 
                              href={`https://solscan.io/tx/${tx.hash}?cluster=devnet`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center justify-end gap-1 text-[#14F195] hover:text-[#9945FF] transition-colors font-mono text-xs"
                            >
                              {tx.hash} <ExternalLink size={12} />
                            </a>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Reviews */}
          {activeTab === 'Reviews' && (
            <div className="space-y-4 animate-fade-in">
              {reviews.map((review) => (
                <div key={review.id} className="card border-white/08 hover-lift">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-semibold">Trattoria Roma</h3>
                      <div className="text-sm text-white/50">{review.date}</div>
                    </div>
                    <div className="flex gap-0.5">
                      {[1,2,3,4,5].map((i) => (
                        <Star key={i} size={14} className={i <= review.rating ? 'text-warning fill-warning' : 'text-white/20'} />
                      ))}
                    </div>
                  </div>
                  <div className="flex gap-2 mb-3">
                    <span className="badge badge-success">✓ Verified Diner</span>
                    <span className="badge badge-purple">Spent {review.spendTier}</span>
                  </div>
                  <p className="text-sm text-white/70">"{review.text}"</p>
                </div>
              ))}
            </div>
          )}

          {/* NFTs */}
          {activeTab === 'NFTs' && (
            <div className="animate-fade-in">
              <div className="mb-8">
                <h2 className="font-semibold text-xl mb-5">Earned Achievements</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5">
                  {earnedNFTs.map((nft) => (
                    <div key={nft.id} className="nft-border hover-lift cursor-pointer">
                      <div className="card bg-primary-800 border-0 rounded-2xl text-center p-5" style={{ borderRadius: '1.15rem' }}>
                        <div className="text-4xl mb-3">{nft.emoji}</div>
                        <div className="font-semibold text-sm mb-1">{nft.name}</div>
                        <div className="text-xs text-white/50 mb-2">{nft.description}</div>
                        <span className={`badge ${rarityColors[nft.rarity]} text-xs`}>{nft.rarity}</span>
                        {nft.date && <div className="text-xs text-white/30 mt-2">{nft.date}</div>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h2 className="font-semibold text-xl mb-2">Locked Achievements</h2>
                <p className="text-sm text-white/40 mb-5">Keep dining to unlock these rare NFTs</p>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5">
                  {lockedNFTs.map((nft) => (
                    <div key={nft.id} className="card border-white/05 text-center p-5 opacity-40 grayscale">
                      <div className="text-4xl mb-3">{nft.emoji}</div>
                      <div className="font-semibold text-sm mb-1">{nft.name}</div>
                      <div className="text-xs text-white/50 mb-2">{nft.description}</div>
                      <span className={`badge ${rarityColors[nft.rarity]} text-xs`}>{nft.rarity}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Settings */}
          {activeTab === 'Settings' && (
            <div className="max-w-lg animate-fade-in space-y-6">
              <div className="card border-white/10 p-6">
                <h3 className="font-semibold text-lg mb-4">Profile Information</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs text-white/50 mb-1">Display Name</label>
                    <input 
                      type="text" 
                      className="input" 
                      value={editProfile.name}
                      onChange={(e) => setEditProfile({...editProfile, name: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-white/50 mb-1">Email Address</label>
                    <input 
                      type="email" 
                      className="input" 
                      value={editProfile.email}
                      onChange={(e) => setEditProfile({...editProfile, email: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-white/50 mb-2">Profile Image</label>
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                      <label className="btn-secondary text-sm cursor-pointer whitespace-nowrap justify-center w-full sm:w-auto">
                        Upload Image
                        <input 
                          type="file" 
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              const reader = new FileReader();
                              reader.onloadend = () => {
                                setEditProfile({...editProfile, avatar: reader.result as string});
                              };
                              reader.readAsDataURL(file);
                            }
                          }}
                        />
                      </label>
                      <input 
                        type="url" 
                        className="input flex-1" 
                        placeholder="Or paste an image URL..."
                        value={editProfile.avatar}
                        onChange={(e) => setEditProfile({...editProfile, avatar: e.target.value})}
                      />
                    </div>
                    {editProfile.avatar && (
                      <div className="mt-3 flex items-center gap-3 bg-white/05 p-2 rounded-xl border border-white/05 w-fit">
                        <img src={editProfile.avatar} alt="Preview" className="w-10 h-10 rounded-lg object-cover" />
                        <span className="text-xs text-white/40 font-medium pr-2">Preview</span>
                      </div>
                    )}
                  </div>
                  <button 
                    onClick={() => updateUser({ name: editProfile.name, email: editProfile.email, avatar: editProfile.avatar })}
                    className="btn-primary w-full justify-center mt-2"
                  >
                    Save Changes
                  </button>
                </div>
              </div>

              {['Notification Preferences', 'Linked Wallets', 'Payment Methods', 'Privacy & Data', 'Security'].map((item) => (
                <div key={item} className="card border-white/08 hover-lift cursor-pointer flex items-center justify-between">
                  <span className="font-medium">{item}</span>
                  <ChevronRight size={18} className="text-white/40" />
                </div>
              ))}
              <button className="w-full py-3 rounded-xl border border-error/30 text-error hover:bg-error/10 transition-colors text-sm font-medium">
                Sign Out
              </button>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}
