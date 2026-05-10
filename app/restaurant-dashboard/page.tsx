'use client';
import { useState } from 'react';
import { TrendingUp, TrendingDown, Users, DollarSign, AlertTriangle, Check, Clock, X, BarChart2, Star, Settings, ChevronRight, Calendar, Lock, Unlock } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { analyticsData, rechartsData } from '@/lib/mock-data';
import { useAppStore } from '@/store/useAppStore';

type Tab = 'Today' | 'Analytics' | 'Reviews' | 'Deposits' | 'Settings';

function PremiumChart({ dataKey, stroke, fill }: { dataKey: string; stroke: string; fill: string }) {
  return (
    <div className="h-48 w-full mt-2">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={rechartsData} margin={{ top: 5, right: 0, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id={`color${dataKey}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={fill} stopOpacity={0.3} />
              <stop offset="95%" stopColor={fill} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
          <XAxis dataKey="name" hide />
          <Tooltip 
            contentStyle={{ backgroundColor: '#171717', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '12px', color: '#fff', boxShadow: '0 10px 25px rgba(0,0,0,0.5)' }}
            itemStyle={{ color: stroke, fontWeight: 'bold' }}
            cursor={{ stroke: 'rgba(255,255,255,0.1)', strokeWidth: 1 }}
          />
          <Area type="monotone" dataKey={dataKey} stroke={stroke} strokeWidth={3} fillOpacity={1} fill={`url(#color${dataKey})`} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

function ReservationStatus({ status }: { status: string }) {
  const map: Record<string, { cls: string; label: string }> = {
    CHECKED_IN: { cls: 'badge-success', label: '✓ Checked In' },
    CONFIRMED: { cls: 'badge-info', label: '📋 Confirmed' },
    PENDING: { cls: 'badge-warning', label: '⏰ Pending' },
    NO_SHOW: { cls: 'badge-error', label: '❌ No-Show' },
    CANCELLED: { cls: 'badge-error', label: '✕ Cancelled' },
  };
  const { cls, label } = map[status] ?? { cls: 'badge-info', label: status };
  return <span className={`badge ${cls}`}>{label}</span>;
}

export default function RestaurantDashboardPage() {
  const [activeTab, setActiveTab] = useState<Tab>('Today');
  const [showAddModal, setShowAddModal] = useState(false);
  const [adding, setAdding] = useState(false);
  const [isOwner, setIsOwner] = useState(false); // Mock toggle for demonstration

  const ownerReservations = useAppStore(state => state.ownerReservations);

  const checkedIn = ownerReservations.filter((r) => r.status === 'CHECKED_IN').length;
  const confirmed = ownerReservations.filter((r) => r.status === 'CONFIRMED').length;
  const noShows = ownerReservations.filter((r) => r.status === 'NO_SHOW').length;
  const pending = ownerReservations.filter((r) => r.status === 'PENDING').length;

  return (
    <div className="min-h-screen bg-primary-900">
      <Navbar />

      <div className="pt-24 pb-16">
        <div className="container">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <div className="badge badge-success mb-2">🟢 Open Now</div>
              <h1 className="font-display text-3xl font-bold">Trattoria Roma</h1>
              <p className="text-white/50 text-sm mt-1">Restaurant Owner Dashboard</p>
            </div>
            <div className="flex gap-3">
              <button className="btn-secondary text-sm py-2 px-4"><Settings size={15} />Settings</button>
              <button className="btn-primary text-sm py-2 px-4" onClick={() => setShowAddModal(true)}>+ Add Reservation</button>
            </div>
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              { label: "Today's Bookings", value: ownerReservations.length, icon: Calendar, color: 'text-accent-500', delta: '+8%', up: true },
              { label: 'Checked In', value: checkedIn, icon: Check, color: 'text-success', delta: 'On track', up: true },
              { label: 'No-Shows', value: noShows, icon: AlertTriangle, color: 'text-error', delta: '-15% vs last month', up: false },
              { label: 'Deposits Held', value: '$320', icon: DollarSign, color: 'text-warning', delta: 'Auto-escrow', up: true },
            ].map(({ label, value, icon: Icon, color, delta, up }) => (
              <div key={label} className="card border-white/08 hover-lift">
                <div className="flex items-start justify-between mb-3">
                  <Icon size={20} className={color} />
                  <span className={`text-xs flex items-center gap-0.5 ${up ? 'text-success' : 'text-error'}`}>
                    {up ? <TrendingUp size={11} /> : <TrendingDown size={11} />}{delta}
                  </span>
                </div>
                <div className={`text-3xl font-bold font-mono-price mb-1 ${color}`}>{value}</div>
                <div className="text-xs text-white/50">{label}</div>
              </div>
            ))}
          </div>

          {/* Tabs */}
          <div className="flex gap-1 glass rounded-xl p-1 mb-8 overflow-x-auto">
            {(['Today', 'Analytics', 'Reviews', 'Deposits', 'Settings'] as Tab[]).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-2.5 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                  activeTab === tab ? 'gradient-primary text-white shadow' : 'text-white/50 hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Today's Reservations */}
          {activeTab === 'Today' && (
            <div className="animate-fade-in space-y-3">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold text-lg">Today — {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</h2>
                <div className="flex gap-2 text-xs">
                  <span className="badge badge-success">{checkedIn} In</span>
                  <span className="badge badge-info">{confirmed} Confirmed</span>
                  <span className="badge badge-warning">{pending} Pending</span>
                  <span className="badge badge-error">{noShows} No-Show</span>
                </div>
              </div>
              {ownerReservations.map((res) => (
                <div key={res.id} className={`card border hover-lift ${res.status === 'NO_SHOW' ? 'border-error/20 bg-error/05' : res.status === 'CHECKED_IN' ? 'border-success/20 bg-success/05' : 'border-white/08'}`}>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-4">
                      <div className="text-center shrink-0">
                        <div className="font-mono-price font-bold text-white text-sm">{res.time}</div>
                      </div>
                      <div className="w-px h-8 bg-white/10 hidden sm:block" />
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold">{res.guest || '—'}</span>
                          {res.tier && (
                            <span className={`badge text-xs ${res.tier === 'Gold' ? 'badge-gold' : res.tier === 'Platinum' ? 'badge-purple' : res.tier === 'Silver' ? 'badge-info' : 'badge-info'}`}>
                              {res.tier}
                            </span>
                          )}
                        </div>
                        <div className="text-sm text-white/50">{res.table} · {res.partySize} guests · ${res.deposit} deposit</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <ReservationStatus status={res.status} />
                      {res.status === 'PENDING' && (
                        <button className="text-xs px-3 py-1.5 rounded-lg glass text-white/70 hover:text-white transition-colors">Send Reminder</button>
                      )}
                      {res.status === 'CONFIRMED' && (
                        <button className="text-xs px-3 py-1.5 rounded-lg bg-success/20 text-success hover:bg-success/30 transition-colors">Mark Checked In</button>
                      )}
                      {res.status === 'CHECKED_IN' && (
                        <button className="text-xs px-3 py-1.5 rounded-lg bg-accent-500/20 text-accent-500 hover:bg-accent-500/30 transition-colors">Complete & Mint NFT</button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Analytics */}
          {activeTab === 'Analytics' && (
            <div className="animate-fade-in space-y-6">
              {/* KPI Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { label: 'Total Bookings (30 days)', value: '342', delta: '+12% vs last month', up: true, color: 'text-accent-500' },
                  { label: 'Show-up Rate', value: '94%', delta: '+2% vs last month ⬆️', up: true, color: 'text-success' },
                  { label: 'Revenue Recovered (No-Shows)', value: '$420', delta: '-15% fewer no-shows', up: false, color: 'text-warning' },
                ].map(({ label, value, delta, up, color }) => (
                  <div key={label} className="card border-white/08">
                    <div className={`text-3xl font-bold font-mono-price mb-1 ${color}`}>{value}</div>
                    <div className="text-sm text-white/50 mb-2">{label}</div>
                    <div className={`text-xs flex items-center gap-1 ${up ? 'text-success' : 'text-error'}`}>
                      {up ? <TrendingUp size={11} /> : <TrendingDown size={11} />}{delta}
                    </div>
                  </div>
                ))}
              </div>

              {/* Charts */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="card border-white/08">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold">Daily Bookings (30 days)</h3>
                    <span className="badge badge-info">Last 30 days</span>
                  </div>
                  <PremiumChart dataKey="bookings" stroke="#00d9ff" fill="#00d9ff" />
                </div>
                <div className="card border-white/08">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold">No-Shows (30 days)</h3>
                    <span className="badge badge-success">↓ Improving</span>
                  </div>
                  <PremiumChart dataKey="noShows" stroke="#ef476f" fill="#ef476f" />
                </div>
              </div>

              <div className="card border-white/08">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold">Daily Revenue ($)</h3>
                  <span className="badge badge-gold">↑ Trending up</span>
                </div>
                <PremiumChart dataKey="revenue" stroke="#c07c88" fill="#b76e79" />
              </div>

              {/* Peak Times */}
              <div className="card border-white/08">
                <h3 className="font-semibold mb-4">Peak Booking Times</h3>
                <div className="space-y-3">
                  {[
                    { time: 'Friday 7–9 PM', pct: 98, label: 'Peak' },
                    { time: 'Saturday 7–9 PM', pct: 95, label: 'Peak' },
                    { time: 'Saturday 6–7 PM', pct: 82, label: 'High' },
                    { time: 'Sunday 6–8 PM', pct: 74, label: 'High' },
                    { time: 'Thursday 7–9 PM', pct: 65, label: 'Medium' },
                  ].map(({ time, pct, label }) => (
                    <div key={time} className="flex items-center gap-4 bg-white/05 p-3 rounded-xl border border-white/05">
                      <div className="w-32 text-sm text-white/70 font-medium shrink-0">{time}</div>
                      <div className="flex-1 h-2 bg-black/40 rounded-full overflow-hidden">
                        <div 
                          className="h-full rounded-full bg-gradient-to-r from-accent-500 to-secondary-400" 
                          style={{ width: `${pct}%` }} 
                        />
                      </div>
                      <div className="text-sm font-mono-price text-accent-400 w-8 text-right font-bold">{pct}%</div>
                      <span className={`badge text-[10px] w-16 justify-center ${pct > 90 ? 'badge-error' : pct > 70 ? 'badge-warning' : 'badge-info'}`}>{label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Reviews Tab */}
          {activeTab === 'Reviews' && (
            <div className="animate-fade-in space-y-4">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                {[{ label: 'Overall', val: 4.8 }, { label: 'Food', val: 4.9 }, { label: 'Service', val: 4.7 }, { label: 'Value', val: 4.5 }].map(({ label, val }) => (
                  <div key={label} className="card border-white/08 text-center">
                    <div className="text-3xl font-bold text-warning mb-1">{val}</div>
                    <div className="text-xs text-white/50">{label}</div>
                  </div>
                ))}
              </div>
              {['The Cacio e Pepe was outstanding — best I\'ve had outside of Rome.', 'Impeccable service, stunning wine list. Will return monthly!', 'Cozy atmosphere, authentic flavors. The tiramisu is heavenly.'].map((text, i) => (
                <div key={i} className="card border-white/08 hover-lift">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex gap-0.5">{[1,2,3,4,5].map((s) => <Star key={s} size={14} className="text-warning fill-warning" />)}</div>
                    <span className="badge badge-success">✓ Verified Diner</span>
                  </div>
                  <p className="text-sm text-white/70 mb-3">"{text}"</p>
                  <button className="text-xs text-accent-500 hover:text-accent-300 transition-colors">Reply to review →</button>
                </div>
              ))}
            </div>
          )}

          {/* Deposits */}
          {activeTab === 'Deposits' && (
            <div className="animate-fade-in space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
                {[
                  { label: 'Total Held in Escrow', value: '$320', color: 'text-accent-500', desc: 'Smart contract secured' },
                  { label: 'Released This Month', value: '$2,840', color: 'text-success', desc: 'Applied to dining bills' },
                  { label: 'No-Show Revenue', value: '$420', color: 'text-warning', desc: 'Auto-transferred from forfeited deposits' },
                ].map(({ label, value, color, desc }) => (
                  <div key={label} className="card border-white/08">
                    <div className={`text-3xl font-bold font-mono-price mb-1 ${color}`}>{value}</div>
                    <div className="text-sm text-white/50">{label}</div>
                    <div className="text-xs text-white/30 mt-1">{desc}</div>
                  </div>
                ))}
              </div>

              <div className="card border-white/08">
                <h3 className="font-semibold mb-4">Recent Deposit Activity</h3>
                <div className="space-y-3">
                  {[
                    { type: 'Deposit Received', guest: 'Sarah K.', amount: '+$40', time: '2h ago', cls: 'text-success' },
                    { type: 'Deposit Released (Dined)', guest: 'Tom B.', amount: '-$80', time: '4h ago', cls: 'text-accent-500' },
                    { type: 'No-Show Forfeiture', guest: 'Unknown', amount: '+$40', time: '6h ago', cls: 'text-warning' },
                    { type: 'Deposit Refunded (48hr Cancel)', guest: 'Emma R.', amount: '-$60', time: '1d ago', cls: 'text-error' },
                    { type: 'Deposit Received', guest: 'Mike D.', amount: '+$80', time: '1d ago', cls: 'text-success' },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center justify-between py-2 border-b border-white/05 last:border-0">
                      <div>
                        <div className="text-sm font-medium">{item.type}</div>
                        <div className="text-xs text-white/40">{item.guest} · {item.time}</div>
                      </div>
                      <span className={`font-mono-price font-bold ${item.cls}`}>{item.amount}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Settings */}
          {activeTab === 'Settings' && (
            <div className="max-w-lg animate-fade-in space-y-5">
              
              <div className="flex items-center justify-between bg-primary-800 p-4 rounded-xl border border-white/10 mb-6">
                <div className="flex items-center gap-3">
                  {isOwner ? <Unlock className="text-success" size={20} /> : <Lock className="text-warning" size={20} />}
                  <div>
                    <h3 className="font-semibold text-sm">{isOwner ? 'Owner Mode Active' : 'View-Only Mode'}</h3>
                    <p className="text-xs text-white/50">{isOwner ? 'You have full edit permissions.' : 'Only owners can edit these settings.'}</p>
                  </div>
                </div>
                <button 
                  onClick={() => setIsOwner(!isOwner)} 
                  className={`text-xs px-3 py-1.5 rounded-lg transition-colors ${isOwner ? 'bg-white/10 hover:bg-white/20' : 'bg-accent-500/20 text-accent-500 hover:bg-accent-500/30'}`}
                >
                  {isOwner ? 'Switch to Viewer' : 'Simulate Owner'}
                </button>
              </div>

              <div className="card border-white/08 relative overflow-hidden">
                {!isOwner && <div className="absolute inset-0 bg-primary-900/40 backdrop-blur-[1px] z-10 cursor-not-allowed flex items-center justify-center rounded-xl" title="Only owners can edit"></div>}
                <h3 className="font-semibold mb-4">Deposit Configuration</h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-xs text-white/50 uppercase tracking-widest block mb-2">Standard Deposit per Person</label>
                    <div className="flex items-center gap-2">
                      <span className="text-white/50">$</span>
                      <input className="input flex-1" defaultValue="20" type="number" disabled={!isOwner} />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs text-white/50 uppercase tracking-widest block mb-2">Peak Times Deposit</label>
                    <div className="flex items-center gap-2">
                      <span className="text-white/50">$</span>
                      <input className="input flex-1" defaultValue="30" type="number" disabled={!isOwner} />
                    </div>
                  </div>
                </div>
              </div>
              {['Restaurant Profile', 'Table Management', 'Staff Permissions', 'Notification Settings', 'Payouts & Banking'].map((item) => (
                <div key={item} className={`card border-white/08 relative ${isOwner ? 'hover-lift cursor-pointer' : 'opacity-70 cursor-not-allowed'} flex items-center justify-between`}>
                  {!isOwner && <div className="absolute inset-0 z-10" title="Only owners can edit"></div>}
                  <span className="font-medium">{item}</span>
                  {isOwner ? <ChevronRight size={18} className="text-white/40" /> : <Lock size={14} className="text-white/20" />}
                </div>
              ))}
              <button className={`w-full justify-center ${isOwner ? 'btn-primary' : 'bg-white/10 text-white/40 py-3 rounded-xl cursor-not-allowed'}`} disabled={!isOwner}>
                {isOwner ? 'Save Changes' : 'View Only'}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Add Reservation Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => !adding && setShowAddModal(false)} />
          <div className="relative w-full max-w-lg card bg-primary-900 border-white/20 animate-slide-up z-10 p-6">
            <button 
              onClick={() => setShowAddModal(false)}
              className="absolute top-4 right-4 p-2 glass rounded-full hover:bg-white/10 transition-colors"
              disabled={adding}
            >
              <X size={16} className="text-white/70" />
            </button>

            <h2 className="font-display text-2xl font-bold mb-6">Add Reservation</h2>
            
            <form onSubmit={async (e) => {
              e.preventDefault();
              setAdding(true);
              await new Promise(r => setTimeout(r, 1000));
              setAdding(false);
              setShowAddModal(false);
            }} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-white/50 uppercase tracking-widest block mb-2">Date</label>
                  <input type="date" className="input w-full text-white" required />
                </div>
                <div>
                  <label className="text-xs text-white/50 uppercase tracking-widest block mb-2">Time</label>
                  <input type="time" className="input w-full text-white" required />
                </div>
              </div>

              <div>
                <label className="text-xs text-white/50 uppercase tracking-widest block mb-2">Guest Name</label>
                <input type="text" className="input w-full" placeholder="John Doe" required />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-white/50 uppercase tracking-widest block mb-2">Party Size</label>
                  <input type="number" className="input w-full" placeholder="2" min="1" required />
                </div>
                <div>
                  <label className="text-xs text-white/50 uppercase tracking-widest block mb-2">Table Number (Optional)</label>
                  <input type="text" className="input w-full" placeholder="Table 5" />
                </div>
              </div>

              <button type="submit" className="btn-primary w-full justify-center mt-4" disabled={adding}>
                {adding ? (
                  <span className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Adding...
                  </span>
                ) : 'Confirm Reservation'}
              </button>
            </form>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
