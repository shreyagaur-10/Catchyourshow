import { Movie, CuratedEvent, Booking, OrganiserEvent, Seat } from '../types';

export const MOVIES_DATA: Movie[] = [
  {
    id: 'jawan-final-chapter',
    title: 'Jawan: The Final Chapter',
    displayTitle: 'JAWAN',
    subtitle: 'The Final Chapter',
    tagline: 'A Saga of Valor, Sacrifice, and Justice',
    duration: '2h 49m',
    genres: ['Action', 'Thriller', 'Drama'],
    languages: ['Hindi', 'Tamil', 'Telugu'],
    rating: 8.9,
    ratingCount: '142K+ votes',
    certification: 'UA',
    isTrending: true,
    releaseDate: 'In Cinemas Now',
    backdropUrl:
      'https://img.youtube.com/vi/COv52Qyctws/maxresdefault.jpg',
    posterUrl:
      'https://upload.wikimedia.org/wikipedia/en/3/39/Jawan_film_poster.jpg',
    synopsis:
      'Experience the cinematic event of the year. The highly anticipated conclusion shatters box office records in its opening weekend across Mumbai multiplexes.',
    detailedAbout:
      'A high-octane action thriller that outlines the emotional journey of a man who is set to rectify the wrongs in society, driven by a personal vendetta while keeping up to a promise made years ago.',
    trailerUrl: 'https://www.youtube-nocookie.com/embed/COv52Qyctws?autoplay=1',
    cast: [
      {
        id: 'c1',
        name: 'Shah Rukh Khan',
        role: 'Vikram & Azad Rathore',
        imageUrl:
          'https://lh3.googleusercontent.com/aida-public/AB6AXuC8X-HAKU6ysDG0VIZpdChifEpnwDrnXAKfLZCkLzbOmWdUbOvLcW60nzR_h2VC_giC13ArLgiOeHSHe_sYik0uiD0fyj0g_8io-HvaPNGM7I4USdmnDZ-jNnIqoicUsmnrI9BDt6n0AkfPuFE5dKrFhUyjq49KIkpVVNXTTRjHjhCrJTwEGvovST8RiLq3z9CCsAjnzltxNSl2lU315BAwNVT88iikZFxyOolKXEIukJGc_Lnc_Er-',
      },
      {
        id: 'c2',
        name: 'Nayanthara',
        role: 'Narmada Rai',
        imageUrl:
          'https://lh3.googleusercontent.com/aida-public/AB6AXuDCZO1rGiOWR8zmaa-c5Z__y_3h45vw1yABC6EypjDrgBgJQ724YqU--CVsEOaHa9k4FS7WNk5RlTx8xnan1RCJoz35bLzqqM0aJN68_sl7RNip-DYlKPZoXAevlmworfdl1BruPsZy3lTdBc2mGK44TdH_QH-IoIgbdbl9Wk94bNTaxYdbRa7d_ln27oCsc8NOHJ_frfTjnUcOgYpuy2qRXpNrJaTo868s4A6EmsBJCqFSTiiquzau',
      },
    ],
    theatres: [
      {
        id: 't1',
        name: "PVR: Director's Cut, Vasant Kunj",
        location: 'Vasant Kunj, Ambience Mall',
        distance: '4.2 km away',
        screenName: 'Screen 1 • Luxe Gold',
        format: 'IMAX 2D',
        showtimes: [
          { id: 's1', time: '10:30 AM', status: 'available', price: 499 },
          { id: 's2', time: '02:15 PM', status: 'filling-fast', price: 499 },
          { id: 's3', time: '06:00 PM', status: 'sold-out', price: 499 },
          { id: 's4', time: '09:45 PM', status: 'available', price: 499 },
        ],
      },
      {
        id: 't2',
        name: 'INOX: Laserplex, Nariman Point',
        location: 'CR2 Mall, Nariman Point',
        distance: '6.8 km away',
        screenName: 'Screen 4 • Atmos Experience',
        format: '4DX',
        showtimes: [
          { id: 's5', time: '11:00 AM', status: 'available', price: 550 },
          { id: 's6', time: '04:30 PM', status: 'available', price: 550 },
          { id: 's7', time: '08:15 PM', status: 'filling-fast', price: 550 },
        ],
      },
      {
        id: 't3',
        name: 'PVR ICON: Palladium, Lower Parel',
        location: 'High Street Phoenix, Lower Parel',
        distance: '8.1 km away',
        screenName: 'Screen 3 • Onyx Cinema LED',
        format: 'Dolby Atmos',
        showtimes: [
          { id: 's8', time: '01:15 PM', status: 'available', price: 600 },
          { id: 's9', time: '07:30 PM', status: 'filling-fast', price: 600 },
          { id: 's10', time: '10:45 PM', status: 'available', price: 600 },
        ],
      },
      {
        id: 'tk1',
        name: 'PVR: Z Square Mall, Kanpur',
        location: 'Z Square Mall, The Mall Road',
        distance: '2.5 km away',
        screenName: 'Screen 3',
        format: 'IMAX 2D',
        showtimes: [
          { id: 'stk1', time: '11:00 AM', status: 'available', price: 350 },
          { id: 'stk2', time: '07:30 PM', status: 'filling-fast', price: 400 },
        ],
      },
    ],
    cities: ['Mumbai', 'Delhi NCR', 'Kanpur'],
  },
  {
    id: 'kalki-2898-ad',
    title: 'Kalki 2898 AD',
    displayTitle: 'KALKI 2898 AD',
    subtitle: 'The Legacy of the Lone Warrior',
    duration: '3h 01m',
    genres: ['Action', 'Sci-Fi', 'Mythology'],
    languages: ['Hindi', 'Telugu', 'Tamil'],
    rating: 8.9,
    ratingCount: '210K+ votes',
    certification: 'UA',
    isTrending: false,
    releaseDate: 'Now Playing',
    backdropUrl:
      'https://img.youtube.com/vi/kQDd1AhGIHk/maxresdefault.jpg',
    posterUrl:
      'https://upload.wikimedia.org/wikipedia/en/4/4c/Kalki_2898_AD.jpg',
    synopsis:
      'Set in a dystopian post-apocalyptic world in 2898 AD, a legendary protector rises against the darkness of the complex to safeguard the future of humanity.',
    detailedAbout:
      'A massive spectacle blending ancient Indian mythology with futuristic science fiction. Featuring monumental world-building, visual effects, and iconic performances.',
    trailerUrl: 'https://www.youtube-nocookie.com/embed/kQDd1AhGIHk?autoplay=1',
    cast: [
      {
        id: 'c3',
        name: 'Prabhas',
        role: 'Bhairava',
        imageUrl:
          'https://upload.wikimedia.org/wikipedia/commons/4/40/Prabhas_at_the_Kalki_2898_AD_Pre-Release_Event_in_Mumbai_%28cropped%29.jpg',
      },
      {
        id: 'c4',
        name: 'Amitabh Bachchan',
        role: 'Ashwatthama',
        imageUrl:
          'https://lh3.googleusercontent.com/aida-public/AB6AXuC3kiATwklg0HDHdpnEUSuaVXdfsb0RDuSbGYWki4wxZGJb3J0Eebt-OExVKFzMkyx62R33ITP4b5MuT_IJrpEgx93UxPcQq7mwgG5pXcA9N9-l-ZMbmG-R63JFK3O7FNFX3QWRpeHZ1KaELaFJj63LRwrxaO3rGyXCWBrMOtklRiaoM7sJkOps124w21NozMFSAlt61hBfjpBR_ir-aFjQzcINBTWswuTRr6DxcycnvJP1gX_8Z2-P',
      },
    ],
    theatres: [
      {
        id: 't1',
        name: "PVR: Director's Cut, Vasant Kunj",
        location: 'Vasant Kunj, Ambience Mall',
        distance: '4.2 km away',
        screenName: 'Screen 1 • Luxe Gold',
        format: 'IMAX 2D',
        showtimes: [
          { id: 'sk1', time: '10:30 AM', status: 'available', price: 499 },
          { id: 'sk2', time: '02:15 PM', status: 'filling-fast', price: 499 },
          { id: 'sk3', time: '06:00 PM', status: 'sold-out', price: 499 },
        ],
      },
      {
        id: 't2',
        name: 'INOX: Laserplex, Nariman Point',
        location: 'CR2 Mall, Nariman Point',
        distance: '6.8 km away',
        screenName: 'Screen 4 • 4DX Arena',
        format: '4DX',
        showtimes: [
          { id: 'sk4', time: '11:00 AM', status: 'available', price: 550 },
          { id: 'sk5', time: '04:30 PM', status: 'available', price: 550 },
        ],
      },
      {
        id: 'tb1',
        name: 'Cinepolis: DB City Mall, Bhopal',
        location: 'DB City Mall, MP Nagar',
        distance: '3.1 km away',
        screenName: 'Screen 1 • VIP',
        format: 'Dolby Atmos',
        showtimes: [
          { id: 'stb1', time: '12:15 PM', status: 'available', price: 300 },
          { id: 'stb2', time: '08:45 PM', status: 'available', price: 300 },
        ],
      },
    ],
    cities: ['Mumbai', 'Hyderabad', 'Bhopal'],
  },
  {
    id: 'rocky-aur-rani',
    title: 'Rocky Aur Rani',
    displayTitle: 'ROCKY AUR RANI',
    subtitle: 'Finding Love in the City of Dreams',
    duration: '2h 48m',
    genres: ['Romance', 'Comedy', 'Drama'],
    languages: ['Hindi'],
    rating: 7.5,
    ratingCount: '95K+ votes',
    certification: 'UA',
    isTrending: false,
    releaseDate: 'Now Playing',
    backdropUrl:
      'https://img.youtube.com/vi/6mdxy3zohEk/maxresdefault.jpg',
    posterUrl:
      'https://upload.wikimedia.org/wikipedia/en/6/65/Rocky_Aur_Rani_Ki_Prem_Kahani.jpg',
    synopsis:
      'Flamboyant Punjabi Rocky and intellectual Bengali journalist Rani fall in love despite opposite backgrounds, deciding to live with each other’s eccentric families.',
    detailedAbout:
      'A grand, colorful celebration of love and culture packed with unforgettable music, sharp humor, and heartfelt emotions.',
    trailerUrl: 'https://www.youtube-nocookie.com/embed/6mdxy3zohEk?autoplay=1',
    cast: [
      {
        id: 'c5',
        name: 'Ranveer Singh',
        role: 'Rocky Randhawa',
        imageUrl:
          'https://lh3.googleusercontent.com/aida-public/AB6AXuD7eks6mGWDlVy3zSXJm76H_JRZX-chyHBEPUVy_g6gJxIHi0oomPoIGDMA5ltdR8ucw9sInANZVY2ekOZIH_kA17ZUn3rnptzhjEo-uDbd18fNkP9zx_de9dcAuv-cmQ4dB2SxPT_JGSwKTfiRQEP-kv4S5qfYbxLqAvLkx-AtukIu1QF2i5HkomyXUgn4qsjLrUh5VkfwTFE6mforENOWAWGzW1B___-dEL7UvR2KMONkM1i4z7ow',
      },
    ],
    theatres: [
      {
        id: 't2',
        name: 'INOX: Laserplex, Nariman Point',
        location: 'CR2 Mall, Nariman Point',
        distance: '6.8 km away',
        screenName: 'Screen 2',
        format: 'Laser Screen',
        showtimes: [
          { id: 'sr1', time: '12:30 PM', status: 'available', price: 350 },
          { id: 'sr2', time: '05:45 PM', status: 'filling-fast', price: 380 },
        ],
      },
      {
        id: 'tk2',
        name: 'INOX: South X Mall, Kanpur',
        location: 'South X Mall, Kidwai Nagar',
        distance: '4.8 km away',
        screenName: 'Screen 2',
        format: 'Laser Screen',
        showtimes: [
          { id: 'stk3', time: '02:30 PM', status: 'available', price: 250 },
        ],
      },
    ],
    cities: ['Delhi NCR', 'Kanpur'],
  },
  {
    id: 'bhakshak',
    title: 'Bhakshak',
    displayTitle: 'BHAKSHAK',
    subtitle: 'Shadow of the Night',
    duration: '2h 14m',
    genres: ['Crime', 'Thriller', 'Mystery'],
    languages: ['Hindi'],
    rating: 9.2,
    ratingCount: '78K+ votes',
    certification: 'A',
    isTrending: false,
    releaseDate: 'Critically Acclaimed',
    backdropUrl:
      'https://img.youtube.com/vi/hWE6B3g6d5c/maxresdefault.jpg',
    posterUrl:
      'https://upload.wikimedia.org/wikipedia/en/b/b6/Bhakshak_film_poster.jpg',
    synopsis:
      'A determined local journalist embarks on a relentless investigation into a hidden web of crimes against young girls at a secluded shelter.',
    detailedAbout:
      'A gritty and uncompromising noir-tinged thriller capturing journalistic resilience in the face of deep systemic power.',
    trailerUrl: 'https://www.youtube-nocookie.com/embed/hWE6B3g6d5c?autoplay=1',
    cast: [
      {
        id: 'c6',
        name: 'Bhumi Pednekar',
        role: 'Vaishali Singh',
        imageUrl:
          'https://lh3.googleusercontent.com/aida-public/AB6AXuD8BrNzLVa52kGyRY21f6m19jZ1CvIIuZEXt65xmDv11ulxaX8yTAgMz1A0OyzOMW8inUz2A8KxVScHEfMjA9YCwu_ILHfofQ8narc6bHU3LUOY4t9gK8m9FD5k_kvu4-tIUIHShB9P1FsWabEQmMVB4KeQuUlPMtI3Ie1Yy9tAC4ifD8IeWAWBZdF4Hz-Qsc9ErzCjFy1SM-pZdaya93PlC6pyytDtI3ZTjBCf-mg_NreUhDG4t899',
      },
    ],
    theatres: [
      {
        id: 't1',
        name: "PVR: Director's Cut, Vasant Kunj",
        location: 'Vasant Kunj, Ambience Mall',
        distance: '4.2 km away',
        screenName: 'Screen 2',
        format: 'Dolby Atmos',
        showtimes: [
          { id: 'sb1', time: '03:15 PM', status: 'available', price: 420 },
          { id: 'sb2', time: '08:45 PM', status: 'available', price: 420 },
        ],
      },
      {
        id: 'tb2',
        name: 'PVR: Aura Mall, Bhopal',
        location: 'Aura Mall, Arera Colony',
        distance: '5.2 km away',
        screenName: 'Screen 4',
        format: 'Dolby Atmos',
        showtimes: [
          { id: 'stb3', time: '04:00 PM', status: 'available', price: 280 },
        ],
      },
    ],
    cities: ['Mumbai', 'Chennai', 'Bhopal'],
  },
  {
    id: 'bramayugam',
    title: 'Bramayugam',
    displayTitle: 'BRAMAYUGAM',
    subtitle: 'The Age of Madness',
    duration: '2h 20m',
    genres: ['Horror', 'Drama', 'Period'],
    languages: ['Malayalam', 'Hindi', 'Tamil'],
    rating: 8.1,
    ratingCount: '62K+ votes',
    certification: 'A',
    isTrending: false,
    releaseDate: 'Now Playing',
    backdropUrl:
      'https://img.youtube.com/vi/55pzldrBRJM/maxresdefault.jpg',
    posterUrl:
      'https://upload.wikimedia.org/wikipedia/en/0/09/Bramayugam_poster.jpg',
    synopsis:
      'In 17th-century Kerala, a court singer fleeing slavery stumbles upon a mysterious mansion ruled by a sinister lord possessing ancient occult powers.',
    detailedAbout:
      'Masterfully shot in monochrome black and white, this psychological folk-horror explores power, caste, and supernatural folklore.',
    trailerUrl: 'https://www.youtube-nocookie.com/embed/55pzldrBRJM?autoplay=1',
    cast: [
      {
        id: 'c7',
        name: 'Mammootty',
        role: 'Kodumon Potti',
        imageUrl:
          'https://lh3.googleusercontent.com/aida-public/AB6AXuC3kiATwklg0HDHdpnEUSuaVXdfsb0RDuSbGYWki4wxZGJb3J0Eebt-OExVKFzMkyx62R33ITP4b5MuT_IJrpEgx93UxPcQq7mwgG5pXcA9N9-l-ZMbmG-R63JFK3O7FNFX3QWRpeHZ1KaELaFJj63LRwrxaO3rGyXCWBrMOtklRiaoM7sJkOps124w21NozMFSAlt61hBfjpBR_ir-aFjQzcINBTWswuTRr6DxcycnvJP1gX_8Z2-P',
      },
    ],
    theatres: [
      {
        id: 't2',
        name: 'INOX: Laserplex, Nariman Point',
        location: 'CR2 Mall, Nariman Point',
        distance: '6.8 km away',
        screenName: 'Screen 1',
        format: 'Laser Screen',
        showtimes: [
          { id: 'sbr1', time: '01:45 PM', status: 'available', price: 320 },
          { id: 'sbr2', time: '06:30 PM', status: 'available', price: 350 },
        ],
      },
    ],
    cities: ['Bengaluru', 'Chennai'],
  },
  {
    id: 'hanuman',
    title: 'Hanuman',
    displayTitle: 'HANUMAN',
    subtitle: 'The Epic Awakening',
    duration: '2h 38m',
    genres: ['Action', 'Fantasy', 'Mythology'],
    languages: ['Telugu', 'Hindi'],
    rating: 8.5,
    ratingCount: '130K+ votes',
    certification: 'U',
    isTrending: false,
    releaseDate: 'Now Playing',
    backdropUrl:
      'https://img.youtube.com/vi/MKqJBhOgapM/maxresdefault.jpg',
    posterUrl:
      'https://upload.wikimedia.org/wikipedia/en/b/bb/Hanu_Man_film_Release_poster.jpeg',
    synopsis:
      'An ordinary petty thief in the fictitious village of Anjanadri gains the celestial superpowers of Lord Hanuman and stands tall against evil forces.',
    detailedAbout:
      'A trailblazing Indian superhero cinematic universe installment featuring groundbreaking VFX, mythical lore, and heart-pounding heroism.',
    trailerUrl: 'https://www.youtube-nocookie.com/embed/MKqJBhOgapM?autoplay=1',
    cast: [
      {
        id: 'c8',
        name: 'Teja Sajja',
        role: 'Hanumanthu',
        imageUrl:
          'https://lh3.googleusercontent.com/aida-public/AB6AXuDC1s3uo9mO_QnrIpWjA_TZOCA6Cem82TgOSIDHNQRAEZAAAFAKH7_x3m65RnF_EAuDRm7KEaoanq2a52pgZzRsyZBJQV7_mSVsHKfSgb2ZIn4fw7hc7H106OsAutvIbXmyRCiNiTLqq7LNk8sC4ufK6-V1EwYvvUFJEm_6RSuJMr353Gq0wltrSzOMnz6Gmr9QNZ71pnSe78_GGWguOHbVhuyVzDUEfA_zaVc9vkIgWOSh_l-abuo9',
      },
    ],
    theatres: [
      {
        id: 't3',
        name: 'PVR ICON: Palladium, Lower Parel',
        location: 'High Street Phoenix, Lower Parel',
        distance: '8.1 km away',
        screenName: 'Screen 1 • 3D Experience',
        format: 'IMAX 3D',
        showtimes: [
          { id: 'sh1', time: '11:30 AM', status: 'available', price: 480 },
          { id: 'sh2', time: '04:00 PM', status: 'available', price: 480 },
        ],
      },
      {
        id: 'tk3',
        name: 'PVR: Z Square Mall, Kanpur',
        location: 'Z Square Mall, The Mall Road',
        distance: '2.5 km away',
        screenName: 'Screen 1',
        format: 'IMAX 3D',
        showtimes: [
          { id: 'sh3', time: '01:00 PM', status: 'available', price: 380 },
        ],
      },
      {
        id: 'tb3',
        name: 'Cinepolis: DB City Mall, Bhopal',
        location: 'DB City Mall, MP Nagar',
        distance: '3.1 km away',
        screenName: 'Screen 2',
        format: 'IMAX 3D',
        showtimes: [
          { id: 'sh4', time: '06:00 PM', status: 'available', price: 380 },
        ],
      },
    ],
    cities: ['Hyderabad', 'Kanpur', 'Bhopal'],
  },
];

