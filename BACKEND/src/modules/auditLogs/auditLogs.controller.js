'use strict';

const service = require('./auditLogs.service');

async function getAll(req, res, next) {
  try {
    const { page, limit, entity_type, entity_id, user_id, action } = req.query;
    const result = await service.getAuditLogs({
      page: parseInt(page) || 1,
      limit: parseInt(limit) || 50,
      entity_type: entity_type || null,
      entity_id: entity_id || null,
      user_id: user_id || null,
      action: action || null,
    });
    res.json({ success: true, ...result });
  } catch (err) { next(err); }
}

async function getOne(req, res, next) {
  try {
    const data = await service.getAuditLogById(req.params.id);
    res.json({ success: true, data });
  } catch (err) { next(err); }
}

module.exports = { getAll, getOne };
