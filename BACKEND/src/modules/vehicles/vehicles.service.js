'use strict';

const pool = require('../../config/db');
const { writeAuditLog } = require('../../utils/auditLog');

async function getAllVehicles({ page = 1, limit = 20, is_active = null }) {
  const offset = (page - 1) * limit;
  const conditions = ['1=1'];
  const params = [];

  if (is_active !== null) {
    conditions.push('is_active = ?');
    params.push(is_active);
  }
  const where = conditions.join(' AND ');

  const [countRows] = await pool.execute(`SELECT COUNT(*) AS total FROM vehicle WHERE ${where}`, params);
  const total = countRows[0].total;

  const [rows] = await pool.execute(
    `SELECT * FROM vehicle WHERE ${where} ORDER BY vehicle_id DESC LIMIT ? OFFSET ?`,
    [...params, limit, offset]
  );
  return { data: rows, total, page, limit, totalPages: Math.ceil(total / limit) };
}

async function getVehicleById(vehicleId) {
  const [rows] = await pool.execute('SELECT * FROM vehicle WHERE vehicle_id = ?', [vehicleId]);
  if (!rows[0]) throw Object.assign(new Error('Vehicle not found'), { status: 404 });
  return rows[0];
}

async function createVehicle(fields, actorId, ipAddress) {
  const [result] = await pool.execute(
    'INSERT INTO vehicle (plate_number, vehicle_type, capacity_kg, is_active) VALUES (?, ?, ?, ?)',
    [fields.plate_number, fields.vehicle_type, fields.capacity_kg, fields.is_active !== false]
  );
  const vehicle = await getVehicleById(result.insertId);
  await writeAuditLog({ userId: actorId, action: 'CREATE', entityType: 'vehicle', entityId: result.insertId, newValue: vehicle, ipAddress });
  return vehicle;
}

async function updateVehicle(vehicleId, fields, actorId, ipAddress) {
  const old = await getVehicleById(vehicleId);
  const updates = [];
  const values = [];

  if (fields.plate_number !== undefined) { updates.push('plate_number = ?'); values.push(fields.plate_number); }
  if (fields.vehicle_type !== undefined) { updates.push('vehicle_type = ?'); values.push(fields.vehicle_type); }
  if (fields.capacity_kg !== undefined)  { updates.push('capacity_kg = ?');  values.push(fields.capacity_kg); }
  if (fields.is_active !== undefined)    { updates.push('is_active = ?');     values.push(fields.is_active); }

  values.push(vehicleId);
  await pool.execute(`UPDATE vehicle SET ${updates.join(', ')} WHERE vehicle_id = ?`, values);

  const updated = await getVehicleById(vehicleId);
  await writeAuditLog({ userId: actorId, action: 'UPDATE', entityType: 'vehicle', entityId: vehicleId, oldValue: old, newValue: updated, ipAddress });
  return updated;
}

async function deleteVehicle(vehicleId, actorId, ipAddress) {
  const old = await getVehicleById(vehicleId);
  // Check if any driver is using this vehicle
  const [drivers] = await pool.execute('SELECT COUNT(*) AS cnt FROM driver WHERE vehicle_id = ?', [vehicleId]);
  if (drivers[0].cnt > 0) {
    throw Object.assign(new Error('Cannot delete a vehicle assigned to a driver'), { status: 409 });
  }
  await pool.execute('DELETE FROM vehicle WHERE vehicle_id = ?', [vehicleId]);
  await writeAuditLog({ userId: actorId, action: 'DELETE', entityType: 'vehicle', entityId: vehicleId, oldValue: old, ipAddress });
}

module.exports = { getAllVehicles, getVehicleById, createVehicle, updateVehicle, deleteVehicle };
