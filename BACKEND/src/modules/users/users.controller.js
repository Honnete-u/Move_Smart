'use strict';

const service = require('./users.service');

async function getAll(req, res, next) {
  try {
    const { page, limit, search, role_id } = req.query;
    const result = await service.getAllUsers({
      page: parseInt(page) || 1,
      limit: parseInt(limit) || 20,
      search: search || '',
      role_id: role_id || null,
    });
    res.json({ success: true, ...result });
  } catch (err) { next(err); }
}

async function getOne(req, res, next) {
  try {
    const data = await service.getUserById(req.params.id);
    res.json({ success: true, data });
  } catch (err) { next(err); }
}

async function create(req, res, next) {
  try {
    const data = await service.createUser(req.body, req.user.userId, req.ip);
    res.status(201).json({ success: true, data });
  } catch (err) { next(err); }
}

async function update(req, res, next) {
  try {
    const data = await service.updateUser(req.params.id, req.body, req.user.userId, req.ip);
    res.json({ success: true, data });
  } catch (err) { next(err); }
}

async function deactivate(req, res, next) {
  try {
    const data = await service.deactivateUser(req.params.id, req.user.userId, req.ip);
    res.json({ success: true, message: 'User deactivated', data });
  } catch (err) { next(err); }
}

module.exports = { getAll, getOne, create, update, deactivate };
