import React, { useState, useEffect } from 'react';
import {
  ScreenType,
  CityType,
  CategoryNavType,
  Movie,
  Theatre,
  ShowtimeSlot,
  Seat,
  Booking,
  CuratedEvent,
  OrganiserEvent,
} from './types';
import {
  MOVIES_DATA,
  CURATED_EVENTS,
  INITIAL_BOOKINGS,
  ORGANISER_EVENTS,
  generateInitialSeats,
} from './data/mockData';
import { fetchEvents, fetchBookings, loginUser, fetchShowSeats, holdSeats, createBooking, cancelBooking, joinWaitlist } from './api';

import { Header } from './components/Header';
import { DiscoveryScreen } from './components/DiscoveryScreen';
import { MovieDetailsScreen } from './components/MovieDetailsScreen';
import { SeatSelectionScreen } from './components/SeatSelectionScreen';
import { CheckoutScreen } from './components/CheckoutScreen';
import { BookingsScreen } from './components/BookingsScreen';
import { EventsWaitlistScreen } from './components/EventsWaitlistScreen';
import { OrganiserPortalScreen } from './components/OrganiserPortalScreen';
import { TicketVerificationScreen } from './components/TicketVerificationScreen';
import { TrailerModal } from './components/TrailerModal';
import { Footer } from './components/Footer';

