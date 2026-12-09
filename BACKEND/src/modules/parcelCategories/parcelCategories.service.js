'use strict';

const pool = require('../../config/db');
const { writeAuditLog } = require('../../utils/auditLog');

async function getAll(activeOnly = false) {
  const sql = activeOnly
    ? 'SELECT * FROM parcel_category WHERE is_active = TRUE ORDER BY name'
    : 'SELECT * FROM parcel_category ORDER BY name';
  const [rows] = await pool.execute(sql);
  return rows;
}

async function getById(id) {
  const [rows] = await pool.execute('SELECT * FROM parcel_category WHERE category_id = ?', [id]);
  if (!rows[0]) throw Object.assign(new Error('Parcel category not found'), { status: 404 });
  return rows[0];
}

async function create(fields, actorId, ipAddress) {
  const [result] = await pool.execute(
    'INSERT INTO parcel_category (name, description, is_active) VALUES (?, ?, ?)',
    [fields.name, fields.description || null, fields.is_active !== false]
  );
  const record = await getById(result.insertId);
  await writeAuditLog({ userId: actorId, action: 'CREATE', entityType: 'parcel_category', entityId: result.insertId, newValue: record, ipAddress });
  return record;
}

async function update(id, fields, actorId, ipAddress) {
  const old = await getById(id);
  const updates = [];
  const values = [];

  if (fields.name !== undefined)        { updates.push('name = ?');        values.push(fields.name); }
  if (fields.description !== undefined) { updates.push('description = ?'); values.push(fields.description); }
  if (fields.is_active !== undefined)   { updates.push('is_active = ?');   values.push(fields.is_active); }

  values.push(id);
  await pool.execute(`UPDATE parcel_category SET ${updates.join(', ')} WHERE category_id = ?`, values);

  const updated = await getById(id);
  await writeAuditLog({ userId: actorId, action: 'UPDATE', entityType: 'parcel_category', entityId: id, oldValue: old, newValue: updated, ipAddress });
  return updated;
}

async function remove(id, actorId, ipAddress) {
  const old = await getById(id);
  const [parcels] = await pool.execute('SELECT COUNT(*) AS cnt FROM parcel WHERE category_id = ?', [id]);
  if (parcels[0].cnt > 0) {
    throw Object.assign(new Error('Cannot delete a category that has parcels assigned to it'), { status: 409 });
  }
  await pool.execute('DELETE FROM parcel_category WHERE category_id = ?', [id]);
  await writeAuditLog({ userId: actorId, action: 'DELETE', entityType: 'parcel_category', entityId: id, oldValue: old, ipAddress });
}

module.exports = { getAll, getById, create, update, remove };
