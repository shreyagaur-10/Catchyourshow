import React, { useState } from 'react';
import {
  Movie,
  CuratedEvent,
  CityType,
  CategoryNavType,
} from '../types';
import {
  Play,
  Ticket,
  Star,
  Clock,
  Sparkles,
  Calendar,
  MapPin,
  ChevronRight,
  Flame,
  Film,
  Award,
  ArrowUpRight,
  ShieldCheck,
} from 'lucide-react';

interface DiscoveryScreenProps {
  movies: Movie[];
  curatedEvents: CuratedEvent[];
  selectedCity: CityType;
  activeCategory: CategoryNavType;
  searchQuery: string;
  onSelectMovie: (movie: Movie) => void;
  onOpenTrailer: (movie: Movie) => void;
  onSelectEvent: (event: CuratedEvent) => void;
}

export const DiscoveryScreen: React.FC<DiscoveryScreenProps> = ({
  movies,
  curatedEvents,
  selectedCity,
  activeCategory,
  searchQuery,
  onSelectMovie,
  onOpenTrailer,
  onSelectEvent,
}) => {
  const [activeTab, setActiveTab] = useState<'now-showing' | 'upcoming' | 'curated'>('now-showing');

  // Filter movies by search query and category
  const filteredMovies = movies.filter((m) => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return (
      m.title.toLowerCase().includes(q) ||
      m.genres.some((g) => g.toLowerCase().includes(q)) ||
      m.languages.some((l) => l.toLowerCase().includes(q)) ||
      m.theatres.some((t) => t.name.toLowerCase().includes(q))
    );
  });

  const heroMovie = movies[0]; // Jawan

  return (
    <div id="discovery-screen" className="min-h-screen pb-24 animate-in fade-in duration-300">
      {/* 1. HERO SPOTLIGHT BANNER */}
      {!searchQuery && (
        <section id="hero-spotlight" className="relative w-full overflow-hidden">
          {/* Hero Backdrop */}
          <div className="relative h-[560px] sm:h-[620px] lg:h-[680px] w-full bg-[#050507]">
            <img
              src={heroMovie.backdropUrl}
              alt={heroMovie.title}
              className="w-full h-full object-cover object-center transform scale-105 transition-transform duration-1000 ease-out opacity-75"
            />
            {/* Multi-layered cinematic gradients */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#050507] via-[#050507]/60 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#050507] via-[#050507]/80 to-transparent lg:w-3/4" />
            <div className="absolute inset-0 bg-radial from-transparent via-[#050507]/40 to-[#050507]/90" />
          </div>

          {/* Hero Content Overlay */}
          <div className="absolute inset-0 flex items-center">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
              <div className="max-w-2xl pt-12 sm:pt-16">
                {/* Editorial Eyebrow Badge */}
                <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-orange-500 text-white text-[11px] font-black tracking-wider uppercase mb-4 shadow-lg shadow-orange-500/20">
                  <Flame className="w-3.5 h-3.5 text-white fill-white" />
                  <span>Exclusive Premiere • Box Office No. 1</span>
                </div>

                {/* Main Hero Headline */}
                <h1
                  id="hero-title"
                  className="text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight uppercase italic font-black leading-[1.05] mb-3 text-shadow-editorial"
                >
                  {heroMovie.displayTitle || heroMovie.title}
                  <span className="block text-xl sm:text-2xl text-white/70 font-normal italic lowercase mt-1 font-body-lg">
                    {heroMovie.subtitle}
                  </span>
                </h1>

                {/* Metadata Pills */}
                <div className="flex flex-wrap items-center gap-2.5 text-xs text-white/80 mb-5">
                  <div className="flex items-center space-x-1 bg-white/10 backdrop-blur-md text-orange-400 px-3 py-1 rounded-full font-bold border border-white/15 shadow-sm">
                    <Star className="w-3.5 h-3.5 fill-orange-400 text-orange-400" />
                    <span>{heroMovie.rating}</span>
                    <span className="text-white/50 font-normal">({heroMovie.ratingCount})</span>
                  </div>

                  <div className="flex items-center space-x-1.5 bg-white/5 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
                    <Clock className="w-3 h-3 text-white/50" />
                    <span>{heroMovie.duration}</span>
                  </div>

                  <span className="px-2.5 py-1 bg-white/5 backdrop-blur-md rounded-full border border-white/10 font-bold text-[11px] text-white">
                    {heroMovie.certification}
                  </span>

                  <span className="text-white/30 hidden sm:inline">•</span>

                  <div className="flex items-center space-x-2 text-white/90 font-medium">
                    {heroMovie.genres.join(' • ')}
                  </div>

                  <span className="text-white/30 hidden sm:inline">•</span>

                  <span className="text-white/60">
                    {heroMovie.languages.join(', ')}
                  </span>
                </div>

                {/* Synopsis Snippet */}
                <p className="text-sm sm:text-base text-white/70 font-body-lg leading-relaxed mb-8 line-clamp-2 max-w-xl text-shadow-editorial">
                  {heroMovie.synopsis}
                </p>

                {/* Action Buttons */}
                <div className="flex flex-wrap items-center gap-4">
                  <button
                    id="hero-book-showtimes-btn"
                    onClick={() => onSelectMovie(heroMovie)}
                    className="flex items-center space-x-2.5 px-8 py-3.5 rounded-full bg-white text-black font-black uppercase tracking-wider text-xs transition-all shadow-xl hover:bg-orange-500 hover:text-white hover:scale-[1.02] active:scale-[0.98]"
                  >
                    <Ticket className="w-4 h-4" />
                    <span>Book Showtimes</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>

                  <button
                    id="hero-watch-trailer-btn"
                    onClick={() => onOpenTrailer(heroMovie)}
                    className="flex items-center space-x-2.5 px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-xl text-white border border-white/20 font-bold text-xs uppercase tracking-wider transition-all hover:scale-[1.02] active:scale-[0.98]"
                  >
                    <Play className="w-4 h-4 fill-white text-white" />
                    <span>Watch Trailer</span>
                  </button>
                </div>

                {/* Multiplex Format Badges */}
                <div className="mt-8 flex items-center space-x-3 text-xs text-white/50">
                  <span className="uppercase font-semibold tracking-wider text-[10px]">Formats:</span>
                  <div className="flex items-center space-x-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-white/5 text-white/80 border border-white/10 text-[11px] backdrop-blur-sm">
                      IMAX Laser
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-white/5 text-white/80 border border-white/10 text-[11px] backdrop-blur-sm">
                      4DX Motion
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-white/5 text-white/80 border border-white/10 text-[11px] backdrop-blur-sm">
                      Dolby Atmos
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 2. MAIN CONTAINER */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        {/* Search status if search active */}
        {searchQuery && (
          <div className="mb-8 p-4 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 flex items-center justify-between shadow-xl">
            <div className="text-sm text-white">
              Showing results for &ldquo;<span className="text-orange-400 font-bold">{searchQuery}</span>&rdquo;
            </div>
            <span className="text-xs text-white/50">
              {filteredMovies.length} title(s) found
            </span>
          </div>
        )}

        {/* SECTION 1: NOW SHOWING IN MULTIPLEXES */}
        <section id="now-showing-section" className="mb-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-7 border-b border-white/10 pb-4 gap-4">
            <div>
              <div className="flex items-center space-x-2 text-[10px] font-bold text-white/50 uppercase tracking-widest mb-1">
                <Film className="w-3.5 h-3.5 text-orange-500" />
                <span>Trending Discovery</span>
              </div>
              <h2 className="text-2xl sm:text-3xl text-white font-black uppercase italic tracking-tight">
                Now Showing in {selectedCity}
              </h2>
            </div>

            {/* Filter Tabs */}
            <div className="flex items-center space-x-1 bg-white/5 backdrop-blur-xl p-1 rounded-full border border-white/10 text-xs">
              <button
                onClick={() => setActiveTab('now-showing')}
                className={`px-4 py-1.5 rounded-full font-bold uppercase tracking-wider text-[11px] transition-all ${
                  activeTab === 'now-showing'
                    ? 'bg-white text-black shadow-md'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                In Cinemas ({movies.length})
              </button>
              <button
                onClick={() => setActiveTab('upcoming')}
                className={`px-4 py-1.5 rounded-full font-bold uppercase tracking-wider text-[11px] transition-all ${
                  activeTab === 'upcoming'
                    ? 'bg-white text-black shadow-md'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                Premiere Calendar
              </button>
              <button
                onClick={() => setActiveTab('curated')}
                className={`px-4 py-1.5 rounded-full font-bold uppercase tracking-wider text-[11px] transition-all ${
                  activeTab === 'curated'
                    ? 'bg-white text-black shadow-md'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                Curated Cinema
              </button>
            </div>
          </div>

          {/* MOVIE GRID */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5">
            {filteredMovies.map((movie) => {
              return (
                <div
                  key={movie.id}
                  id={`movie-card-${movie.id}`}
                  onClick={() => onSelectMovie(movie)}
                  className="group relative bg-white/[0.04] backdrop-blur-xl rounded-2xl overflow-hidden border border-white/10 hover:border-orange-500/50 hover:bg-white/[0.07] transition-all duration-300 flex flex-col cursor-pointer hover:shadow-2xl hover:shadow-orange-500/10 hover:-translate-y-1"
                >
                  {/* Poster Image Container */}
                  <div className="relative aspect-[2/3] w-full overflow-hidden bg-black/40">
                    <img
                      src={movie.posterUrl}
                      alt={movie.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050507] via-transparent to-transparent opacity-90" />

                    {/* Top Badges */}
                    <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between">
                      <span className="px-2 py-0.5 rounded-md bg-black/60 backdrop-blur-md text-[10px] font-bold text-white/90 border border-white/15">
                        {movie.certification}
                      </span>
                      <div className="flex items-center space-x-1 px-2 py-0.5 rounded-md bg-black/70 backdrop-blur-md text-[10px] font-bold text-orange-400 border border-orange-500/30">
                        <Star className="w-3 h-3 fill-orange-400" />
                        <span>{movie.rating}</span>
                      </div>
                    </div>

                    {/* Quick Trailer Button Hover */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/50 backdrop-blur-xs">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenTrailer(movie);
                        }}
                        className="w-11 h-11 rounded-full bg-white text-black flex items-center justify-center shadow-xl hover:bg-orange-500 hover:text-white hover:scale-110 transition-all"
                        title="Watch Trailer"
                      >
                        <Play className="w-5 h-5 fill-current ml-0.5" />
                      </button>
                    </div>

                    {/* Format Pill */}
                    <div className="absolute bottom-2 left-2 right-2">
                      <div className="text-[10px] text-white/80 truncate font-medium bg-black/60 backdrop-blur-md px-2 py-0.5 rounded border border-white/10 text-center">
                        {movie.theatres[0]?.format || 'Dolby Atmos'}
                      </div>
                    </div>
                  </div>

                  {/* Card Details */}
                  <div className="p-3 sm:p-3.5 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-bold text-xs sm:text-sm text-white group-hover:text-orange-400 transition-colors uppercase truncate">
                        {movie.title}
                      </h3>
                      <p className="text-[10px] text-white/40 mt-0.5 truncate font-medium">
                        {movie.genres.join(', ')}
                      </p>
                    </div>

                    <div className="mt-3 pt-2 border-t border-white/5 flex items-center justify-between text-xs">
                      <span className="text-[10px] text-white/40">{movie.duration}</span>
                      <span className="text-orange-400 font-bold text-[10px] uppercase tracking-wider group-hover:translate-x-0.5 transition-transform flex items-center">
                        Book <ChevronRight className="w-3 h-3 ml-0.5" />
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* SECTION 2: CURATED EVENTS, LIVE FESTIVALS & EXCLUSIVE PREMIERES */}
        <section id="curated-events-section" className="mb-14">
          <div className="flex items-center justify-between mb-7 border-b border-white/10 pb-4">
            <div>
              <div className="flex items-center space-x-2 text-[10px] font-bold text-white/50 uppercase tracking-widest mb-1">
                <Sparkles className="w-3.5 h-3.5 text-orange-500" />
                <span>Editorial Picks & Limited Drops</span>
              </div>
              <h2 className="text-2xl sm:text-3xl text-white font-black uppercase italic tracking-tight">
                Curated Events & Live Galas
              </h2>
            </div>
            <span className="text-xs text-white/40 hidden sm:inline uppercase font-bold tracking-wider text-[10px]">
              VIP Access & Priority Waitlists
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {curatedEvents.map((evt) => (
              <div
                key={evt.id}
                id={`event-card-${evt.id}`}
                onClick={() => onSelectEvent(evt)}
                className="group bg-white/[0.04] backdrop-blur-2xl rounded-3xl overflow-hidden border border-white/10 hover:border-white/20 transition-all duration-300 cursor-pointer flex flex-col hover:shadow-2xl shadow-black/80 hover:-translate-y-1"
              >
                {/* Event Image */}
                <div className="relative h-48 w-full overflow-hidden bg-black/50">
                  <img
                    src={evt.bannerUrl}
                    alt={evt.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-85"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b10] via-transparent to-black/40" />

                  {/* Top status */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-[10px] font-bold text-white uppercase tracking-wider border border-white/20">
                      {evt.type === 'fest' ? 'Festival Pass' : 'Exclusive Gala'}
                    </span>
                    {evt.isPremiumSoldOut && (
                      <span className="px-2.5 py-0.5 rounded-full bg-orange-500 text-white text-[10px] font-black uppercase tracking-wider shadow-lg">
                        VIP Drop Active
                      </span>
                    )}
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg text-white group-hover:text-orange-400 transition-colors font-black uppercase italic">
                      {evt.title}
                    </h3>
                    <p className="text-xs text-white/60 mt-0.5 font-medium">
                      {evt.subtitle}
                    </p>

                    <p className="text-xs text-white/50 mt-2.5 line-clamp-2 leading-relaxed">
                      {evt.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-3.5 border-t border-white/10">
                    <div className="flex items-center space-x-2 text-xs text-white/70 mb-2">
                      <Calendar className="w-3.5 h-3.5 text-orange-400" />
                      <span>{evt.date}</span>
                    </div>

                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center space-x-1.5 text-white/40">
                        <MapPin className="w-3.5 h-3.5" />
                        <span className="truncate max-w-[160px]">{evt.venue}</span>
                      </div>

                      <div className="text-right">
                        <span className="text-[10px] text-white/40 block">From</span>
                        <span className="font-bold text-white text-sm">
                          ₹{evt.standardPrice.toLocaleString()}
                        </span>
                      </div>
                    </div>

                    <div className="mt-3">
                      <button
                        className={`w-full py-3 rounded-full text-xs font-black uppercase tracking-wider flex items-center justify-center space-x-1.5 transition-all ${
                          evt.isPremiumSoldOut
                            ? 'bg-orange-500 hover:bg-orange-400 text-white shadow-lg shadow-orange-500/20'
                            : 'bg-white text-black hover:bg-orange-500 hover:text-white shadow-md'
                        }`}
                      >
                        {evt.isPremiumSoldOut ? (
                          <>
                            <Sparkles className="w-3.5 h-3.5 text-white" />
                            <span>Unlock VIP Passes</span>
                          </>
                        ) : (
                          <>
                            <span>Reserve Tickets</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 3: THE CATCHYOURSHOW EDITORIAL GUARANTEE */}
        <section className="bg-white/[0.03] backdrop-blur-2xl rounded-3xl p-6 sm:p-10 border border-white/10 relative overflow-hidden shadow-2xl">
          <div className="relative z-10 max-w-3xl">
            <div className="flex items-center space-x-2 text-[10px] font-bold text-white/40 uppercase tracking-widest mb-2">
              <ShieldCheck className="w-3.5 h-3.5 text-orange-400" />
              <span>Platform Trust</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-white uppercase italic tracking-tight mb-3">
              The CatchYourShow Guarantee
            </h3>
            <p className="text-sm text-white/70 leading-relaxed mb-6">
              Experience zero booking surcharges on verified IMAX & Dolby Atmos venues. Live interactive seat mapping, instant mobile passes with digital token gates, and dynamic VIP drop waitlists.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs">
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl">
                <div className="font-bold text-white uppercase text-[11px] mb-1">Laser 4K Projection</div>
                <div className="text-white/50 text-[11px]">PVR ICON & INOX Laserplexes</div>
              </div>
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl">
                <div className="font-bold text-white uppercase text-[11px] mb-1">Instant Digital Passes</div>
                <div className="text-white/50 text-[11px]">Direct gate entry via QR token</div>
              </div>
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl col-span-2 sm:col-span-1">
                <div className="font-bold text-white uppercase text-[11px] mb-1">Live Drop Engine</div>
                <div className="text-white/50 text-[11px]">Instant notification on seat release</div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
