'use strict';

const service = require('./parcels.service');

async function getAll(req, res, next) {
  try {
    const { page, limit, status, priority, search, area } = req.query;
    const result = await service.getAllParcels({
      page: parseInt(page) || 1,
      limit: parseInt(limit) || 20,
      status: status || null,
      priority: priority || null,
      search: search || '',
      area: area || null,
    });
    res.json({ success: true, ...result });
  } catch (err) { next(err); }
}

async function getOne(req, res, next) {
  try {
    const driverUserId = req.user.roleName === 'Driver' ? req.user.userId : null;
    const data = await service.getParcelById(req.params.id, driverUserId);
    res.json({ success: true, data });
  } catch (err) { next(err); }
}

async function getByTracking(req, res, next) {
  try {
    const data = await service.getParcelByTracking(req.params.trackingRef);
    res.json({ success: true, data });
  } catch (err) { next(err); }
}

async function create(req, res, next) {
  try {
    const data = await service.createParcel(req.body, req.user.userId, req.ip);
    res.status(201).json({ success: true, data });
  } catch (err) { next(err); }
}

async function update(req, res, next) {
  try {
    const data = await service.updateParcel(req.params.id, req.body, req.user.userId, req.ip);
    res.json({ success: true, data });
  } catch (err) { next(err); }
}

async function updateStatus(req, res, next) {
  try {
    const data = await service.updateParcelStatus(
      req.params.id,
      req.body.new_status,
      req.body.remarks,
      req.user.userId,
      req.user.roleName,
      req.ip
    );
    res.json({ success: true, data });
  } catch (err) { next(err); }
}

module.exports = { getAll, getOne, getByTracking, create, update, updateStatus };
