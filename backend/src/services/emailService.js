import nodemailer from 'nodemailer';
import { query } from '../config/db.js';

function createTransporter() {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === 'true',
    auth: process.env.SMTP_USER ? {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    } : undefined
  });
}

export async function sendEmail({ to, subject, text, html }) {
  try {
    if (!process.env.SMTP_HOST) throw new Error('SMTP is not configured');
    const transporter = createTransporter();
    await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to,
      subject,
      text,
      html
    });
    await query('INSERT INTO email_logs (recipient, subject, status) VALUES (:to, :subject, "Sent")', { to, subject });
    return { sent: true };
  } catch (error) {
    await query(
      'INSERT INTO email_logs (recipient, subject, status, error_message) VALUES (:to, :subject, "Failed", :message)',
      { to, subject, message: error.message }
    );
    return { sent: false, error: error.message };
  }
}
