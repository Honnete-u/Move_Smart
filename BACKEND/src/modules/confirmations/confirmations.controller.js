'use strict';

const service = require('./confirmations.service');

async function getAll(req, res, next) {
  try {
    const result = await service.getAllConfirmations({
      page: parseInt(req.query.page) || 1,
      limit: parseInt(req.query.limit) || 20,
    });
    res.json({ success: true, ...result });
  } catch (err) { next(err); }
}

async function getOne(req, res, next) {
  try {
    const driverUserId = req.user.roleName === 'Driver' ? req.user.userId : null;
    const data = await service.getConfirmationById(req.params.id, driverUserId);
    res.json({ success: true, data });
  } catch (err) { next(err); }
}

async function getByParcel(req, res, next) {
  try {
    const driverUserId = req.user.roleName === 'Driver' ? req.user.userId : null;
    const data = await service.getConfirmationByParcel(req.params.parcelId, driverUserId);
    res.json({ success: true, data });
  } catch (err) { next(err); }
}

async function create(req, res, next) {
  try {
    const data = await service.createConfirmation(req.body, req.user.userId, req.user.roleName, req.ip);
    res.status(201).json({ success: true, data });
  } catch (err) { next(err); }
}

module.exports = { getAll, getOne, getByParcel, create };
