'use client';
import { Zap, ExternalLink } from 'lucide-react';
import { BITEZY_PROGRAM_ID, solscanProgram, truncateSolanaAddress } from '@/lib/anchor-program';

interface SolanaAnchorBadgeProps {
  variant?: 'hero' | 'inline' | 'card';
  cluster?: 'mainnet' | 'devnet';
}

export default function SolanaAnchorBadge({ variant = 'hero', cluster = 'devnet' }: SolanaAnchorBadgeProps) {
  if (variant === 'inline') {
    return (
      <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 text-sm">
        <Zap size={14} className="text-[#9945FF]" />
        <span className="text-white/70">Powered by</span>
        <span className="font-bold text-[#14F195]">Solana</span>
        <span className="text-white/40">·</span>
        <span className="text-white/70">Built with</span>
        <span className="font-bold text-white">Anchor</span>
        <span className="badge badge-success">Live</span>
      </div>
    );
  }

  if (variant === 'card') {
    return (
      <div className="glass-dark border border-[#9945FF]/30 rounded-2xl p-4 shadow-[0_0_30px_rgba(153,69,255,0.15)]">
        {/* Header */}
        <div className="flex items-center gap-2 mb-3">
          <div className="w-8 h-8 rounded-lg bg-[#9945FF]/20 border border-[#9945FF]/40 flex items-center justify-center">
            <img
              src="https://raw.githubusercontent.com/coral-xyz/anchor/master/ts/packages/anchor/src/images/anchor.png"
              alt="Anchor"
              className="w-5 h-5 object-contain"
              onError={(e) => { e.currentTarget.style.display = 'none'; }}
            />
          </div>
          <div>
            <div className="text-xs text-white/40">On-Chain Program</div>
            <div className="text-sm font-bold text-white">Anchor Framework</div>
          </div>
          <span className="ml-auto badge badge-success text-[10px]">
            {cluster === 'devnet' ? 'Devnet' : 'Mainnet'}
          </span>
        </div>

        {/* Program ID */}
        <div className="bg-black/30 rounded-xl p-3 mb-3">
          <div className="text-[10px] text-white/40 uppercase tracking-widest mb-1">Program ID</div>
          <div className="font-mono text-xs text-[#14F195] break-all">
            {truncateSolanaAddress(BITEZY_PROGRAM_ID, 8)}
          </div>
        </div>

        {/* Features */}
        <div className="space-y-1.5 mb-3">
          {[
            { label: 'PDA Escrow Vaults', icon: '🔒' },
            { label: 'Metaplex Dining NFTs', icon: '🏆' },
            { label: 'SPL Token Deposits', icon: '💎' },
          ].map(({ label, icon }) => (
            <div key={label} className="flex items-center gap-2 text-xs text-white/60">
              <span>{icon}</span>
              <span>{label}</span>
            </div>
          ))}
        </div>

        {/* Solscan link */}
        <a
          href={solscanProgram(cluster)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 text-xs text-[#9945FF] hover:text-[#14F195] transition-colors"
        >
          View on Solscan <ExternalLink size={11} />
        </a>
      </div>
    );
  }

  // Default: hero variant — full wide bar
  return (
    <div className="glass-dark border border-[#9945FF]/20 rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center gap-4 shadow-[0_0_40px_rgba(153,69,255,0.1)]">
      {/* Solana + Anchor logos */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 bg-black/40 px-3 py-1.5 rounded-xl border border-white/10">
          <img
            src="https://upload.wikimedia.org/wikipedia/en/b/b9/Solana_logo.png"
            alt="Solana"
            className="h-4 object-contain"
            onError={(e) => { e.currentTarget.src = 'https://cryptologos.cc/logos/solana-sol-logo.png'; }}
          />
          <span className="font-bold text-xs text-white tracking-widest">SOLANA</span>
        </div>
        <span className="text-white/30 text-lg">+</span>
        <div className="bg-[#9945FF]/20 border border-[#9945FF]/40 px-3 py-1.5 rounded-xl">
          <span className="font-bold text-xs text-[#9945FF]">⚓ ANCHOR</span>
        </div>
      </div>

      {/* Info */}
      <div className="flex-1 text-sm text-white/60">
        Deposits secured by{' '}
        <span className="text-[#14F195] font-semibold">PDA escrow vaults</span>
        {' '}· NFTs minted via{' '}
        <span className="text-[#9945FF] font-semibold">Metaplex</span>
        {' '}· Payments in{' '}
        <span className="text-accent-500 font-semibold">SOL / USDC</span>
      </div>

      {/* Program ID */}
      <div className="flex flex-col items-end gap-1 shrink-0">
        <div className="text-[10px] text-white/30 uppercase tracking-widest">Program ID</div>
        <a
          href={solscanProgram(cluster)}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-xs text-[#14F195] hover:text-[#9945FF] transition-colors flex items-center gap-1"
        >
          {truncateSolanaAddress(BITEZY_PROGRAM_ID, 6)} <ExternalLink size={10} />
        </a>
      </div>
    </div>
  );
}
