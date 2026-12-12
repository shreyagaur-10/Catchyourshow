import React, { useState } from 'react';
import { OrganiserEvent } from '../types';
import {
  Building2,
  TrendingUp,
  Ticket,
  Users,
  Plus,
  Calendar,
  DollarSign,
  Layers,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';

interface OrganiserPortalScreenProps {
  events: OrganiserEvent[];
  onAddNewEvent: (event: OrganiserEvent) => void;
}

export const OrganiserPortalScreen: React.FC<OrganiserPortalScreenProps> = ({
  events,
  onAddNewEvent,
}) => {
  const [showBuilder, setShowBuilder] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newVenue, setNewVenue] = useState('PVR Director’s Cut, Ambience Mall');
  const [newCapacity, setNewCapacity] = useState('240');
  const [newTicketPrice, setNewTicketPrice] = useState('499');

  const totalRevenue = events.reduce((acc, e) => acc + e.revenue, 0);
  const totalSold = events.reduce((acc, e) => acc + e.ticketsSold, 0);
  const totalCapacity = events.reduce((acc, e) => acc + e.totalTickets, 0);

  const handleCreateShowtime = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle) return;

    const newEvent: OrganiserEvent = {
      id: `org-${Date.now()}`,
      title: newTitle,
      date: 'Nov 12 • 08:00 PM',
      venue: newVenue,
      posterUrl:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuCs1rgeJslbqo4_NHsw5Zia7KWL5ohJh7a5vtFfQN0dSK6giwXZg-v4-x2sxeWeyIcjpZLWs40UPnMdXfuDxn0JE4D3cgjWQ4q9tB5hlcKefR2KFp8aeCEw3I8NTnCBl_FZ6Yjtdrsvn2BFr2ZHQd-7BLKxcVYCie3XiZMK2gTEFrEMmGOpmRac2LZIa4JczPu1zFm_lzJ22ONM9R6kHSVcUTuj-8jSpEgidwgDmVyJeImR36EWRq2I',
      status: 'live',
      ticketsSold: 0,
      totalTickets: parseInt(newCapacity) || 200,
      revenue: 0,
    };

    onAddNewEvent(newEvent);
    setShowBuilder(false);
    setNewTitle('');
  };

  return (
    <div id="organiser-portal-screen" className="min-h-screen pb-28 animate-in fade-in duration-200">
      {/* PORTAL HEADER */}
      <div className="bg-[#050507]/60 backdrop-blur-2xl border-b border-white/10 py-8 shadow-xl">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center space-x-2 text-[10px] font-black text-orange-400 uppercase tracking-widest mb-1">
                <Building2 className="w-3.5 h-3.5" />
                <span>Partner Console</span>
              </div>
              <h1 className="text-3xl sm:text-4xl text-white uppercase italic font-black tracking-tight">
                Multiplex & Organiser Studio
              </h1>
            </div>

            <button
              id="open-venue-builder-btn"
              onClick={() => setShowBuilder(!showBuilder)}
              className="px-6 py-3 rounded-full bg-white hover:bg-orange-500 text-black hover:text-white font-black text-xs uppercase tracking-wider flex items-center space-x-2 transition-all shadow-xl self-start sm:self-auto hover:scale-105"
            >
              <Plus className="w-4 h-4" />
              <span>Create Screen / Event</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        {/* ANALYTICS KPI TILES */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
          <div className="p-6 rounded-3xl bg-white/[0.04] backdrop-blur-2xl border border-white/10 shadow-2xl">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] text-white/50 font-black uppercase tracking-widest">Total Box Office Revenue</span>
              <DollarSign className="w-4 h-4 text-orange-400" />
            </div>
            <div className="text-2xl font-black text-white font-mono">
              ₹{totalRevenue.toLocaleString()}
            </div>
            <span className="text-[11px] text-emerald-400 font-bold uppercase tracking-wider text-[10px] mt-1 block">
              +18.4% vs last weekend
            </span>
          </div>

          <div className="p-6 rounded-3xl bg-white/[0.04] backdrop-blur-2xl border border-white/10 shadow-2xl">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] text-white/50 font-black uppercase tracking-widest">Tickets Issued</span>
              <Ticket className="w-4 h-4 text-orange-400" />
            </div>
            <div className="text-2xl font-black text-white font-mono">
              {totalSold.toLocaleString()} / {totalCapacity.toLocaleString()}
            </div>
            <span className="text-[11px] text-orange-400 font-bold uppercase tracking-wider text-[10px] mt-1 block">
              {Math.round((totalSold / (totalCapacity || 1)) * 100)}% Overall Occupancy
            </span>
          </div>

          <div className="p-6 rounded-3xl bg-white/[0.04] backdrop-blur-2xl border border-white/10 shadow-2xl">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] text-white/50 font-black uppercase tracking-widest">Active Auditoriums</span>
              <Layers className="w-4 h-4 text-orange-400" />
            </div>
            <div className="text-2xl font-black text-white font-mono">3 Screens</div>
            <span className="text-[11px] text-emerald-400 font-bold uppercase tracking-wider text-[10px] mt-1 block">
              All laser calibrated
            </span>
          </div>
        </div>

        {/* MODAL / COLLAPSIBLE VENUE BUILDER */}
        {showBuilder && (
          <form
            onSubmit={handleCreateShowtime}
            className="mb-8 p-6 sm:p-8 rounded-3xl bg-white/[0.06] backdrop-blur-3xl border border-white/20 shadow-2xl animate-in slide-in-from-top-2"
          >
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
              <div className="flex items-center space-x-2">
                <Sparkles className="w-4 h-4 text-orange-400" />
                <h3 className="text-lg text-white font-black uppercase italic tracking-wider">
                  Quick Showtime & Venue Provisioner
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowBuilder(false)}
                className="text-xs text-white/50 hover:text-white font-bold uppercase tracking-wider"
              >
                Cancel
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block text-white/60 mb-1.5 font-bold uppercase tracking-wider text-[10px]">Screen / Event Title</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Blade Runner 2049 — 4K Laser Re-Release"
                  className="w-full bg-white/5 text-white p-3.5 rounded-xl border border-white/10 focus:border-white/30 focus:outline-none placeholder:text-white/30"
                />
              </div>

              <div>
                <label className="block text-white/60 mb-1.5 font-bold uppercase tracking-wider text-[10px]">Theatre Venue</label>
                <input
                  type="text"
                  required
                  value={newVenue}
                  onChange={(e) => setNewVenue(e.target.value)}
                  className="w-full bg-white/5 text-white p-3.5 rounded-xl border border-white/10 focus:border-white/30 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-white/60 mb-1.5 font-bold uppercase tracking-wider text-[10px]">Auditorium Capacity</label>
                <input
                  type="number"
                  value={newCapacity}
                  onChange={(e) => setNewCapacity(e.target.value)}
                  className="w-full bg-white/5 text-white p-3.5 rounded-xl border border-white/10 focus:border-white/30 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-white/60 mb-1.5 font-bold uppercase tracking-wider text-[10px]">Standard Seat Price (₹)</label>
                <input
                  type="number"
                  value={newTicketPrice}
                  onChange={(e) => setNewTicketPrice(e.target.value)}
                  className="w-full bg-white/5 text-white p-3.5 rounded-xl border border-white/10 focus:border-white/30 focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="submit"
                className="px-8 py-3 rounded-full bg-white hover:bg-orange-500 text-black hover:text-white font-black text-xs uppercase tracking-wider shadow-xl transition-all"
              >
                Publish Showtime
              </button>
            </div>
          </form>
        )}

        {/* MANAGED EVENTS TABLE / CARDS */}
        <div className="p-6 rounded-3xl bg-white/[0.04] backdrop-blur-2xl border border-white/10 shadow-2xl">
          <h3 className="text-lg text-white font-black uppercase italic tracking-wider mb-6">
            Managed Screenings & Events
          </h3>

          <div className="space-y-4">
            {events.map((evt) => {
              const percent = Math.round((evt.ticketsSold / (evt.totalTickets || 1)) * 100);
              return (
                <div
                  key={evt.id}
                  className="p-4 rounded-2xl bg-white/5 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all hover:bg-white/[0.08]"
                >
                  <div className="flex items-center space-x-4">
                    <img
                      src={evt.posterUrl}
                      alt={evt.title}
                      className="w-14 h-18 object-cover rounded-xl border border-white/10 shadow-md"
                    />
                    <div>
                      <div className="flex items-center space-x-2">
                        <h4 className="text-base text-white font-black uppercase italic">
                          {evt.title}
                        </h4>
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider ${
                            evt.status === 'live'
                              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                              : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                          }`}
                        >
                          {evt.status}
                        </span>
                      </div>
                      <p className="text-xs text-white/50 mt-0.5 font-medium">{evt.date}</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-6">
                    <div className="w-32">
                      <div className="flex justify-between text-xs text-white/60 mb-1">
                        <span className="text-[10px] uppercase tracking-wider font-bold">Occupancy</span>
                        <span className="font-bold text-white">{percent}%</span>
                      </div>
                      <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                        <div
                          className="bg-orange-400 h-full rounded-full"
                          style={{ width: `${percent}%` }}
                        />
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="text-[10px] text-white/40 font-bold uppercase tracking-wider">Gross</div>
                      <div className="text-sm font-black text-white font-mono">
                        ₹{evt.revenue.toLocaleString()}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
