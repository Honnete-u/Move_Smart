'use strict';

const service = require('./drivers.service');

async function getAll(req, res, next) {
  try {
    const { page, limit, driver_status, is_active } = req.query;
    const result = await service.getAllDrivers({
      page: parseInt(page) || 1,
      limit: parseInt(limit) || 20,
      driver_status: driver_status || null,
      is_active: is_active !== undefined ? is_active === 'true' : null,
    });
    res.json({ success: true, ...result });
  } catch (err) { next(err); }
}

async function getOne(req, res, next) {
  try {
    const data = await service.getDriverById(req.params.id);
    res.json({ success: true, data });
  } catch (err) { next(err); }
}

async function getMyProfile(req, res, next) {
  try {
    const data = await service.getDriverByUserId(req.user.userId);
    res.json({ success: true, data });
  } catch (err) { next(err); }
}

async function create(req, res, next) {
  try {
    const data = await service.createDriver(req.body, req.user.userId, req.ip);
    res.status(201).json({ success: true, data });
  } catch (err) { next(err); }
}

async function update(req, res, next) {
  try {
    const data = await service.updateDriver(req.params.id, req.body, req.user.userId, req.ip);
    res.json({ success: true, data });
  } catch (err) { next(err); }
}

async function remove(req, res, next) {
  try {
    await service.deleteDriver(req.params.id, req.user.userId, req.ip);
    res.json({ success: true, message: 'Driver deleted' });
  } catch (err) { next(err); }
}

module.exports = { getAll, getOne, getMyProfile, create, update, remove };
