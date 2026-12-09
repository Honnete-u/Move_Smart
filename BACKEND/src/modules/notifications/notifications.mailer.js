'use strict';

const nodemailer = require('nodemailer');
const logger = require('../../utils/logger');

/**
 * Lazily create the transporter so the app starts even if SMTP is not configured.
 * We only create it when the first email is about to be sent.
 */
let _transporter = null;

function getTransporter() {
  if (_transporter) return _transporter;

  if (!process.env.SMTP_HOST) {
    throw new Error('SMTP not configured — set SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS in .env');
  }

  _transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT) || 587,
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  return _transporter;
}

const FROM = () => `"${process.env.MAIL_FROM_NAME || 'MoveSmart'}" <${process.env.MAIL_FROM_ADDRESS || 'noreply@movesmart.com'}>`;

async function sendMail({ to, subject, html, text }) {
  const transporter = getTransporter();
  const info = await transporter.sendMail({ from: FROM(), to, subject, html, text });
  logger.info('Email sent', { messageId: info.messageId, to });
  return info;
}

// ── Email templates ──────────────────────────────────────

async function sendPasswordResetEmail({ to, fullName, token }) {
  const resetUrl = `${process.env.FRONTEND_URL || 'http://localhost:5173'}/reset-password?token=${token}`;
  await sendMail({
    to,
    subject: 'MoveSmart — Reset Your Password',
    html: `
      <div style="font-family:sans-serif;max-width:600px;margin:auto">
        <h2 style="color:#1a56db">Password Reset Request</h2>
        <p>Hello <strong>${fullName}</strong>,</p>
        <p>We received a request to reset your MoveSmart account password.</p>
        <p>Click the button below to set a new password. This link expires in <strong>1 hour</strong>.</p>
        <p style="margin:32px 0">
          <a href="${resetUrl}"
             style="background:#1a56db;color:#fff;padding:12px 24px;border-radius:6px;text-decoration:none;font-weight:bold">
            Reset Password
          </a>
        </p>
        <p>Or copy this link into your browser:</p>
        <p style="color:#666;word-break:break-all">${resetUrl}</p>
        <hr style="border:none;border-top:1px solid #eee;margin:32px 0"/>
        <p style="color:#999;font-size:12px">
          If you did not request a password reset, ignore this email — your password will not change.
        </p>
      </div>
    `,
    text: `Hello ${fullName},\n\nReset your MoveSmart password here:\n${resetUrl}\n\nThis link expires in 1 hour.\n\nIf you did not request this, ignore this email.`,
  });
}

async function sendParcelRegisteredEmail({ to, recipientName, trackingRef, pickupArea, destinationArea }) {
  await sendMail({
    to,
    subject: `MoveSmart — Parcel ${trackingRef} Registered`,
    html: `
      <div style="font-family:sans-serif;max-width:600px;margin:auto">
        <h2 style="color:#1a56db">Parcel Registered</h2>
        <p>Hello <strong>${recipientName}</strong>,</p>
        <p>A parcel addressed to you has been registered on MoveSmart.</p>
        <table style="width:100%;border-collapse:collapse;margin:16px 0">
          <tr><td style="padding:8px;border:1px solid #eee;font-weight:bold">Tracking Reference</td>
              <td style="padding:8px;border:1px solid #eee">${trackingRef}</td></tr>
          <tr><td style="padding:8px;border:1px solid #eee;font-weight:bold">From</td>
              <td style="padding:8px;border:1px solid #eee">${pickupArea}</td></tr>
          <tr><td style="padding:8px;border:1px solid #eee;font-weight:bold">To</td>
              <td style="padding:8px;border:1px solid #eee">${destinationArea}</td></tr>
        </table>
        <p>Use your tracking reference to follow your parcel's journey.</p>
      </div>
    `,
    text: `Hello ${recipientName},\n\nA parcel for you has been registered.\nTracking: ${trackingRef}\nFrom: ${pickupArea} → To: ${destinationArea}`,
  });
}

async function sendStatusUpdateEmail({ to, recipientName, trackingRef, newStatus, remarks }) {
  const statusLabels = {
    pending_pickup: 'Ready for Pickup',
    in_transit: 'In Transit',
    out_for_delivery: 'Out for Delivery',
    delivered: 'Delivered ✓',
    exception: 'Delivery Exception',
    cancelled: 'Cancelled',
  };

  const label = statusLabels[newStatus] || newStatus;

  await sendMail({
    to,
    subject: `MoveSmart — Parcel ${trackingRef}: ${label}`,
    html: `
      <div style="font-family:sans-serif;max-width:600px;margin:auto">
        <h2 style="color:#1a56db">Parcel Status Update</h2>
        <p>Hello <strong>${recipientName}</strong>,</p>
        <p>Your parcel <strong>${trackingRef}</strong> status has been updated to:</p>
        <p style="font-size:20px;font-weight:bold;color:#1a56db">${label}</p>
        ${remarks ? `<p><em>${remarks}</em></p>` : ''}
      </div>
    `,
    text: `Hello ${recipientName},\n\nParcel ${trackingRef} status: ${label}\n${remarks || ''}`,
  });
}

module.exports = {
  sendMail,
  sendPasswordResetEmail,
  sendParcelRegisteredEmail,
  sendStatusUpdateEmail,
};
