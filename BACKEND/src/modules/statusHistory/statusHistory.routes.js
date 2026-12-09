'use strict';

const router = require('express').Router();
const ctrl = require('./statusHistory.controller');
const { authenticate } = require('../../middlewares/auth');
const { authorize } = require('../../middlewares/rbac');

router.use(authenticate);

router.get('/',                        authorize('Admin', 'Dispatcher'), ctrl.getAll);
router.get('/parcel/:parcelId',        authorize('Admin', 'Dispatcher', 'Driver'), ctrl.getByParcel);

module.exports = router;
