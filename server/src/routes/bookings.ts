import { Router } from 'express';
import { prisma } from '../index';
import { authenticate, AuthRequest } from '../middleware/auth';
import { sendBookingConfirmation } from '../services/emailService';
import { triggerWaitlistAssignment } from '../services/waitlistCron';

const router = Router();

// Create a booking
router.post('/', authenticate, async (req: AuthRequest, res) => {
  try {
    const { showId, seatIds, subtotal, platformFee, taxAmount, totalAmount } = req.body;
    const userId = req.user!.userId;

    // Verify seats are actually held by THIS user and hold hasn't expired
    const now = new Date();
    const heldSeats = await prisma.showSeat.findMany({
      where: {
        id: { in: seatIds },
        showId: showId,
        heldById: userId,
        status: 'HELD',
        holdExpiresAt: { gt: now }
      }
    });

    if (heldSeats.length !== seatIds.length) {
      return res.status(400).json({ error: 'Hold expired or invalid seats. Please try again.' });
    }

    // Generate unique booking code
    const bookingCode = 'BK-' + Math.random().toString(36).substring(2, 10).toUpperCase();

    // Use a transaction for booking
    const transaction = await prisma.$transaction(async (tx) => {
      // 1. Create Booking
      const booking = await tx.booking.create({
        data: {
          bookingCode,
          userId,
          showId,
          subtotal,
          platformFee,
          taxAmount,
          totalAmount,
        }
      });

      // 2. Link seats to booking and mark as BOOKED
      for (const seat of heldSeats) {
        await tx.bookingSeat.create({
          data: {
            bookingId: booking.id,
            showSeatId: seat.id
          }
        });
        await tx.showSeat.update({
          where: { id: seat.id },
          data: {
            status: 'BOOKED',
            heldById: null,
            holdExpiresAt: null
          }
        });
      }

      return booking;
    });

    // Send email with QR code (async)
    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (user) {
      const qrCodeUrl = await sendBookingConfirmation(user.email, transaction);
      if (qrCodeUrl) {
        await prisma.booking.update({
          where: { id: transaction.id },
          data: { qrCodeUrl }
        });
        transaction.qrCodeUrl = qrCodeUrl;
      }
    }

    res.status(201).json(transaction);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error during booking' });
  }
});

// Cancel a booking
router.post('/:id/cancel', authenticate, async (req: AuthRequest, res) => {
  try {
    const bookingId = req.params.id;
    const userId = req.user!.userId;

    const booking = await prisma.booking.findFirst({
      where: { id: bookingId, userId },
      include: { seats: { include: { showSeat: true } }, show: true }
    });

    if (!booking || booking.status === 'CANCELLED') {
      return res.status(404).json({ error: 'Booking not found or already cancelled' });
    }

    // Mark booking as cancelled and release seats
    await prisma.$transaction(async (tx) => {
      await tx.booking.update({
        where: { id: bookingId },
        data: { status: 'CANCELLED' }
      });

      for (const bSeat of booking.seats) {
        await tx.showSeat.update({
          where: { id: bSeat.showSeat.id },
          data: { status: 'AVAILABLE' }
        });
      }
    });

    // Trigger waitlist check asynchronously
    const releasedCategories = Array.from(new Set(booking.seats.map(s => s.showSeat.category)));
    for (const category of releasedCategories) {
      triggerWaitlistAssignment(booking.showId, category);
    }

    res.json({ message: 'Booking cancelled successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Get user bookings
router.get('/', authenticate, async (req: AuthRequest, res) => {
  try {
    const userId = req.user!.userId;
    const bookings = await prisma.booking.findMany({
      where: { userId },
      include: {
        show: {
          include: {
            event: true,
            venue: true
          }
        },
        seats: {
          include: {
            showSeat: true
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Verify a ticket by bookingCode (Publicly accessible for QR code scanning)
router.get('/verify/:bookingCode', async (req, res) => {
  try {
    const { bookingCode } = req.params;
    const booking = await prisma.booking.findUnique({
      where: { bookingCode },
      include: {
        show: {
          include: {
            event: true,
            venue: true
          }
        },
        seats: {
          include: {
            showSeat: true
          }
        },
        user: {
          select: { name: true, email: true }
        }
      }
    });

    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' });
    }

    res.json(booking);
  } catch (error) {
    console.error('Error verifying booking:', error);
    res.status(500).json({ error: 'Server error verifying booking' });
  }
});

export default router;
