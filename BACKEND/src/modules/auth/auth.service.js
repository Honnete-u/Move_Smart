'use strict';

const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../../config/db');
const { writeAuditLog } = require('../../utils/auditLog');

function signAccess(payload) {
  return jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '15m',
  });
}

function signRefresh(payload) {
  return jwt.sign(payload, process.env.JWT_REFRESH_SECRET, {
    expiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d',
  });
}

async function login({ email, password, ipAddress }) {
  // Fetch user + role name in one query
  const [rows] = await pool.execute(
    `SELECT u.user_id, u.full_name, u.email, u.password_hash,
            u.account_status, u.is_active,
            r.role_id, r.name AS role_name
     FROM user u
     JOIN role r ON r.role_id = u.role_id
     WHERE u.email = ?`,
    [email]
  );

  const user = rows[0];
  if (!user) throw Object.assign(new Error('Invalid credentials'), { status: 401 });
  if (!user.is_active || user.account_status !== 'active') {
    throw Object.assign(new Error('Account is inactive or suspended'), { status: 403 });
  }

  const match = await bcrypt.compare(password, user.password_hash);
  if (!match) throw Object.assign(new Error('Invalid credentials'), { status: 401 });

  // Update last_login_at
  await pool.execute('UPDATE user SET last_login_at = NOW() WHERE user_id = ?', [user.user_id]);

  const tokenPayload = {
    userId: user.user_id,
    roleId: user.role_id,
    roleName: user.role_name,
    email: user.email,
  };

  await writeAuditLog({
    userId: user.user_id,
    action: 'LOGIN',
    entityType: 'user',
    entityId: user.user_id,
    ipAddress,
  });

  return {
    accessToken: signAccess(tokenPayload),
    refreshToken: signRefresh(tokenPayload),
    user: {
      userId: user.user_id,
      fullName: user.full_name,
      email: user.email,
      roleName: user.role_name,
    },
  };
}

async function refreshTokens({ refreshToken }) {
  let decoded;
  try {
    decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
  } catch {
    throw Object.assign(new Error('Invalid or expired refresh token'), { status: 401 });
  }

  // Confirm user still active
  const [rows] = await pool.execute(
    `SELECT u.user_id, u.account_status, u.is_active, r.role_id, r.name AS role_name, u.email
     FROM user u JOIN role r ON r.role_id = u.role_id
     WHERE u.user_id = ?`,
    [decoded.userId]
  );

  const user = rows[0];
  if (!user || !user.is_active || user.account_status !== 'active') {
    throw Object.assign(new Error('Account is inactive'), { status: 403 });
  }

  const payload = { userId: user.user_id, roleId: user.role_id, roleName: user.role_name, email: user.email };

  return {
    accessToken: signAccess(payload),
    refreshToken: signRefresh(payload),
  };
}

async function changePassword({ userId, currentPassword, newPassword, ipAddress }) {
  const [rows] = await pool.execute('SELECT password_hash FROM user WHERE user_id = ?', [userId]);
  const user = rows[0];
  if (!user) throw Object.assign(new Error('User not found'), { status: 404 });

  const match = await bcrypt.compare(currentPassword, user.password_hash);
  if (!match) throw Object.assign(new Error('Current password is incorrect'), { status: 400 });

  const hash = await bcrypt.hash(newPassword, 12);
  await pool.execute('UPDATE user SET password_hash = ? WHERE user_id = ?', [hash, userId]);

  await writeAuditLog({
    userId,
    action: 'CHANGE_PASSWORD',
    entityType: 'user',
    entityId: userId,
    ipAddress,
  });
}

module.exports = { login, refreshTokens, changePassword };
