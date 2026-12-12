export type ScreenType =
  | 'discovery'
  | 'movie-details'
  | 'seat-selection'
  | 'checkout'
  | 'bookings'
  | 'events-waitlist'
  | 'organiser-portal'
  | 'venue-builder'
  | 'ticket-verification';

export type CityType = 'Mumbai' | 'Delhi NCR' | 'Bengaluru' | 'Hyderabad' | 'Chennai' | 'Kanpur' | 'Bhopal';

export type CategoryNavType = 'movies' | 'concerts' | 'events' | 'plays';

export interface CastMember {
  id: string;
  name: string;
  role?: string;
  imageUrl: string;
}

export interface ShowtimeSlot {
  id: string;
  time: string;
  status: 'available' | 'filling-fast' | 'sold-out';
  price: number;
}

export interface Theatre {
  id: string;
  name: string;
  location: string;
  distance: string;
  screenName: string;
  format: 'IMAX 2D' | '4DX' | 'Dolby Atmos' | 'IMAX 3D' | 'Laser Screen';
  showtimes: ShowtimeSlot[];
}

export interface Movie {
  id: string;
  title: string;
  displayTitle?: string;
  subtitle?: string;
  tagline?: string;
  synopsis: string;
  detailedAbout?: string;
  duration: string;
  genres: string[];
  languages: string[];
  rating: number;
  ratingCount?: string;
  certification: 'UA' | 'A' | 'U';
  backdropUrl: string;
  posterUrl: string;
  trailerUrl?: string;
  isTrending?: boolean;
  releaseDate?: string;
  theatres: Theatre[];
  cast: CastMember[];
  cities: string[];
}

export type SeatCategory = 'premium' | 'standard' | 'blocked' | 'aisle';
export type SeatStatus = 'available' | 'selected' | 'held' | 'booked';

export interface Seat {
  id: string;
  row: string;
  col: number;
  label: string;
  category: SeatCategory;
  price: number;
  status: SeatStatus;
}

export interface Booking {
  id: string;
  bookingCode: string;
  movieId: string;
  movieTitle: string;
  moviePoster: string;
  theatreName: string;
  theatreLocation: string;
  screenName: string;
  format: string;
  showDate: string;
  showTime: string;
  seats: string[];
  seatCategory: string;
  seatCount: number;
  subtotal: number;
  platformFee: number;
  taxAmount: number;
  totalAmount: number;
  customer: {
    name: string;
    email: string;
    phone: string;
  };
  paymentMethod: 'upi' | 'card' | 'netbanking';
  status: 'confirmed' | 'past' | 'cancelled';
  qrCodeUrl: string;
  createdAt: string;
}

export interface CuratedEvent {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  bannerUrl: string;
  date: string;
  venue: string;
  duration: string;
  type: 'live' | 'concert' | 'fest';
  standardPrice: number;
  premiumPrice: number;
  isPremiumSoldOut: boolean;
  cities: string[];
}

export interface WaitlistState {
  eventId: string;
  joined: boolean;
  position: number;
  offerAvailable: boolean;
  offerExpiresSeconds: number;
}

export interface OrganiserEvent {
  id: string;
  title: string;
  date: string;
  venue: string;
  posterUrl: string;
  status: 'live' | 'draft' | 'completed';
  ticketsSold: number;
  totalTickets: number;
  revenue: number;
}
