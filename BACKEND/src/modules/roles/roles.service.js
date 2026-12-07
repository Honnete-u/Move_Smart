'use strict';

const pool = require('../../config/db');
const { writeAuditLog } = require('../../utils/auditLog');

async function getAllRoles() {
  const [rows] = await pool.execute('SELECT * FROM role ORDER BY role_id');
  return rows;
}

async function getRoleById(roleId) {
  const [rows] = await pool.execute('SELECT * FROM role WHERE role_id = ?', [roleId]);
  if (!rows[0]) throw Object.assign(new Error('Role not found'), { status: 404 });
  return rows[0];
}

async function createRole({ name, description }, actorId, ipAddress) {
  const [result] = await pool.execute(
    'INSERT INTO role (name, description) VALUES (?, ?)',
    [name, description || null]
  );
  const role = await getRoleById(result.insertId);
  await writeAuditLog({ userId: actorId, action: 'CREATE', entityType: 'role', entityId: result.insertId, newValue: role, ipAddress });
  return role;
}

async function updateRole(roleId, fields, actorId, ipAddress) {
  const old = await getRoleById(roleId);
  const updates = [];
  const values = [];
  if (fields.name !== undefined)        { updates.push('name = ?');        values.push(fields.name); }
  if (fields.description !== undefined) { updates.push('description = ?'); values.push(fields.description); }
  values.push(roleId);
  await pool.execute(`UPDATE role SET ${updates.join(', ')} WHERE role_id = ?`, values);
  const updated = await getRoleById(roleId);
  await writeAuditLog({ userId: actorId, action: 'UPDATE', entityType: 'role', entityId: roleId, oldValue: old, newValue: updated, ipAddress });
  return updated;
}

async function deleteRole(roleId, actorId, ipAddress) {
  const old = await getRoleById(roleId);
  // Prevent deleting a role that has users
  const [users] = await pool.execute('SELECT COUNT(*) AS cnt FROM user WHERE role_id = ?', [roleId]);
  if (users[0].cnt > 0) {
    throw Object.assign(new Error('Cannot delete a role that is assigned to users'), { status: 409 });
  }
  await pool.execute('DELETE FROM role WHERE role_id = ?', [roleId]);
  await writeAuditLog({ userId: actorId, action: 'DELETE', entityType: 'role', entityId: roleId, oldValue: old, ipAddress });
}

module.exports = { getAllRoles, getRoleById, createRole, updateRole, deleteRole };
