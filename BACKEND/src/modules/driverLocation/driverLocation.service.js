'use strict';

const pool = require('../../config/db');

/**
 * Record a new GPS position for a driver.
 * Called by the driver's mobile/web app on a regular interval.
 */
async function updateLocation(driverUserId, { latitude, longitude, accuracy_m }) {
  // Resolve driver_id from user_id
  const [driverRows] = await pool.execute(
    'SELECT driver_id FROM driver WHERE user_id = ? AND is_active = TRUE',
    [driverUserId]
  );
  if (!driverRows[0]) throw Object.assign(new Error('Active driver profile not found'), { status: 404 });

  const driverId = driverRows[0].driver_id;

  await pool.execute(
    `INSERT INTO driver_location (driver_id, latitude, longitude, accuracy_m)
     VALUES (?, ?, ?, ?)`,
    [driverId, latitude, longitude, accuracy_m || null]
  );

  return { driver_id: driverId, latitude, longitude, accuracy_m: accuracy_m || null };
}

/**
 * Get the most recent location for a driver.
 */
async function getLatestLocation(driverId) {
  const [rows] = await pool.execute(
    `SELECT dl.location_id, dl.latitude, dl.longitude, dl.accuracy_m, dl.recorded_at,
            d.driver_id, u.full_name AS driver_name
     FROM driver_location dl
     JOIN driver d ON d.driver_id = dl.driver_id
     JOIN user u ON u.user_id = d.user_id
     WHERE dl.driver_id = ?
     ORDER BY dl.recorded_at DESC
     LIMIT 1`,
    [driverId]
  );
  if (!rows[0]) throw Object.assign(new Error('No location data found for this driver'), { status: 404 });
  return rows[0];
}

/**
 * Get location history for a driver (last N records or within a time window).
 */
async function getLocationHistory(driverId, { limit = 100, since = null }) {
  const conditions = ['dl.driver_id = ?'];
  const params = [driverId];

  if (since) {
    conditions.push('dl.recorded_at >= ?');
    params.push(since);
  }

  const [rows] = await pool.execute(
    `SELECT dl.location_id, dl.latitude, dl.longitude, dl.accuracy_m, dl.recorded_at
     FROM driver_location dl
     WHERE ${conditions.join(' AND ')}
     ORDER BY dl.recorded_at DESC
     LIMIT ?`,
    [...params, limit]
  );
  return rows;
}

/**
 * Get latest locations of all currently on-delivery drivers.
 * Used by dispatcher map view.
 */
async function getAllActiveDriverLocations() {
  const [rows] = await pool.execute(
    `SELECT
       d.driver_id,
       u.full_name AS driver_name,
       u.phone     AS driver_phone,
       v.plate_number,
       dl.latitude,
       dl.longitude,
       dl.accuracy_m,
       dl.recorded_at,
       -- Most recent active assignment
       p.tracking_reference,
       p.destination_area
     FROM driver d
     JOIN user u ON u.user_id = d.user_id
     LEFT JOIN vehicle v ON v.vehicle_id = d.vehicle_id
     JOIN driver_location dl ON dl.location_id = (
       SELECT location_id FROM driver_location
       WHERE driver_id = d.driver_id
       ORDER BY recorded_at DESC LIMIT 1
     )
     LEFT JOIN delivery_assignment da ON da.driver_id = d.driver_id AND da.is_active = TRUE
     LEFT JOIN parcel p ON p.parcel_id = da.parcel_id
     WHERE d.driver_status = 'on_delivery' AND d.is_active = TRUE`
  );
  return rows;
}

module.exports = { updateLocation, getLatestLocation, getLocationHistory, getAllActiveDriverLocations };
