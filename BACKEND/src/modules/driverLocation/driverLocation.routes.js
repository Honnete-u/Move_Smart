'use strict';

const router = require('express').Router();
const ctrl = require('./driverLocation.controller');
const { authenticate } = require('../../middlewares/auth');
const { authorize } = require('../../middlewares/rbac');
const { validate } = require('../../middlewares/validate');
const { updateLocationSchema } = require('./driverLocation.validation');

router.use(authenticate);

// Driver posts their own location
router.post('/me',                   authorize('Driver'), validate(updateLocationSchema), ctrl.updateMyLocation);

// Dispatcher/Admin reads locations
router.get('/active',                authorize('Admin', 'Dispatcher'), ctrl.getAllActive);
router.get('/:driverId/latest',      authorize('Admin', 'Dispatcher'), ctrl.getLatest);
router.get('/:driverId/history',     authorize('Admin', 'Dispatcher'), ctrl.getHistory);

module.exports = router;
