'use strict';

const pool = require('../../config/db');
const { writeAuditLog } = require('../../utils/auditLog');

async function getAll() {
  const [rows] = await pool.execute(
    'SELECT * FROM status_transition ORDER BY from_status, to_status'
  );
  return rows;
}

async function getById(id) {
  const [rows] = await pool.execute('SELECT * FROM status_transition WHERE transition_id = ?', [id]);
  if (!rows[0]) throw Object.assign(new Error('Status transition not found'), { status: 404 });
  return rows[0];
}

async function create(fields, actorId, ipAddress) {
  const [result] = await pool.execute(
    'INSERT INTO status_transition (from_status, to_status, allowed_role, description) VALUES (?, ?, ?, ?)',
    [fields.from_status, fields.to_status, fields.allowed_role, fields.description || null]
  );
  const record = await getById(result.insertId);
  await writeAuditLog({ userId: actorId, action: 'CREATE', entityType: 'status_transition', entityId: result.insertId, newValue: record, ipAddress });
  return record;
}

async function update(id, fields, actorId, ipAddress) {
  const old = await getById(id);
  const updates = [];
  const values = [];

  if (fields.from_status !== undefined)  { updates.push('from_status = ?');  values.push(fields.from_status); }
  if (fields.to_status !== undefined)    { updates.push('to_status = ?');    values.push(fields.to_status); }
  if (fields.allowed_role !== undefined) { updates.push('allowed_role = ?'); values.push(fields.allowed_role); }
  if (fields.description !== undefined)  { updates.push('description = ?');  values.push(fields.description); }

  values.push(id);
  await pool.execute(`UPDATE status_transition SET ${updates.join(', ')} WHERE transition_id = ?`, values);

  const updated = await getById(id);
  await writeAuditLog({ userId: actorId, action: 'UPDATE', entityType: 'status_transition', entityId: id, oldValue: old, newValue: updated, ipAddress });
  return updated;
}

async function remove(id, actorId, ipAddress) {
  const old = await getById(id);
  await pool.execute('DELETE FROM status_transition WHERE transition_id = ?', [id]);
  await writeAuditLog({ userId: actorId, action: 'DELETE', entityType: 'status_transition', entityId: id, oldValue: old, ipAddress });
}

module.exports = { getAll, getById, create, update, remove };
