/**
 * Bitezy — Anchor Program Simulation Layer
 * =========================================
 * This module simulates the Bitezy on-chain Anchor program interface.
 * In production, this would use @coral-xyz/anchor to interact with
 * the deployed program on Solana Mainnet-Beta.
 *
 * Program: bitezy_reservations
 * Network: Solana Mainnet-Beta
 */

// ─── Program Constants ───────────────────────────────────────────────────────

/** Deployed Anchor program ID on Solana */
export const BITEZY_PROGRAM_ID = 'BitEzyRe5taurant1111111111111111111111111111';

/** USDC SPL token mint on Solana Mainnet */
export const USDC_MINT = 'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v';

/** Solana devnet RPC endpoint */
export const RPC_DEVNET = 'https://api.devnet.solana.com';

/** Solana mainnet RPC endpoint */
export const RPC_MAINNET = 'https://api.mainnet-beta.solana.com';

// ─── PDA Seeds ───────────────────────────────────────────────────────────────

export const RESERVATION_SEED = Buffer.from('reservation');
export const ESCROW_SEED = Buffer.from('escrow');
export const DINER_PROFILE_SEED = Buffer.from('diner_profile');
export const RESTAURANT_SEED = Buffer.from('restaurant');

// ─── Account Interfaces ──────────────────────────────────────────────────────

/** On-chain reservation PDA account */
export interface ReservationPDA {
  /** Unique reservation ID (UUID stored as string) */
  reservationId: string;
  /** Diner's Solana public key */
  diner: string;
  /** Restaurant's Solana public key */
  restaurant: string;
  /** Timestamp of the reservation (Unix seconds) */
  reservationTime: number;
  /** Party size */
  partySize: number;
  /** Deposit amount in USDC lamports (6 decimals) */
  depositAmount: bigint;
  /** Current status */
  status: ReservationStatus;
  /** Bump seed for PDA */
  bump: number;
}

/** On-chain deposit escrow PDA account */
export interface DepositEscrow {
  /** Associated reservation PDA */
  reservation: string;
  /** Deposited USDC amount */
  amount: bigint;
  /** Escrow vault token account */
  vault: string;
  /** Whether funds have been settled */
  settled: boolean;
  /** Bump seed */
  bump: number;
}

/** On-chain diner profile PDA */
export interface DinerProfile {
  /** Diner public key */
  owner: string;
  /** Total visits recorded on-chain */
  visitCount: number;
  /** Number of Metaplex dining NFTs held */
  nftCount: number;
  /** Number of verified on-chain reviews */
  reviewCount: number;
  /** Loyalty tier (0=Bronze, 1=Silver, 2=Gold, 3=Platinum) */
  tier: 0 | 1 | 2 | 3;
  /** Bump seed */
  bump: number;
}

/** On-chain restaurant registry account */
export interface RestaurantAccount {
  /** Restaurant authority public key */
  authority: string;
  /** Restaurant name (max 64 bytes) */
  name: string;
  /** Total deposits held in escrow */
  totalEscrowed: bigint;
  /** No-show count */
  noShowCount: number;
  /** Active listing count on marketplace */
  activeListings: number;
  /** Bump seed */
  bump: number;
}

// ─── Enums ───────────────────────────────────────────────────────────────────

export type ReservationStatus =
  | 'CONFIRMED'
  | 'PENDING'
  | 'COMPLETED'
  | 'NO_SHOW'
  | 'CANCELLED'
  | 'LISTED'; // Listed on Bitezy Marketplace

export type DepositCurrency = 'SOL' | 'USDC';

// ─── Mock Transaction Signatures ─────────────────────────────────────────────

/** Realistic Solana base58 transaction signature examples */
export const MOCK_TX_SIGNATURES = [
  '5Wy7LpQ8mR3kXzJv2NfT6eUdBhY1cAiGsKtHnPoVqMjCuSwE4bFrDl9Z0OXywag',
  '3hKmNpV7fT2cBiRz9YxJqL6eDsA8wGtUoPk1nMjFbHuCyWX4vErDl5Z0QswgAim',
  'Ax5TrNqKfM2pJvL8zYDCeUbG6sBhiW3otEnk9RFj7PLmXuZ1VwO4QdyrHgC0sIa',
  '2KqLtVbR9sNgXzPo7JmCfY4eAuD3hBiWkTEn6rFj8LMpHuZ0VwOdyrQ1Csg5iXa',
  '4PrNmKqT7bLzXoJ9fVcYeD2uBhG5siW8tEn3rAj6LMpFuZkVwO1QdyXHgC0sIaN',
];

