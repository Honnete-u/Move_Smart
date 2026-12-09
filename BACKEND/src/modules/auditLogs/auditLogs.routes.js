'use strict';

const router = require('express').Router();
const ctrl = require('./auditLogs.controller');
const { authenticate } = require('../../middlewares/auth');
const { authorize } = require('../../middlewares/rbac');

router.use(authenticate);

// Audit logs are read-only and Admin-only
router.get('/',    authorize('Admin'), ctrl.getAll);
router.get('/:id', authorize('Admin'), ctrl.getOne);

module.exports = router;
