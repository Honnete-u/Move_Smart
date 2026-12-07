'use strict';

const router = require('express').Router();
const ctrl = require('./notifications.controller');
const { authenticate } = require('../../middlewares/auth');

router.use(authenticate);

// All authenticated roles manage their own notifications
router.get('/',                      ctrl.getMyNotifications);
router.patch('/:id/read',            ctrl.markRead);
router.patch('/read-all',            ctrl.markAllRead);
router.delete('/:id',                ctrl.remove);

module.exports = router;
