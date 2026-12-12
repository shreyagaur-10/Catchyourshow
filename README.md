<div align="center">
  <img src="./public/logo.png" alt="Catch Your Show" width="600" />
  
  <br/>
  
  **Catch it before it's gone.** A next-generation, high-concurrency ticket booking platform.
  
  <br/>

  ![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
  ![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
  ![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)
  ![Express.js](https://img.shields.io/badge/Express.js-404D59?style=for-the-badge)
  ![Prisma](https://img.shields.io/badge/Prisma-3982CE?style=for-the-badge&logo=Prisma&logoColor=white)
  ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
</div>

## 🚀 Overview

**Catch Your Show** is a robust, full-stack ticketing platform engineered to solve the hardest problems in event booking: high-concurrency seat selection, automated waitlist reallocation, and seamless digital ticketing. 

Designed for movies, concerts, and exclusive events, it prevents overbooking through atomic database transactions, automatically reallocates cancelled tickets to waitlisted users, and delivers verifiable digital QR tickets directly to the user's mobile device.

---

## ✨ Core Features

- **Real-Time Visual Seat Map**: Interactive seat layout reflecting available, held, and booked statuses instantly.
- **Concurrency & TTL Hold System**: Prevents multiple users from booking the same seat. Seats are locked with a strict Time-to-Live (TTL) and auto-released if the checkout is abandoned.
- **Smart Waitlist & Auto-Assignment**: When a premium event sells out, users can join a waitlist. Cancellations trigger a background cron job that automatically emails the next person in line with a time-limited purchase offer.
- **Mobile QR Ticket Verification**: Confirmed bookings generate a secure QR code. Scanning the QR code with any smartphone instantly routes to a live mobile digital ticket verification screen.
- **Role-Based Portals**: Distinct experiences for Customers (discovery & booking) and Organisers (event creation & revenue tracking).

---

## 🏗️ System Design & Architecture

*(Design Write-Up as per System Requirements)*

### 1. Concurrency Prevention & Seat Hold TTL Mechanism
In high-demand ticketing, race conditions are the biggest threat. If two users click the same seat at the exact same millisecond, the system must definitively award it to only one.

We solve this using **Database-level Atomic Updates** and a **TTL (Time-To-Live) mechanism**:
- When a user selects a seat, the backend attempts to update the seat's status to `HELD` *only if* the current status is strictly `AVAILABLE` or if a previous hold has naturally expired. 
- This is enforced via Prisma's atomic `updateMany` constraints (e.g., `where: { id, status: 'AVAILABLE' }`). If the update count is `0`, another user beat them to it, and the hold is rejected.
- Successful holds are stamped with a `holdExpiresAt` timestamp (current time + 10 minutes).
- **Auto-Release**: We do not rely on fragile client-side timeouts. Every seat query actively checks if `holdExpiresAt < NOW()`. If true, the seat is treated as `AVAILABLE`, effectively auto-releasing abandoned checkouts instantly without needing a heavy background polling worker.

### 2. Waitlist Auto-Assignment & Time-Limited Offers
When a sold-out event experiences a cancellation, the system automatically redistributes the tickets fairly.
- **Trigger**: A cancellation updates the seat status back to `AVAILABLE`. It immediately triggers the asynchronous `triggerWaitlistAssignment` worker.
- **Queue Logic**: The worker finds the oldest waitlist entry for the specific seat category (FIFO queue). 
- **Time-Limited Offer**: It updates the waitlist record to `OFFERED` and sets an `offerExpiresAt` timestamp (e.g., +2 hours). An automated email is dispatched to the user with a secure checkout link.
- **Background Cron**: A Node-cron scheduler runs periodically to sweep for expired offers. If a waitlist offer expires without a purchase, the cron job marks it as `EXPIRED` and triggers the next assignment in the queue, ensuring no seat goes to waste.

### 3. QR Code Verification System
Instead of static images, our QR codes are dynamic gateways.
- At booking, a unique `bookingCode` is generated.
- The QR code encodes a verification URL pointing directly to the frontend app (e.g., `/ticket/:bookingCode`).
- Scanning the code bridges the physical and digital gap, instantly rendering a mobile-optimized `TicketVerificationScreen` that fetches live DB data to prove the ticket's authenticity.

---

## 🗄️ Database Schema

The database is built on **SQLite** managed via **Prisma ORM** for rapid development and relational integrity.

```prisma
model User {
  id        String   @id @default(uuid())
  email     String   @unique
  name      String
  role      String   @default("CUSTOMER") // CUSTOMER, ORGANISER, ADMIN
  bookings  Booking[]
}

model Event {
  id          String   @id @default(uuid())
  title       String
  type        String   // movie, concert, fest
  organiserId String
  shows       Show[]
}

model Show {
  id        String     @id @default(uuid())
  eventId   String
  venueId   String
  date      DateTime
  seats     ShowSeat[]
  waitlist  Waitlist[]
}

model ShowSeat {
  id            String    @id @default(uuid())
  showId        String
  category      String    // STANDARD, PREMIUM
  status        String    @default("AVAILABLE") // AVAILABLE, HELD, BOOKED
  heldById      String?
  holdExpiresAt DateTime?
}

model Booking {
  id          String        @id @default(uuid())
  bookingCode String        @unique
  userId      String
  totalAmount Float
  qrCodeUrl   String?
  seats       BookingSeat[]
}

model Waitlist {
  id             String    @id @default(uuid())
  showId         String
  userId         String
  category       String
  status         String    @default("WAITING") // WAITING, OFFERED, EXPIRED, FULFILLED
  offerExpiresAt DateTime?
}
```

---

## 🔌 API Documentation

| Endpoint | Method | Auth | Description |
|----------|--------|------|-------------|
| `/api/auth/login` | POST | Public | Authenticates a user and returns a JWT |
| `/api/events` | GET | Public | Retrieves all available movies and events |
| `/api/shows/:showId/seats` | GET | Public | Returns the live seat map and current TTL statuses |
| `/api/shows/:showId/seats/hold`| POST | JWT | Attempts an atomic lock on selected seats |
| `/api/bookings` | POST | JWT | Finalizes checkout and generates QR code |
| `/api/bookings/verify/:code` | GET | Public | Validates a ticket scanned via QR code |
| `/api/waitlist/join` | POST | JWT | Adds user to the FIFO waitlist queue |

---

## 🛠️ Setup Guide

### 1. Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### 2. Installation

Clone the repository and install dependencies:
```bash
git clone https://github.com/dhruvtuli/catch-your-show.git
cd catch-your-show

# Install dependencies
npm install
```

### 3. Environment Variables

Create a `.env` file in the root directory and use the following template:

```env
# .env.example
DATABASE_URL="file:./dev.db"
JWT_SECRET="your_super_secret_jwt_key_here"
PORT=3001
```

### 4. Database Setup

Initialize the Prisma SQLite database and run migrations:
```bash
npx prisma generate
npx prisma db push
```

### 5. Running the Application

This project uses `concurrently` to run both the Vite React frontend and the Express backend simultaneously.

```bash
# Start the development server
npm run dev
```

The application will be available at:
- **Frontend**: `http://localhost:3000`
- **Backend API**: `http://localhost:3001`
- **Email Previews**: Check your terminal output for Ethereal email URLs when a booking is made!

---
<div align="center">
  <i>Developed by Shreya Gaur</i>
</div>
