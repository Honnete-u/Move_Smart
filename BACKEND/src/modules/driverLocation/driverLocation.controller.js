'use strict';

const service = require('./driverLocation.service');

async function updateMyLocation(req, res, next) {
  try {
    const data = await service.updateLocation(req.user.userId, req.body);
    res.json({ success: true, data });
  } catch (err) { next(err); }
}

async function getLatest(req, res, next) {
  try {
    const data = await service.getLatestLocation(req.params.driverId);
    res.json({ success: true, data });
  } catch (err) { next(err); }
}

async function getHistory(req, res, next) {
  try {
    const { limit, since } = req.query;
    const data = await service.getLocationHistory(req.params.driverId, {
      limit: Math.min(parseInt(limit) || 100, 500),
      since: since || null,
    });
    res.json({ success: true, data });
  } catch (err) { next(err); }
}

async function getAllActive(req, res, next) {
  try {
    const data = await service.getAllActiveDriverLocations();
    res.json({ success: true, data });
  } catch (err) { next(err); }
}

module.exports = { updateMyLocation, getLatest, getHistory, getAllActive };