export const CURATED_EVENTS: CuratedEvent[] = [
  {
    id: 'karan-aujla-live',
    title: 'Karan Aujla Live',
    subtitle: 'It Was All A Dream World Tour',
    description: 'Experience the Punjabi music sensation Karan Aujla performing his biggest chartbusters live. High-energy performances, state-of-the-art stage design, and an unforgettable night of pure entertainment.',
    bannerUrl: 'https://img.youtube.com/vi/lEeR7pqzzLk/maxresdefault.jpg',
    date: 'Dec 15, 2026',
    venue: 'BCC Ground, Delhi NCR',
    duration: '180 Mins',
    type: 'concert',
    standardPrice: 2500,
    premiumPrice: 7500,
    isPremiumSoldOut: true,
    cities: ['Mumbai', 'Delhi NCR', 'Kanpur'],
  },
  {
    id: 'sunidhi-chauhan-live',
    title: 'Sunidhi Chauhan Live',
    subtitle: 'I Am 2026 Arena Tour',
    description: 'Get ready for an electrifying performance by the queen of Indian playback singing! Sunidhi Chauhan brings her high-octane energy, iconic dance numbers, and legendary vocal prowess to the stage.',
    bannerUrl: 'https://img.youtube.com/vi/GaZTvWTCcYc/maxresdefault.jpg',
    date: 'Jan 10, 2027',
    venue: 'Jio World Garden, Mumbai',
    duration: '160 Mins',
    type: 'concert',
    standardPrice: 2000,
    premiumPrice: 6000,
    isPremiumSoldOut: false,
    cities: ['Mumbai', 'Bhopal'],
  },
  {
    id: 'lollapalooza-india',
    title: 'Lollapalooza India',
    subtitle: 'Asia\'s biggest multi-genre music festival',
    description: 'Four stages, over 40 global and indie artists, art installations, and culinary experiences. The world\'s most iconic music festival returns to India for its grandest edition yet.',
    bannerUrl: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?q=80&w=2000&auto=format&fit=crop',
    date: 'Jan 28-29, 2027',
    venue: 'Mahalaxmi Race Course, Mumbai',
    duration: '2 Days Fest',
    type: 'fest',
    standardPrice: 5999,
    premiumPrice: 14999,
    isPremiumSoldOut: false,
    cities: ['Mumbai', 'Bengaluru', 'Bhopal', 'Kanpur'],
  },
];

