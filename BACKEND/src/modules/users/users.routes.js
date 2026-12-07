'use strict';

const router = require('express').Router();
const ctrl = require('./users.controller');
const { authenticate } = require('../../middlewares/auth');
const { authorize } = require('../../middlewares/rbac');
const { validate } = require('../../middlewares/validate');
const { createUserSchema, updateUserSchema } = require('./users.validation');

router.use(authenticate);

// Admin: full access | Dispatcher: read own users
router.get('/',      authorize('Admin'), ctrl.getAll);
router.get('/:id',   authorize('Admin', 'Dispatcher'), ctrl.getOne);
router.post('/',     authorize('Admin'), validate(createUserSchema), ctrl.create);
router.put('/:id',   authorize('Admin'), validate(updateUserSchema), ctrl.update);
router.patch('/:id/deactivate', authorize('Admin'), ctrl.deactivate);

module.exports = router;
