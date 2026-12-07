'use strict';

const pool = require('../../config/db');
const { writeAuditLog } = require('../../utils/auditLog');

const DRIVER_COLS = `
  d.driver_id, d.license_number, d.driver_status, d.is_active,
  d.created_at, d.updated_at,
  u.user_id, u.full_name, u.email, u.phone,
  v.vehicle_id, v.plate_number, v.vehicle_type, v.capacity_kg`;

async function getAllDrivers({ page = 1, limit = 20, driver_status = null, is_active = null }) {
  const offset = (page - 1) * limit;
  const conditions = ['1=1'];
  const params = [];

  if (driver_status) { conditions.push('d.driver_status = ?'); params.push(driver_status); }
  if (is_active !== null) { conditions.push('d.is_active = ?'); params.push(is_active); }

  const where = conditions.join(' AND ');

  const [countRows] = await pool.execute(
    `SELECT COUNT(*) AS total FROM driver d WHERE ${where}`, params
  );
  const total = countRows[0].total;

  const [rows] = await pool.execute(
    `SELECT ${DRIVER_COLS}
     FROM driver d
     JOIN user u ON u.user_id = d.user_id
     LEFT JOIN vehicle v ON v.vehicle_id = d.vehicle_id
     WHERE ${where}
     ORDER BY d.created_at DESC
     LIMIT ? OFFSET ?`,
    [...params, limit, offset]
  );
  return { data: rows, total, page, limit, totalPages: Math.ceil(total / limit) };
}

async function getDriverById(driverId) {
  const [rows] = await pool.execute(
    `SELECT ${DRIVER_COLS}
     FROM driver d
     JOIN user u ON u.user_id = d.user_id
     LEFT JOIN vehicle v ON v.vehicle_id = d.vehicle_id
     WHERE d.driver_id = ?`,
    [driverId]
  );
  if (!rows[0]) throw Object.assign(new Error('Driver not found'), { status: 404 });
  return rows[0];
}

async function getDriverByUserId(userId) {
  const [rows] = await pool.execute(
    `SELECT ${DRIVER_COLS}
     FROM driver d
     JOIN user u ON u.user_id = d.user_id
     LEFT JOIN vehicle v ON v.vehicle_id = d.vehicle_id
     WHERE d.user_id = ?`,
    [userId]
  );
  if (!rows[0]) throw Object.assign(new Error('Driver profile not found for this user'), { status: 404 });
  return rows[0];
}

async function createDriver(fields, actorId, ipAddress) {
  const [result] = await pool.execute(
    `INSERT INTO driver (user_id, license_number, vehicle_id, driver_status)
     VALUES (?, ?, ?, ?)`,
    [fields.user_id, fields.license_number, fields.vehicle_id || null, fields.driver_status || 'available']
  );
  const driver = await getDriverById(result.insertId);
  await writeAuditLog({ userId: actorId, action: 'CREATE', entityType: 'driver', entityId: result.insertId, newValue: driver, ipAddress });
  return driver;
}

async function updateDriver(driverId, fields, actorId, ipAddress) {
  const old = await getDriverById(driverId);
  const updates = [];
  const values = [];

  if (fields.license_number !== undefined) { updates.push('license_number = ?'); values.push(fields.license_number); }
  if (fields.vehicle_id !== undefined)     { updates.push('vehicle_id = ?');     values.push(fields.vehicle_id); }
  if (fields.driver_status !== undefined)  { updates.push('driver_status = ?');  values.push(fields.driver_status); }
  if (fields.is_active !== undefined)      { updates.push('is_active = ?');      values.push(fields.is_active); }

  values.push(driverId);
  await pool.execute(`UPDATE driver SET ${updates.join(', ')} WHERE driver_id = ?`, values);

  const updated = await getDriverById(driverId);
  await writeAuditLog({ userId: actorId, action: 'UPDATE', entityType: 'driver', entityId: driverId, oldValue: old, newValue: updated, ipAddress });
  return updated;
}

async function deleteDriver(driverId, actorId, ipAddress) {
  const old = await getDriverById(driverId);
  // Prevent deletion if driver has active assignments
  const [asgn] = await pool.execute(
    `SELECT COUNT(*) AS cnt FROM delivery_assignment WHERE driver_id = ? AND is_active = TRUE`, [driverId]
  );
  if (asgn[0].cnt > 0) {
    throw Object.assign(new Error('Cannot delete a driver with active assignments'), { status: 409 });
  }
  await pool.execute('DELETE FROM driver WHERE driver_id = ?', [driverId]);
  await writeAuditLog({ userId: actorId, action: 'DELETE', entityType: 'driver', entityId: driverId, oldValue: old, ipAddress });
}

module.exports = { getAllDrivers, getDriverById, getDriverByUserId, createDriver, updateDriver, deleteDriver };
