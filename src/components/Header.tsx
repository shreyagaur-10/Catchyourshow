import React, { useState } from 'react';
import { ScreenType, CityType, CategoryNavType } from '../types';
import {
  Film,
  MapPin,
  Search,
  Ticket,
  Clock,
  Sparkles,
  LayoutGrid,
  ChevronDown,
  Building2,
} from 'lucide-react';

interface HeaderProps {
  currentScreen: ScreenType;
  onNavigate: (screen: ScreenType) => void;
  selectedCity: CityType;
  onSelectCity: (city: CityType) => void;
  activeCategory: CategoryNavType;
  onSelectCategory: (category: CategoryNavType) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  bookingsCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  currentScreen,
  onNavigate,
  selectedCity,
  onSelectCity,
  activeCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  bookingsCount,
}) => {
  const [cityDropdownOpen, setCityDropdownOpen] = useState(false);
  const cities: CityType[] = ['Mumbai', 'Delhi NCR', 'Bengaluru', 'Hyderabad', 'Chennai', 'Kanpur', 'Bhopal'];

  return (
    <header
      id="main-header"
      className="sticky top-0 z-50 bg-[#050507]/40 backdrop-blur-2xl border-b border-white/10 transition-all duration-300 shadow-2xl"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & City */}
          <div className="flex items-center space-x-6">
            <button
              id="brand-logo-btn"
              onClick={() => onNavigate('discovery')}
              className="flex items-center space-x-3 text-left group focus:outline-none"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#F84464] to-[#ff7e5f] flex items-center justify-center shadow-lg shadow-[#F84464]/30 group-hover:scale-105 transition-transform">
                <Ticket className="w-5 h-5 text-white" strokeWidth={2.5} />
              </div>
              <div className="flex flex-col justify-center">
                <span className="text-[22px] font-extrabold tracking-tight block leading-none">
                  <span className="text-white">Catch</span>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F84464] to-[#ff7e5f]">Your</span>
                  <span className="text-white">Show</span>
                </span>
                <span className="text-[10px] tracking-wide text-white/50 font-medium block mt-1">
                  Catch it before it's gone.
                </span>
              </div>
            </button>

            {/* City Selector */}
            <div className="relative">
              <button
                id="city-selector-btn"
                onClick={() => setCityDropdownOpen(!cityDropdownOpen)}
                className="flex items-center space-x-2 text-xs text-white/80 bg-white/5 hover:bg-white/10 px-3.5 py-1.5 rounded-full border border-white/10 backdrop-blur-md transition-all shadow-sm"
              >
                <MapPin className="w-3.5 h-3.5 text-orange-500" />
                <span className="font-medium tracking-wide">{selectedCity}</span>
                <ChevronDown className="w-3 h-3 text-white/40" />
              </button>

              {cityDropdownOpen && (
                <div
                  id="city-dropdown-menu"
                  className="absolute left-0 mt-2 w-48 rounded-2xl bg-[#0b0b10]/90 backdrop-blur-2xl border border-white/15 shadow-2xl p-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150"
                >
                  <div className="px-3 py-1.5 text-[10px] font-bold text-white/40 uppercase tracking-widest">
                    Select Region
                  </div>
                  {cities.map((city) => (
                    <button
                      key={city}
                      onClick={() => {
                        onSelectCity(city);
                        setCityDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2 text-xs rounded-xl flex items-center justify-between transition-all ${
                        selectedCity === city
                          ? 'bg-orange-500/20 text-orange-400 font-bold border border-orange-500/30'
                          : 'text-white/80 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      <span>{city}</span>
                      {selectedCity === city && (
                        <div className="w-1.5 h-1.5 rounded-full bg-orange-500 shadow-sm shadow-orange-500" />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Search Bar */}
          <div className="hidden md:flex items-center flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
              <input
                id="global-search-input"
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search titles, cinemas, genres, or live premieres..."
                className="w-full bg-white/5 text-sm text-white placeholder-white/40 pl-10 pr-10 py-2.5 rounded-full border border-white/10 backdrop-blur-xl focus:outline-none focus:border-orange-500/80 focus:ring-1 focus:ring-orange-500/40 transition-all shadow-inner"
              />
              {searchQuery && (
                <button
                  onClick={() => onSearchChange('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-bold text-white/60 hover:text-white bg-white/10 px-2 py-0.5 rounded-full"
                >
                  ESC
                </button>
              )}
            </div>
          </div>

          {/* Navigation Links & Action Buttons */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            <button
              id="nav-discovery-btn"
              onClick={() => onNavigate('discovery')}
              className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all flex items-center space-x-1.5 ${
                currentScreen === 'discovery'
                  ? 'bg-white text-black font-black shadow-lg scale-[1.02]'
                  : 'text-white/70 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Discovery</span>
            </button>

            <button
              id="nav-waitlist-btn"
              onClick={() => onNavigate('events-waitlist')}
              className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all flex items-center space-x-1.5 ${
                currentScreen === 'events-waitlist'
                  ? 'bg-white text-black font-black shadow-lg scale-[1.02]'
                  : 'text-white/70 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-orange-400" />
              <span className="hidden sm:inline">VIP Drops</span>
            </button>

            <button
              id="nav-bookings-btn"
              onClick={() => onNavigate('bookings')}
              className={`relative px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all flex items-center space-x-1.5 ${
                currentScreen === 'bookings'
                  ? 'bg-white text-black font-black shadow-lg scale-[1.02]'
                  : 'text-white/70 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10'
              }`}
            >
              <Ticket className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Passes</span>
              {bookingsCount > 0 && (
                <span className="w-5 h-5 rounded-full bg-orange-500 text-white font-black text-[10px] flex items-center justify-center ml-1 shadow-sm">
                  {bookingsCount}
                </span>
              )}
            </button>

            <button
              id="nav-organiser-portal-btn"
              onClick={() => onNavigate('organiser-portal')}
              className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all flex items-center space-x-1.5 border border-white/10 bg-white/5 hover:bg-orange-500 hover:text-white text-white/80`}
            >
              <Building2 className="w-3.5 h-3.5 text-orange-400" />
              <span className="hidden lg:inline">Partner Studio</span>
            </button>
          </div>
        </div>

        {/* Mobile Search & Category Sub-Bar */}
        <div className="py-3 flex items-center justify-between border-t border-white/5 overflow-x-auto hide-scrollbar space-x-2">
          <div className="flex items-center space-x-2">
            {(
              [
                { id: 'movies', label: 'Movies & IMAX', icon: Film },
                { id: 'concerts', label: 'Concerts & Fests', icon: Sparkles },
                { id: 'events', label: 'Special Premieres', icon: Clock },
                { id: 'plays', label: 'Opera & Plays', icon: Building2 },
              ] as const
            ).map((cat) => {
              const Icon = cat.icon;
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  id={`cat-filter-${cat.id}`}
                  onClick={() => {
                    onSelectCategory(cat.id);
                    if (currentScreen !== 'discovery') {
                      onNavigate('discovery');
                    }
                  }}
                  className={`px-4 py-1.5 rounded-full text-xs whitespace-nowrap flex items-center space-x-2 transition-all ${
                    isActive
                      ? 'bg-white text-black font-black uppercase tracking-wider shadow-lg shadow-white/10'
                      : 'text-white/60 hover:text-white bg-white/5 hover:bg-white/10 border border-white/5'
                  }`}
                >
                  <Icon className="w-3 h-3" />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>

          <div className="text-[11px] text-white/40 hidden md:block whitespace-nowrap pl-4">
            Curated Screenings in <strong className="text-white">{selectedCity}</strong>
          </div>
        </div>
      </div>
    </header>
  );
};
