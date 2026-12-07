'use strict';

const router = require('express').Router();
const controller = require('./auth.controller');
const { validate } = require('../../middlewares/validate');
const { authenticate } = require('../../middlewares/auth');
const { loginSchema, refreshSchema, changePasswordSchema } = require('./auth.validation');

// POST /api/v1/auth/login
router.post('/login', validate(loginSchema), controller.login);

// POST /api/v1/auth/refresh
router.post('/refresh', validate(refreshSchema), controller.refresh);

// POST /api/v1/auth/change-password  [protected]
router.post('/change-password', authenticate, validate(changePasswordSchema), controller.changePassword);

// GET  /api/v1/auth/me  [protected]
router.get('/me', authenticate, controller.me);

module.exports = router;
