'use strict';

const pool = require('../../config/db');

async function getAuditLogs({ page = 1, limit = 50, entity_type = null, entity_id = null, user_id = null, action = null }) {
  const offset = (page - 1) * limit;
  const conditions = ['1=1'];
  const params = [];

  if (entity_type) { conditions.push('al.entity_type = ?'); params.push(entity_type); }
  if (entity_id)   { conditions.push('al.entity_id = ?');   params.push(entity_id); }
  if (user_id)     { conditions.push('al.user_id = ?');     params.push(user_id); }
  if (action)      { conditions.push('al.action = ?');      params.push(action); }

  const where = conditions.join(' AND ');

  const [countRows] = await pool.execute(
    `SELECT COUNT(*) AS total FROM audit_log al WHERE ${where}`, params
  );
  const total = countRows[0].total;

  const [rows] = await pool.execute(
    `SELECT
       al.log_id, al.action, al.entity_type, al.entity_id,
       al.old_value, al.new_value, al.ip_address, al.created_at,
       u.user_id, u.full_name AS actor_name, r.name AS actor_role
     FROM audit_log al
     JOIN user u ON u.user_id = al.user_id
     JOIN role r ON r.role_id = u.role_id
     WHERE ${where}
     ORDER BY al.created_at DESC
     LIMIT ? OFFSET ?`,
    [...params, limit, offset]
  );
  return { data: rows, total, page, limit, totalPages: Math.ceil(total / limit) };
}

async function getAuditLogById(logId) {
  const [rows] = await pool.execute(
    `SELECT
       al.log_id, al.action, al.entity_type, al.entity_id,
       al.old_value, al.new_value, al.ip_address, al.created_at,
       u.user_id, u.full_name AS actor_name, r.name AS actor_role
     FROM audit_log al
     JOIN user u ON u.user_id = al.user_id
     JOIN role r ON r.role_id = u.role_id
     WHERE al.log_id = ?`,
    [logId]
  );
  if (!rows[0]) throw Object.assign(new Error('Audit log entry not found'), { status: 404 });
  return rows[0];
}

module.exports = { getAuditLogs, getAuditLogById };
