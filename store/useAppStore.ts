'use client';
import { create } from 'zustand';
import { userReservations, ownerReservations } from '@/lib/mock-data';
interface WalletState {
  connected: boolean;
  address: string | null;
}

interface User {
  name: string;
  email: string;
  avatar?: string;
  tier: 'Bronze' | 'Silver' | 'Gold' | 'Platinum';
  nftCount: number;
  reviewCount: number;
  visitCount: number;
  totalSpent: number;
  noShowCount: number;
}

export interface OwnerReservation {
  id: string;
  time: string;
  table: string;
  guest: string;
  partySize: number;
  deposit: number;
  status: string;
  tier: string | null;
}

export interface Transaction {
  id: string;
  date: string;
  amount: number;
  type: 'DEPOSIT' | 'REFUND' | 'FORFEIT';
  restaurantName: string;
  hash: string;
}

export interface Reservation {
  id: string;
  restaurantId: string;
  restaurantName: string;
  restaurantImage: string;
  date: string;
  time: string;
  partySize: number;
  deposit: number;
  status: string;
  qrCode: string;
  address: string;
}

interface AppState {
  wallet: WalletState;
  user: User | null;
  isLoggedIn: boolean;
  connectWallet: () => void;
  disconnectWallet: () => void;
  login: () => void;
  logout: () => void;
  updateUser: (user: Partial<User>) => void;
  selectedRestaurantId: string | null;
  setSelectedRestaurantId: (id: string | null) => void;
  bookingStep: number;
  setBookingStep: (step: number) => void;
  bookingData: {
    date: string;
    time: string;
    partySize: number;
    name: string;
    email: string;
    phone: string;
    specialRequests: string;
    paymentMethod: 'card' | 'crypto';
  };
  setBookingData: (data: Partial<AppState['bookingData']>) => void;
  resetBooking: () => void;
  notifications: string[];
  addNotification: (msg: string) => void;
  reservations: Reservation[];
  addReservation: (res: Reservation) => void;
  ownerReservations: OwnerReservation[];
  addOwnerReservation: (res: OwnerReservation) => void;
  favorites: string[];
  toggleFavorite: (id: string) => void;
  transactions: Transaction[];
  addTransaction: (tx: Transaction) => void;
}

const defaultBookingData = {
  date: '',
  time: '',
  partySize: 2,
  name: '',
  email: '',
  phone: '',
  specialRequests: '',
  paymentMethod: 'card' as const,
};

export const useAppStore = create<AppState>((set) => ({
  wallet: { connected: false, address: null },
  user: {
    name: 'Alex Rivera',
    email: 'alex@example.com',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=800&q=80',
    tier: 'Silver',
    nftCount: 4,
    reviewCount: 8,
    visitCount: 12,
    totalSpent: 860,
    noShowCount: 0,
  },
  isLoggedIn: true,
  connectWallet: () =>
    set({
      wallet: {
        connected: true,
        address: '7xKX...AsU',
      },
    }),
  disconnectWallet: () =>
    set({ wallet: { connected: false, address: null } }),
  login: () => set({ isLoggedIn: true }),
  logout: () => set({ isLoggedIn: false }),
  updateUser: (data) => set((state) => ({ user: state.user ? { ...state.user, ...data } : null })),
  selectedRestaurantId: null,
  setSelectedRestaurantId: (id) => set({ selectedRestaurantId: id }),
  bookingStep: 1,
  setBookingStep: (step) => set({ bookingStep: step }),
  bookingData: defaultBookingData,
  setBookingData: (data) =>
    set((state) => ({ bookingData: { ...state.bookingData, ...data } })),
  resetBooking: () => set({ bookingStep: 1, bookingData: defaultBookingData }),
  notifications: [
    'Welcome to Bitezy! Start exploring premium restaurants on Solana.',
    'Your Solana wallet is linked. Deposits are secured by Anchor PDA escrow.',
  ],
  addNotification: (msg) =>
    set((state) => ({ notifications: [...state.notifications, msg] })),
  reservations: userReservations as Reservation[],
  addReservation: (res) =>
    set((state) => ({ reservations: [res, ...state.reservations] })),
  ownerReservations: ownerReservations as OwnerReservation[],
  addOwnerReservation: (res) =>
    set((state) => ({ ownerReservations: [res, ...state.ownerReservations] })),
  favorites: ['1', '3', '7'], // Mock initial favorites
  toggleFavorite: (id) =>
    set((state) => ({
      favorites: state.favorites.includes(id)
        ? state.favorites.filter((fId) => fId !== id)
        : [...state.favorites, id],
    })),
  transactions: [
    { id: 'tx-1', date: '2026-05-08', amount: 40, type: 'DEPOSIT', restaurantName: 'Trattoria Roma', hash: '5Wy7LpQ...wag' },
    { id: 'tx-2', date: '2026-05-05', amount: 40, type: 'REFUND', restaurantName: 'Trattoria Roma', hash: '3hKmNp...Aim' },
    { id: 'tx-3', date: '2026-04-28', amount: 25, type: 'DEPOSIT', restaurantName: 'Sushi Zen', hash: 'Ax5TrN...sIa' },
    { id: 'tx-4', date: '2026-04-20', amount: 60, type: 'FORFEIT', restaurantName: 'Le Petit Chef', hash: '2KqLtV...XaN' },
  ],
  addTransaction: (tx) =>
    set((state) => ({ transactions: [tx, ...state.transactions] })),
}));
