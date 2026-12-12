import React from 'react';
import { Film, ShieldCheck, Heart, Sparkles, Ticket } from 'lucide-react';
import { ScreenType } from '../types';

interface FooterProps {
  onNavigate: (screen: ScreenType) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer id="main-footer" className="bg-[#050507]/80 backdrop-blur-2xl border-t border-white/10 py-12 text-xs text-white/50 relative z-30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          <div>
            <div className="flex items-center space-x-2.5 mb-3">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#F84464] to-[#ff7e5f] flex items-center justify-center text-white shadow-lg shadow-[#F84464]/30">
                <Ticket className="w-4 h-4" strokeWidth={2.5} />
              </div>
              <span className="text-lg font-extrabold tracking-tight">
                <span className="text-white">Catch</span>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F84464] to-[#ff7e5f]">Your</span>
                <span className="text-white">Show</span>
              </span>
            </div>
            <p className="text-xs text-white/50 leading-relaxed font-medium">
              Cinematic Editorial Entertainment Discovery, Showtime Booking, Visual Seat Selection, and Digital Ticketing.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-white uppercase tracking-wider text-[11px] mb-3">
              Experience
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => onNavigate('discovery')} className="hover:text-white transition-colors">
                  Now Showing
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('events-waitlist')} className="hover:text-white transition-colors">
                  VIP Waitlists & Drops
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('bookings')} className="hover:text-white transition-colors">
                  Verified Gate Passes
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white uppercase tracking-wider text-[11px] mb-3">
              Cinematic Formats
            </h4>
            <ul className="space-y-2 text-xs text-white/40 font-medium">
              <li>IMAX 2D with Laser</li>
              <li>Dolby Atmos 7.1 Immersive</li>
              <li>4DX Motion Synchronized</li>
              <li>Onyx Cinema LED Screen</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white uppercase tracking-wider text-[11px] mb-3">
              Partners & Venues
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => onNavigate('organiser-portal')} className="text-orange-400 font-bold hover:underline">
                  Partner Console & Portal
                </button>
              </li>
              <li className="text-white/40">PVR Inox Multiplex Network</li>
              <li className="text-white/40">Cinepolis VIP Theatres</li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px]">
          <div className="flex items-center space-x-2 text-white/50">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>256-Bit Encrypted Multiplex Ticketing</span>
          </div>

          <div className="text-white/40 font-medium">
            © {new Date().getFullYear()} CatchYourShow. Created by Dhruv Tuli. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};
