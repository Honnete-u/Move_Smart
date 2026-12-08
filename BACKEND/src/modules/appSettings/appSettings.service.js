'use strict';

const pool = require('../../config/db');
const { writeAuditLog } = require('../../utils/auditLog');

async function getAllSettings() {
  const [rows] = await pool.execute(
    `SELECT s.setting_id, s.setting_key, s.setting_value, s.updated_at,
            u.full_name AS updated_by_name
     FROM app_setting s
     JOIN user u ON u.user_id = s.updated_by
     ORDER BY s.setting_key`
  );
  return rows;
}

async function getSettingByKey(key) {
  const [rows] = await pool.execute(
    `SELECT s.setting_id, s.setting_key, s.setting_value, s.updated_at,
            u.full_name AS updated_by_name
     FROM app_setting s
     JOIN user u ON u.user_id = s.updated_by
     WHERE s.setting_key = ?`,
    [key]
  );
  if (!rows[0]) throw Object.assign(new Error(`Setting '${key}' not found`), { status: 404 });
  return rows[0];
}

async function upsertSetting(key, value, actorId, ipAddress) {
  // Check if exists
  const [existing] = await pool.execute(
    'SELECT setting_id, setting_value FROM app_setting WHERE setting_key = ?', [key]
  );

  if (existing[0]) {
    const oldValue = existing[0].setting_value;
    await pool.execute(
      'UPDATE app_setting SET setting_value = ?, updated_by = ? WHERE setting_key = ?',
      [value, actorId, key]
    );
    await writeAuditLog({
      userId: actorId,
      action: 'UPDATE',
      entityType: 'app_setting',
      entityId: existing[0].setting_id,
      oldValue: { setting_key: key, setting_value: oldValue },
      newValue: { setting_key: key, setting_value: value },
      ipAddress,
    });
  } else {
    const [result] = await pool.execute(
      'INSERT INTO app_setting (setting_key, setting_value, updated_by) VALUES (?, ?, ?)',
      [key, value, actorId]
    );
    await writeAuditLog({
      userId: actorId,
      action: 'CREATE',
      entityType: 'app_setting',
      entityId: result.insertId,
      newValue: { setting_key: key, setting_value: value },
      ipAddress,
    });
  }

  return getSettingByKey(key);
}

async function bulkUpsert(settings, actorId, ipAddress) {
  const results = [];
  for (const { setting_key, setting_value } of settings) {
    const updated = await upsertSetting(setting_key, setting_value || null, actorId, ipAddress);
    results.push(updated);
  }
  return results;
}

async function deleteSetting(key, actorId, ipAddress) {
  const old = await getSettingByKey(key);
  await pool.execute('DELETE FROM app_setting WHERE setting_key = ?', [key]);
  await writeAuditLog({ userId: actorId, action: 'DELETE', entityType: 'app_setting', entityId: old.setting_id, oldValue: old, ipAddress });
}

module.exports = { getAllSettings, getSettingByKey, upsertSetting, bulkUpsert, deleteSetting };
