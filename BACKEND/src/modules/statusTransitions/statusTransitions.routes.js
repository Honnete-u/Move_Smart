'use strict';

const router = require('express').Router();
const ctrl = require('./statusTransitions.controller');
const { authenticate } = require('../../middlewares/auth');
const { authorize } = require('../../middlewares/rbac');
const { validate } = require('../../middlewares/validate');
const { createSchema, updateSchema } = require('./statusTransitions.validation');

router.use(authenticate);

// All roles can read transitions (needed to know what actions are possible)
router.get('/',      authorize('Admin', 'Dispatcher', 'Driver'), ctrl.getAll);
router.get('/:id',   authorize('Admin'), ctrl.getOne);
router.post('/',     authorize('Admin'), validate(createSchema), ctrl.create);
router.put('/:id',   authorize('Admin'), validate(updateSchema), ctrl.update);
router.delete('/:id',authorize('Admin'), ctrl.remove);

module.exports = router;
