'use client';
import Link from 'next/link';
import Image from 'next/image';
import { Star, Users, TrendingUp, Shield } from 'lucide-react';

interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  priceRange: string;
  neighborhood: string;
  rating: number;
  reviewCount: number;
  depositPerPerson: number;
  image: string;
  tags: string[];
  bookedPercent: number;
  description: string;
}

export default function RestaurantCard({ restaurant: r, featured }: { restaurant: Restaurant; featured?: boolean }) {
  const tagColors: Record<string, string> = {
    Trending: 'badge-error',
    New: 'badge-success',
    Premium: 'badge-gold',
    Exclusive: 'badge-purple',
    Popular: 'badge-info',
    Verified: 'badge-success',
    Waterfront: 'badge-info',
    "Chef's Table": 'badge-purple',
  };

  return (
    <Link href={`/restaurants/${r.id}`}>
      <div className={`hover-lift cursor-pointer group ${featured ? 'card border-white/10' : ''}`}>
        {/* Image */}
        <div className="relative rounded-2xl overflow-hidden mb-4" style={{ height: featured ? '200px' : '180px' }}>
          <img
            src={r.image}
            alt={r.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

          {/* Tags */}
          <div className="absolute top-3 left-3 flex gap-1.5 flex-wrap">
            {r.tags.slice(0, 2).map((tag) => (
              <span key={tag} className={`badge ${tagColors[tag] ?? 'badge-info'} text-xs`}>
                {tag === 'Trending' && '🔥 '}{tag}
              </span>
            ))}
          </div>

          {/* Booked % */}
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
            <div className="glass rounded-full px-2.5 py-1 flex items-center gap-1.5 text-xs">
              <TrendingUp size={11} className="text-success" />
              <span className="text-white/80">{r.bookedPercent}% booked</span>
            </div>
            <div className="glass rounded-full px-2.5 py-1 flex items-center gap-1.5 text-xs">
              <Shield size={11} className="text-accent-500" />
              <span className="text-white/80 font-mono-price">${r.depositPerPerson}/pp</span>
            </div>
          </div>
        </div>

        {/* Info */}
        <div>
          <div className="flex items-start justify-between gap-2 mb-1">
            <h3 className="font-semibold text-base leading-tight group-hover:text-accent-500 transition-colors">{r.name}</h3>
            <div className="flex items-center gap-1 shrink-0">
              <Star size={13} className="text-warning fill-warning" />
              <span className="text-sm font-semibold">{r.rating}</span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-sm text-white/50 mb-2">
            <span>{r.cuisine}</span>
            <span>·</span>
            <span>{r.priceRange}</span>
            <span>·</span>
            <span>{r.neighborhood}</span>
          </div>

          <div className="flex items-center justify-between text-xs text-white/40">
            <div className="flex items-center gap-1">
              <Users size={11} />
              <span>{r.reviewCount} verified reviews</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="text-success">✓</span>
              <span>Deposit secured</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
