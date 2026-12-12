import React, { useState } from 'react';
import { Movie, Theatre, ShowtimeSlot, Seat, Booking } from '../types';
import {
  ArrowLeft,
  ShieldCheck,
  CreditCard,
  Smartphone,
  Building,
  Tag,
  CheckCircle2,
  Lock,
  Ticket,
} from 'lucide-react';

interface CheckoutScreenProps {
  movie: Movie;
  theatre: Theatre;
  showtime: ShowtimeSlot;
  selectedDate: string;
  selectedSeats: Seat[];
  subtotal: number;
  platformFee: number;
  taxAmount: number;
  totalAmount: number;
  onBack: () => void;
  onConfirmBooking: (booking: Booking) => void;
}

export const CheckoutScreen: React.FC<CheckoutScreenProps> = ({
  movie,
  theatre,
  showtime,
  selectedDate,
  selectedSeats,
  subtotal,
  platformFee,
  taxAmount,
  totalAmount,
  onBack,
  onConfirmBooking,
}) => {
  const [customerName, setCustomerName] = useState('Arjun Kapoor');
  const [customerEmail, setCustomerEmail] = useState('arjun.k@example.com');
  const [customerPhone, setCustomerPhone] = useState('+91 98765 43210');
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'netbanking'>('upi');
  const [upiId, setUpiId] = useState('arjun@okhdfcbank');
  const [promoCode, setPromoCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(0);
  const [promoMessage, setPromoMessage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  // Card details state
  const [cardNumber, setCardNumber] = useState('4532 •••• •••• 8821');
  const [cardExpiry, setCardExpiry] = useState('08/28');
  const [cardCvv, setCardCvv] = useState('924');

  const handleApplyPromo = () => {
    if (promoCode.toUpperCase() === 'CATCHYOURSHOW20') {
      const discount = Math.round(subtotal * 0.2);
      setAppliedDiscount(discount);
      setPromoMessage('20% Editorial Launch Promo Applied!');
    } else if (promoCode.toUpperCase() === 'IMAXFIRST') {
      setAppliedDiscount(100);
      setPromoMessage('₹100 Flat IMAX Benefit Applied!');
    } else {
      setPromoMessage('Invalid coupon code. Try CATCHYOURSHOW20');
    }
  };

  const finalPayable = Math.max(0, totalAmount - appliedDiscount);

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    setTimeout(() => {
      const newBooking: Booking = {
        id: `book-${Date.now()}`,
        bookingCode: `CINE-${Math.floor(1000 + Math.random() * 9000)}${String.fromCharCode(
          65 + Math.floor(Math.random() * 26)
        )}`,
        movieId: movie.id,
        movieTitle: movie.title,
        moviePoster: movie.posterUrl,
        theatreName: theatre.name,
        theatreLocation: theatre.location,
        screenName: theatre.screenName,
        format: theatre.format,
        showDate: selectedDate,
        showTime: showtime.time,
        seats: selectedSeats.map((s) => s.label),
        seatCategory: selectedSeats[0]?.category === 'premium' ? 'Premium Recliner' : 'Standard Atmos',
        seatCount: selectedSeats.length,
        subtotal,
        platformFee,
        taxAmount,
        totalAmount: finalPayable,
        customer: {
          name: customerName,
          email: customerEmail,
          phone: customerPhone,
        },
        paymentMethod,
        status: 'confirmed',
        qrCodeUrl:
          'https://lh3.googleusercontent.com/aida-public/AB6AXuC6lBggPjK2C0yTF-ogBhj5o8MdTFayLxS-5Eo_yXbu5BPBhA2bfNNjzqM2Xg53vSLzuE5XTmSZ2RjKsVTPHtFi6qpOMc9xoPCVQpiUEbgYOunZsyv8SwF6bClQfr0-V-t11_lN5XMGNsA2L7GklZlABLMk2CvbOMxAdtUP64fL6yjgUtxTokrxARuLBr5WuqhNJQrMbCHVLnFWhizLe1pNQKjX4ipcaCkobJF4CsZQSnkPBiggXGhk',
        createdAt: new Date().toISOString(),
      };

      setIsProcessing(false);
      onConfirmBooking(newBooking);
    }, 1200);
  };

  return (
    <div id="checkout-screen" className="min-h-screen pb-24 animate-in fade-in duration-200">
      {/* 1. TOP HEADER */}
      <div className="bg-[#050507]/60 backdrop-blur-2xl border-b border-white/10 sticky top-20 z-40 shadow-xl">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <button
            id="back-to-seat-selection-btn"
            onClick={onBack}
            className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-white/80 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Modify Seats</span>
          </button>
          <div className="flex items-center space-x-1.5 text-xs text-emerald-400 font-bold uppercase tracking-wider text-[10px]">
            <Lock className="w-3.5 h-3.5" />
            <span>256-Bit Encrypted Checkout</span>
          </div>
        </div>
      </div>

      {/* 2. CHECKOUT GRID */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 mt-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Left Column: Form & Payment Methods */}
          <form onSubmit={handlePay} className="md:col-span-7 space-y-6">
            {/* Contact Details */}
            <div className="p-6 rounded-3xl bg-white/[0.04] backdrop-blur-2xl border border-white/10 shadow-2xl">
              <h3 className="text-lg text-white font-black uppercase italic tracking-wider mb-4">
                Ticket Delivery Details
              </h3>
              <div className="space-y-4 text-xs">
                <div>
                  <label className="block text-white/60 mb-1.5 font-bold uppercase tracking-wider text-[10px]">Full Name</label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full bg-white/5 text-white px-4 py-3 rounded-xl border border-white/10 focus:border-white/30 focus:outline-none transition-colors"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-white/60 mb-1.5 font-bold uppercase tracking-wider text-[10px]">Email (for PDF Pass)</label>
                    <input
                      type="email"
                      required
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      className="w-full bg-white/5 text-white px-4 py-3 rounded-xl border border-white/10 focus:border-white/30 focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-white/60 mb-1.5 font-bold uppercase tracking-wider text-[10px]">Mobile (for SMS M-Pass)</label>
                    <input
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="w-full bg-white/5 text-white px-4 py-3 rounded-xl border border-white/10 focus:border-white/30 focus:outline-none transition-colors"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Method Selector */}
            <div className="p-6 rounded-3xl bg-white/[0.04] backdrop-blur-2xl border border-white/10 shadow-2xl">
              <h3 className="text-lg text-white font-black uppercase italic tracking-wider mb-4">
                Select Payment Option
              </h3>

              {/* Tabs */}
              <div className="grid grid-cols-3 gap-2 mb-6">
                {[
                  { id: 'upi', label: 'UPI / QR', icon: Smartphone },
                  { id: 'card', label: 'Cards', icon: CreditCard },
                  { id: 'netbanking', label: 'NetBanking', icon: Building },
                ].map((pm) => {
                  const Icon = pm.icon;
                  const isSelected = paymentMethod === pm.id;
                  return (
                    <button
                      key={pm.id}
                      type="button"
                      onClick={() => setPaymentMethod(pm.id as any)}
                      className={`p-3.5 rounded-2xl text-xs font-black uppercase tracking-wider flex flex-col items-center justify-center space-y-1.5 transition-all ${
                        isSelected
                          ? 'bg-white text-black shadow-xl scale-102'
                          : 'bg-white/5 text-white/60 border border-white/10 hover:border-white/20 hover:text-white'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{pm.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* UPI Tab View */}
              {paymentMethod === 'upi' && (
                <div className="space-y-4 text-xs animate-in fade-in duration-150">
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between">
                    <div>
                      <div className="text-white font-bold uppercase tracking-wider text-[11px]">Instant UPI Handle</div>
                      <div className="text-white/40 text-[11px] mt-0.5">Google Pay, PhonePe, Paytm, BHIM</div>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-black uppercase tracking-wider">
                      Zero Surcharge
                    </span>
                  </div>
                  <div>
                    <label className="block text-white/60 mb-1.5 font-bold uppercase tracking-wider text-[10px]">Virtual Payment Address (VPA)</label>
                    <input
                      type="text"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      placeholder="e.g. mobile@upi"
                      className="w-full bg-white/5 text-white px-4 py-3 rounded-xl border border-white/10 focus:border-white/30 focus:outline-none transition-colors"
                    />
                  </div>
                </div>
              )}

              {/* Card Tab View */}
              {paymentMethod === 'card' && (
                <div className="space-y-3 text-xs animate-in fade-in duration-150">
                  <div>
                    <label className="block text-white/60 mb-1.5 font-bold uppercase tracking-wider text-[10px]">Card Number</label>
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="w-full bg-white/5 text-white px-4 py-3 rounded-xl border border-white/10 focus:border-white/30 focus:outline-none font-mono"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-white/60 mb-1.5 font-bold uppercase tracking-wider text-[10px]">Valid Thru (MM/YY)</label>
                      <input
                        type="text"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        className="w-full bg-white/5 text-white px-4 py-3 rounded-xl border border-white/10 focus:border-white/30 focus:outline-none font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-white/60 mb-1.5 font-bold uppercase tracking-wider text-[10px]">CVV / CVC</label>
                      <input
                        type="password"
                        maxLength={4}
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value)}
                        className="w-full bg-white/5 text-white px-4 py-3 rounded-xl border border-white/10 focus:border-white/30 focus:outline-none font-mono"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* NetBanking Tab */}
              {paymentMethod === 'netbanking' && (
                <div className="text-xs space-y-2 animate-in fade-in duration-150">
                  <p className="text-white/60 font-medium mb-2">Select your verified banking institution:</p>
                  <div className="grid grid-cols-2 gap-2">
                    {['HDFC Bank', 'ICICI Bank', 'State Bank of India', 'Axis Bank'].map((bank) => (
                      <button
                        key={bank}
                        type="button"
                        className="p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold text-left transition-all"
                      >
                        {bank}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Submit Button */}
            <button
              id="confirm-pay-btn"
              type="submit"
              disabled={isProcessing}
              className="w-full py-4 rounded-full bg-white hover:bg-orange-500 text-black hover:text-white font-black text-xs uppercase tracking-wider transition-all shadow-2xl flex items-center justify-center space-x-2 hover:scale-102 active:scale-98"
            >
              {isProcessing ? (
                <>
                  <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                  <span>Authorizing Digital Payment...</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="w-5 h-5" />
                  <span>Pay ₹{finalPayable.toLocaleString()} & Issue Pass</span>
                </>
              )}
            </button>
          </form>

          {/* Right Column: Order Summary & Coupon */}
          <div className="md:col-span-5 space-y-6">
            {/* Movie / Showtime Card */}
            <div className="p-6 rounded-3xl bg-white/[0.04] backdrop-blur-2xl border border-white/10 shadow-2xl">
              <div className="flex space-x-4 mb-4">
                <img
                  src={movie.posterUrl}
                  alt={movie.title}
                  className="w-20 h-28 object-cover rounded-2xl border border-white/10 shadow-lg"
                />
                <div>
                  <h4 className="text-base text-white font-black uppercase italic">
                    {movie.title}
                  </h4>
                  <p className="text-xs text-orange-400 font-bold mt-0.5">{theatre.format}</p>
                  <p className="text-xs text-white/50 mt-1 line-clamp-1">{theatre.name}</p>
                  <p className="text-[11px] text-white/40 mt-0.5 font-medium">
                    {selectedDate} • {showtime.time}
                  </p>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 text-xs flex items-center justify-between mb-4">
                <span className="text-white/50 font-bold uppercase tracking-wider text-[10px]">Seats ({selectedSeats.length})</span>
                <span className="font-black text-orange-400">
                  {selectedSeats.map((s) => s.label).join(', ')}
                </span>
              </div>

              {/* Promo Code Input */}
              <div className="mb-4">
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="Coupon (CATCHYOURSHOW20)"
                    className="flex-1 bg-white/5 text-white text-xs px-3.5 py-2.5 rounded-xl border border-white/10 uppercase placeholder:text-white/30"
                  />
                  <button
                    type="button"
                    onClick={handleApplyPromo}
                    className="px-4 py-2.5 rounded-xl bg-white/10 text-white text-xs font-bold uppercase tracking-wider hover:bg-white/20 transition-colors"
                  >
                    Apply
                  </button>
                </div>
                {promoMessage && (
                  <p className="text-[11px] text-emerald-400 mt-2 flex items-center space-x-1 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{promoMessage}</span>
                  </p>
                )}
              </div>

              {/* Price Breakdown */}
              <div className="space-y-2.5 text-xs pt-4 border-t border-white/10">
                <div className="flex justify-between text-white/60">
                  <span>Ticket Subtotal</span>
                  <span className="font-semibold text-white">₹{subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-white/60">
                  <span>Booking & Tech Fee</span>
                  <span className="font-semibold text-white">₹{platformFee}</span>
                </div>
                <div className="flex justify-between text-white/60">
                  <span>Integrated GST (18%)</span>
                  <span className="font-semibold text-white">₹{taxAmount}</span>
                </div>
                {appliedDiscount > 0 && (
                  <div className="flex justify-between text-emerald-400 font-bold">
                    <span>Editorial Promo Discount</span>
                    <span>-₹{appliedDiscount}</span>
                  </div>
                )}
                <div className="flex justify-between text-white font-black text-sm pt-3 border-t border-white/10">
                  <span className="uppercase tracking-wider text-xs">Total Payable</span>
                  <span className="text-orange-400 font-black">₹{finalPayable.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
