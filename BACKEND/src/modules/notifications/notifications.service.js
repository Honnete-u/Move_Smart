'use strict';

const pool = require('../../config/db');
const logger = require('../../utils/logger');

/**
 * Create an in-app notification for a user.
 * Never throws — notification failure must not break business logic.
 */
async function createNotification({ userId, title, body, type = 'info', entityType = null, entityId = null }) {
  try {
    await pool.execute(
      `INSERT INTO notification (user_id, title, body, type, entity_type, entity_id)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [userId, title, body, type, entityType, entityId || null]
    );
  } catch (err) {
    logger.error('Failed to create notification', { error: err.message, userId });
  }
}

/**
 * Get all notifications for a user with pagination.
 */
async function getUserNotifications(userId, { page = 1, limit = 20, unreadOnly = false }) {
  const offset = (page - 1) * limit;
  const condition = unreadOnly ? 'AND is_read = FALSE' : '';

  const [[{ total }]] = await pool.execute(
    `SELECT COUNT(*) AS total FROM notification WHERE user_id = ? ${condition}`,
    [userId]
  );

  const [rows] = await pool.execute(
    `SELECT notification_id, title, body, type, entity_type, entity_id,
            is_read, read_at, created_at
     FROM notification
     WHERE user_id = ? ${condition}
     ORDER BY created_at DESC
     LIMIT ? OFFSET ?`,
    [userId, limit, offset]
  );

  const [[{ unread_count }]] = await pool.execute(
    'SELECT COUNT(*) AS unread_count FROM notification WHERE user_id = ? AND is_read = FALSE',
    [userId]
  );

  return { data: rows, total, page, limit, totalPages: Math.ceil(total / limit), unread_count };
}

/**
 * Mark one notification as read.
 */
async function markAsRead(notificationId, userId) {
  const [result] = await pool.execute(
    'UPDATE notification SET is_read = TRUE, read_at = NOW() WHERE notification_id = ? AND user_id = ?',
    [notificationId, userId]
  );
  if (result.affectedRows === 0) {
    throw Object.assign(new Error('Notification not found'), { status: 404 });
  }
}

/**
 * Mark ALL notifications as read for a user.
 */
async function markAllAsRead(userId) {
  await pool.execute(
    'UPDATE notification SET is_read = TRUE, read_at = NOW() WHERE user_id = ? AND is_read = FALSE',
    [userId]
  );
}

/**
 * Delete a notification.
 */
async function deleteNotification(notificationId, userId) {
  const [result] = await pool.execute(
    'DELETE FROM notification WHERE notification_id = ? AND user_id = ?',
    [notificationId, userId]
  );
  if (result.affectedRows === 0) {
    throw Object.assign(new Error('Notification not found'), { status: 404 });
  }
}

/**
 * Broadcast a notification to all users of a specific role.
 */
async function broadcastToRole(roleName, { title, body, type = 'info' }) {
  const [users] = await pool.execute(
    `SELECT u.user_id FROM user u JOIN role r ON r.role_id = u.role_id
     WHERE r.name = ? AND u.is_active = TRUE`,
    [roleName]
  );

  for (const { user_id } of users) {
    await createNotification({ userId: user_id, title, body, type });
  }

  logger.info(`Notification broadcast to role '${roleName}'`, { count: users.length });
}

module.exports = {
  createNotification,
  getUserNotifications,
  markAsRead,
  markAllAsRead,
  deleteNotification,
  broadcastToRole,
};
