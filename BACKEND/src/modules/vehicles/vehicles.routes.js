'use strict';

const router = require('express').Router();
const ctrl = require('./vehicles.controller');
const { authenticate } = require('../../middlewares/auth');
const { authorize } = require('../../middlewares/rbac');
const { validate } = require('../../middlewares/validate');
const { createVehicleSchema, updateVehicleSchema } = require('./vehicles.validation');

router.use(authenticate);

router.get('/',      authorize('Admin', 'Dispatcher'), ctrl.getAll);
router.get('/:id',   authorize('Admin', 'Dispatcher'), ctrl.getOne);
router.post('/',     authorize('Admin'), validate(createVehicleSchema), ctrl.create);
router.put('/:id',   authorize('Admin'), validate(updateVehicleSchema), ctrl.update);
router.delete('/:id',authorize('Admin'), ctrl.remove);

module.exports = router;