export const App: React.FC = () => {
  // Navigation & Filter State
  const [currentScreen, setCurrentScreen] = useState<ScreenType>('discovery');
  const [scannedBookingCode, setScannedBookingCode] = useState<string | null>(null);

  // Routing Effect for Mobile QR Scans
  useEffect(() => {
    const path = window.location.pathname;
    if (path.startsWith('/ticket/')) {
      const code = path.split('/')[2];
      if (code) {
        setScannedBookingCode(code);
        setCurrentScreen('ticket-verification');
      }
    }
  }, []);

  const [selectedCity, setSelectedCity] = useState<CityType>('Mumbai');
  const [activeCategory, setActiveCategory] = useState<CategoryNavType>('movies');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Selected Movie / Booking Flow State
  const [selectedMovie, setSelectedMovie] = useState<Movie>(MOVIES_DATA[0]);
  const [selectedTheatre, setSelectedTheatre] = useState<Theatre>(MOVIES_DATA[0].theatres[0]);
  const [selectedShowtime, setSelectedShowtime] = useState<ShowtimeSlot>(
    MOVIES_DATA[0].theatres[0].showtimes[0]
  );
  const [selectedShowDate, setSelectedShowDate] = useState<string>('TODAY, 15 OCT');

  // Interactive Seats for active booking session
  const [currentSeats, setCurrentSeats] = useState<Seat[]>(generateInitialSeats());
  const [checkoutData, setCheckoutData] = useState<{
    selectedSeats: Seat[];
    subtotal: number;
    platformFee: number;
    taxAmount: number;
    totalAmount: number;
  } | null>(null);

  // Persistence Data State
  // Persistence Data State
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [organiserEvents, setOrganiserEvents] = useState<OrganiserEvent[]>([]);

  // Trailer Modal State
  const [trailerMovie, setTrailerMovie] = useState<Movie | null>(null);
  const [isTrailerOpen, setIsTrailerOpen] = useState(false);

  // Real API State
  const [authToken, setAuthToken] = useState<string>('');
  const [dbEvents, setDbEvents] = useState<any[]>([]);

  React.useEffect(() => {
    // Auto-login for demo purposes
    loginUser({ email: 'customer@test.com', password: 'password123' })
      .then(res => {
        setAuthToken(res.token);
        return fetchBookings(res.token);
      })
      .then(bks => setBookings(bks))
      .catch(err => console.error(err));

    fetchEvents().then(res => setDbEvents(res)).catch(err => console.error(err));
  }, []);

  // Sync dbEvents with UI data formats (simplification for prototype)
  // The provided mock data has a very specific nested structure. For a real app,
  // we would adapt the components to use the flat DB structure or map it here.
  // We will map DB events to the mock data structure for seamless integration.


  // Screen Handlers
  const handleSelectMovie = (movie: Movie) => {
    setSelectedMovie(movie);
    if (movie.theatres && movie.theatres.length > 0) {
      setSelectedTheatre(movie.theatres[0]);
      setSelectedShowtime(movie.theatres[0].showtimes[0]);
    }
    setCurrentScreen('movie-details');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectShowtime = (theatre: Theatre, showtime: ShowtimeSlot, date: string) => {
    setSelectedTheatre(theatre);
    setSelectedShowtime(showtime);
    setSelectedShowDate(date);
    setCurrentSeats(generateInitialSeats());
    setCurrentScreen('seat-selection');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleProceedToCheckout = (
    selectedSeats: Seat[],
    subtotal: number,
    platformFee: number,
    taxAmount: number,
    total: number
  ) => {
    setCheckoutData({
      selectedSeats,
      subtotal,
      platformFee,
      taxAmount,
      totalAmount: total,
    });
    setCurrentScreen('checkout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleConfirmBooking = (newBooking: Booking) => {
    setBookings([newBooking, ...bookings]);
    setCurrentScreen('bookings');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelBooking = (bookingId: string) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status: 'cancelled' } : b))
    );
  };

  const handleOpenTrailer = (movie: Movie) => {
    setTrailerMovie(movie);
    setIsTrailerOpen(true);
  };

  const handleSelectCuratedEvent = (event: CuratedEvent) => {
    setCurrentScreen('events-waitlist');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddNewOrganiserEvent = (event: OrganiserEvent) => {
    setOrganiserEvents([event, ...organiserEvents]);
  };

  return (
    <div className="min-h-screen bg-[#050507] text-white flex flex-col font-body-md selection:bg-orange-500/30 selection:text-orange-200 relative overflow-x-hidden">
      {/* FROSTED GLASS AMBIENT GLOW BACKDROPS */}
      <div className="fixed top-[-15%] right-[-5%] w-[650px] h-[650px] bg-blue-600/15 rounded-full blur-[140px] pointer-events-none z-0" />
      <div className="fixed bottom-[-10%] left-[-5%] w-[600px] h-[600px] bg-purple-600/15 rounded-full blur-[130px] pointer-events-none z-0" />
      <div className="fixed top-[40%] left-[25%] w-[450px] h-[450px] bg-orange-600/10 rounded-full blur-[150px] pointer-events-none z-0" />

      {/* GLOBAL HEADER */}
      <div className="relative z-40">
        <Header
          currentScreen={currentScreen}
          onNavigate={(screen) => {
            setCurrentScreen(screen);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          selectedCity={selectedCity}
          onSelectCity={setSelectedCity}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          bookingsCount={bookings.filter((b) => b.status === 'confirmed').length}
        />
      </div>

      {/* DYNAMIC SCREEN ROUTING */}
      <main className="flex-1 relative z-10">
        {currentScreen === 'discovery' && (
          <DiscoveryScreen
            movies={MOVIES_DATA}
            curatedEvents={CURATED_EVENTS}
            selectedCity={selectedCity}
            activeCategory={activeCategory}
            searchQuery={searchQuery}
            onSelectMovie={handleSelectMovie}
            onOpenTrailer={handleOpenTrailer}
            onSelectEvent={handleSelectCuratedEvent}
          />
        )}

        {currentScreen === 'movie-details' && selectedMovie && (
          <MovieDetailsScreen
            movie={selectedMovie}
            onBack={() => {
              setCurrentScreen('discovery');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onSelectShowtime={handleSelectShowtime}
            onOpenTrailer={handleOpenTrailer}
          />
        )}

        {currentScreen === 'seat-selection' && (
          <SeatSelectionScreen
            movie={selectedMovie}
            theatre={selectedTheatre}
            showtime={selectedShowtime}
            selectedDate={selectedShowDate}
            seats={currentSeats}
            onBack={() => {
              setCurrentScreen('movie-details');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onProceedToCheckout={handleProceedToCheckout}
          />
        )}

        {currentScreen === 'checkout' && checkoutData && (
          <CheckoutScreen
            movie={selectedMovie}
            theatre={selectedTheatre}
            showtime={selectedShowtime}
            selectedDate={selectedShowDate}
            selectedSeats={checkoutData.selectedSeats}
            subtotal={checkoutData.subtotal}
            platformFee={checkoutData.platformFee}
            taxAmount={checkoutData.taxAmount}
            totalAmount={checkoutData.totalAmount}
            onBack={() => {
              setCurrentScreen('seat-selection');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onConfirmBooking={handleConfirmBooking}
          />
        )}

        {currentScreen === 'bookings' && (
          <BookingsScreen
            bookings={bookings}
            onNavigateToDiscovery={() => {
              setCurrentScreen('discovery');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onCancelBooking={handleCancelBooking}
          />
        )}

        {currentScreen === 'events-waitlist' && (
          <EventsWaitlistScreen
            events={CURATED_EVENTS}
            onBookEvent={handleConfirmBooking}
          />
        )}
        
        {currentScreen === 'organiser-portal' && (
          <OrganiserPortalScreen
            events={organiserEvents}
            onAddNewEvent={handleAddNewOrganiserEvent}
          />
        )}

        {currentScreen === 'ticket-verification' && scannedBookingCode && (
          <TicketVerificationScreen bookingCode={scannedBookingCode} />
        )}
      </main>

      {/* TRAILER MODAL */}
      <TrailerModal
        movie={trailerMovie}
        isOpen={isTrailerOpen}
        onClose={() => setIsTrailerOpen(false)}
        onBookNow={(movie) => handleSelectMovie(movie)}
      />

      {/* FOOTER */}
      <div className="relative z-20">
        <Footer
          onNavigate={(screen) => {
            setCurrentScreen(screen);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      </div>
    </div>
  );
};

export default App;
