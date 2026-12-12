import { Router } from 'express';
import { prisma } from '../index';
import { authenticate, AuthRequest } from '../middleware/auth';

const router = Router();

// Get seats for a specific show
router.get('/:id/seats', async (req, res) => {
  try {
    const showId = req.params.id;
    const seats = await prisma.showSeat.findMany({
      where: { showId },
      orderBy: [
        { row: 'asc' },
        { col: 'asc' }
      ]
    });

    // Compute effective status based on TTL
    const now = new Date();
    const effectiveSeats = seats.map(seat => {
      let status = seat.status;
      // If seat is held but the hold has expired, treat it as available
      if (status === 'HELD' && seat.holdExpiresAt && seat.holdExpiresAt < now) {
        status = 'AVAILABLE';
      }
      return {
        ...seat,
        status,
        // Don't leak who holds it to the frontend unless necessary, but the frontend might need to know if the CURRENT user holds it
        // We'll let the frontend figure it out based on their own state, or we could pass `isHeldByMe` if we required auth here.
      };
    });

    res.json(effectiveSeats);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Hold seats (Concurrency Protection)
router.post('/:id/seats/hold', authenticate, async (req: AuthRequest, res) => {
  try {
    const showId = req.params.id;
    const { seatIds } = req.body; // Array of seat IDs
    const userId = req.user!.userId;

    if (!seatIds || seatIds.length === 0) {
      return res.status(400).json({ error: 'No seats provided' });
    }

    const now = new Date();
    const holdExpiresAt = new Date(now.getTime() + 10 * 60000); // 10 minutes from now

    // Perform atomic update: only update if AVAILABLE or HELD but expired
    const updateResult = await prisma.showSeat.updateMany({
      where: {
        id: { in: seatIds },
        showId: showId,
        OR: [
          { status: 'AVAILABLE' },
          { status: 'HELD', holdExpiresAt: { lt: now } }
        ]
      },
      data: {
        status: 'HELD',
        heldById: userId,
        holdExpiresAt
      }
    });

    if (updateResult.count !== seatIds.length) {
      // Concurrency conflict: someone else grabbed at least one of these seats
      // Rollback: Release any seats we might have just grabbed in this partial success
      // Note: In a real distributed system, we'd use a transaction. With Prisma's updateMany, 
      // if count doesn't match, it means some didn't meet the WHERE clause.
      // But updateMany DOES update the ones that matched! So we must revert them.
      await prisma.showSeat.updateMany({
        where: {
          id: { in: seatIds },
          heldById: userId,
          status: 'HELD'
        },
        data: {
          status: 'AVAILABLE',
          heldById: null,
          holdExpiresAt: null
        }
      });

      return res.status(409).json({ error: 'One or more seats are no longer available. Please select again.' });
    }

    res.json({ message: 'Seats held successfully', expiresAt: holdExpiresAt });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Release seats explicitly
router.post('/:id/seats/release', authenticate, async (req: AuthRequest, res) => {
  try {
    const showId = req.params.id;
    const { seatIds } = req.body;
    const userId = req.user!.userId;

    await prisma.showSeat.updateMany({
      where: {
        id: { in: seatIds },
        showId: showId,
        heldById: userId,
        status: 'HELD'
      },
      data: {
        status: 'AVAILABLE',
        heldById: null,
        holdExpiresAt: null
      }
    });

    res.json({ message: 'Seats released' });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

export default router;
