'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Star, MapPin, Clock, Phone, Shield, ChevronLeft, ChevronRight, Check, Users, TrendingUp, Award } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { restaurants, reviews } from '@/lib/mock-data';

export default function RestaurantDetailPage() {
  const { id } = useParams<{ id: string }>();
  const restaurant = restaurants.find((r) => r.id === id) ?? restaurants[0];
  const restaurantReviews = reviews.filter((r) => r.restaurantId === id || reviews.slice(0, 3));

  const [activeImage, setActiveImage] = useState(0);
  const [selectedSlot, setSelectedSlot] = useState('');
  const [partySize, setPartySize] = useState(2);
  const [activeTab, setActiveTab] = useState<'about' | 'menu' | 'reviews'>('about');

  const deposit = restaurant.depositPerPerson * partySize;

  function Stars({ rating }: { rating: number }) {
    return (
      <div className="flex gap-0.5">
        {[1, 2, 3, 4, 5].map((i) => (
          <Star key={i} size={14} className={i <= rating ? 'text-warning fill-warning' : 'text-white/20'} />
        ))}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-primary-900">
      <Navbar />

      <div className="pt-20">
        {/* Back */}
        <div className="container py-4">
          <Link href="/restaurants" className="flex items-center gap-2 text-sm text-white/50 hover:text-white transition-colors w-fit">
            <ChevronLeft size={16} /> Back to Restaurants
          </Link>
        </div>

        {/* Image Gallery */}
        <div className="container mb-8">
          <div className="relative rounded-3xl overflow-hidden" style={{ height: '400px' }}>
            <img
              src={restaurant.images[activeImage]}
              alt={restaurant.name}
              className="w-full h-full object-cover transition-all duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

            {/* Nav arrows */}
            {restaurant.images.length > 1 && (
              <>
                <button
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 glass rounded-full flex items-center justify-center hover:bg-white/20 transition-colors"
                  onClick={() => setActiveImage((p) => (p - 1 + restaurant.images.length) % restaurant.images.length)}
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 glass rounded-full flex items-center justify-center hover:bg-white/20 transition-colors"
                  onClick={() => setActiveImage((p) => (p + 1) % restaurant.images.length)}
                >
                  <ChevronRight size={20} />
                </button>
              </>
            )}

            {/* Thumbnails */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
              {restaurant.images.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`w-2 h-2 rounded-full transition-all ${i === activeImage ? 'bg-white w-6' : 'bg-white/40'}`}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">
                <div>
                  <h1 className="font-display text-4xl font-bold mb-2">{restaurant.name}</h1>
                  <div className="flex flex-wrap items-center gap-3 text-sm text-white/60">
                    <span>{restaurant.cuisine}</span>
                    <span>·</span>
                    <span>{restaurant.priceRange}</span>
                    <span>·</span>
                    <span className="flex items-center gap-1"><MapPin size={12} />{restaurant.neighborhood}</span>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <div className="flex items-center gap-2">
                    <Star size={20} className="text-warning fill-warning" />
                    <span className="text-2xl font-bold">{restaurant.rating}</span>
                    <span className="text-white/50 text-sm">({restaurant.reviewCount} reviews)</span>
                  </div>
                  <div className="flex gap-2">
                    {restaurant.tags.map((tag) => (
                      <span key={tag} className="badge badge-info">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Booking indicator */}
              <div className="card border-secondary-500/20 bg-secondary-500/05 mb-6">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2 text-sm">
                    <TrendingUp size={16} className="text-secondary-500" />
                    <span><strong className="text-secondary-500">{restaurant.bookedPercent}%</strong> booked this week</span>
                  </div>
                  <span className="text-xs text-white/40">High demand</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${restaurant.bookedPercent}%` }} />
                </div>
              </div>

              {/* Tabs */}
              <div className="flex gap-1 glass rounded-xl p-1 mb-6 w-fit">
                {(['about', 'menu', 'reviews'] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-5 py-2 rounded-lg text-sm font-medium capitalize transition-all ${
                      activeTab === tab ? 'gradient-primary text-white shadow' : 'text-white/50 hover:text-white'
                    }`}
                  >
                    {tab === 'reviews' ? `Reviews (${restaurant.reviewCount})` : tab.charAt(0).toUpperCase() + tab.slice(1)}
                  </button>
                ))}
              </div>

              {/* About Tab */}
              {activeTab === 'about' && (
                <div className="animate-fade-in space-y-6">
                  <div className="card">
                    <p className="text-white/70 leading-relaxed">{restaurant.description}</p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="card border-white/08">
                      <div className="flex items-center gap-2 text-white/50 text-sm mb-1"><MapPin size={14} />Address</div>
                      <p className="text-sm font-medium">{restaurant.address}</p>
                    </div>
                    <div className="card border-white/08">
                      <div className="flex items-center gap-2 text-white/50 text-sm mb-1"><Clock size={14} />Hours</div>
                      <p className="text-sm font-medium">{restaurant.openHours}</p>
                    </div>
                    <div className="card border-white/08">
                      <div className="flex items-center gap-2 text-white/50 text-sm mb-1"><Phone size={14} />Phone</div>
                      <p className="text-sm font-medium">{restaurant.phone}</p>
                    </div>
                  </div>
                  <div className="card border-accent-500/20 bg-accent-500/05">
                    <h3 className="font-semibold mb-2 flex items-center gap-2"><Shield size={16} className="text-accent-500" />Cancellation Policy</h3>
                    <div className="space-y-2 text-sm">
                      {[
                        { icon: '✅', text: 'Full refund: Cancel more than 48 hours before', color: 'text-success' },
                        { icon: '⚠️', text: '50% refund: Cancel 24–48 hours before', color: 'text-warning' },
                        { icon: '❌', text: 'No refund: Cancel within 24 hours or no-show', color: 'text-error' },
                      ].map(({ icon, text, color }) => (
                        <div key={text} className={`flex items-start gap-2 ${color}`}>
                          <span>{icon}</span>
                          <span className="text-white/70">{text}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Menu Tab */}
              {activeTab === 'menu' && (
                <div className="animate-fade-in space-y-4">
                  <h3 className="font-semibold text-lg mb-4">Menu Highlights</h3>
                  {restaurant.menuHighlights.map((item) => (
                    <div key={item.name} className="card hover-lift border-white/08 flex items-center justify-between gap-4">
                      <div>
                        <div className="font-semibold mb-0.5">{item.name}</div>
                        <div className="text-sm text-white/50">{item.desc}</div>
                      </div>
                      <div className="font-mono-price text-accent-500 font-semibold shrink-0">${item.price}</div>
                    </div>
                  ))}
                  <p className="text-sm text-white/40 text-center pt-2">Full menu available at the restaurant</p>
                </div>
              )}

              {/* Reviews Tab */}
              {activeTab === 'reviews' && (
                <div className="animate-fade-in space-y-5">
                  {/* Rating summary */}
                  <div className="card grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[
                      { label: 'Food', score: 4.9 },
                      { label: 'Service', score: 4.7 },
                      { label: 'Ambiance', score: 4.8 },
                      { label: 'Value', score: 4.5 },
                    ].map(({ label, score }) => (
                      <div key={label} className="text-center">
                        <div className="text-2xl font-bold text-warning mb-1">{score}</div>
                        <div className="text-xs text-white/50">{label}</div>
                      </div>
                    ))}
                  </div>

                  {reviews.map((review) => (
                    <div key={review.id} className="card border-white/08 hover-lift">
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center font-semibold text-sm shrink-0">
                            {review.avatar}
                          </div>
                          <div>
                            <div className="font-medium">{review.user}</div>
                            <div className="flex items-center gap-2 text-xs text-white/50">
                              <span className={review.tierColor}>{review.tier} Tier</span>
                              <span>·</span>
                              <span>Visit #{review.visitCount}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex flex-col items-end gap-1">
                          <Stars rating={review.rating} />
                          <span className="text-xs text-white/40">{review.date}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 mb-3">
                        <span className="badge badge-success text-xs">✓ Verified Diner</span>
                        <span className="badge badge-purple text-xs">Spent {review.spendTier}</span>
                      </div>

                      <p className="text-sm text-white/70 leading-relaxed mb-3">"{review.text}"</p>

                      {review.photos.length > 0 && (
                        <div className="flex gap-2">
                          {review.photos.map((photo, i) => (
                            <div key={i} className="w-20 h-20 rounded-xl overflow-hidden shrink-0">
                              <img src={photo} alt="" className="w-full h-full object-cover" />
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Booking Widget (Sticky) */}
            <div className="lg:col-span-1">
              <div className="sticky top-24">
                <div className="card border-accent-500/20 bg-gradient-to-b from-accent-500/05 to-transparent">
                  <h3 className="font-display text-xl font-semibold mb-4">Make a Reservation</h3>

                  {/* Party Size */}
                  <div className="mb-4">
                    <label className="text-xs text-white/50 uppercase tracking-widest block mb-2">Party Size</label>
                    <div className="flex items-center gap-4">
                      <button
                        onClick={() => setPartySize((p) => Math.max(1, p - 1))}
                        className="w-9 h-9 glass rounded-xl flex items-center justify-center text-lg hover:bg-white/15 transition-colors font-bold"
                      >
                        −
                      </button>
                      <div className="flex-1 text-center">
                        <span className="text-2xl font-bold">{partySize}</span>
                        <span className="text-white/40 text-sm ml-1">guests</span>
                      </div>
                      <button
                        onClick={() => setPartySize((p) => Math.min(20, p + 1))}
                        className="w-9 h-9 glass rounded-xl flex items-center justify-center text-lg hover:bg-white/15 transition-colors font-bold"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Time Slots */}
                  <div className="mb-5">
                    <label className="text-xs text-white/50 uppercase tracking-widest block mb-2">Available Times (Today)</label>
                    <div className="flex flex-wrap gap-2">
                      {restaurant.availableSlots.map((slot) => (
                        <button
                          key={slot}
                          onClick={() => setSelectedSlot(slot)}
                          className={`time-slot ${selectedSlot === slot ? 'selected' : ''}`}
                        >
                          {slot}
                        </button>
                      ))}
                      {restaurant.fullSlots.map((slot) => (
                        <button key={slot} className="time-slot full" disabled>{slot}</button>
                      ))}
                    </div>
                  </div>

                  {/* Deposit Summary */}
                  <div className="glass rounded-xl p-4 mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-white/60">Deposit ({partySize} × ${restaurant.depositPerPerson})</span>
                      <span className="font-mono-price font-bold text-accent-500">${deposit}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-success">
                      <Check size={12} />
                      <span>Fully refunded after dining</span>
                    </div>
                  </div>

                  <Link href={`/book/${restaurant.id}`}>
                    <button className="btn-primary w-full justify-center text-base py-3.5">
                      <Shield size={16} />
                      Reserve Table — ${deposit} deposit
                    </button>
                  </Link>

                  <p className="text-xs text-white/30 text-center mt-3">
                    Smart contract auto-refund · No hidden fees
                  </p>

                  {/* Stats */}
                  <div className="mt-5 pt-4 border-t border-white/08 grid grid-cols-2 gap-3">
                    <div className="text-center">
                      <div className="text-lg font-bold text-success">94%</div>
                      <div className="text-xs text-white/40">Show-up rate</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-warning">{restaurant.reviewCount}</div>
                      <div className="text-xs text-white/40">Verified reviews</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
