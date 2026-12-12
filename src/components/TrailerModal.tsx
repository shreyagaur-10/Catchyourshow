import React from 'react';
import { X, Play, Volume2 } from 'lucide-react';
import { Movie } from '../types';

interface TrailerModalProps {
  movie: Movie | null;
  isOpen: boolean;
  onClose: () => void;
  onBookNow: (movie: Movie) => void;
}

export const TrailerModal: React.FC<TrailerModalProps> = ({
  movie,
  isOpen,
  onClose,
  onBookNow,
}) => {
  if (!isOpen || !movie) return null;

  return (
    <div
      id="trailer-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-2xl animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        id="trailer-modal-content"
        className="relative w-full max-w-4xl bg-[#050507]/90 backdrop-blur-3xl rounded-3xl border border-white/20 overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 bg-white/5 border-b border-white/10">
          <div className="flex items-center space-x-3">
            <span className="w-2.5 h-2.5 rounded-full bg-orange-400 animate-pulse" />
            <h3 className="text-base sm:text-lg text-white font-black uppercase italic tracking-wider">
              Official Trailer — {movie.title}
            </h3>
            <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-white/10 text-white font-black uppercase tracking-wider border border-white/10">
              {movie.certification} • {movie.duration}
            </span>
          </div>
          <button
            id="close-trailer-btn"
            onClick={onClose}
            className="p-2 rounded-full bg-white/10 text-white/60 hover:text-white hover:bg-white/20 transition-all"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Video / Cinema Screen Experience */}
        <div className="relative aspect-video bg-black flex items-center justify-center overflow-hidden">
          {movie.trailerUrl ? (
            <iframe
              src={movie.trailerUrl}
              title={`${movie.title} Trailer`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full border-0"
            />
          ) : (
            <div className="relative w-full h-full flex items-center justify-center">
              <img
                src={movie.backdropUrl}
                alt={movie.title}
                className="absolute inset-0 w-full h-full object-cover opacity-50 filter blur-xs"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050507] via-black/40 to-transparent" />
              <div className="relative z-10 text-center p-6 max-w-md">
                <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-xl border border-white/25 flex items-center justify-center mx-auto mb-4 text-white shadow-2xl">
                  <Play className="w-7 h-7 fill-white ml-1" />
                </div>
                <h4 className="text-2xl text-white font-black uppercase italic tracking-wider mb-2">Cinematic Preview</h4>
                <p className="text-xs text-white/70 mb-4 font-medium leading-relaxed">
                  {movie.synopsis}
                </p>
                <div className="inline-flex items-center space-x-2 text-[10px] text-white/60 bg-white/5 px-3.5 py-1.5 rounded-full border border-white/10 font-bold uppercase tracking-wider">
                  <Volume2 className="w-3.5 h-3.5 text-orange-400" />
                  <span>Mastered in 7.1 Dolby Atmos & IMAX Enhanced Audio</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer / Actions */}
        <div className="p-5 bg-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10">
          <div className="flex items-center space-x-3 text-xs text-white/60">
            <span className="font-bold uppercase tracking-wider text-[10px] text-white">Genres:</span>
            <span className="text-white/80">{movie.genres.join(' • ')}</span>
            <span>|</span>
            <span className="text-orange-400 font-black">★ {movie.rating} / 10</span>
          </div>

          <div className="flex items-center space-x-3 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="flex-1 sm:flex-none px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider text-white/70 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-all"
            >
              Close
            </button>
            <button
              id="trailer-book-showtimes-btn"
              onClick={() => {
                onClose();
                onBookNow(movie);
              }}
              className="flex-1 sm:flex-none px-6 py-2.5 rounded-full text-xs font-black uppercase tracking-wider text-black bg-white hover:bg-orange-500 hover:text-white transition-all shadow-xl hover:scale-105"
            >
              Book Showtimes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
