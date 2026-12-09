'use strict';

const service = require('./assignments.service');

async function getAll(req, res, next) {
  try {
    const { page, limit, driver_id, assignment_status, parcel_id } = req.query;
    const result = await service.getAllAssignments({
      page: parseInt(page) || 1,
      limit: parseInt(limit) || 20,
      driver_id: driver_id || null,
      assignment_status: assignment_status || null,
      parcel_id: parcel_id || null,
    });
    res.json({ success: true, ...result });
  } catch (err) { next(err); }
}

async function getOne(req, res, next) {
  try {
    const driverUserId = req.user.roleName === 'Driver' ? req.user.userId : null;
    const data = await service.getAssignmentById(req.params.id, driverUserId);
    res.json({ success: true, data });
  } catch (err) { next(err); }
}

async function getMyAssignments(req, res, next) {
  try {
    const { page, limit, assignment_status } = req.query;
    const result = await service.getMyAssignments(req.user.userId, {
      page: parseInt(page) || 1,
      limit: parseInt(limit) || 20,
      assignment_status: assignment_status || null,
    });
    res.json({ success: true, ...result });
  } catch (err) { next(err); }
}

async function create(req, res, next) {
  try {
    const data = await service.createAssignment(req.body, req.user.userId, req.ip);
    res.status(201).json({ success: true, data });
  } catch (err) { next(err); }
}

async function acknowledge(req, res, next) {
  try {
    const data = await service.acknowledgeAssignment(req.params.id, req.user.userId, req.ip);
    res.json({ success: true, data });
  } catch (err) { next(err); }
}

async function update(req, res, next) {
  try {
    const data = await service.updateAssignment(req.params.id, req.body, req.user.userId, req.ip);
    res.json({ success: true, data });
  } catch (err) { next(err); }
}

module.exports = { getAll, getOne, getMyAssignments, create, acknowledge, update };
