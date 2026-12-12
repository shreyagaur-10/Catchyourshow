import { Router } from 'express';
import { prisma } from '../index';

const router = Router();

// Get all events with optional type filtering
router.get('/', async (req, res) => {
  try {
    const { type } = req.query;
    const filter = type ? { type: String(type).toUpperCase() } : {};

    const events = await prisma.event.findMany({
      where: filter,
      include: {
        shows: {
          include: {
            venue: true
          }
        }
      }
    });
    res.json(events);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Get a single event by ID
router.get('/:id', async (req, res) => {
  try {
    const event = await prisma.event.findUnique({
      where: { id: req.params.id },
      include: {
        shows: {
          include: {
            venue: true
          }
        }
      }
    });

    if (!event) {
      return res.status(404).json({ error: 'Event not found' });
    }

    res.json(event);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

export default router;
