'use strict';

const service = require('./statusHistory.service');

async function getByParcel(req, res, next) {
  try {
    const data = await service.getHistoryByParcel(req.params.parcelId);
    res.json({ success: true, data });
  } catch (err) { next(err); }
}

async function getAll(req, res, next) {
  try {
    const result = await service.getAllHistory({
      page: parseInt(req.query.page) || 1,
      limit: parseInt(req.query.limit) || 20,
      new_status: req.query.new_status || null,
    });
    res.json({ success: true, ...result });
  } catch (err) { next(err); }
}

module.exports = { getByParcel, getAll };
