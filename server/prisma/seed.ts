import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  // Clear DB
  await prisma.waitlist.deleteMany();
  await prisma.bookingSeat.deleteMany();
  await prisma.booking.deleteMany();
  await prisma.showSeat.deleteMany();
  await prisma.show.deleteMany();
  await prisma.event.deleteMany();
  await prisma.venue.deleteMany();
  await prisma.user.deleteMany();

  // Create Users
  const password = await bcrypt.hash('password123', 10);
  
  const customer = await prisma.user.create({
    data: { name: 'Customer User', email: 'customer@test.com', password, role: 'CUSTOMER' }
  });

  const organiser = await prisma.user.create({
    data: { name: 'Organiser User', email: 'organiser@test.com', password, role: 'ORGANISER' }
  });

  // Create Venue
  const venue = await prisma.venue.create({
    data: {
      name: 'PVR Phoenix: Lower Parel',
      location: 'Lower Parel, Mumbai',
      distance: '3.4km',
    }
  });

  // Create Event
  const movie = await prisma.event.create({
    data: {
      title: 'Inception',
      subtitle: 'Your mind is the scene of the crime',
      type: 'MOVIE',
      duration: '2h 28m',
      posterUrl: 'https://image.tmdb.org/t/p/w500/9gk7adZA282F3tF3446K4b9X5X9.jpg',
      organiserId: organiser.id
    }
  });

  // Create Show
  const showDate = new Date();
  showDate.setHours(18, 0, 0, 0); // Today 6 PM

  const show = await prisma.show.create({
    data: {
      eventId: movie.id,
      venueId: venue.id,
      startTime: showDate,
      screenName: 'Screen 1',
      format: 'IMAX 2D'
    }
  });

  // Create Seats
  const rows = ['A', 'B', 'C', 'D'];
  const seatsData = [];

  for (let r = 0; r < rows.length; r++) {
    for (let c = 1; c <= 8; c++) {
      let category = 'standard';
      let price = 250;
      
      if (rows[r] === 'D') {
        category = 'premium';
        price = 450;
      }

      seatsData.push({
        showId: show.id,
        row: rows[r],
        col: c,
        label: `${rows[r]}${c}`,
        category,
        price,
        status: 'AVAILABLE'
      });
    }
  }

  await prisma.showSeat.createMany({ data: seatsData });

  console.log('Database seeded successfully');
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
