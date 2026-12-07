'use strict';

const bcrypt = require('bcryptjs');
const pool = require('../../config/db');
const { writeAuditLog } = require('../../utils/auditLog');

const SAFE_COLS = `u.user_id, u.full_name, u.email, u.phone,
  u.account_status, u.is_active, u.last_login_at,
  u.created_at, u.updated_at,
  r.role_id, r.name AS role_name`;

async function getAllUsers({ page = 1, limit = 20, search = '', role_id = null }) {
  const offset = (page - 1) * limit;
  const conditions = ['1=1'];
  const params = [];

  if (search) {
    conditions.push('(u.full_name LIKE ? OR u.email LIKE ? OR u.phone LIKE ?)');
    const like = `%${search}%`;
    params.push(like, like, like);
  }
  if (role_id) {
    conditions.push('u.role_id = ?');
    params.push(role_id);
  }

  const where = conditions.join(' AND ');

  const [countRows] = await pool.execute(
    `SELECT COUNT(*) AS total FROM user u WHERE ${where}`, params
  );
  const total = countRows[0].total;

  const [rows] = await pool.execute(
    `SELECT ${SAFE_COLS}
     FROM user u
     JOIN role r ON r.role_id = u.role_id
     WHERE ${where}
     ORDER BY u.created_at DESC
     LIMIT ? OFFSET ?`,
    [...params, limit, offset]
  );

  return { data: rows, total, page, limit, totalPages: Math.ceil(total / limit) };
}

async function getUserById(userId) {
  const [rows] = await pool.execute(
    `SELECT ${SAFE_COLS}
     FROM user u
     JOIN role r ON r.role_id = u.role_id
     WHERE u.user_id = ?`,
    [userId]
  );
  if (!rows[0]) throw Object.assign(new Error('User not found'), { status: 404 });
  return rows[0];
}

async function createUser(fields, actorId, ipAddress) {
  const hash = await bcrypt.hash(fields.password, 12);
  const [result] = await pool.execute(
    `INSERT INTO user (role_id, full_name, email, phone, password_hash, account_status, created_by)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [fields.role_id, fields.full_name, fields.email, fields.phone || null,
     hash, fields.account_status || 'active', actorId]
  );
  const user = await getUserById(result.insertId);
  await writeAuditLog({ userId: actorId, action: 'CREATE', entityType: 'user', entityId: result.insertId, newValue: user, ipAddress });
  return user;
}

async function updateUser(userId, fields, actorId, ipAddress) {
  const old = await getUserById(userId);
  const updates = [];
  const values = [];

  if (fields.full_name !== undefined)      { updates.push('full_name = ?');      values.push(fields.full_name); }
  if (fields.phone !== undefined)          { updates.push('phone = ?');           values.push(fields.phone); }
  if (fields.account_status !== undefined) { updates.push('account_status = ?'); values.push(fields.account_status); }
  if (fields.role_id !== undefined)        { updates.push('role_id = ?');         values.push(fields.role_id); }
  if (fields.is_active !== undefined)      { updates.push('is_active = ?');       values.push(fields.is_active); }

  values.push(userId);
  await pool.execute(`UPDATE user SET ${updates.join(', ')} WHERE user_id = ?`, values);

  const updated = await getUserById(userId);
  await writeAuditLog({ userId: actorId, action: 'UPDATE', entityType: 'user', entityId: userId, oldValue: old, newValue: updated, ipAddress });
  return updated;
}

async function deactivateUser(userId, actorId, ipAddress) {
  const old = await getUserById(userId);
  if (userId === actorId) throw Object.assign(new Error('You cannot deactivate your own account'), { status: 400 });
  await pool.execute('UPDATE user SET is_active = FALSE, account_status = ? WHERE user_id = ?', ['inactive', userId]);
  const updated = await getUserById(userId);
  await writeAuditLog({ userId: actorId, action: 'DEACTIVATE', entityType: 'user', entityId: userId, oldValue: old, newValue: updated, ipAddress });
  return updated;
}

module.exports = { getAllUsers, getUserById, createUser, updateUser, deactivateUser };
