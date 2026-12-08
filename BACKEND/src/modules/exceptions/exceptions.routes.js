'use strict';

const router = require('express').Router();
const ctrl = require('./exceptions.controller');
const { authenticate } = require('../../middlewares/auth');
const { authorize } = require('../../middlewares/rbac');
const { validate } = require('../../middlewares/validate');
const { createExceptionSchema, resolveExceptionSchema, updateExceptionSchema } = require('./exceptions.validation');

router.use(authenticate);

router.get('/',                   authorize('Admin', 'Dispatcher'), ctrl.getAll);
router.get('/:id',                authorize('Admin', 'Dispatcher', 'Driver'), ctrl.getOne);
router.post('/',                  authorize('Driver'), validate(createExceptionSchema), ctrl.create);
router.patch('/:id/resolve',      authorize('Admin', 'Dispatcher'), validate(resolveExceptionSchema), ctrl.resolve);
router.put('/:id',                authorize('Admin', 'Dispatcher'), validate(updateExceptionSchema), ctrl.update);

module.exports = router;
