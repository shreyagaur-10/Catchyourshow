import React, { useState, useEffect } from 'react';
import { Movie, Theatre, ShowtimeSlot, Seat } from '../types';
import {
  ArrowLeft,
  Clock,
  Info,
  ShieldCheck,
  ChevronRight,
  Sparkles,
  AlertCircle,
} from 'lucide-react';

interface SeatSelectionScreenProps {
  movie: Movie;
  theatre: Theatre;
  showtime: ShowtimeSlot;
  selectedDate: string;
  seats: Seat[];
  onBack: () => void;
  onProceedToCheckout: (
    selectedSeats: Seat[],
    subtotal: number,
    platformFee: number,
    taxAmount: number,
    total: number
  ) => void;
}

export const SeatSelectionScreen: React.FC<SeatSelectionScreenProps> = ({
  movie,
  theatre,
  showtime,
  selectedDate,
  seats: initialSeats,
  onBack,
  onProceedToCheckout,
}) => {
  const [seatsState, setSeatsState] = useState<Seat[]>(initialSeats);
  const [timeLeft, setTimeLeft] = useState<number>(600); // 10 minutes timer in seconds
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Timer countdown
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const selectedSeats = seatsState.filter((s) => s.status === 'selected');

  const handleSeatClick = (seat: Seat) => {
    if (seat.status === 'booked') return;
    if (seat.status === 'held') {
      setErrorMessage(`Seat ${seat.label} is temporarily held by another customer.`);
      setTimeout(() => setErrorMessage(null), 3000);
      return;
    }

    setSeatsState((prev) =>
      prev.map((s) => {
        if (s.id === seat.id) {
          const newStatus = s.status === 'selected' ? 'available' : 'selected';
          return { ...s, status: newStatus };
        }
        return s;
      })
    );
  };

  // Pricing calculations
  const subtotal = selectedSeats.reduce((acc, s) => acc + s.price, 0);
  const platformFee = selectedSeats.length > 0 ? 50 : 0;
  const taxAmount = Math.round(subtotal * 0.18);
  const totalAmount = subtotal + platformFee + taxAmount;

  // Group seats by category and row
  const premiumRows = ['P1', 'P2'];
  const standardRows = ['S1', 'S2', 'S3', 'S4'];

  return (
    <div id="seat-selection-screen" className="min-h-screen pb-36 animate-in fade-in duration-200">
      {/* 1. TOP BAR */}
      <div className="bg-[#050507]/60 backdrop-blur-2xl border-b border-white/10 sticky top-20 z-40 shadow-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center space-x-4">
            <button
              id="back-to-movie-details-btn"
              onClick={onBack}
              className="p-2.5 rounded-full bg-white/5 hover:bg-white/10 text-white border border-white/10 transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>

            <div>
              <div className="flex items-center space-x-2">
                <h2 className="text-base sm:text-lg text-white font-black uppercase italic">
                  {movie.title}
                </h2>
                <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-white/10 text-white border border-white/15">
                  {theatre.format}
                </span>
              </div>
              <p className="text-xs text-white/50 font-medium">
                {theatre.name} • {theatre.screenName} •{' '}
                <strong className="text-orange-400">{selectedDate} @ {showtime.time}</strong>
              </p>
            </div>
          </div>

          {/* Real-time Hold Timer Countdown */}
          <div className="flex items-center space-x-2.5 px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/30 backdrop-blur-xl">
            <Clock className="w-3.5 h-3.5 text-orange-400 animate-pulse" />
            <span className="text-xs text-white/60 font-bold uppercase tracking-wider text-[10px]">Lock Timer:</span>
            <span className="font-mono font-black text-xs text-orange-400">
              {formatTimer(timeLeft)}
            </span>
          </div>
        </div>
      </div>

      {/* 2. ERROR NOTIFICATION */}
      {errorMessage && (
        <div className="max-w-md mx-auto mt-4 px-4">
          <div className="p-3.5 rounded-2xl bg-red-950/80 backdrop-blur-xl border border-red-500/40 text-red-200 text-xs flex items-center space-x-2 shadow-2xl animate-in slide-in-from-top-2">
            <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0" />
            <span>{errorMessage}</span>
          </div>
        </div>
      )}

      {/* 3. CINEMA SEAT MAP CONTAINER */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 mt-8">
        {/* Cinema Curved Screen */}
        <div className="relative mb-12 text-center">
          <div className="relative w-3/4 sm:w-2/3 mx-auto h-8 border-t-4 border-orange-500/80 rounded-t-[100px] shadow-lg shadow-orange-500/30" />
          <div className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40 mt-2">
            Laser Multiplex Screen • All Eyes This Way
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-orange-500/15 to-transparent pointer-events-none -z-10 h-28 blur-xl" />
        </div>

        {/* SEAT LEGEND */}
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 mb-8 text-xs py-3.5 px-6 rounded-2xl bg-white/[0.04] backdrop-blur-2xl border border-white/10 shadow-xl">
          <div className="flex items-center space-x-2">
            <div className="w-5 h-5 rounded-lg bg-white/10 border border-white/15" />
            <span className="text-white/60 text-xs">Available</span>
          </div>

          <div className="flex items-center space-x-2">
            <div className="w-5 h-5 rounded-lg bg-white text-black flex items-center justify-center font-black text-[9px] shadow-md">
              ✓
            </div>
            <span className="text-white font-bold text-xs">Selected</span>
          </div>

          <div className="flex items-center space-x-2">
            <div className="w-5 h-5 rounded-lg bg-orange-500/20 border border-orange-500/60 animate-pulse" />
            <span className="text-orange-400 text-xs">Held (10 min lock)</span>
          </div>

          <div className="flex items-center space-x-2">
            <div className="w-5 h-5 rounded-lg bg-white/5 border border-white/5 opacity-25" />
            <span className="text-white/30 text-xs">Booked</span>
          </div>
        </div>

        {/* SEATING TIERS */}
        <div className="space-y-8 bg-white/[0.03] backdrop-blur-2xl p-6 sm:p-8 rounded-3xl border border-white/10 shadow-2xl overflow-x-auto hide-scrollbar">
          {/* 1. PREMIUM RECLINERS */}
          <div>
            <div className="flex items-center justify-between mb-4 text-xs border-b border-white/10 pb-2.5">
              <div className="flex items-center space-x-2">
                <Sparkles className="w-3.5 h-3.5 text-orange-400" />
                <span className="font-black text-white uppercase tracking-wider text-xs">
                  Premium Luxe Recliners
                </span>
              </div>
              <span className="text-orange-400 font-bold">₹499 each</span>
            </div>

            <div className="space-y-3">
              {premiumRows.map((row) => {
                const rowSeats = seatsState.filter((s) => s.row === row);
                return (
                  <div key={row} className="flex items-center justify-center space-x-2">
                    <span className="w-6 text-xs text-white/40 font-black text-center">
                      {row}
                    </span>
                    <div className="flex items-center space-x-1.5 sm:space-x-2">
                      {rowSeats.slice(0, 6).map((seat) => renderSeatButton(seat))}
                      <div className="w-6 sm:w-10" /> {/* Aisle */}
                      {rowSeats.slice(6).map((seat) => renderSeatButton(seat))}
                    </div>
                    <span className="w-6 text-xs text-white/40 font-black text-center">
                      {row}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 2. STANDARD SEATING */}
          <div>
            <div className="flex items-center justify-between mb-4 text-xs border-b border-white/10 pb-2.5">
              <span className="font-black text-white uppercase tracking-wider text-xs">
                Standard Dolby Atmos Seating
              </span>
              <span className="text-white/60 font-bold">₹250 each</span>
            </div>

            <div className="space-y-3">
              {standardRows.map((row) => {
                const rowSeats = seatsState.filter((s) => s.row === row);
                return (
                  <div key={row} className="flex items-center justify-center space-x-2">
                    <span className="w-6 text-xs text-white/40 font-black text-center">
                      {row}
                    </span>
                    <div className="flex items-center space-x-1.5 sm:space-x-2">
                      {rowSeats.slice(0, 6).map((seat) => renderSeatButton(seat))}
                      <div className="w-6 sm:w-10" /> {/* Aisle */}
                      {rowSeats.slice(6).map((seat) => renderSeatButton(seat))}
                    </div>
                    <span className="w-6 text-xs text-white/40 font-black text-center">
                      {row}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Seat Category Guarantee */}
        <div className="mt-4 flex items-center justify-between text-xs text-white/40 px-2 font-medium">
          <span>*Seats are reserved for 10 minutes upon selection</span>
          <span>Screen 1 Capacity: 72 Seats</span>
        </div>
      </div>

      {/* 4. STICKY SUMMARY BOTTOM BAR */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-[#050507]/70 backdrop-blur-2xl border-t border-white/10 p-4 sm:p-5 shadow-2xl">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-6 w-full sm:w-auto justify-between sm:justify-start">
            <div>
              <span className="text-[10px] text-white/40 uppercase tracking-widest font-black block">
                Selected Seats ({selectedSeats.length})
              </span>
              <div className="flex items-center space-x-1.5 mt-0.5">
                {selectedSeats.length === 0 ? (
                  <span className="text-xs text-white/30 italic">None selected yet</span>
                ) : (
                  <span className="text-sm font-black text-orange-400">
                    {selectedSeats.map((s) => s.label).join(', ')}
                  </span>
                )}
              </div>
            </div>

            <div className="h-8 w-px bg-white/10 hidden sm:block" />

            <div>
              <span className="text-[10px] text-white/40 uppercase tracking-widest font-black block">
                Total (Inc. GST)
              </span>
              <div className="text-base font-black text-white">
                ₹{totalAmount.toLocaleString()}
              </div>
            </div>
          </div>

          <button
            id="proceed-to-checkout-btn"
            disabled={selectedSeats.length === 0}
            onClick={() =>
              onProceedToCheckout(selectedSeats, subtotal, platformFee, taxAmount, totalAmount)
            }
            className={`w-full sm:w-auto px-8 py-3.5 rounded-full font-black text-xs uppercase tracking-wider flex items-center justify-center space-x-2 transition-all ${
              selectedSeats.length === 0
                ? 'bg-white/5 text-white/30 cursor-not-allowed border border-white/10'
                : 'bg-white text-black hover:bg-orange-500 hover:text-white shadow-2xl hover:scale-105 active:scale-95'
            }`}
          >
            <span>Proceed to Checkout</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );

  function renderSeatButton(seat: Seat) {
    const isSelected = seat.status === 'selected';
    const isBooked = seat.status === 'booked';
    const isHeld = seat.status === 'held';

    return (
      <button
        key={seat.id}
        id={`seat-${seat.id}`}
        disabled={isBooked}
        onClick={() => handleSeatClick(seat)}
        title={`${seat.label} - ₹${seat.price} (${seat.category})`}
        className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg text-[10px] font-bold flex items-center justify-center transition-all ${
          isSelected
            ? 'bg-white text-black scale-110 shadow-xl shadow-white/30 font-black z-10'
            : isHeld
            ? 'bg-orange-500/20 text-orange-400 border border-orange-500/60 animate-pulse'
            : isBooked
            ? 'bg-white/5 text-white/20 border border-white/5 opacity-30 cursor-not-allowed'
            : 'bg-white/10 hover:bg-white/20 text-white/80 border border-white/10 hover:border-white/30'
        }`}
      >
        {seat.col}
      </button>
    );
  }
};
