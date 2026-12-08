'use strict';

const pool = require('../config/db');

/**
 * Check if a status transition is allowed for a given role.
 * Looks up the status_transition configuration table.
 *
 * @param {string} fromStatus
 * @param {string} toStatus
 * @param {string} roleName  - Role name from the role table
 * @returns {Promise<boolean>}
 */
async function isTransitionAllowed(fromStatus, toStatus, roleName) {
  const [rows] = await pool.execute(
    `SELECT transition_id FROM status_transition
     WHERE from_status = ? AND to_status = ? AND allowed_role = ?`,
    [fromStatus, toStatus, roleName]
  );
  return rows.length > 0;
}

/**
 * Get all transitions available from a given status for a role.
 *
 * @param {string} fromStatus
 * @param {string} roleName
 * @returns {Promise<string[]>} Array of allowed to_status values
 */
async function getAllowedTransitions(fromStatus, roleName) {
  const [rows] = await pool.execute(
    `SELECT to_status FROM status_transition
     WHERE from_status = ? AND allowed_role = ?`,
    [fromStatus, roleName]
  );
  return rows.map((r) => r.to_status);
}

module.exports = { isTransitionAllowed, getAllowedTransitions };
