import React, { useState, useEffect } from 'react';
import { CuratedEvent, Booking } from '../types';
import {
  Sparkles,
  Clock,
  MapPin,
  Calendar,
  ShieldCheck,
  CheckCircle,
  BellRing,
  ArrowRight,
  Flame,
  Ticket,
} from 'lucide-react';

interface EventsWaitlistScreenProps {
  events: CuratedEvent[];
  onBookEvent: (booking: Booking) => void;
}

export const EventsWaitlistScreen: React.FC<EventsWaitlistScreenProps> = ({
  events,
  onBookEvent,
}) => {
  const [waitlistJoined, setWaitlistJoined] = useState(false);
  const [position, setPosition] = useState(14);
  const [offerUnlocked, setOfferUnlocked] = useState(false);
  const [countdown, setCountdown] = useState(300); // 5 mins

  const featuredEvent = events[0]; // Symphony of the Sands

  // When waitlist is joined, simulate a VIP drop release after 4 seconds!
  useEffect(() => {
    let dropTimer: NodeJS.Timeout;
    if (waitlistJoined && !offerUnlocked) {
      dropTimer = setTimeout(() => {
        setOfferUnlocked(true);
      }, 3500);
    }
    return () => clearTimeout(dropTimer);
  }, [waitlistJoined, offerUnlocked]);

  // Countdown timer when offer unlocked
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (offerUnlocked && countdown > 0) {
      interval = setInterval(() => {
        setCountdown((c) => c - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [offerUnlocked, countdown]);

  const formatTimer = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleClaimPass = () => {
    const eventBooking: Booking = {
      id: `vip-drop-${Date.now()}`,
      bookingCode: `VIP-${Math.floor(1000 + Math.random() * 9000)}Z`,
      movieId: featuredEvent.id,
      movieTitle: featuredEvent.title,
      moviePoster: featuredEvent.bannerUrl,
      theatreName: featuredEvent.venue,
      theatreLocation: 'Bandra Fort, Mumbai',
      screenName: 'Royal Open Amphitheatre',
      format: 'VIP Gala Pass',
      showDate: '24 OCT 2024',
      showTime: '19:30',
      seats: ['VIP-BOX-1', 'VIP-BOX-2'],
      seatCategory: 'VIP Royal Balcony',
      seatCount: 2,
      subtotal: featuredEvent.premiumPrice * 2,
      platformFee: 200,
      taxAmount: Math.round(featuredEvent.premiumPrice * 2 * 0.18),
      totalAmount: featuredEvent.premiumPrice * 2 + 200 + Math.round(featuredEvent.premiumPrice * 2 * 0.18),
      customer: {
        name: 'Arjun Kapoor',
        email: 'arjun.k@example.com',
        phone: '+91 98765 43210',
      },
      paymentMethod: 'upi',
      status: 'confirmed',
      qrCodeUrl:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuC6lBggPjK2C0yTF-ogBhj5o8MdTFayLxS-5Eo_yXbu5BPBhA2bfNNjzqM2Xg53vSLzuE5XTmSZ2RjKsVTPHtFi6qpOMc9xoPCVQpiUEbgYOunZsyv8SwF6bClQfr0-V-t11_lN5XMGNsA2L7GklZlABLMk2CvbOMxAdtUP64fL6yjgUtxTokrxARuLBr5WuqhNJQrMbCHVLnFWhizLe1pNQKjX4ipcaCkobJF4CsZQSnkPBiggXGhk',
      createdAt: new Date().toISOString(),
    };

    onBookEvent(eventBooking);
  };

  return (
    <div id="events-waitlist-screen" className="min-h-screen pb-28 animate-in fade-in duration-200">
      {/* HERO HEADER */}
      <div className="relative bg-[#050507]/60 backdrop-blur-2xl border-b border-white/10 py-10 shadow-xl overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex items-center space-x-2 text-[10px] font-black text-orange-400 uppercase tracking-widest mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Exclusive Access Engine</span>
          </div>
          <h1 className="text-3xl sm:text-5xl text-white uppercase italic font-black tracking-tight">
            VIP Drops & Live Waitlists
          </h1>
          <p className="text-sm sm:text-base text-white/60 mt-2 max-w-2xl font-medium">
            When high-demand galas and IMAX premieres sell out, CatchYourShow’s dynamic waitlist secures forfeited or artist-release passes in real time.
          </p>
        </div>
      </div>

      {/* MAIN FEATURED EVENT CARD */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="bg-white/[0.04] backdrop-blur-2xl rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Banner Image */}
            <div className="lg:col-span-6 relative h-64 lg:h-auto min-h-[340px] bg-black/40">
              <img
                src={featuredEvent.bannerUrl}
                alt={featuredEvent.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050507] via-transparent to-black/30" />
              <div className="absolute top-4 left-4">
                <span className="px-3.5 py-1 rounded-full bg-red-500/20 backdrop-blur-md border border-red-500/40 text-red-300 text-[10px] font-black uppercase tracking-wider">
                  🔥 Sold Out VIP Balcony
                </span>
              </div>
            </div>

            {/* Interaction Details */}
            <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center space-x-2 text-xs text-orange-400 mb-1 font-bold uppercase tracking-wider text-[11px]">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{featuredEvent.date}</span>
                </div>

                <h2 className="text-2xl sm:text-3xl text-white uppercase italic font-black tracking-tight mb-1">
                  {featuredEvent.title}
                </h2>
                <p className="text-xs text-white/50 font-bold uppercase tracking-wider mb-3">
                  {featuredEvent.subtitle}
                </p>

                <p className="text-xs sm:text-sm text-white/70 leading-relaxed mb-6 font-medium">
                  {featuredEvent.description}
                </p>

                <div className="flex items-center space-x-2 text-xs text-white/50 mb-6 font-medium">
                  <MapPin className="w-3.5 h-3.5 text-orange-400" />
                  <span className="text-white">{featuredEvent.venue}</span>
                  <span>•</span>
                  <span>{featuredEvent.duration}</span>
                </div>
              </div>

              {/* Dynamic State Machine */}
              <div className="p-5 rounded-2xl bg-white/5 border border-white/10 shadow-lg backdrop-blur-xl">
                {!waitlistJoined ? (
                  <div>
                    <div className="flex items-center justify-between mb-2.5 text-xs">
                      <span className="text-white/50 font-medium">Standard Seating:</span>
                      <span className="text-white font-bold">₹1,500</span>
                    </div>
                    <div className="flex items-center justify-between mb-4 text-xs">
                      <span className="text-white/50 font-medium">VIP Royal Balcony (With Canapés):</span>
                      <span className="text-red-400 font-bold line-through">₹5,000 (Sold Out)</span>
                    </div>
                    <button
                      id="join-vip-waitlist-btn"
                      onClick={() => setWaitlistJoined(true)}
                      className="w-full py-3.5 rounded-full bg-white hover:bg-orange-500 text-black hover:text-white font-black text-xs uppercase tracking-wider transition-all flex items-center justify-center space-x-2 shadow-2xl hover:scale-102"
                    >
                      <BellRing className="w-4 h-4" />
                      <span>Join VIP Release Waitlist</span>
                    </button>
                  </div>
                ) : !offerUnlocked ? (
                  <div className="text-center py-2 animate-in fade-in">
                    <div className="flex items-center justify-center space-x-2 text-xs text-amber-300 mb-2">
                      <div className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-ping" />
                      <span className="font-bold uppercase tracking-wider text-[10px]">Searching for VIP Cancellations...</span>
                    </div>
                    <div className="text-2xl font-black text-white mb-1 font-mono">
                      Queue Position: #{position}
                    </div>
                    <p className="text-[11px] text-white/50">
                      You will be notified the instant an artist or guest forfeit occurs.
                    </p>
                  </div>
                ) : (
                  <div className="animate-in slide-in-from-bottom-2 duration-300">
                    <div className="flex items-center space-x-2 text-emerald-400 text-xs font-black uppercase tracking-wider mb-2">
                      <Sparkles className="w-4 h-4" />
                      <span>VIP PASSES RELEASED FOR YOU!</span>
                    </div>
                    <div className="text-sm font-bold text-white mb-1">
                      2 VIP Balcony Passes Claimable Now
                    </div>
                    <div className="flex items-center space-x-2 text-xs text-orange-400 mb-4">
                      <Clock className="w-3.5 h-3.5" />
                      <span className="text-white/60 font-medium">Reserved for you: </span>
                      <span className="font-mono font-black text-orange-400 bg-orange-500/10 border border-orange-500/30 px-2 py-0.5 rounded-full">
                        {formatTimer(countdown)}
                      </span>
                    </div>
                    <button
                      id="claim-vip-pass-btn"
                      onClick={handleClaimPass}
                      className="w-full py-3.5 rounded-full bg-white hover:bg-orange-500 text-black hover:text-white font-black text-xs uppercase tracking-wider transition-all flex items-center justify-center space-x-2 shadow-2xl hover:scale-102"
                    >
                      <Ticket className="w-4 h-4" />
                      <span>Claim & Issue 2 VIP Passes (₹10,000)</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
