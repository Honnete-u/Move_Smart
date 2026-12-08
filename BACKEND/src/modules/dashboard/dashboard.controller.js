'use strict';

const service = require('./dashboard.service');

async function overview(req, res, next) {
  try {
    const data = await service.getOverview();
    res.json({ success: true, data });
  } catch (err) { next(err); }
}

async function parcelTrend(req, res, next) {
  try {
    const days = Math.min(parseInt(req.query.days) || 30, 365);
    const data = await service.getParcelTrend(days);
    res.json({ success: true, data });
  } catch (err) { next(err); }
}

async function deliveryPerformance(req, res, next) {
  try {
    const days = Math.min(parseInt(req.query.days) || 30, 365);
    const data = await service.getDeliveryPerformance(days);
    res.json({ success: true, data });
  } catch (err) { next(err); }
}

async function topDrivers(req, res, next) {
  try {
    const limit = Math.min(parseInt(req.query.limit) || 10, 50);
    const days = req.query.days ? Math.min(parseInt(req.query.days), 365) : null;
    const data = await service.getTopDrivers(limit, days);
    res.json({ success: true, data });
  } catch (err) { next(err); }
}

async function areaStats(req, res, next) {
  try {
    const limit = Math.min(parseInt(req.query.limit) || 10, 50);
    const data = await service.getAreaStats(limit);
    res.json({ success: true, data });
  } catch (err) { next(err); }
}

async function parcelsByCategory(req, res, next) {
  try {
    const data = await service.getParcelsByCategory();
    res.json({ success: true, data });
  } catch (err) { next(err); }
}

async function exceptionsByReason(req, res, next) {
  try {
    const data = await service.getExceptionsByReason();
    res.json({ success: true, data });
  } catch (err) { next(err); }
}

async function todaySnapshot(req, res, next) {
  try {
    const data = await service.getTodaySnapshot();
    res.json({ success: true, data });
  } catch (err) { next(err); }
}

async function activeParcelsbyPriority(req, res, next) {
  try {
    const data = await service.getActiveParcelsbyPriority();
    res.json({ success: true, data });
  } catch (err) { next(err); }
}

async function recentActivity(req, res, next) {
  try {
    const limit = Math.min(parseInt(req.query.limit) || 20, 100);
    const data = await service.getRecentActivity(limit);
    res.json({ success: true, data });
  } catch (err) { next(err); }
}

module.exports = {
  overview,
  parcelTrend,
  deliveryPerformance,
  topDrivers,
  areaStats,
  parcelsByCategory,
  exceptionsByReason,
  todaySnapshot,
  activeParcelsbyPriority,
  recentActivity,
};
