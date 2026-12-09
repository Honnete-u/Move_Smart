'use strict';

const router = require('express').Router();
const ctrl = require('./assignments.controller');
const { authenticate } = require('../../middlewares/auth');
const { authorize } = require('../../middlewares/rbac');
const { validate } = require('../../middlewares/validate');
const { createAssignmentSchema, updateAssignmentSchema } = require('./assignments.validation');

router.use(authenticate);

// Driver: view their own assignments & acknowledge
router.get('/my',                authorize('Driver'), ctrl.getMyAssignments);
router.patch('/:id/acknowledge', authorize('Driver'), ctrl.acknowledge);

// Admin & Dispatcher
router.get('/',      authorize('Admin', 'Dispatcher'), ctrl.getAll);
router.get('/:id',   authorize('Admin', 'Dispatcher', 'Driver'), ctrl.getOne);
router.post('/',     authorize('Admin', 'Dispatcher'), validate(createAssignmentSchema), ctrl.create);
router.put('/:id',   authorize('Admin', 'Dispatcher'), validate(updateAssignmentSchema), ctrl.update);

module.exports = router;
