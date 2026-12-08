'use strict';

const router = require('express').Router();
const ctrl = require('./drivers.controller');
const { authenticate } = require('../../middlewares/auth');
const { authorize } = require('../../middlewares/rbac');
const { validate } = require('../../middlewares/validate');
const { createDriverSchema, updateDriverSchema } = require('./drivers.validation');

router.use(authenticate);

// Driver can view their own profile
router.get('/me',    authorize('Driver'), ctrl.getMyProfile);

router.get('/',      authorize('Admin', 'Dispatcher'), ctrl.getAll);
router.get('/:id',   authorize('Admin', 'Dispatcher'), ctrl.getOne);
router.post('/',     authorize('Admin'), validate(createDriverSchema), ctrl.create);
router.put('/:id',   authorize('Admin'), validate(updateDriverSchema), ctrl.update);
router.delete('/:id',authorize('Admin'), ctrl.remove);

module.exports = router;
