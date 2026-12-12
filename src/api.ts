const API_URL = 'http://localhost:3001/api';

export const fetchEvents = async (type?: string) => {
  const url = type ? `${API_URL}/events?type=${type}` : `${API_URL}/events`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('Failed to fetch events');
  return res.json();
};

export const fetchEventShows = async (eventId: string) => {
  const res = await fetch(`${API_URL}/events/${eventId}`);
  if (!res.ok) throw new Error('Failed to fetch event details');
  return res.json();
};

export const fetchShowSeats = async (showId: string) => {
  const res = await fetch(`${API_URL}/shows/${showId}/seats`);
  if (!res.ok) throw new Error('Failed to fetch seats');
  return res.json();
};

export const holdSeats = async (showId: string, seatIds: string[], token: string) => {
  const res = await fetch(`${API_URL}/shows/${showId}/seats/hold`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify({ seatIds })
  });
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.error || 'Failed to hold seats');
  }
  return res.json();
};

export const createBooking = async (bookingData: any, token: string) => {
  const res = await fetch(`${API_URL}/bookings`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(bookingData)
  });
  if (!res.ok) throw new Error('Failed to create booking');
  return res.json();
};

export const fetchBookings = async (token: string) => {
  const res = await fetch(`${API_URL}/bookings`, {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });
  if (!res.ok) throw new Error('Failed to fetch bookings');
  return res.json();
};

export const cancelBooking = async (bookingId: string, token: string) => {
  const res = await fetch(`${API_URL}/bookings/${bookingId}/cancel`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });
  if (!res.ok) throw new Error('Failed to cancel booking');
  return res.json();
};

export const loginUser = async (credentials: any) => {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials)
  });
  if (!res.ok) throw new Error('Login failed');
  return res.json();
};

export const registerUser = async (credentials: any) => {
  const res = await fetch(`${API_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials)
  });
  if (!res.ok) throw new Error('Registration failed');
  return res.json();
};

export const joinWaitlist = async (data: any, token: string) => {
  const res = await fetch(`${API_URL}/waitlist/join`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(data)
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || 'Waitlist failed');
  }
  return res.json();
};

export const verifyBooking = async (bookingCode: string) => {
  const hostname = window.location.hostname;
  const res = await fetch("http://:3001/api/bookings/verify/");
  if (!res.ok) throw new Error('Ticket not found or invalid');
  return res.json();
};
