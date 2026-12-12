import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { PrismaClient } from '@prisma/client';
import authRoutes from './routes/auth';
import eventRoutes from './routes/events';
import showRoutes from './routes/shows';
import bookingRoutes from './routes/bookings';
import waitlistRoutes from './routes/waitlist';
import organiserRoutes from './routes/organiser';
import { setupWaitlistCron } from './services/waitlistCron';

dotenv.config();

export const prisma = new PrismaClient();
const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/shows', showRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/waitlist', waitlistRoutes);
app.use('/api/organiser', organiserRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Serve frontend in production
import path from 'path';
const frontendDistPath = path.join(process.cwd(), 'dist');
app.use(express.static(frontendDistPath));

app.get('*', (req, res) => {
  if (!req.path.startsWith('/api')) {
    res.sendFile(path.join(frontendDistPath, 'index.html'));
  }
});

// Start server
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
  setupWaitlistCron();
});
