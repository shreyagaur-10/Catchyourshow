import cron from 'node-cron';
import { prisma } from '../index';
import { sendWaitlistOffer } from './emailService';

// Function triggered explicitly on booking cancellation
export async function triggerWaitlistAssignment(showId: string, category: string) {
  try {
    // Check if there are available seats for this category
    const availableSeats = await prisma.showSeat.count({
      where: {
        showId,
        category,
        OR: [
          { status: 'AVAILABLE' },
          { status: 'HELD', holdExpiresAt: { lt: new Date() } }
        ]
      }
    });

    if (availableSeats === 0) return;

    // Find top person on waitlist
    const nextInLine = await prisma.waitlist.findFirst({
      where: {
        showId,
        category,
        status: 'WAITING'
      },
      orderBy: { position: 'asc' },
      include: { user: true, event: true }
    });

    if (!nextInLine) return;

    // Offer them a slot
    const offerExpiresAt = new Date(Date.now() + 15 * 60000); // 15 minutes offer
    await prisma.waitlist.update({
      where: { id: nextInLine.id },
      data: {
        status: 'OFFERED',
        offerExpiresAt
      }
    });

    // Send email
    await sendWaitlistOffer(nextInLine.user.email, nextInLine.event, offerExpiresAt);

    // If there are more seats available, we could trigger this recursively
    // For simplicity, we just offer to one person per cancellation right now
  } catch (error) {
    console.error('Waitlist assignment error:', error);
  }
}

// Cron job to run every minute and expire old offers
export function setupWaitlistCron() {
  cron.schedule('* * * * *', async () => {
    try {
      const now = new Date();
      
      // Find expired offers
      const expiredOffers = await prisma.waitlist.findMany({
        where: {
          status: 'OFFERED',
          offerExpiresAt: { lt: now }
        }
      });

      for (const offer of expiredOffers) {
        // Mark as EXPIRED
        await prisma.waitlist.update({
          where: { id: offer.id },
          data: { status: 'EXPIRED' }
        });

        // Trigger assignment for next person in line
        if (offer.showId) {
          await triggerWaitlistAssignment(offer.showId, offer.category);
        }
      }
    } catch (error) {
      console.error('Waitlist cron error:', error);
    }
  });
  console.log('Waitlist cron scheduled');
}