export const INITIAL_BOOKINGS: Booking[] = [
  {
    id: 'b1',
    bookingCode: 'CINE-9842A',
    movieId: 'jawan-final-chapter',
    movieTitle: 'Jawan',
    moviePoster:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC2kPvpQ-x_aoO176v51K3VYDjXwk_t6Sd1daPI1jH7dxLY7d0s1ADPEO9_SBGlqUAgpj_jmmo8MEwfLeoSH2SMV5JE_sTfrUoEBng6d6XR6-CU5ploeOHOW_wZR2x1LuX_RPxX7hfDeU1cUwztlE8aNcJVPAXZAe2e82DvV9CXyPPV_PxbPbBW9ELiRlHfgCUU0t6Aax7-M4nl8j6YAccp41CwmtOfz4wm8YOdvhnopFfjHFxJUWlf',
    theatreName: "PVR Director's Cut, Vasant Kunj",
    theatreLocation: 'Vasant Kunj, Ambience Mall',
    screenName: 'Screen 1 • Luxe Gold',
    format: 'IMAX 2D',
    showDate: '15 OCT 2024',
    showTime: '14:30',
    seats: ['K12', 'K13'],
    seatCategory: 'Premium',
    seatCount: 2,
    subtotal: 998,
    platformFee: 50,
    taxAmount: 188,
    totalAmount: 1236,
    customer: {
      name: 'Arjun Kapoor',
      email: 'arjun.k@example.com',
      phone: '+91 98765 43210',
    },
    paymentMethod: 'upi',
    status: 'confirmed',
    qrCodeUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC6lBggPjK2C0yTF-ogBhj5o8MdTFayLxS-5Eo_yXbu5BPBhA2bfNNjzqM2Xg53vSLzuE5XTmSZ2RjKsVTPHtFi6qpOMc9xoPCVQpiUEbgYOunZsyv8SwF6bClQfr0-V-t11_lN5XMGNsA2L7GklZlABLMk2CvbOMxAdtUP64fL6yjgUtxTokrxARuLBr5WuqhNJQrMbCHVLnFWhizLe1pNQKjX4ipcaCkobJF4CsZQSnkPBiggXGhk',
    createdAt: '2024-10-14T10:15:00Z',
  },
  {
    id: 'b2',
    bookingCode: 'CINE-4421B',
    movieId: 'lollapalooza-india',
    movieTitle: 'Lollapalooza India',
    moviePoster:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBoQdA-K2GUYzDCOGjuEjAA4scRNHybNI6tEDqDZECBf8eAXG4Jz2GzKZqttLaLuVKxX4WicvRsxiXDUlPnSfoJoXmT08wqzyiPxeG8M6514ytowEYWrs3S81l7kTw4B2HfrAik-uk70n0jrxr_dpZRdrvMys9Z-e6ZX-Q7GgPAO-58Q5ylh8-2e3Azq1ASIOR04onxTLfaOXjN1A3kOF9HsMOFVaDYaIZcr8bpyXJu1sXdKy6oQeih',
    theatreName: 'Mahalaxmi Race Course, Mumbai',
    theatreLocation: 'Mahalaxmi, Mumbai',
    screenName: 'Main Festival Grounds',
    format: 'Live Concert',
    showDate: '28 JAN 2025',
    showTime: '17:00',
    seats: ['GA-1024'],
    seatCategory: 'GA Phase 1',
    seatCount: 1,
    subtotal: 5999,
    platformFee: 250,
    taxAmount: 1124,
    totalAmount: 7373,
    customer: {
      name: 'Arjun Kapoor',
      email: 'arjun.k@example.com',
      phone: '+91 98765 43210',
    },
    paymentMethod: 'card',
    status: 'confirmed',
    qrCodeUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC6lBggPjK2C0yTF-ogBhj5o8MdTFayLxS-5Eo_yXbu5BPBhA2bfNNjzqM2Xg53vSLzuE5XTmSZ2RjKsVTPHtFi6qpOMc9xoPCVQpiUEbgYOunZsyv8SwF6bClQfr0-V-t11_lN5XMGNsA2L7GklZlABLMk2CvbOMxAdtUP64fL6yjgUtxTokrxARuLBr5WuqhNJQrMbCHVLnFWhizLe1pNQKjX4ipcaCkobJF4CsZQSnkPBiggXGhk',
    createdAt: '2024-10-10T14:30:00Z',
  },
];

