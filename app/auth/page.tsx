'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Utensils, Mail, Lock, Phone, User, Wallet, ArrowRight, Eye, EyeOff, Check } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { useRouter } from 'next/navigation';

export default function AuthPage() {
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [showPass, setShowPass] = useState(false);
  const [method, setMethod] = useState<'email' | 'wallet'>('email');
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login, connectWallet } = useAppStore();
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1800));
    login();
    setLoading(false);
    router.push('/dashboard');
  }

  async function handleWalletConnect() {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    connectWallet();
    login();
    setLoading(false);
    router.push('/dashboard');
  }

  return (
    <div className="min-h-screen bg-primary-900 flex">
      {/* Left Panel — Branding */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900 via-primary-700 to-primary-300" />
        <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-secondary-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-accent-500/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }} />

        <div className="relative z-10 flex flex-col justify-between p-12 w-full">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center shadow-lg">
              <Utensils size={20} className="text-white" />
            </div>
            <span className="font-display font-bold text-2xl">
              Diner<span className="gradient-text">Chain</span>
            </span>
          </Link>

          {/* Center Content */}
          <div>
            <h2 className="font-display text-5xl font-bold leading-tight mb-6">
              Your dining<br />
              <span className="gradient-text">passport</span><br />
              awaits.
            </h2>
            <p className="text-white/60 text-lg leading-relaxed mb-10">
              Join 15,000+ verified diners earning NFTs, leaving real reviews, and booking tables that restaurants actually hold.
            </p>

            {/* Floating stat cards */}
            <div className="space-y-3">
              {[
                { icon: '🔒', text: 'Smart contract deposits — zero risk' },
                { icon: '🏆', text: 'Earn NFT badges with every meal' },
                { icon: '⭐', text: 'Only verified diners can review' },
                { icon: '💱', text: 'Transfer reservations you can\'t make' },
              ].map(({ icon, text }) => (
                <div key={text} className="flex items-center gap-3 glass rounded-xl px-4 py-3">
                  <span className="text-xl">{icon}</span>
                  <span className="text-sm text-white/80">{text}</span>
                  <Check size={14} className="text-success ml-auto" />
                </div>
              ))}
            </div>
          </div>

          {/* Bottom */}
          <p className="text-white/20 text-sm">© 2024 DinerChain. Built on Polygon.</p>
        </div>
      </div>

      {/* Right Panel — Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 lg:p-12">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <Link href="/" className="flex items-center gap-2 mb-8 lg:hidden">
            <div className="w-9 h-9 rounded-xl gradient-primary flex items-center justify-center">
              <Utensils size={18} className="text-white" />
            </div>
            <span className="font-display font-bold text-xl">
              Diner<span className="gradient-text">Chain</span>
            </span>
          </Link>

          {/* Mode Toggle */}
          <div className="flex glass rounded-xl p-1 mb-8">
            <button
              onClick={() => setMode('signin')}
              className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all ${mode === 'signin' ? 'gradient-primary text-white shadow' : 'text-white/50 hover:text-white'}`}
            >
              Sign In
            </button>
            <button
              onClick={() => setMode('signup')}
              className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all ${mode === 'signup' ? 'gradient-primary text-white shadow' : 'text-white/50 hover:text-white'}`}
            >
              Create Account
            </button>
          </div>

          <h1 className="font-display text-3xl font-bold mb-2">
            {mode === 'signin' ? 'Welcome back' : 'Join DinerChain'}
          </h1>
          <p className="text-white/50 text-sm mb-8">
            {mode === 'signin'
              ? 'Sign in to your dining passport'
              : 'Create your account and start earning dining NFTs'}
          </p>

          {/* Auth Method Toggle */}
          <div className="flex gap-3 mb-6">
            <button
              onClick={() => setMethod('email')}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border text-sm font-medium transition-all ${method === 'email' ? 'border-secondary-500 bg-secondary-500/10 text-white' : 'border-white/10 glass text-white/60 hover:text-white hover:border-white/30'}`}
            >
              <Mail size={16} /> Email / Phone
            </button>
            <button
              onClick={() => setMethod('wallet')}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border text-sm font-medium transition-all ${method === 'wallet' ? 'border-accent-500 bg-accent-500/10 text-white' : 'border-white/10 glass text-white/60 hover:text-white hover:border-white/30'}`}
            >
              <Wallet size={16} /> Web3 Wallet
            </button>
          </div>

          {/* Email Form */}
          {method === 'email' && (
            <form onSubmit={handleSubmit} className="space-y-4 animate-slide-up">
              {mode === 'signup' && (
                <div>
                  <label className="text-xs text-white/50 uppercase tracking-widest block mb-2">Full Name</label>
                  <div className="relative">
                    <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
                    <input
                      className="input pl-10"
                      placeholder="Alex Rivera"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="text-xs text-white/50 uppercase tracking-widest block mb-2">Email Address</label>
                <div className="relative">
                  <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
                  <input
                    className="input pl-10"
                    type="email"
                    placeholder="alex@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div>
                <label className="text-xs text-white/50 uppercase tracking-widest block mb-2">Password</label>
                <div className="relative">
                  <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
                  <input
                    className="input pl-10 pr-10"
                    type={showPass ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white transition-colors"
                    onClick={() => setShowPass(!showPass)}
                  >
                    {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {mode === 'signin' && (
                <div className="flex justify-end">
                  <button type="button" className="text-xs text-accent-500 hover:text-accent-300 transition-colors">
                    Forgot password?
                  </button>
                </div>
              )}

              <button
                type="submit"
                className="btn-primary w-full justify-center py-3.5 mt-2"
                disabled={loading}
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    {mode === 'signin' ? 'Signing in...' : 'Creating account...'}
                  </span>
                ) : (
                  <>{mode === 'signin' ? 'Sign In' : 'Create Account'} <ArrowRight size={16} /></>
                )}
              </button>

              <div className="relative my-4">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-white/08" />
                </div>
                <div className="relative flex justify-center">
                  <span className="bg-primary-900 px-3 text-xs text-white/30">or continue with</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {['Google', 'Apple'].map((provider) => (
                  <button
                    key={provider}
                    type="button"
                    className="btn-secondary justify-center py-2.5 text-sm"
                  >
                    {provider === 'Google' ? '🇬' : '🍎'} {provider}
                  </button>
                ))}
              </div>
            </form>
          )}

          {/* Wallet Form */}
          {method === 'wallet' && (
            <div className="animate-slide-up space-y-4">
              <div className="card border-accent-500/20 bg-accent-500/05 text-sm text-white/70 leading-relaxed">
                <div className="flex items-start gap-2">
                  <Wallet size={16} className="text-accent-500 shrink-0 mt-0.5" />
                  <span>Connect your Web3 wallet to sign in or create your DinerChain account. No password needed — your wallet is your identity.</span>
                </div>
              </div>

              {[
                { name: 'MetaMask', icon: '🦊', color: '#F6851B' },
                { name: 'Phantom', icon: '👻', color: '#AB9FF2' },
                { name: 'Coinbase Wallet', icon: '💙', color: '#0052FF' },
                { name: 'WalletConnect', icon: '🔗', color: '#3B99FC' },
                { name: 'Binance Web3', icon: '🟨', color: '#FCD535' },
                { name: 'Trust Wallet', icon: '🛡️', color: '#3375BB' },
                { name: 'Rainbow', icon: '🌈', color: '#174299' },
                { name: 'Ledger Live', icon: '🏦', color: '#000000' },
              ].map((w) => (
                <button
                  key={w.name}
                  className="w-full flex items-center gap-3 glass rounded-xl px-4 py-3.5 hover:bg-white/10 transition-all group"
                  onClick={handleWalletConnect}
                  disabled={loading}
                >
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center text-xl shrink-0" style={{ background: `${w.color}22`, border: `1px solid ${w.color}44` }}>
                    {w.icon}
                  </div>
                  <span className="font-medium text-sm">{w.name}</span>
                  <ArrowRight size={14} className="ml-auto text-white/30 group-hover:text-white transition-colors" />
                </button>
              ))}

              {loading && (
                <div className="text-center py-4">
                  <div className="w-8 h-8 border-2 border-accent-500/30 border-t-accent-500 rounded-full animate-spin mx-auto mb-2" />
                  <p className="text-sm text-white/50">Connecting wallet...</p>
                </div>
              )}
            </div>
          )}

          {/* Footer */}
          <p className="text-xs text-white/30 text-center mt-6 leading-relaxed">
            By continuing, you agree to our{' '}
            <Link href="#" className="text-white/50 hover:text-white transition-colors underline">Terms of Service</Link>
            {' '}and{' '}
            <Link href="#" className="text-white/50 hover:text-white transition-colors underline">Privacy Policy</Link>.
          </p>

          <p className="text-xs text-white/20 text-center mt-3">
            🔒 Secured by Polygon · GDPR Compliant · PCI DSS Level 1
          </p>
        </div>
      </div>
    </div>
  );
}
