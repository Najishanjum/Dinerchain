'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAppStore } from '@/store/useAppStore';
import { Utensils, Wallet, Menu, X, ChevronDown, Bell, User } from 'lucide-react';
import WalletConnectModal from '@/components/shared/WalletConnectModal';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [walletModalOpen, setWalletModalOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const { wallet, disconnectWallet, isLoggedIn, user, notifications } = useAppStore();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass-dark shadow-2xl' : 'bg-transparent'
      }`}
    >
      <div className="container">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-xl gradient-primary flex items-center justify-center shadow-lg group-hover:shadow-[#9945FF]/30 transition-shadow">
              <Utensils size={18} className="text-white" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight">
              Bite<span className="gradient-text">zy</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            <Link href="/restaurants" className="text-sm text-white/70 hover:text-white transition-colors">
              Restaurants
            </Link>
            <Link href="/marketplace" className="text-sm text-white/70 hover:text-white transition-colors">
              Marketplace
            </Link>
            <Link href="/dashboard" className="text-sm text-white/70 hover:text-white transition-colors">
              Dashboard
            </Link>
            <Link href="/restaurant-dashboard" className="text-sm text-white/70 hover:text-white transition-colors">
              For Owners
            </Link>
          </div>

          {/* Right Actions */}
          <div className="hidden md:flex items-center gap-3">
            {isLoggedIn && (
              <div className="relative">
                <button 
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="relative p-2 rounded-xl glass hover:bg-white/10 transition-colors"
                >
                  <Bell size={18} className="text-white/70" />
                  <span className="absolute top-1 right-1 w-2 h-2 bg-secondary-500 rounded-full" />
                </button>
                
                {showNotifications && (
                  <div className="absolute top-full right-0 mt-2 w-80 glass-dark border border-white/10 rounded-2xl shadow-2xl overflow-hidden animate-slide-up z-50">
                    <div className="p-4 border-b border-white/10 flex items-center justify-between">
                      <h3 className="font-semibold text-sm">Notifications</h3>
                      <button onClick={() => setShowNotifications(false)}><X size={14} className="text-white/50 hover:text-white" /></button>
                    </div>
                    <div className="max-h-80 overflow-y-auto">
                      {notifications.length === 0 ? (
                        <div className="p-8 text-center text-white/50 text-sm">
                          No new notifications
                        </div>
                      ) : (
                        notifications.map((msg, idx) => (
                          <div key={idx} className="p-4 border-b border-white/05 hover:bg-white/05 transition-colors text-sm text-white/80 last:border-0">
                            {msg}
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}

            {wallet.connected ? (
              <button
                onClick={disconnectWallet}
                className="flex items-center gap-2 px-4 py-2 rounded-xl glass hover:bg-white/10 transition-all text-sm font-medium"
              >
                <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
                <span className="font-mono-price text-accent-500">{wallet.address}</span>
              </button>
            ) : (
              <button onClick={() => setWalletModalOpen(true)} className="btn-secondary text-sm py-2 px-4">
                <Wallet size={15} />
                Connect Wallet
              </button>
            )}

            {isLoggedIn ? (
              <Link href="/dashboard">
                <div className="w-9 h-9 rounded-full gradient-primary flex items-center justify-center text-sm font-bold cursor-pointer hover:opacity-90 transition-opacity">
                  {user?.name.charAt(0)}
                </div>
              </Link>
            ) : (
              <Link href="/auth" className="btn-primary text-sm py-2 px-5">
                Sign In
              </Link>
            )}
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden p-2 rounded-xl glass"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden glass-dark border-t border-white/10">
          <div className="container py-4 flex flex-col gap-3">
            <Link href="/restaurants" className="py-2 text-white/80 hover:text-white transition-colors" onClick={() => setMobileOpen(false)}>Restaurants</Link>
            <Link href="/marketplace" className="py-2 text-white/80 hover:text-white transition-colors" onClick={() => setMobileOpen(false)}>Marketplace</Link>
            <Link href="/dashboard" className="py-2 text-white/80 hover:text-white transition-colors" onClick={() => setMobileOpen(false)}>Dashboard</Link>
            <Link href="/restaurant-dashboard" className="py-2 text-white/80 hover:text-white transition-colors" onClick={() => setMobileOpen(false)}>For Owners</Link>
            <div className="pt-2 border-t border-white/10 flex flex-col gap-2">
              {wallet.connected ? (
                <button onClick={disconnectWallet} className="btn-secondary w-full justify-center text-sm">
                  <div className="w-2 h-2 rounded-full bg-success" />
                  {wallet.address}
                </button>
              ) : (
                <button onClick={() => { setMobileOpen(false); setWalletModalOpen(true); }} className="btn-secondary w-full justify-center text-sm">
                  <Wallet size={15} /> Connect Wallet
                </button>
              )}
              <Link href="/auth" className="btn-primary w-full justify-center text-sm" onClick={() => setMobileOpen(false)}>Sign In</Link>
            </div>
          </div>
        </div>
      )}

      <WalletConnectModal 
        isOpen={walletModalOpen} 
        onClose={() => setWalletModalOpen(false)} 
      />
    </nav>
  );
}
