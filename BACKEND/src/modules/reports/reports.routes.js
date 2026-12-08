'use strict';

const router = require('express').Router();
const ctrl = require('./reports.controller');
const { authenticate } = require('../../middlewares/auth');
const { authorize } = require('../../middlewares/rbac');

router.use(authenticate);
router.use(authorize('Admin', 'Dispatcher'));

// GET /api/v1/reports/parcels?date_from=2026-01-01&date_to=2026-12-31&format=csv
router.get('/parcels',            ctrl.exportParcels);

// GET /api/v1/reports/driver-performance?date_from=2026-01-01&format=csv
router.get('/driver-performance', ctrl.driverPerformance);

// GET /api/v1/reports/exceptions?exception_status=open&format=csv
router.get('/exceptions',         ctrl.exceptionsReport);

module.exports = router;
