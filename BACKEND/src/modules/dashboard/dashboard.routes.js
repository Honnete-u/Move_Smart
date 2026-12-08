'use strict';

const router = require('express').Router();
const ctrl = require('./dashboard.controller');
const { authenticate } = require('../../middlewares/auth');
const { authorize } = require('../../middlewares/rbac');

router.use(authenticate);
router.use(authorize('Admin', 'Dispatcher'));

// GET /api/v1/dashboard/overview
router.get('/overview',              ctrl.overview);

// GET /api/v1/dashboard/today
router.get('/today',                 ctrl.todaySnapshot);

// GET /api/v1/dashboard/parcel-trend?days=30
router.get('/parcel-trend',          ctrl.parcelTrend);

// GET /api/v1/dashboard/delivery-performance?days=30
router.get('/delivery-performance',  ctrl.deliveryPerformance);

// GET /api/v1/dashboard/top-drivers?limit=10&days=30
router.get('/top-drivers',           ctrl.topDrivers);

// GET /api/v1/dashboard/area-stats?limit=10
router.get('/area-stats',            ctrl.areaStats);

// GET /api/v1/dashboard/by-category
router.get('/by-category',           ctrl.parcelsByCategory);

// GET /api/v1/dashboard/exceptions-by-reason
router.get('/exceptions-by-reason',  ctrl.exceptionsByReason);

// GET /api/v1/dashboard/active-by-priority
router.get('/active-by-priority',    ctrl.activeParcelsbyPriority);

// GET /api/v1/dashboard/recent-activity?limit=20
router.get('/recent-activity',       ctrl.recentActivity);

module.exports = router;
