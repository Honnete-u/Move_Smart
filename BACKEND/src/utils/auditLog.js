'use strict';

const pool = require('../config/db');
const logger = require('./logger');

/**
 * Write a row to audit_log.
 * Never throws — audit failure must not break business logic.
 *
 * @param {object} opts
 * @param {number}  opts.userId      - Actor performing the action
 * @param {string}  opts.action      - e.g. 'CREATE', 'UPDATE', 'DELETE', 'STATUS_CHANGE'
 * @param {string}  opts.entityType  - e.g. 'parcel', 'user', 'driver'
 * @param {number}  opts.entityId    - PK of the affected row
 * @param {object}  [opts.oldValue]  - Snapshot before change
 * @param {object}  [opts.newValue]  - Snapshot after change
 * @param {string}  [opts.ipAddress] - Client IP
 * @param {object}  [opts.conn]      - Optional existing connection (for transactions)
 */
async function writeAuditLog({ userId, action, entityType, entityId, oldValue = null, newValue = null, ipAddress = null, conn = null }) {
  try {
    const db = conn || pool;
    await db.execute(
      `INSERT INTO audit_log (user_id, action, entity_type, entity_id, old_value, new_value, ip_address)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        userId,
        action,
        entityType,
        entityId,
        oldValue ? JSON.stringify(oldValue) : null,
        newValue ? JSON.stringify(newValue) : null,
        ipAddress,
      ]
    );
  } catch (err) {
    logger.error('Audit log write failed', { error: err.message, entityType, entityId, action });
  }
}

module.exports = { writeAuditLog };
