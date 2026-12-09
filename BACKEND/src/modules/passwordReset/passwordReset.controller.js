'use strict';

const service = require('./passwordReset.service');
const { sendPasswordResetEmail } = require('../notifications/notifications.mailer');
const logger = require('../../utils/logger');

async function forgotPassword(req, res, next) {
  try {
    const result = await service.requestReset(req.body.email);

    // Attempt to send the email — but always return 200 regardless
    if (result) {
      try {
        await sendPasswordResetEmail({
          to: result.email,
          fullName: result.fullName,
          token: result.plainToken,
        });
      } catch (mailErr) {
        // Log but do not fail the request — token is still valid
        logger.error('Failed to send password reset email', { error: mailErr.message });
      }
    }

    // Always return the same message — never reveal whether the email exists
    res.json({
      success: true,
      message: 'If that email is registered, a reset link has been sent',
    });
  } catch (err) {
    next(err);
  }
}

async function resetPassword(req, res, next) {
  try {
    await service.resetPassword(req.body.token, req.body.newPassword, req.ip);
    res.json({ success: true, message: 'Password has been reset successfully. Please login with your new password.' });
  } catch (err) {
    next(err);
  }
}

module.exports = { forgotPassword, resetPassword };
