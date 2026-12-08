'use strict';

const pool = require('../../config/db');

/**
 * Fetch parcels for export — no pagination, with date range filter.
 */
async function getParcelsForExport({ dateFrom, dateTo, status, priority }) {
  const conditions = ['1=1'];
  const params = [];

  if (dateFrom) { conditions.push('p.created_at >= ?'); params.push(dateFrom + ' 00:00:00'); }
  if (dateTo)   { conditions.push('p.created_at <= ?'); params.push(dateTo + ' 23:59:59'); }
  if (status)   { conditions.push('p.current_status = ?'); params.push(status); }
  if (priority) { conditions.push('p.priority = ?'); params.push(priority); }

  const [rows] = await pool.execute(
    `SELECT
       p.tracking_reference,
       p.current_status      AS status,
       p.priority,
       pc.name               AS category,
       p.sender_name,
       p.sender_phone,
       p.sender_email,
       p.recipient_name,
       p.recipient_phone,
       p.pickup_area,
       p.destination_area,
       p.pickup_address,
       p.destination_address,
       p.weight_kg,
       p.description,
       p.delivery_instructions,
       p.internal_notes,
       u.full_name           AS registered_by,
       p.created_at,
       p.updated_at,
       -- Assignment info
       da_user.full_name     AS assigned_driver,
       da.assigned_at,
       da.assignment_status,
       -- Confirmation
       dc.delivered_at,
       dc.delivery_note
     FROM parcel p
     JOIN parcel_category pc ON pc.category_id = p.category_id
     JOIN user u ON u.user_id = p.registered_by
     LEFT JOIN delivery_assignment da ON da.parcel_id = p.parcel_id AND da.is_active = TRUE
     LEFT JOIN driver drv ON drv.driver_id = da.driver_id
     LEFT JOIN user da_user ON da_user.user_id = drv.user_id
     LEFT JOIN delivery_confirmation dc ON dc.parcel_id = p.parcel_id
     WHERE ${conditions.join(' AND ')}
     ORDER BY p.created_at DESC`,
    params
  );
  return rows;
}

/**
 * Delivery performance summary per driver for a date range.
 */
async function getDriverPerformanceReport({ dateFrom, dateTo }) {
  const conditions = ['1=1'];
  const params = [];

  if (dateFrom) { conditions.push('dc.submitted_at >= ?'); params.push(dateFrom + ' 00:00:00'); }
  if (dateTo)   { conditions.push('dc.submitted_at <= ?'); params.push(dateTo + ' 23:59:59'); }

  const [rows] = await pool.execute(
    `SELECT
       d.driver_id,
       u.full_name            AS driver_name,
       u.phone                AS driver_phone,
       v.plate_number,
       COUNT(dc.confirmation_id)   AS total_deliveries,
       COUNT(de.exception_id)      AS total_exceptions,
       MIN(dc.submitted_at)        AS first_delivery,
       MAX(dc.submitted_at)        AS last_delivery
     FROM driver d
     JOIN user u ON u.user_id = d.user_id
     LEFT JOIN vehicle v ON v.vehicle_id = d.vehicle_id
     LEFT JOIN delivery_confirmation dc ON dc.driver_id = d.driver_id
     LEFT JOIN delivery_exception de ON de.driver_id = d.driver_id
     WHERE ${conditions.join(' AND ')}
     GROUP BY d.driver_id, u.full_name, u.phone, v.plate_number
     ORDER BY total_deliveries DESC`,
    params
  );
  return rows;
}

/**
 * Exception summary report.
 */
async function getExceptionsReport({ dateFrom, dateTo, exception_status }) {
  const conditions = ['1=1'];
  const params = [];

  if (dateFrom)         { conditions.push('de.reported_at >= ?');      params.push(dateFrom + ' 00:00:00'); }
  if (dateTo)           { conditions.push('de.reported_at <= ?');       params.push(dateTo + ' 23:59:59'); }
  if (exception_status) { conditions.push('de.exception_status = ?');  params.push(exception_status); }

  const [rows] = await pool.execute(
    `SELECT
       p.tracking_reference,
       er.label              AS reason,
       de.exception_status   AS status,
       de.details,
       de.next_action,
       de.reported_at,
       de.resolved_at,
       u_driver.full_name    AS driver,
       u_resolved.full_name  AS resolved_by,
       p.pickup_area,
       p.destination_area
     FROM delivery_exception de
     JOIN parcel p ON p.parcel_id = de.parcel_id
     JOIN exception_reason er ON er.reason_id = de.reason_id
     JOIN driver d ON d.driver_id = de.driver_id
     JOIN user u_driver ON u_driver.user_id = d.user_id
     LEFT JOIN user u_resolved ON u_resolved.user_id = de.resolved_by
     WHERE ${conditions.join(' AND ')}
     ORDER BY de.reported_at DESC`,
    params
  );
  return rows;
}

module.exports = { getParcelsForExport, getDriverPerformanceReport, getExceptionsReport };