export const ORGANISER_EVENTS: OrganiserEvent[] = [
  {
    id: 'org-e1',
    title: 'Midnight in Mumbai',
    date: 'Oct 24 • Royal Opera House',
    venue: 'Royal Opera House, Charni Road',
    posterUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDvlvb9ggNZJtGkQ1yBHBTVgqN7y_IJ0jRdOpea3pr1pEZ225tSB4s5HxWtpgiCDehLWC-Lb8Dbc6DTGLkPI7oWEz01j3fnQIsvH8muL3JWSRsEX5E3hB807i16q-5yu5LnVJ6G-LRYUHqUcRTADwnTh81QmpcI3JpegSYWcIrQ7rmUWcgJa4ATjUIl_f_R_VwuNHm4uFKAv_v80LWcXE14xfem3jBjPT9EIml3fVpwoEyXON2noGSU',
    status: 'live',
    ticketsSold: 425,
    totalTickets: 500,
    revenue: 382500,
  },
  {
    id: 'org-e2',
    title: 'Echoes of Tradition',
    date: 'Nov 02 • NCPA, Nariman Point',
    venue: 'NCPA, Nariman Point',
    posterUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCs1rgeJslbqo4_NHsw5Zia7KWL5ohJh7a5vtFfQN0dSK6giwXZg-v4-x2sxeWeyIcjpZLWs40UPnMdXfuDxn0JE4D3cgjWQ4q9tB5hlcKefR2KFp8aeCEw3I8NTnCBl_FZ6Yjtdrsvn2BFr2ZHQd-7BLKxcVYCie3XiZMK2gTEFrEMmGOpmRac2LZIa4JczPu1zFm_lzJ22ONM9R6kHSVcUTuj-8jSpEgidwgDmVyJeImR36EWRq2I',
    status: 'draft',
    ticketsSold: 0,
    totalTickets: 800,
    revenue: 0,
  },
];

