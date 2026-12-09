'use strict';

const service = require('./notifications.service');

async function getMyNotifications(req, res, next) {
  try {
    const { page, limit, unread } = req.query;
    const result = await service.getUserNotifications(req.user.userId, {
      page: parseInt(page) || 1,
      limit: parseInt(limit) || 20,
      unreadOnly: unread === 'true',
    });
    res.json({ success: true, ...result });
  } catch (err) { next(err); }
}

async function markRead(req, res, next) {
  try {
    await service.markAsRead(req.params.id, req.user.userId);
    res.json({ success: true, message: 'Notification marked as read' });
  } catch (err) { next(err); }
}

async function markAllRead(req, res, next) {
  try {
    await service.markAllAsRead(req.user.userId);
    res.json({ success: true, message: 'All notifications marked as read' });
  } catch (err) { next(err); }
}

async function remove(req, res, next) {
  try {
    await service.deleteNotification(req.params.id, req.user.userId);
    res.json({ success: true, message: 'Notification deleted' });
  } catch (err) { next(err); }
}

module.exports = { getMyNotifications, markRead, markAllRead, remove };
