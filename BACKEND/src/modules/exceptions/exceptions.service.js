'use strict';

const pool = require('../../config/db');
const { writeAuditLog } = require('../../utils/auditLog');

const EXCEPT_COLS = `
  de.exception_id, de.reported_at, de.details, de.exception_status,
  de.next_action, de.resolved_at,
  p.parcel_id, p.tracking_reference, p.current_status AS parcel_status,
  p.pickup_area, p.destination_area,
  d.driver_id, u_driver.full_name AS driver_name,
  er.reason_id, er.label AS reason_label,
  u_resolved.full_name AS resolved_by_name`;

async function getAllExceptions({ page = 1, limit = 20, exception_status = null, driver_id = null, parcel_id = null }) {
  const offset = (page - 1) * limit;
  const conditions = ['1=1'];
  const params = [];

  if (exception_status) { conditions.push('de.exception_status = ?'); params.push(exception_status); }
  if (driver_id)        { conditions.push('de.driver_id = ?');         params.push(driver_id); }
  if (parcel_id)        { conditions.push('de.parcel_id = ?');          params.push(parcel_id); }

  const where = conditions.join(' AND ');

  const [countRows] = await pool.execute(
    `SELECT COUNT(*) AS total FROM delivery_exception de WHERE ${where}`, params
  );
  const total = countRows[0].total;

  const [rows] = await pool.execute(
    `SELECT ${EXCEPT_COLS}
     FROM delivery_exception de
     JOIN parcel p ON p.parcel_id = de.parcel_id
     JOIN driver d ON d.driver_id = de.driver_id
     JOIN user u_driver ON u_driver.user_id = d.user_id
     JOIN exception_reason er ON er.reason_id = de.reason_id
     LEFT JOIN user u_resolved ON u_resolved.user_id = de.resolved_by
     WHERE ${where}
     ORDER BY de.reported_at DESC
     LIMIT ? OFFSET ?`,
    [...params, limit, offset]
  );
  return { data: rows, total, page, limit, totalPages: Math.ceil(total / limit) };
}

async function getExceptionById(exceptionId, driverUserId = null) {
  const driverFilter = driverUserId === null ? '' : ' AND u_driver.user_id = ?';
  const params = driverUserId === null ? [exceptionId] : [exceptionId, driverUserId];
  const [rows] = await pool.execute(
    `SELECT ${EXCEPT_COLS}
     FROM delivery_exception de
     JOIN parcel p ON p.parcel_id = de.parcel_id
     JOIN driver d ON d.driver_id = de.driver_id
     JOIN user u_driver ON u_driver.user_id = d.user_id
     JOIN exception_reason er ON er.reason_id = de.reason_id
     LEFT JOIN user u_resolved ON u_resolved.user_id = de.resolved_by
     WHERE de.exception_id = ?${driverFilter}`,
    params
  );
  if (!rows[0]) throw Object.assign(new Error('Exception not found'), { status: 404 });
  return rows[0];
}

async function createException(fields, driverUserId, ipAddress) {
  // Find driver record
  const [driverRows] = await pool.execute('SELECT driver_id FROM driver WHERE user_id = ?', [driverUserId]);
  if (!driverRows[0]) throw Object.assign(new Error('Driver profile not found'), { status: 404 });
  const driverId = driverRows[0].driver_id;

  // Verify driver has an active assignment for this parcel
  const [asgn] = await pool.execute(
    'SELECT assignment_id FROM delivery_assignment WHERE parcel_id = ? AND driver_id = ? AND is_active = TRUE',
    [fields.parcel_id, driverId]
  );
  if (!asgn[0]) throw Object.assign(new Error('No active assignment found for this parcel and driver'), { status: 400 });

  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();

    const [result] = await conn.execute(
      `INSERT INTO delivery_exception (parcel_id, driver_id, reason_id, details, next_action)
       VALUES (?, ?, ?, ?, ?)`,
      [fields.parcel_id, driverId, fields.reason_id, fields.details || null, fields.next_action || null]
    );

    // Update parcel status to 'exception'
    const [parcelRows] = await conn.execute('SELECT current_status FROM parcel WHERE parcel_id = ?', [fields.parcel_id]);
    await conn.execute(
      "UPDATE parcel SET current_status = 'exception' WHERE parcel_id = ?",
      [fields.parcel_id]
    );

    await conn.execute(
      `INSERT INTO shipment_status_history (parcel_id, previous_status, new_status, changed_by, remarks)
       VALUES (?, ?, 'exception', ?, ?)`,
      [fields.parcel_id, parcelRows[0].current_status, driverUserId, fields.details || 'Delivery exception reported']
    );

    await conn.commit();

    const record = await getExceptionById(result.insertId);
    await writeAuditLog({ userId: driverUserId, action: 'CREATE', entityType: 'delivery_exception', entityId: result.insertId, newValue: record, ipAddress });
    return record;
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
  }
}

async function resolveException(exceptionId, fields, actorId, ipAddress) {
  const old = await getExceptionById(exceptionId);
  if (old.exception_status === 'resolved' || old.exception_status === 'closed') {
    throw Object.assign(new Error('Exception is already resolved or closed'), { status: 400 });
  }

  await pool.execute(
    `UPDATE delivery_exception
     SET exception_status = 'resolved', resolved_by = ?, resolved_at = NOW(),
         next_action = COALESCE(?, next_action),
         details = COALESCE(?, details)
     WHERE exception_id = ?`,
    [actorId, fields.next_action || null, fields.details || null, exceptionId]
  );

  const updated = await getExceptionById(exceptionId);
  await writeAuditLog({ userId: actorId, action: 'RESOLVE', entityType: 'delivery_exception', entityId: exceptionId, oldValue: old, newValue: updated, ipAddress });
  return updated;
}

async function updateException(exceptionId, fields, actorId, ipAddress) {
  const old = await getExceptionById(exceptionId);
  const updates = [];
  const values = [];

  if (fields.exception_status !== undefined) { updates.push('exception_status = ?'); values.push(fields.exception_status); }
  if (fields.next_action !== undefined)      { updates.push('next_action = ?');      values.push(fields.next_action); }
  if (fields.details !== undefined)          { updates.push('details = ?');           values.push(fields.details); }

  values.push(exceptionId);
  await pool.execute(`UPDATE delivery_exception SET ${updates.join(', ')} WHERE exception_id = ?`, values);

  const updated = await getExceptionById(exceptionId);
  await writeAuditLog({ userId: actorId, action: 'UPDATE', entityType: 'delivery_exception', entityId: exceptionId, oldValue: old, newValue: updated, ipAddress });
  return updated;
}

module.exports = { getAllExceptions, getExceptionById, createException, resolveException, updateException };
