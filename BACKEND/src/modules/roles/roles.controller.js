'use strict';

const service = require('./roles.service');

async function getAll(req, res, next) {
  try {
    const data = await service.getAllRoles();
    res.json({ success: true, data });
  } catch (err) { next(err); }
}

async function getOne(req, res, next) {
  try {
    const data = await service.getRoleById(req.params.id);
    res.json({ success: true, data });
  } catch (err) { next(err); }
}

async function create(req, res, next) {
  try {
    const data = await service.createRole(req.body, req.user.userId, req.ip);
    res.status(201).json({ success: true, data });
  } catch (err) { next(err); }
}

async function update(req, res, next) {
  try {
    const data = await service.updateRole(req.params.id, req.body, req.user.userId, req.ip);
    res.json({ success: true, data });
  } catch (err) { next(err); }
}

async function remove(req, res, next) {
  try {
    await service.deleteRole(req.params.id, req.user.userId, req.ip);
    res.json({ success: true, message: 'Role deleted' });
  } catch (err) { next(err); }
}

module.exports = { getAll, getOne, create, update, remove };
