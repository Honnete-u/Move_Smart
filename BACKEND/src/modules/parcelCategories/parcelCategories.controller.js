'use strict';

const service = require('./parcelCategories.service');

async function getAll(req, res, next) {
  try {
    const activeOnly = req.query.active === 'true';
    const data = await service.getAll(activeOnly);
    res.json({ success: true, data });
  } catch (err) { next(err); }
}

async function getOne(req, res, next) {
  try {
    const data = await service.getById(req.params.id);
    res.json({ success: true, data });
  } catch (err) { next(err); }
}

async function create(req, res, next) {
  try {
    const data = await service.create(req.body, req.user.userId, req.ip);
    res.status(201).json({ success: true, data });
  } catch (err) { next(err); }
}

async function update(req, res, next) {
  try {
    const data = await service.update(req.params.id, req.body, req.user.userId, req.ip);
    res.json({ success: true, data });
  } catch (err) { next(err); }
}

async function remove(req, res, next) {
  try {
    await service.remove(req.params.id, req.user.userId, req.ip);
    res.json({ success: true, message: 'Category deleted' });
  } catch (err) { next(err); }
}

module.exports = { getAll, getOne, create, update, remove };
