import React, { useState } from 'react';
import { Booking } from '../types';
import {
  Ticket,
  QrCode,
  Calendar,
  Clock,
  MapPin,
  Download,
  Share2,
  CheckCircle,
  Sparkles,
  ArrowRight,
  AlertCircle,
} from 'lucide-react';

interface BookingsScreenProps {
  bookings: Booking[];
  onNavigateToDiscovery: () => void;
  onCancelBooking: (bookingId: string) => void;
}

export const BookingsScreen: React.FC<BookingsScreenProps> = ({
  bookings,
  onNavigateToDiscovery,
  onCancelBooking,
}) => {
  const [activeTab, setActiveTab] = useState<'active' | 'past'>('active');
  const [selectedBookingForModal, setSelectedBookingForModal] = useState<Booking | null>(null);

  const activeBookings = bookings.filter((b) => b.status === 'confirmed');
  const pastBookings = bookings.filter((b) => b.status !== 'confirmed');

  return (
    <div id="bookings-screen" className="min-h-screen pb-28 animate-in fade-in duration-200">
      {/* HEADER */}
      <div className="bg-[#050507]/60 backdrop-blur-2xl border-b border-white/10 py-8 shadow-xl">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center space-x-2 text-[10px] font-black text-orange-400 uppercase tracking-widest mb-1">
                <Ticket className="w-3.5 h-3.5" />
                <span>Verified Digital Passes</span>
              </div>
              <h1 className="text-3xl sm:text-4xl text-white uppercase italic font-black tracking-tight">
                My Cinema & Event Passes
              </h1>
            </div>

            {/* Tab switch */}
            <div className="flex items-center space-x-1.5 bg-white/5 p-1 rounded-full border border-white/10 text-xs backdrop-blur-xl">
              <button
                onClick={() => setActiveTab('active')}
                className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                  activeTab === 'active'
                    ? 'bg-white text-black shadow-md'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                Upcoming Passes ({activeBookings.length})
              </button>
              <button
                onClick={() => setActiveTab('past')}
                className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                  activeTab === 'past'
                    ? 'bg-white text-black shadow-md'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                Past Archives ({pastBookings.length})
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* CONTENT LIST */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        {activeTab === 'active' && activeBookings.length === 0 ? (
          <div className="text-center py-16 p-8 rounded-3xl bg-white/[0.03] backdrop-blur-2xl border border-white/10 shadow-2xl">
            <Ticket className="w-12 h-12 text-white/30 mx-auto mb-4" />
            <h3 className="text-xl text-white font-black uppercase italic tracking-wider mb-2">
              No Upcoming Passes Found
            </h3>
            <p className="text-sm text-white/50 max-w-sm mx-auto mb-6 font-medium">
              You haven’t booked any showtimes yet. Explore trending movies and special curated film events.
            </p>
            <button
              onClick={onNavigateToDiscovery}
              className="px-8 py-3.5 rounded-full bg-white text-black font-black uppercase tracking-wider text-xs hover:bg-orange-500 hover:text-white transition-all shadow-xl inline-flex items-center space-x-2 hover:scale-105"
            >
              <span>Browse Now Showing</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="space-y-8">
            {(activeTab === 'active' ? activeBookings : pastBookings).map((booking) => (
              <div
                key={booking.id}
                id={`ticket-pass-${booking.id}`}
                className="relative bg-white/[0.04] backdrop-blur-2xl rounded-3xl overflow-hidden border border-white/10 shadow-2xl transition-all duration-300 hover:border-white/20"
              >
                {/* Perforated Divider & Notches Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  {/* Left Column: Movie Backdrop / Poster & Core Details */}
                  <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden">
                    {/* Background Ambient Glow */}
                    <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/5 rounded-full filter blur-3xl pointer-events-none" />

                    <div>
                      {/* Pass Status Header */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
                        <div className="flex items-center space-x-2">
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                          <span className="text-xs font-black uppercase tracking-widest text-emerald-400 text-[10px]">
                            Confirmed Digital Pass
                          </span>
                        </div>
                        <span className="px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-mono text-white/90 font-bold">
                          REF: {booking.bookingCode}
                        </span>
                      </div>

                      {/* Movie Title & Format */}
                      <div className="flex space-x-5 mb-6">
                        <img
                          src={booking.moviePoster}
                          alt={booking.movieTitle}
                          className="w-20 h-28 sm:w-24 sm:h-34 object-cover rounded-2xl border border-white/15 shadow-lg flex-shrink-0"
                        />
                        <div>
                          <span className="px-3 py-0.5 rounded-full bg-orange-500/20 text-orange-400 border border-orange-500/40 text-[10px] font-black uppercase tracking-wider">
                            {booking.format}
                          </span>
                          <h2 className="text-2xl sm:text-3xl text-white font-black uppercase italic tracking-tight mt-2">
                            {booking.movieTitle}
                          </h2>
                          <div className="flex items-center space-x-1.5 text-xs text-white/60 mt-1">
                            <MapPin className="w-3.5 h-3.5 text-orange-400" />
                            <span className="font-bold text-white">{booking.theatreName}</span>
                          </div>
                          <p className="text-[11px] text-white/40 ml-5 font-medium">{booking.theatreLocation}</p>
                        </div>
                      </div>

                      {/* Details Matrix */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 text-xs">
                        <div>
                          <span className="text-[10px] text-white/40 uppercase tracking-widest block font-bold">
                            Date & Showtime
                          </span>
                          <span className="font-black text-white mt-0.5 block">
                            {booking.showDate}
                          </span>
                          <span className="text-orange-400 font-bold">{booking.showTime}</span>
                        </div>

                        <div>
                          <span className="text-[10px] text-white/40 uppercase tracking-widest block font-bold">
                            Screen / Hall
                          </span>
                          <span className="font-black text-white mt-0.5 block">
                            {booking.screenName}
                          </span>
                          <span className="text-white/50">{booking.format}</span>
                        </div>

                        <div>
                          <span className="text-[10px] text-white/40 uppercase tracking-widest block font-bold">
                            Seats ({booking.seatCount})
                          </span>
                          <span className="font-black text-white mt-0.5 block text-sm">
                            {booking.seats.join(', ')}
                          </span>
                          <span className="text-white/50">{booking.seatCategory}</span>
                        </div>

                        <div>
                          <span className="text-[10px] text-white/40 uppercase tracking-widest block font-bold">
                            Guest Name
                          </span>
                          <span className="font-black text-white mt-0.5 block truncate">
                            {booking.customer.name}
                          </span>
                          <span className="text-white/50 truncate">{booking.customer.phone}</span>
                        </div>
                      </div>
                    </div>

                    {/* Actions Bar */}
                    <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs">
                      <div className="flex items-center space-x-2 text-white/60">
                        <CheckCircle className="w-4 h-4 text-emerald-400" />
                        <span className="font-medium text-xs">Valid for single gate admission</span>
                      </div>

                      <div className="flex items-center space-x-3">
                        <button
                          onClick={() => alert(`Pass ${booking.bookingCode} downloaded as high-res PDF!`)}
                          className="flex items-center space-x-1.5 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold uppercase tracking-wider text-[10px] border border-white/15 transition-all"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>PDF Pass</span>
                        </button>
                        <button
                          onClick={() => {
                            if (confirm('Are you sure you want to cancel this booking? Refund will be initiated to your original payment method.')) {
                              onCancelBooking(booking.id);
                            }
                          }}
                          className="text-red-400 hover:text-red-300 font-bold uppercase tracking-wider text-[10px] px-3 py-1.5"
                        >
                          Cancel Pass
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: High-Res QR Gate Scanner & Barcode */}
                  <div className="lg:col-span-4 bg-white/[0.02] p-6 sm:p-8 flex flex-col items-center justify-center text-center border-t lg:border-t-0 lg:border-l border-dashed border-white/15 relative">
                    {/* Visual notches */}
                    <div className="hidden lg:block absolute -top-3 -left-3 w-6 h-6 rounded-full bg-[#050507] border border-white/20" />
                    <div className="hidden lg:block absolute -bottom-3 -left-3 w-6 h-6 rounded-full bg-[#050507] border border-white/20" />

                    <div className="w-full max-w-[190px] p-3.5 rounded-2xl bg-white shadow-2xl mb-4">
                      <img
                        src={booking.qrCodeUrl}
                        alt="Gate QR Scanner"
                        className="w-full h-auto aspect-square object-contain"
                      />
                    </div>

                    <span className="font-mono text-[10px] text-white/50 tracking-widest uppercase font-bold">
                      SCAN AT MULTIPLEX GATE
                    </span>
                    <span className="text-xs text-white font-black uppercase tracking-wider mt-0.5">
                      FastTrack Gate 3 Entry
                    </span>

                    {/* Barcode Simulation */}
                    <div className="w-full max-w-[180px] h-8 bg-[repeating-linear-gradient(90deg,rgba(255,255,255,0.4),rgba(255,255,255,0.4)_2px,transparent_2px,transparent_4px)] mt-4 opacity-75" />
                    <span className="font-mono text-[10px] text-white/30 mt-1">{booking.id}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
