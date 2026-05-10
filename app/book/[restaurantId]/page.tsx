'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { ChevronLeft, Check, CreditCard, Wallet, Shield, QrCode, Calendar, Users, Clock, ArrowRight, Star } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import { restaurants } from '@/lib/mock-data';
import { useAppStore } from '@/store/useAppStore';

const steps = ['Date & Time', 'Your Info', 'Payment', 'Confirmation'];

export default function BookingPage() {
  const { restaurantId } = useParams<{ restaurantId: string }>();
  const router = useRouter();
  const restaurant = restaurants.find((r) => r.id === restaurantId) ?? restaurants[0];

  const [step, setStep] = useState(1);
  const [partySize, setPartySize] = useState(2);
  const [selectedSlot, setSelectedSlot] = useState('7:00 PM');
  const [selectedDate, setSelectedDate] = useState('');
  const [name, setName] = useState('Alex Rivera');
  const [email, setEmail] = useState('alex@example.com');
  const [phone, setPhone] = useState('+1 (555) 012-3456');
  const [requests, setRequests] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'crypto'>('card');
  const [isProcessing, setIsProcessing] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [qrCodeStr, setQrCodeStr] = useState('');

  const addReservation = useAppStore(state => state.addReservation);
  const addOwnerReservation = useAppStore(state => state.addOwnerReservation);
  const updateUser = useAppStore(state => state.updateUser);
  const deposit = restaurant.depositPerPerson * partySize;

  async function handlePayment() {
    setIsProcessing(true);
    await new Promise((r) => setTimeout(r, 2500));
    
    const generatedQr = `RES-${restaurant.id.toUpperCase()}-${Date.now().toString().slice(-4)}`;
    setQrCodeStr(generatedQr);
    
    addReservation({
      id: `new-${Date.now()}`,
      restaurantId: restaurant.id,
      restaurantName: restaurant.name,
      restaurantImage: restaurant.image,
      date: selectedDate || 'Today',
      time: selectedSlot,
      partySize: partySize,
      deposit: deposit,
      status: 'CONFIRMED',
      qrCode: generatedQr,
      address: restaurant.address,
    });
    
    addOwnerReservation({
      id: `or-${Date.now()}`,
      time: selectedSlot,
      table: 'TBD',
      guest: name,
      partySize: partySize,
      deposit: deposit,
      status: 'CONFIRMED',
      tier: useAppStore.getState().user?.tier ?? 'Silver',
    });

    updateUser({ name, email });
    
    setIsProcessing(false);
    setConfirmed(true);
    setStep(4);
  }

  function StepIndicator() {
    return (
      <div className="flex items-center justify-center gap-2 mb-10">
        {steps.map((label, i) => {
          const num = i + 1;
          const isActive = step === num;
          const isComplete = step > num;
          return (
            <div key={label} className="flex items-center gap-2">
              <div className="flex flex-col items-center">
                <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                  isComplete ? 'step-complete' : isActive ? 'step-active' : 'step-inactive'
                }`}>
                  {isComplete ? <Check size={16} /> : num}
                </div>
                <span className={`text-xs mt-1 hidden sm:block transition-colors ${isActive ? 'text-white' : 'text-white/30'}`}>{label}</span>
              </div>
              {i < steps.length - 1 && (
                <div className={`w-12 h-px mb-4 transition-all ${step > num ? 'bg-success' : 'bg-white/15'}`} />
              )}
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-primary-900">
      <Navbar />

      <div className="container pt-28 pb-16">
        {/* Back */}
        <Link href={`/restaurants/${restaurantId}`} className="flex items-center gap-2 text-sm text-white/50 hover:text-white transition-colors w-fit mb-8">
          <ChevronLeft size={16} /> Back to {restaurant.name}
        </Link>

        <div className="max-w-xl mx-auto">
          <h1 className="font-display text-3xl font-bold text-center mb-2">
            {step < 4 ? 'Book Your Table' : 'Booking Confirmed! 🎉'}
          </h1>
          <p className="text-white/50 text-center mb-8">
            {step < 4 ? restaurant.name : `See you at ${restaurant.name}`}
          </p>

          <StepIndicator />

          {/* Step 1: Date & Time */}
          {step === 1 && (
            <div className="card animate-slide-up">
              <h2 className="font-semibold text-xl mb-6">When would you like to dine?</h2>

              <div className="mb-5">
                <label className="text-xs text-white/50 uppercase tracking-widest block mb-2">Select Date</label>
                <input
                  type="date"
                  className="input"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>

              <div className="mb-5">
                <label className="text-xs text-white/50 uppercase tracking-widest block mb-2">Party Size</label>
                <div className="flex items-center gap-4">
                  <button onClick={() => setPartySize((p) => Math.max(1, p - 1))} className="w-10 h-10 glass rounded-xl flex items-center justify-center text-xl hover:bg-white/15 transition-colors">−</button>
                  <div className="flex-1 text-center text-2xl font-bold">{partySize} <span className="text-base font-normal text-white/40">guests</span></div>
                  <button onClick={() => setPartySize((p) => Math.min(20, p + 1))} className="w-10 h-10 glass rounded-xl flex items-center justify-center text-xl hover:bg-white/15 transition-colors">+</button>
                </div>
              </div>

              <div className="mb-6">
                <label className="text-xs text-white/50 uppercase tracking-widest block mb-2">Available Times</label>
                <div className="flex flex-wrap gap-2">
                  {restaurant.availableSlots.map((slot) => (
                    <button key={slot} onClick={() => setSelectedSlot(slot)} className={`time-slot ${selectedSlot === slot ? 'selected' : ''}`}>{slot}</button>
                  ))}
                  {restaurant.fullSlots.map((slot) => (
                    <button key={slot} className="time-slot full" disabled>{slot}</button>
                  ))}
                </div>
              </div>

              <div className="glass rounded-xl p-4 mb-6">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-white/60">Deposit required</span>
                  <span className="font-mono-price text-xl font-bold text-accent-500">${deposit}</span>
                </div>
                <div className="text-xs text-white/40 mt-1">${restaurant.depositPerPerson} × {partySize} guests — refunded after dining</div>
              </div>

              <button
                className="btn-primary w-full justify-center py-3.5"
                onClick={() => setStep(2)}
                disabled={!selectedSlot}
              >
                Continue <ArrowRight size={16} />
              </button>
            </div>
          )}

          {/* Step 2: Contact Info */}
          {step === 2 && (
            <div className="card animate-slide-up">
              <h2 className="font-semibold text-xl mb-6">Your contact information</h2>
              <div className="space-y-4 mb-6">
                <div>
                  <label className="text-xs text-white/50 uppercase tracking-widest block mb-2">Full Name</label>
                  <input className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="John Smith" />
                </div>
                <div>
                  <label className="text-xs text-white/50 uppercase tracking-widest block mb-2">Email</label>
                  <input className="input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="john@example.com" />
                </div>
                <div>
                  <label className="text-xs text-white/50 uppercase tracking-widest block mb-2">Phone</label>
                  <input className="input" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+1 (555) 000-0000" />
                </div>
                <div>
                  <label className="text-xs text-white/50 uppercase tracking-widest block mb-2">Special Requests <span className="text-white/30">(Optional)</span></label>
                  <textarea
                    className="input resize-none"
                    rows={3}
                    value={requests}
                    onChange={(e) => setRequests(e.target.value)}
                    placeholder="Allergies, seating preferences, occasion..."
                  />
                </div>
              </div>

              <div className="flex gap-3">
                <button className="btn-secondary flex-1 justify-center" onClick={() => setStep(1)}>Back</button>
                <button className="btn-primary flex-1 justify-center" onClick={() => setStep(3)} disabled={!name || !email || !phone}>Continue <ArrowRight size={16} /></button>
              </div>
            </div>
          )}

          {/* Step 3: Payment */}
          {step === 3 && (
            <div className="card animate-slide-up">
              <h2 className="font-semibold text-xl mb-2">Secure your deposit</h2>
              <p className="text-sm text-white/50 mb-6">Your ${deposit} deposit is held in a smart contract and automatically refunded when you dine.</p>

              {/* Booking Summary */}
              <div className="glass rounded-xl p-4 mb-5 space-y-2">
                <div className="flex items-center gap-2 text-sm"><Clock size={14} className="text-accent-500" /><span className="text-white/60">Time:</span><span className="font-medium">{selectedSlot}</span></div>
                <div className="flex items-center gap-2 text-sm"><Users size={14} className="text-accent-500" /><span className="text-white/60">Party:</span><span className="font-medium">{partySize} guests</span></div>
                <div className="flex items-center gap-2 text-sm"><Shield size={14} className="text-accent-500" /><span className="text-white/60">Deposit:</span><span className="font-mono-price font-bold text-accent-500">${deposit}</span></div>
              </div>

              {/* Payment Method */}
              <div className="mb-5">
                <label className="text-xs text-white/50 uppercase tracking-widest block mb-3">Payment Method</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => setPaymentMethod('card')}
                    className={`p-4 rounded-xl border transition-all flex flex-col items-center gap-2 ${paymentMethod === 'card' ? 'border-secondary-500 bg-secondary-500/10' : 'border-white/10 glass hover:border-white/30'}`}
                  >
                    <CreditCard size={24} className={paymentMethod === 'card' ? 'text-secondary-500' : 'text-white/60'} />
                    <span className="text-sm font-medium">Credit / Debit</span>
                  </button>
                  <button
                    onClick={() => setPaymentMethod('crypto')}
                    className={`p-4 rounded-xl border transition-all flex flex-col items-center gap-2 ${paymentMethod === 'crypto' ? 'border-accent-500 bg-accent-500/10' : 'border-white/10 glass hover:border-white/30'}`}
                  >
                    <Wallet size={24} className={paymentMethod === 'crypto' ? 'text-accent-500' : 'text-white/60'} />
                    <span className="text-sm font-medium">Crypto (USDC)</span>
                  </button>
                </div>
              </div>

              {paymentMethod === 'card' && (
                <div className="space-y-4 mb-5 animate-slide-up">
                  <div>
                    <label className="text-xs text-white/50 uppercase tracking-widest block mb-2">Card Number</label>
                    <input className="input font-mono-price" placeholder="4242 4242 4242 4242" maxLength={19} />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs text-white/50 uppercase tracking-widest block mb-2">Expiry</label>
                      <input className="input font-mono-price" placeholder="MM / YY" maxLength={7} />
                    </div>
                    <div>
                      <label className="text-xs text-white/50 uppercase tracking-widest block mb-2">CVV</label>
                      <input className="input font-mono-price" placeholder="•••" maxLength={4} />
                    </div>
                  </div>
                </div>
              )}

              {paymentMethod === 'crypto' && (
                <div className="glass rounded-xl p-4 mb-5 animate-slide-up text-sm text-white/60">
                  <div className="flex items-center gap-2 mb-2">
                    <Wallet size={16} className="text-accent-500" />
                    <span className="font-medium text-white">Connect & Pay with USDC</span>
                  </div>
                  <p>Your wallet will be prompted to approve a ${deposit} USDC transfer to the DinerChain escrow smart contract on Polygon.</p>
                </div>
              )}

              <div className="card border-success/20 bg-success/05 mb-5 text-sm">
                <div className="flex items-start gap-2">
                  <Shield size={16} className="text-success mt-0.5 shrink-0" />
                  <div className="text-white/60">
                    <strong className="text-success">Refund policy:</strong> Full refund if cancelled 48+ hours before. 50% refund 24–48 hours. Applied to your bill when you dine.
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <button className="btn-secondary flex-1 justify-center" onClick={() => setStep(2)}>Back</button>
                <button
                  className="btn-primary flex-1 justify-center py-3.5"
                  onClick={handlePayment}
                  disabled={isProcessing}
                >
                  {isProcessing ? (
                    <span className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Processing...
                    </span>
                  ) : (
                    <><Shield size={16} /> Pay ${deposit} Deposit</>
                  )}
                </button>
              </div>
            </div>
          )}

          {/* Step 4: Confirmation */}
          {step === 4 && (
            <div className="card animate-slide-up text-center border-success/30 bg-success/05">
              <div className="text-6xl mb-4">🎉</div>
              <div className="w-16 h-16 rounded-full bg-success/20 flex items-center justify-center mx-auto mb-6">
                <Check size={32} className="text-success" />
              </div>

              <h2 className="font-display text-2xl font-bold mb-2">Booking Confirmed!</h2>
              <p className="text-white/60 mb-6">You're all set. See you there!</p>

              <div className="glass rounded-xl p-5 mb-6 text-left space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-white/50 text-sm">Restaurant</span>
                  <span className="font-semibold">{restaurant.name}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-white/50 text-sm">Time</span>
                  <span className="font-semibold">{selectedSlot}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-white/50 text-sm">Party</span>
                  <span className="font-semibold">{partySize} guests</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-white/50 text-sm">Deposit paid</span>
                  <span className="font-mono-price font-bold text-accent-500">${deposit}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-white/50 text-sm">Booking ID</span>
                  <span className="font-mono-price text-xs text-white/70">RES-{Date.now().toString().slice(-6)}</span>
                </div>
              </div>

              {/* QR Code */}
              <div className="glass rounded-2xl p-6 mb-6 inline-block mx-auto">
                <div className="text-xs text-white/40 uppercase tracking-widest mb-3">Check-in QR Code</div>
                <div className="w-32 h-32 mx-auto grid grid-cols-8 gap-0.5">
                  {Array.from({ length: 64 }, (_, i) => (
                    <div key={i} className={`aspect-square rounded-sm ${Math.random() > 0.4 ? 'bg-white' : 'bg-transparent'}`} />
                  ))}
                </div>
                <div className="text-xs text-white/30 mt-3 font-mono-price">{qrCodeStr}</div>
              </div>

              <div className="space-y-2 mb-6 text-sm text-white/60">
                <div className="flex items-center gap-2 justify-center"><Check size={14} className="text-success" />Show QR at restaurant entrance</div>
                <div className="flex items-center gap-2 justify-center"><Check size={14} className="text-success" />Earn your Proof of Dining NFT after the meal</div>
                <div className="flex items-center gap-2 justify-center"><Check size={14} className="text-success" />Unlock verified review (within 7 days)</div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Link href="/dashboard" className="flex-1">
                  <button className="btn-primary w-full justify-center">View Dashboard</button>
                </Link>
                <Link href="/restaurants" className="flex-1">
                  <button className="btn-secondary w-full justify-center">Browse More</button>
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
