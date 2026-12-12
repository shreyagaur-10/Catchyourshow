import { Router } from 'express';
import { prisma } from '../index';
import { authenticate, requireRole, AuthRequest } from '../middleware/auth';

const router = Router();

// Get organiser stats
router.get('/stats', authenticate, requireRole('ORGANISER'), async (req: AuthRequest, res) => {
  try {
    const organiserId = req.user!.userId;

    const events = await prisma.event.findMany({
      where: { organiserId },
      include: {
        shows: {
          include: {
            bookings: true
          }
        }
      }
    });

    const stats = events.map(event => {
      let totalRevenue = 0;
      let totalTicketsSold = 0;
      
      event.shows.forEach(show => {
        show.bookings.forEach(booking => {
          if (booking.status === 'CONFIRMED') {
            totalRevenue += booking.subtotal; // Organiser revenue usually doesn't include taxes/platform fees
            totalTicketsSold += 1; // Simplification: we might need to count booking seats properly
          }
        });
      });

      return {
        id: event.id,
        title: event.title,
        revenue: totalRevenue,
        ticketsSold: totalTicketsSold
      };
    });

    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

export default router;
