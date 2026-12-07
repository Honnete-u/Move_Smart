'use strict';

const router = require('express').Router();
const ctrl = require('./exceptionReasons.controller');
const { authenticate } = require('../../middlewares/auth');
const { authorize } = require('../../middlewares/rbac');
const { validate } = require('../../middlewares/validate');
const { createSchema, updateSchema } = require('./exceptionReasons.validation');

router.use(authenticate);

router.get('/',      authorize('Admin', 'Dispatcher', 'Driver'), ctrl.getAll);
router.get('/:id',   authorize('Admin', 'Dispatcher', 'Driver'), ctrl.getOne);
router.post('/',     authorize('Admin'), validate(createSchema), ctrl.create);
router.put('/:id',   authorize('Admin'), validate(updateSchema), ctrl.update);
router.delete('/:id',authorize('Admin'), ctrl.remove);

module.exports = router;
