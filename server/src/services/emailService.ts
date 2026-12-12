import nodemailer from 'nodemailer';
import QRCode from 'qrcode';

let transporter: nodemailer.Transporter | null = null;

// Initialize Ethereal email (free testing service)
async function initEmail() {
  if (transporter) return;
  try {
    const testAccount = await nodemailer.createTestAccount();
    transporter = nodemailer.createTransport({
      host: testAccount.smtp.host,
      port: testAccount.smtp.port,
      secure: testAccount.smtp.secure,
      auth: {
        user: testAccount.user,
        pass: testAccount.pass,
      },
    });
    console.log('Ethereal Email configured. View emails at https://ethereal.email');
  } catch (error) {
    console.error('Failed to configure Ethereal email:', error);
  }
}

export async function sendBookingConfirmation(email: string, bookingDetails: any) {
  await initEmail();
  if (!transporter) return;

  try {
    // Generate QR Code with URL to the frontend ticket verification screen
    const qrData = `http://172.25.209.13:3000/ticket/${bookingDetails.bookingCode}`;
    const qrCodeDataUrl = await QRCode.toDataURL(qrData);

    const info = await transporter.sendMail({
      from: '"CatchYourShow" <noreply@catchyourshow.com>',
      to: email,
      subject: `Booking Confirmation - ${bookingDetails.bookingCode}`,
      html: `
        <h1>Your Tickets are Confirmed!</h1>
        <p>Booking Reference: <strong>${bookingDetails.bookingCode}</strong></p>
        <p>Total Amount: ₹${bookingDetails.totalAmount}</p>
        <p>Please present the QR code below at the venue:</p>
        <img src="${qrCodeDataUrl}" alt="QR Code" />
      `,
    });

    console.log('Booking email sent! Preview URL: %s', nodemailer.getTestMessageUrl(info));
    return qrCodeDataUrl; // Return so we can save it in DB if needed
  } catch (error) {
    console.error('Error sending booking email:', error);
  }
}

export async function sendWaitlistOffer(email: string, eventDetails: any, offerExpiresAt: Date) {
  await initEmail();
  if (!transporter) return;

  try {
    const info = await transporter.sendMail({
      from: '"CatchYourShow" <noreply@catchyourshow.com>',
      to: email,
      subject: `Tickets Available for ${eventDetails.title}!`,
      html: `
        <h1>Good News!</h1>
        <p>Tickets have become available for your waitlisted event: <strong>${eventDetails.title}</strong></p>
        <p>You have until <strong>${offerExpiresAt.toLocaleString()}</strong> to claim these tickets.</p>
        <p>Please log in to your CatchYourShow app to complete the purchase.</p>
      `,
    });

    console.log('Waitlist offer email sent! Preview URL: %s', nodemailer.getTestMessageUrl(info));
  } catch (error) {
    console.error('Error sending waitlist email:', error);
  }
}
