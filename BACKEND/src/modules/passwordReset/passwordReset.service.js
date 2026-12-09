'use strict';

const crypto = require('crypto');
const bcrypt = require('bcryptjs');
const pool = require('../../config/db');
const logger = require('../../utils/logger');
const { writeAuditLog } = require('../../utils/auditLog');

/**
 * Generate a secure random token and return both the plain token (sent to user)
 * and its SHA-256 hash (stored in DB — we never store the plain token).
 */
function generateToken() {
  const plain = crypto.randomBytes(32).toString('hex');
  const hash  = crypto.createHash('sha256').update(plain).digest('hex');
  return { plain, hash };
}

/**
 * Initiate password reset.
 * Returns the plain token so the caller (controller/email service) can send it.
 * Always responds generically — never reveals whether the email exists.
 */
async function requestReset(email) {
  const [rows] = await pool.execute(
    'SELECT user_id, full_name FROM user WHERE email = ? AND is_active = TRUE',
    [email]
  );

  if (!rows[0]) {
    // Silently succeed — do not leak whether email exists
    return null;
  }

  const user = rows[0];
  const { plain, hash } = generateToken();
  const expiresAt = new Date(Date.now() + 60 * 60 * 1000); // 1 hour

  // Invalidate any existing tokens for this user
  await pool.execute(
    'DELETE FROM password_reset_token WHERE user_id = ?',
    [user.user_id]
  );

  await pool.execute(
    'INSERT INTO password_reset_token (user_id, token_hash, expires_at) VALUES (?, ?, ?)',
    [user.user_id, hash, expiresAt]
  );

  logger.info('Password reset token generated', { userId: user.user_id });

  return { userId: user.user_id, fullName: user.full_name, email, plainToken: plain };
}

/**
 * Complete the reset using the plain token submitted by the user.
 */
async function resetPassword(plainToken, newPassword, ipAddress) {
  const hash = crypto.createHash('sha256').update(plainToken).digest('hex');

  const [rows] = await pool.execute(
    `SELECT prt.token_id, prt.user_id, prt.expires_at, prt.used_at
     FROM password_reset_token prt
     WHERE prt.token_hash = ?`,
    [hash]
  );

  if (!rows[0]) {
    throw Object.assign(new Error('Invalid or expired reset token'), { status: 400 });
  }

  const record = rows[0];

  if (record.used_at) {
    throw Object.assign(new Error('This reset token has already been used'), { status: 400 });
  }

  if (new Date(record.expires_at) < new Date()) {
    throw Object.assign(new Error('Reset token has expired — please request a new one'), { status: 400 });
  }

  const passwordHash = await bcrypt.hash(newPassword, 12);

  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();

    await conn.execute(
      'UPDATE user SET password_hash = ? WHERE user_id = ?',
      [passwordHash, record.user_id]
    );

    await conn.execute(
      'UPDATE password_reset_token SET used_at = NOW() WHERE token_id = ?',
      [record.token_id]
    );

    await conn.commit();

    await writeAuditLog({
      userId: record.user_id,
      action: 'PASSWORD_RESET',
      entityType: 'user',
      entityId: record.user_id,
      ipAddress,
    });

    logger.info('Password reset completed', { userId: record.user_id });
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
  }
}

module.exports = { requestReset, resetPassword };
