import { Router } from 'express';
import { prisma } from '../index';
import { authenticate, AuthRequest } from '../middleware/auth';

const router = Router();

// Join waitlist
router.post('/join', authenticate, async (req: AuthRequest, res) => {
  try {
    const { eventId, showId, category } = req.body;
    const userId = req.user!.userId;

    // Check if already in waitlist
    const existing = await prisma.waitlist.findFirst({
      where: { userId, eventId, showId, category, status: { in: ['WAITING', 'OFFERED'] } }
    });

    if (existing) {
      return res.status(400).json({ error: 'Already on waitlist for this category' });
    }

    // Determine position
    const count = await prisma.waitlist.count({
      where: { eventId, showId, category, status: 'WAITING' }
    });

    const waitlist = await prisma.waitlist.create({
      data: {
        userId,
        eventId,
        showId,
        category,
        position: count + 1
      }
    });

    res.status(201).json(waitlist);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Check user waitlist status
router.get('/my-status', authenticate, async (req: AuthRequest, res) => {
  try {
    const userId = req.user!.userId;
    const waitlists = await prisma.waitlist.findMany({
      where: { userId, status: { in: ['WAITING', 'OFFERED'] } },
      include: { event: true, show: true }
    });
    res.json(waitlists);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

export default router;
