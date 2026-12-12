import React, { useEffect, useState } from 'react';
import { verifyBooking } from '../api';
import { ShieldCheck, Calendar, Clock, MapPin, User, Ticket as TicketIcon, Loader2, ShieldAlert } from 'lucide-react';

interface TicketVerificationScreenProps {
  bookingCode: string;
}

export const TicketVerificationScreen: React.FC<TicketVerificationScreenProps> = ({ bookingCode }) => {
  const [booking, setBooking] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchTicket = async () => {
      try {
        const data = await verifyBooking(bookingCode);
        setBooking(data);
      } catch (err: any) {
        setError(err.message || 'Invalid Ticket');
      } finally {
        setLoading(false);
      }
    };
    fetchTicket();
  }, [bookingCode]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#050507]">
        <Loader2 className="w-10 h-10 text-orange-500 animate-spin" />
      </div>
    );
  }

  if (error || !booking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#050507] p-6">
        <div className="bg-red-500/10 border border-red-500/20 p-8 rounded-3xl text-center max-w-sm w-full">
          <ShieldAlert className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-black text-white uppercase italic tracking-tight mb-2">Invalid Ticket</h2>
          <p className="text-white/60 text-sm">{error || 'This ticket could not be found or verified in our system.'}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050507] p-4 sm:p-8 flex items-center justify-center animate-in fade-in duration-300">
      <div className="max-w-md w-full bg-white/[0.04] backdrop-blur-2xl rounded-[2rem] border border-white/10 overflow-hidden shadow-2xl shadow-orange-500/10">
        
        {/* Header */}
        <div className="bg-gradient-to-br from-emerald-500/20 to-emerald-900/20 p-6 border-b border-emerald-500/20 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-emerald-500/5 mix-blend-overlay"></div>
          <ShieldCheck className="w-16 h-16 text-emerald-400 mx-auto mb-3 drop-shadow-[0_0_15px_rgba(52,211,153,0.5)]" />
          <h1 className="text-2xl font-black text-white uppercase tracking-tight">Verified Ticket</h1>
          <p className="text-emerald-400 font-bold mt-1 tracking-widest">{booking.bookingCode}</p>
        </div>

        {/* Movie/Event Details */}
        <div className="p-6">
          <div className="flex items-center space-x-4 mb-6">
            <div className="w-20 h-28 bg-black/50 rounded-xl overflow-hidden shadow-lg shrink-0">
              <img 
                src={booking.show.event.posterUrl} 
                alt={booking.show.event.title} 
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h2 className="text-xl font-black text-white uppercase italic leading-tight mb-1">{booking.show.event.title}</h2>
              <div className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-md bg-white/5 text-orange-400 text-[10px] font-bold border border-white/10">
                <TicketIcon className="w-3 h-3" />
                <span>{booking.seats.length} x {booking.seats[0]?.showSeat.category.toUpperCase()} SEATS</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-start space-x-3 p-3 rounded-xl bg-white/5 border border-white/5">
              <Calendar className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-[10px] text-white/40 uppercase font-bold tracking-wider mb-0.5">Show Date & Time</p>
                <p className="text-sm font-medium text-white">{new Date(booking.show.date).toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                <p className="text-sm font-medium text-white/80">{booking.show.time}</p>
              </div>
            </div>

            <div className="flex items-start space-x-3 p-3 rounded-xl bg-white/5 border border-white/5">
              <MapPin className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-[10px] text-white/40 uppercase font-bold tracking-wider mb-0.5">Venue</p>
                <p className="text-sm font-medium text-white">{booking.show.venue.name}</p>
                <p className="text-xs font-medium text-white/60">{booking.show.venue.location}</p>
              </div>
            </div>

            <div className="flex items-start space-x-3 p-3 rounded-xl bg-white/5 border border-white/5">
              <User className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-[10px] text-white/40 uppercase font-bold tracking-wider mb-0.5">Guest</p>
                <p className="text-sm font-medium text-white">{booking.user.name}</p>
                <p className="text-xs font-medium text-white/60">{booking.user.email}</p>
              </div>
            </div>
          </div>
          
          <div className="mt-6 pt-6 border-t border-white/10 text-center">
            <p className="text-xs text-white/50 mb-2 font-medium">Valid for entry for {booking.seats.length} person(s)</p>
            <div className="inline-flex items-center space-x-2 text-[10px] font-bold text-white/40 uppercase tracking-widest">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
              <span>Secured by CatchYourShow</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
