'use strict';

const service = require('./exceptions.service');

async function getAll(req, res, next) {
  try {
    const { page, limit, exception_status, driver_id, parcel_id } = req.query;
    const result = await service.getAllExceptions({
      page: parseInt(page) || 1,
      limit: parseInt(limit) || 20,
      exception_status: exception_status || null,
      driver_id: driver_id || null,
      parcel_id: parcel_id || null,
    });
    res.json({ success: true, ...result });
  } catch (err) { next(err); }
}

async function getOne(req, res, next) {
  try {
    const driverUserId = req.user.roleName === 'Driver' ? req.user.userId : null;
    const data = await service.getExceptionById(req.params.id, driverUserId);
    res.json({ success: true, data });
  } catch (err) { next(err); }
}

async function create(req, res, next) {
  try {
    const data = await service.createException(req.body, req.user.userId, req.ip);
    res.status(201).json({ success: true, data });
  } catch (err) { next(err); }
}

async function resolve(req, res, next) {
  try {
    const data = await service.resolveException(req.params.id, req.body, req.user.userId, req.ip);
    res.json({ success: true, data });
  } catch (err) { next(err); }
}

async function update(req, res, next) {
  try {
    const data = await service.updateException(req.params.id, req.body, req.user.userId, req.ip);
    res.json({ success: true, data });
  } catch (err) { next(err); }
}

module.exports = { getAll, getOne, create, resolve, update };
