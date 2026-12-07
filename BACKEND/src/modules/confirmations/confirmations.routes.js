'use strict';

const router = require('express').Router();
const ctrl = require('./confirmations.controller');
const { authenticate } = require('../../middlewares/auth');
const { authorize } = require('../../middlewares/rbac');
const { validate } = require('../../middlewares/validate');
const { createConfirmationSchema } = require('./confirmations.validation');

router.use(authenticate);

router.get('/',                        authorize('Admin', 'Dispatcher'), ctrl.getAll);
router.get('/:id',                     authorize('Admin', 'Dispatcher'), ctrl.getOne);
router.get('/parcel/:parcelId',        authorize('Admin', 'Dispatcher', 'Driver'), ctrl.getByParcel);
router.post('/',                       authorize('Driver'), validate(createConfirmationSchema), ctrl.create);

module.exports = router;