// Helper to generate a realistic seat grid for Screen 1
export function generateInitialSeats(): Seat[] {
  const seats: Seat[] = [];
  
  // Premium Rows: P1, P2
  ['P1', 'P2'].forEach((row) => {
    for (let c = 1; c <= 12; c++) {
      const isBooked = (row === 'P1' && (c === 3 || c === 4)) || (row === 'P2' && c === 8);
      const isHeld = row === 'P2' && c === 2;
      const isInitialSelected = row === 'P1' && (c === 5 || c === 6);
      
      seats.push({
        id: `${row}-${c}`,
        row,
        col: c,
        label: `${row}-${c}`,
        category: 'premium',
        price: 499,
        status: isInitialSelected ? 'selected' : isBooked ? 'booked' : isHeld ? 'held' : 'available',
      });
    }
  });

  // Standard Rows: S1, S2, S3, S4
  ['S1', 'S2', 'S3', 'S4'].forEach((row) => {
    for (let c = 1; c <= 12; c++) {
      const isBooked = (row === 'S1' && (c === 1 || c === 2 || c === 9)) || (row === 'S3' && (c === 6 || c === 7));
      const isHeld = row === 'S2' && c === 11;
      
      seats.push({
        id: `${row}-${c}`,
        row,
        col: c,
        label: `${row}-${c}`,
        category: 'standard',
        price: 250,
        status: isBooked ? 'booked' : isHeld ? 'held' : 'available',
      });
    }
  });

  return seats;
}
