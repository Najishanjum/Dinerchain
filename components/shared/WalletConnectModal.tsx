'use client';
import { useState } from 'react';
import { Wallet, X } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';

interface WalletConnectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

const SOLANA_WALLETS = [
  {
    name: 'Phantom',
    icon: '👻',
    color: '#AB9FF2',
    desc: 'Most popular Solana wallet',
  },
  {
    name: 'Solflare',
    icon: '🌟',
    color: '#FC9E04',
    desc: 'Solana-native, feature-rich',
  },
  {
    name: 'Backpack',
    icon: '🎒',
    color: '#E33E3F',
    desc: 'xNFT & multi-chain wallet',
  },
  {
    name: 'Glow',
    icon: '✨',
    color: '#9945FF',
    desc: 'Beautiful Solana wallet',
  },
  {
    name: 'Brave Wallet',
    icon: '🦁',
    color: '#FB542B',
    desc: 'Built into Brave browser',
  },
  {
    name: 'Coinbase Wallet',
    icon: '💙',
    color: '#0052FF',
    desc: 'Supports Solana network',
  },
];

export default function WalletConnectModal({ isOpen, onClose, onSuccess }: WalletConnectModalProps) {
  const [loading, setLoading] = useState<string | null>(null);
  const { connectWallet, login } = useAppStore();

  if (!isOpen) return null;

  async function handleConnect(walletName: string) {
    setLoading(walletName);
    await new Promise((r) => setTimeout(r, 1500));
    connectWallet();
    login();
    setLoading(null);
    onClose();
    if (onSuccess) onSuccess();
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-md card bg-primary-900 border-[#9945FF]/30 animate-slide-up z-10 p-6">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 glass rounded-full hover:bg-white/10 transition-colors"
        >
          <X size={16} className="text-white/70" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-[#9945FF]/20 border border-[#9945FF]/30 flex items-center justify-center">
            <Wallet size={20} className="text-[#9945FF]" />
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold">Connect Wallet</h2>
            <div className="flex items-center gap-1.5 mt-0.5">
              <div className="w-1.5 h-1.5 rounded-full bg-[#14F195] animate-pulse" />
              <span className="text-xs text-[#14F195] font-medium">Solana Network</span>
            </div>
          </div>
        </div>
        <p className="text-white/50 text-sm mb-6">
          Connect your Solana wallet to sign in securely to Bitezy and interact with the on-chain Anchor program.
        </p>

        {/* Solana Wallet List */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6 max-h-[55vh] overflow-y-auto pr-1 custom-scrollbar">
          {SOLANA_WALLETS.map((w) => (
            <button
              key={w.name}
              className="flex items-center gap-3 glass rounded-xl px-4 py-3 hover:bg-white/10 transition-all group text-left"
              onClick={() => handleConnect(w.name)}
              disabled={loading !== null}
            >
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center text-xl shrink-0"
                style={{ background: `${w.color}22`, border: `1px solid ${w.color}44` }}
              >
                {loading === w.name ? (
                  <div
                    className="w-4 h-4 border-2 border-t-transparent rounded-full animate-spin"
                    style={{ borderColor: w.color, borderTopColor: 'transparent' }}
                  />
                ) : (
                  w.icon
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-medium text-sm text-white/80 group-hover:text-white transition-colors">
                  {w.name}
                </div>
                <div className="text-xs text-white/40 truncate">{w.desc}</div>
              </div>
            </button>
          ))}
        </div>

        {/* Solana Badge */}
        <div className="flex items-center gap-2 glass rounded-xl px-3 py-2 mb-4">
          <img
            src="https://upload.wikimedia.org/wikipedia/en/b/b9/Solana_logo.png"
            alt="Solana"
            className="h-4 object-contain"
            onError={(e) => { e.currentTarget.src = 'https://cryptologos.cc/logos/solana-sol-logo.png'; }}
          />
          <span className="text-xs text-white/50">
            Transactions secured by{' '}
            <span className="text-[#14F195] font-medium">Solana</span>
            {' '}·{' '}
            <span className="text-[#9945FF] font-medium">Anchor Program</span>
          </span>
        </div>

        <div className="text-center">
          <p className="text-xs text-white/40 leading-relaxed">
            By connecting a wallet, you agree to Bitezy&apos;s Terms of Service and Privacy Policy.
          </p>
        </div>
      </div>
    </div>
  );
}
