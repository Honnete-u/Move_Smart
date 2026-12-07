'use strict';

const service = require('./appSettings.service');

async function getAll(req, res, next) {
  try {
    const data = await service.getAllSettings();
    res.json({ success: true, data });
  } catch (err) { next(err); }
}

async function getOne(req, res, next) {
  try {
    const data = await service.getSettingByKey(req.params.key);
    res.json({ success: true, data });
  } catch (err) { next(err); }
}

async function upsert(req, res, next) {
  try {
    const data = await service.upsertSetting(req.body.setting_key, req.body.setting_value || null, req.user.userId, req.ip);
    res.json({ success: true, data });
  } catch (err) { next(err); }
}

async function bulkUpsert(req, res, next) {
  try {
    const data = await service.bulkUpsert(req.body.settings, req.user.userId, req.ip);
    res.json({ success: true, data });
  } catch (err) { next(err); }
}

async function remove(req, res, next) {
  try {
    await service.deleteSetting(req.params.key, req.user.userId, req.ip);
    res.json({ success: true, message: 'Setting deleted' });
  } catch (err) { next(err); }
}

module.exports = { getAll, getOne, upsert, bulkUpsert, remove };