/** Generate a mock Solana wallet address (base58) */
export function mockSolanaAddress(): string {
  const chars = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
  let result = '';
  for (let i = 0; i < 44; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

/** Truncate a Solana address for display */
export function truncateSolanaAddress(address: string, chars = 4): string {
  if (!address || address.length < chars * 2 + 3) return address;
  return `${address.slice(0, chars)}...${address.slice(-chars)}`;
}

/** Format a USDC amount from lamports (6 decimals) */
export function formatUSDC(lamports: bigint): string {
  return (Number(lamports) / 1_000_000).toFixed(2);
}

// ─── Mock Anchor Instruction Simulators ──────────────────────────────────────

/**
 * Simulates: `bitezy_reservations::init_reservation`
 * Creates a reservation PDA and initializes escrow vault.
 * In production: sends a transaction signed by diner's wallet.
 */
export async function initReservation(params: {
  diner: string;
  restaurantId: string;
  partySize: number;
  depositAmount: number; // in USDC
  reservationTime: number; // Unix timestamp
}): Promise<{ txSignature: string; reservationPDA: string }> {
  // Simulate network latency
  await new Promise((r) => setTimeout(r, 1500));
  return {
    txSignature: MOCK_TX_SIGNATURES[Math.floor(Math.random() * MOCK_TX_SIGNATURES.length)],
    reservationPDA: mockSolanaAddress(),
  };
}

/**
 * Simulates: `bitezy_reservations::release_escrow`
 * Called when diner checks in — refunds deposit back to diner.
 */
export async function releaseEscrow(reservationPDA: string): Promise<{ txSignature: string }> {
  await new Promise((r) => setTimeout(r, 1200));
  return {
    txSignature: MOCK_TX_SIGNATURES[Math.floor(Math.random() * MOCK_TX_SIGNATURES.length)],
  };
}

/**
 * Simulates: `bitezy_reservations::forfeit_escrow`
 * Called on no-show — transfers deposit to restaurant.
 */
export async function forfeitEscrow(reservationPDA: string): Promise<{ txSignature: string }> {
  await new Promise((r) => setTimeout(r, 1200));
  return {
    txSignature: MOCK_TX_SIGNATURES[Math.floor(Math.random() * MOCK_TX_SIGNATURES.length)],
  };
}

/**
 * Simulates: `bitezy_reservations::mint_dining_nft`
 * Calls Metaplex Token Metadata program to mint a "Proof of Dining" NFT.
 * Uses Metaplex Core standard on Solana.
 */
export async function mintDiningNFT(params: {
  diner: string;
  restaurantName: string;
  visitDate: string;
}): Promise<{ txSignature: string; mintAddress: string }> {
  await new Promise((r) => setTimeout(r, 2000));
  return {
    txSignature: MOCK_TX_SIGNATURES[Math.floor(Math.random() * MOCK_TX_SIGNATURES.length)],
    mintAddress: mockSolanaAddress(),
  };
}

/**
 * Simulates: `bitezy_reservations::list_reservation`
 * Lists a reservation on the Bitezy P2P marketplace via on-chain account.
 */
export async function listReservation(params: {
  reservationPDA: string;
  listingPrice: number;
  seller: string;
}): Promise<{ txSignature: string; listingPDA: string }> {
  await new Promise((r) => setTimeout(r, 1400));
  return {
    txSignature: MOCK_TX_SIGNATURES[Math.floor(Math.random() * MOCK_TX_SIGNATURES.length)],
    listingPDA: mockSolanaAddress(),
  };
}

// ─── Solscan Helpers ──────────────────────────────────────────────────────────

/** Get Solscan link for a transaction */
export function solscanTx(txSig: string, cluster: 'mainnet' | 'devnet' = 'devnet'): string {
  const clusterParam = cluster === 'devnet' ? '?cluster=devnet' : '';
  return `https://solscan.io/tx/${txSig}${clusterParam}`;
}

/** Get Solscan link for an account/address */
export function solscanAccount(address: string, cluster: 'mainnet' | 'devnet' = 'devnet'): string {
  const clusterParam = cluster === 'devnet' ? '?cluster=devnet' : '';
  return `https://solscan.io/account/${address}${clusterParam}`;
}

/** Get Solscan link for the program */
export function solscanProgram(cluster: 'mainnet' | 'devnet' = 'devnet'): string {
  return solscanAccount(BITEZY_PROGRAM_ID, cluster);
}
