'use strict';

const router = require('express').Router();
const ctrl = require('./roles.controller');
const { authenticate } = require('../../middlewares/auth');
const { authorize } = require('../../middlewares/rbac');
const { validate } = require('../../middlewares/validate');
const { createRoleSchema, updateRoleSchema } = require('./roles.validation');

router.use(authenticate);

router.get('/',     authorize('Admin'), ctrl.getAll);
router.get('/:id',  authorize('Admin'), ctrl.getOne);
router.post('/',    authorize('Admin'), validate(createRoleSchema), ctrl.create);
router.put('/:id',  authorize('Admin'), validate(updateRoleSchema), ctrl.update);
router.delete('/:id', authorize('Admin'), ctrl.remove);

module.exports = router;
