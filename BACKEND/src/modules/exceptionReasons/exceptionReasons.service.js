'use strict';

const pool = require('../../config/db');
const { writeAuditLog } = require('../../utils/auditLog');

async function getAll(activeOnly = false) {
  const sql = activeOnly
    ? 'SELECT * FROM exception_reason WHERE is_active = TRUE ORDER BY label'
    : 'SELECT * FROM exception_reason ORDER BY label';
  const [rows] = await pool.execute(sql);
  return rows;
}

async function getById(id) {
  const [rows] = await pool.execute('SELECT * FROM exception_reason WHERE reason_id = ?', [id]);
  if (!rows[0]) throw Object.assign(new Error('Exception reason not found'), { status: 404 });
  return rows[0];
}

async function create(fields, actorId, ipAddress) {
  const [result] = await pool.execute(
    'INSERT INTO exception_reason (label, description, is_active) VALUES (?, ?, ?)',
    [fields.label, fields.description || null, fields.is_active !== false]
  );
  const record = await getById(result.insertId);
  await writeAuditLog({ userId: actorId, action: 'CREATE', entityType: 'exception_reason', entityId: result.insertId, newValue: record, ipAddress });
  return record;
}

async function update(id, fields, actorId, ipAddress) {
  const old = await getById(id);
  const updates = [];
  const values = [];

  if (fields.label !== undefined)       { updates.push('label = ?');       values.push(fields.label); }
  if (fields.description !== undefined) { updates.push('description = ?'); values.push(fields.description); }
  if (fields.is_active !== undefined)   { updates.push('is_active = ?');   values.push(fields.is_active); }

  values.push(id);
  await pool.execute(`UPDATE exception_reason SET ${updates.join(', ')} WHERE reason_id = ?`, values);

  const updated = await getById(id);
  await writeAuditLog({ userId: actorId, action: 'UPDATE', entityType: 'exception_reason', entityId: id, oldValue: old, newValue: updated, ipAddress });
  return updated;
}

async function remove(id, actorId, ipAddress) {
  const old = await getById(id);
  const [refs] = await pool.execute('SELECT COUNT(*) AS cnt FROM delivery_exception WHERE reason_id = ?', [id]);
  if (refs[0].cnt > 0) {
    throw Object.assign(new Error('Cannot delete a reason that is linked to exceptions'), { status: 409 });
  }
  await pool.execute('DELETE FROM exception_reason WHERE reason_id = ?', [id]);
  await writeAuditLog({ userId: actorId, action: 'DELETE', entityType: 'exception_reason', entityId: id, oldValue: old, ipAddress });
}

module.exports = { getAll, getById, create, update, remove };
