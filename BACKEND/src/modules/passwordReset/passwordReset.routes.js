'use strict';

const router = require('express').Router();
const ctrl   = require('./passwordReset.controller');
const { validate } = require('../../middlewares/validate');
const { forgotSchema, resetSchema } = require('./passwordReset.validation');

// POST /api/v1/auth/forgot-password
router.post('/forgot-password', validate(forgotSchema), ctrl.forgotPassword);

// POST /api/v1/auth/reset-password
router.post('/reset-password', validate(resetSchema), ctrl.resetPassword);

module.exports = router;
