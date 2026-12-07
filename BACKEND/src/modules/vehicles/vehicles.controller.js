'use strict';

const service = require('./vehicles.service');

async function getAll(req, res, next) {
  try {
    const { page, limit, is_active } = req.query;
    const result = await service.getAllVehicles({
      page: parseInt(page) || 1,
      limit: parseInt(limit) || 20,
      is_active: is_active !== undefined ? is_active === 'true' : null,
    });
    res.json({ success: true, ...result });
  } catch (err) { next(err); }
}

async function getOne(req, res, next) {
  try {
    const data = await service.getVehicleById(req.params.id);
    res.json({ success: true, data });
  } catch (err) { next(err); }
}

async function create(req, res, next) {
  try {
    const data = await service.createVehicle(req.body, req.user.userId, req.ip);
    res.status(201).json({ success: true, data });
  } catch (err) { next(err); }
}

async function update(req, res, next) {
  try {
    const data = await service.updateVehicle(req.params.id, req.body, req.user.userId, req.ip);
    res.json({ success: true, data });
  } catch (err) { next(err); }
}

async function remove(req, res, next) {
  try {
    await service.deleteVehicle(req.params.id, req.user.userId, req.ip);
    res.json({ success: true, message: 'Vehicle deleted' });
  } catch (err) { next(err); }
}

module.exports = { getAll, getOne, create, update, remove };
