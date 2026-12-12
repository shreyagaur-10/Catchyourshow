import React, { useState } from 'react';
import {
  Movie,
  Theatre,
  ShowtimeSlot,
  CastMember,
} from '../types';
import {
  ArrowLeft,
  Star,
  Clock,
  Share2,
  Bookmark,
  Play,
  MapPin,
  Calendar,
  Sparkles,
  Info,
  CheckCircle2,
  Volume2,
  ChevronRight,
  ShieldCheck,
} from 'lucide-react';

interface MovieDetailsScreenProps {
  movie: Movie;
  onBack: () => void;
  onSelectShowtime: (theatre: Theatre, showtime: ShowtimeSlot, date: string) => void;
  onOpenTrailer: (movie: Movie) => void;
}

export const MovieDetailsScreen: React.FC<MovieDetailsScreenProps> = ({
  movie,
  onBack,
  onSelectShowtime,
  onOpenTrailer,
}) => {
  const [selectedDate, setSelectedDate] = useState<string>('TODAY, 15 OCT');
  const [activeFilterFormat, setActiveFilterFormat] = useState<string>('all');
  const [isBookmarked, setIsBookmarked] = useState<boolean>(false);
  const [selectedShowtimeState, setSelectedShowtimeState] = useState<{
    theatre: Theatre;
    showtime: ShowtimeSlot;
  } | null>(null);

  const dates = [
    { label: 'TODAY', day: '15 OCT', full: 'TODAY, 15 OCT' },
    { label: 'TOM', day: '16 OCT', full: 'TOMORROW, 16 OCT' },
    { label: 'THU', day: '17 OCT', full: 'THU, 17 OCT' },
    { label: 'FRI', day: '18 OCT', full: 'FRI, 18 OCT' },
    { label: 'SAT', day: '19 OCT', full: 'SAT, 19 OCT' },
  ];

  // Filter theatres if format selected
  const filteredTheatres = movie.theatres.filter((t) => {
    if (activeFilterFormat === 'all') return true;
    return t.format.toLowerCase().includes(activeFilterFormat.toLowerCase());
  });

  const handleShowtimeClick = (theatre: Theatre, slot: ShowtimeSlot) => {
    if (slot.status === 'sold-out') return;
    setSelectedShowtimeState({ theatre, showtime: slot });
    onSelectShowtime(theatre, slot, selectedDate);
  };

  return (
    <div id="movie-details-screen" className="min-h-screen pb-32 animate-in fade-in duration-200">
      {/* 1. HERO BACKDROP & TOP NAVIGATION */}
      <div className="relative w-full h-[400px] sm:h-[480px] lg:h-[540px] bg-[#050507] overflow-hidden">
        <img
          src={movie.backdropUrl}
          alt={movie.title}
          className="w-full h-full object-cover object-center opacity-65 filter blur-xs sm:blur-none"
        />
        {/* Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050507] via-[#050507]/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050507] via-[#050507]/50 to-transparent" />

        {/* Back Navigation Bar */}
        <div className="absolute top-6 left-0 right-0 z-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
            <button
              id="back-to-discovery-btn"
              onClick={onBack}
              className="flex items-center space-x-2 px-4 py-2 rounded-full bg-black/50 hover:bg-black/80 backdrop-blur-xl text-white border border-white/20 text-xs font-bold uppercase tracking-wider transition-all hover:scale-105"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Discovery</span>
            </button>

            <div className="flex items-center space-x-2">
              <button
                id="bookmark-btn"
                onClick={() => setIsBookmarked(!isBookmarked)}
                className={`p-2.5 rounded-full backdrop-blur-xl border transition-all ${
                  isBookmarked
                    ? 'bg-orange-500 text-white border-orange-500 shadow-lg'
                    : 'bg-black/50 text-white hover:text-white border-white/20'
                }`}
                title="Save Movie"
              >
                <Bookmark className="w-4 h-4" fill={isBookmarked ? '#ffffff' : 'none'} />
              </button>

              <button
                id="share-btn"
                onClick={() => {
                  if (navigator.clipboard) {
                    navigator.clipboard.writeText(window.location.href);
                    alert('Movie link copied to clipboard!');
                  }
                }}
                className="p-2.5 rounded-full bg-black/50 hover:bg-black/80 backdrop-blur-xl text-white border border-white/20 transition-all"
                title="Share"
              >
                <Share2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Floating Trailer Play Button on Backdrop */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <button
            onClick={() => onOpenTrailer(movie)}
            className="pointer-events-auto group flex items-center space-x-3 px-6 py-3.5 rounded-full bg-black/60 hover:bg-black/80 backdrop-blur-2xl border border-white/20 text-white transition-all hover:scale-105 shadow-2xl"
          >
            <div className="w-9 h-9 rounded-full bg-white text-black flex items-center justify-center group-hover:bg-orange-500 group-hover:text-white transition-all">
              <Play className="w-4 h-4 fill-current ml-0.5" />
            </div>
            <span className="text-xs font-black uppercase tracking-wider text-white">
              Watch Official Trailer
            </span>
          </button>
        </div>
      </div>

      {/* 2. MAIN DETAILS CONTAINER */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-36 sm:-mt-44 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Poster & Quick Info */}
          <div className="lg:col-span-4 flex flex-col items-center lg:items-start">
            <div className="relative w-56 sm:w-64 lg:w-full rounded-3xl overflow-hidden shadow-2xl shadow-black border border-white/15 bg-white/5 backdrop-blur-xl">
              <img
                src={movie.posterUrl}
                alt={movie.title}
                className="w-full aspect-[2/3] object-cover"
              />
              <div className="p-5 bg-white/[0.04] border-t border-white/10 backdrop-blur-xl">
                <div className="flex items-center justify-between text-xs mb-3">
                  <span className="text-white/50 text-[11px] font-bold uppercase tracking-wider">Audience Score</span>
                  <span className="text-orange-400 font-bold">{movie.ratingCount}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="flex-1 bg-white/10 h-2 rounded-full overflow-hidden">
                    <div className="bg-orange-500 h-full rounded-full" style={{ width: '89%' }} />
                  </div>
                  <span className="font-bold text-white text-xs">89%</span>
                </div>
              </div>
            </div>

            {/* Quick Metadata Box */}
            <div className="w-full mt-6 p-5 rounded-3xl bg-white/[0.04] backdrop-blur-2xl border border-white/10 text-xs space-y-3 shadow-xl">
              <div className="flex items-center justify-between pb-2.5 border-b border-white/5">
                <span className="text-white/40 font-medium">Certification</span>
                <span className="font-bold text-white px-2.5 py-0.5 rounded-full bg-white/10 border border-white/10 text-[11px]">
                  {movie.certification} (16+)
                </span>
              </div>
              <div className="flex items-center justify-between pb-2.5 border-b border-white/5">
                <span className="text-white/40 font-medium">Runtime</span>
                <span className="font-bold text-white">{movie.duration}</span>
              </div>
              <div className="flex items-center justify-between pb-2.5 border-b border-white/5">
                <span className="text-white/40 font-medium">Audio Format</span>
                <span className="text-white font-medium">Dolby Atmos 7.1</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-white/40 font-medium">Languages</span>
                <span className="text-orange-400 font-bold">{movie.languages.join(', ')}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Title, Synopsis, Cast, and Showtime Grid */}
          <div className="lg:col-span-8">
            {/* Title & Metadata */}
            <div className="mb-8">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                {movie.genres.map((g) => (
                  <span
                    key={g}
                    className="px-3.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-white/10 text-white/90 border border-white/15 backdrop-blur-md"
                  >
                    {g}
                  </span>
                ))}
                <span className="px-3.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-orange-500/20 text-orange-400 border border-orange-500/40 backdrop-blur-md">
                  IMAX Laser Edition
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl text-white uppercase italic font-black tracking-tight leading-tight">
                {movie.displayTitle || movie.title}
                {movie.subtitle && (
                  <span className="block text-xl sm:text-2xl text-white/60 font-normal italic lowercase font-body-lg mt-1">
                    {movie.subtitle}
                  </span>
                )}
              </h1>

              {/* Rating Card Bar */}
              <div className="mt-5 flex flex-wrap items-center gap-4 p-4 rounded-3xl bg-white/[0.04] backdrop-blur-2xl border border-white/10 shadow-xl">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-2xl bg-orange-500/20 border border-orange-500/40 flex items-center justify-center text-orange-400">
                    <Star className="w-5 h-5 fill-orange-400" />
                  </div>
                  <div>
                    <div className="flex items-baseline space-x-1">
                      <span className="text-xl font-black text-white">{movie.rating}</span>
                      <span className="text-xs text-white/40">/ 10</span>
                    </div>
                    <span className="text-[10px] text-white/40 uppercase tracking-widest block font-bold">
                      {movie.ratingCount || '100K+ ratings'}
                    </span>
                  </div>
                </div>

                <div className="h-8 w-px bg-white/10 hidden sm:block" />

                <div className="flex items-center space-x-2 text-xs text-white/70">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>100% Verified Multiplex Partners with Digital M-Pass</span>
                </div>
              </div>
            </div>

            {/* Synopsis Section */}
            <div className="mb-8">
              <h2 className="text-lg text-white font-black uppercase italic tracking-wider mb-2">
                About the Movie
              </h2>
              <p className="text-sm sm:text-base text-white/70 leading-relaxed font-body-lg">
                {movie.detailedAbout || movie.synopsis}
              </p>
            </div>

            {/* Cast & Crew Section */}
            <div className="mb-10">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg text-white font-black uppercase italic tracking-wider">
                  Cast & Characters
                </h2>
                <span className="text-xs text-white/40 text-[10px] uppercase font-bold tracking-wider">Key Highlights</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {movie.cast.map((actor) => (
                  <div
                    key={actor.id}
                    className="p-3.5 rounded-2xl bg-white/[0.04] backdrop-blur-xl border border-white/10 flex items-center space-x-3 group hover:border-white/20 transition-all hover:bg-white/[0.08]"
                  >
                    <div className="w-11 h-11 rounded-full overflow-hidden bg-black/40 border border-white/15 flex-shrink-0">
                      <img
                        src={actor.imageUrl}
                        alt={actor.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                    <div className="overflow-hidden">
                      <div className="text-xs font-bold text-white truncate uppercase">{actor.name}</div>
                      <div className="text-[10px] text-white/40 truncate font-medium">{actor.role || 'Lead'}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. SHOWTIMES & THEATRE SELECTION SECTION */}
            <div id="showtimes-section" className="bg-white/[0.03] backdrop-blur-2xl rounded-3xl p-5 sm:p-7 border border-white/10 shadow-2xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-5 border-b border-white/10">
                <div>
                  <div className="flex items-center space-x-2 text-[10px] font-bold text-white/40 uppercase tracking-widest mb-1">
                    <Calendar className="w-3.5 h-3.5 text-orange-500" />
                    <span>Select Date & Preferred Format</span>
                  </div>
                  <h2 className="text-2xl text-white font-black uppercase italic tracking-tight">
                    Showtimes & Available Multiplexes
                  </h2>
                </div>

                {/* Format Filter */}
                <div className="flex items-center space-x-1.5 overflow-x-auto hide-scrollbar">
                  {[
                    { id: 'all', label: 'All Formats' },
                    { id: 'imax', label: 'IMAX Laser' },
                    { id: '4dx', label: '4DX Dynamic' },
                    { id: 'atmos', label: 'Dolby Atmos' },
                  ].map((fmt) => (
                    <button
                      key={fmt.id}
                      onClick={() => setActiveFilterFormat(fmt.id)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all ${
                        activeFilterFormat === fmt.id
                          ? 'bg-white text-black shadow-md'
                          : 'bg-white/5 text-white/60 hover:text-white border border-white/10'
                      }`}
                    >
                      {fmt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Date Selector Pills */}
              <div className="flex items-center space-x-3 mb-8 overflow-x-auto hide-scrollbar pb-1">
                {dates.map((d) => {
                  const isSelected = selectedDate === d.full;
                  return (
                    <button
                      key={d.full}
                      onClick={() => setSelectedDate(d.full)}
                      className={`flex flex-col items-center justify-center min-w-[80px] sm:min-w-[96px] py-3 px-3 rounded-2xl border transition-all ${
                        isSelected
                          ? 'bg-white text-black border-white font-black shadow-xl scale-105'
                          : 'bg-white/5 text-white/70 border-white/10 hover:border-white/20 hover:text-white backdrop-blur-xl'
                      }`}
                    >
                      <span className="text-[10px] uppercase tracking-widest font-bold opacity-75">
                        {d.label}
                      </span>
                      <span className="text-sm sm:text-base font-black mt-0.5">{d.day}</span>
                    </button>
                  );
                })}
              </div>

              {/* Theatres List */}
              <div className="space-y-5">
                {filteredTheatres.map((theatre) => (
                  <div
                    key={theatre.id}
                    id={`theatre-card-${theatre.id}`}
                    className="p-5 rounded-2xl bg-white/[0.04] backdrop-blur-xl border border-white/10 hover:border-white/20 transition-all shadow-lg"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                      <div>
                        <div className="flex items-center space-x-2">
                          <h3 className="text-base sm:text-lg text-white font-bold uppercase">
                            {theatre.name}
                          </h3>
                          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-white/10 text-white/90 border border-white/15">
                            {theatre.format}
                          </span>
                        </div>
                        <div className="flex items-center space-x-3 text-xs text-white/40 mt-1 font-medium">
                          <div className="flex items-center space-x-1">
                            <MapPin className="w-3 h-3 text-orange-400" />
                            <span>{theatre.location}</span>
                          </div>
                          <span>•</span>
                          <span>{theatre.distance}</span>
                        </div>
                      </div>

                      <div className="flex items-center space-x-3 text-[11px] text-white/50">
                        <span className="flex items-center space-x-1">
                          <span className="w-2 h-2 rounded-full bg-emerald-400" />
                          <span>Digital Pass</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <span className="w-2 h-2 rounded-full bg-orange-400" />
                          <span>Gourmet Dine-In</span>
                        </span>
                      </div>
                    </div>

                    {/* Showtime Slots */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                      {theatre.showtimes.map((slot) => {
                        const isSoldOut = slot.status === 'sold-out';
                        const isFillingFast = slot.status === 'filling-fast';
                        const isSelected =
                          selectedShowtimeState?.theatre.id === theatre.id &&
                          selectedShowtimeState?.showtime.id === slot.id;

                        return (
                          <button
                            key={slot.id}
                            id={`showtime-btn-${theatre.id}-${slot.id}`}
                            disabled={isSoldOut}
                            onClick={() => handleShowtimeClick(theatre, slot)}
                            className={`p-3.5 rounded-2xl border flex flex-col items-center justify-center transition-all ${
                              isSoldOut
                                ? 'bg-white/5 border-white/5 opacity-30 cursor-not-allowed text-white/30'
                                : isSelected
                                ? 'bg-white text-black border-white font-black shadow-xl scale-105'
                                : 'bg-white/5 hover:bg-white/10 border-white/10 text-white hover:border-white/20'
                            }`}
                          >
                            <span className="text-sm font-black tracking-tight">{slot.time}</span>
                            <span
                              className={`text-[10px] mt-1 font-bold uppercase tracking-wider ${
                                isSoldOut
                                  ? 'text-red-400'
                                  : isFillingFast
                                  ? isSelected
                                    ? 'text-black font-black'
                                    : 'text-amber-300'
                                  : isSelected
                                  ? 'text-black font-black'
                                  : 'text-emerald-400'
                              }`}
                            >
                              {isSoldOut ? 'Sold Out' : isFillingFast ? 'Filling Fast' : 'Available'}
                            </span>
                            <span
                              className={`text-[10px] mt-0.5 ${
                                isSelected ? 'text-black/70 font-semibold' : 'text-white/40'
                              }`}
                            >
                              ₹{slot.price}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* STICKY BOTTOM BAR FOR QUICK BOOKING */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-[#050507]/70 backdrop-blur-2xl border-t border-white/10 p-4 shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          <div>
            <div className="text-xs text-white/40 font-bold uppercase tracking-wider text-[10px]">Direct Cinema Seat Lock</div>
            <div className="text-sm font-bold text-white">
              {movie.title} • <span className="text-orange-400">{selectedDate}</span>
            </div>
          </div>

          <button
            id="bottom-bar-select-seats-btn"
            onClick={() => {
              const defaultTheatre = movie.theatres[0];
              const defaultSlot = defaultTheatre.showtimes[0];
              onSelectShowtime(defaultTheatre, defaultSlot, selectedDate);
            }}
            className="flex items-center space-x-2 px-8 py-3.5 rounded-full bg-white text-black font-black uppercase tracking-wider text-xs transition-all shadow-xl hover:bg-orange-500 hover:text-white hover:scale-105"
          >
            <span>Select Seats</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
