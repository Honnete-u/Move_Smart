'use strict';

const router = require('express').Router();
const ctrl = require('./parcels.controller');
const { authenticate } = require('../../middlewares/auth');
const { authorize } = require('../../middlewares/rbac');
const { validate } = require('../../middlewares/validate');
const { createParcelSchema, updateParcelSchema, updateStatusSchema } = require('./parcels.validation');

// Tracking only exposes shipment status and route areas, so it is public.
router.get('/track/:trackingRef', ctrl.getByTracking);

router.use(authenticate);

router.get('/',      authorize('Admin', 'Dispatcher'), ctrl.getAll);
router.get('/:id',   authorize('Admin', 'Dispatcher', 'Driver'), ctrl.getOne);
router.post('/',     authorize('Admin', 'Dispatcher'), validate(createParcelSchema), ctrl.create);
router.put('/:id',   authorize('Admin', 'Dispatcher'), validate(updateParcelSchema), ctrl.update);

// Status change — all roles can trigger allowed transitions
router.patch('/:id/status', authorize('Admin', 'Dispatcher', 'Driver'), validate(updateStatusSchema), ctrl.updateStatus);

module.exports = router;
