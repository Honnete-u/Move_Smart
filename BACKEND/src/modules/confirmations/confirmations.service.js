'use strict';

const pool = require('../../config/db');
const { writeAuditLog } = require('../../utils/auditLog');
const { isTransitionAllowed } = require('../../utils/statusTransition');

const CONFIRM_COLS = `
  dc.confirmation_id, dc.submitted_at, dc.delivered_at, dc.delivery_note,
  p.parcel_id, p.tracking_reference, p.current_status,
  p.recipient_name, p.destination_address,
  d.driver_id, u.full_name AS driver_name`;

async function getAllConfirmations({ page = 1, limit = 20 }) {
  const offset = (page - 1) * limit;
  const [countRows] = await pool.execute('SELECT COUNT(*) AS total FROM delivery_confirmation');
  const total = countRows[0].total;

  const [rows] = await pool.execute(
    `SELECT ${CONFIRM_COLS}
     FROM delivery_confirmation dc
     JOIN parcel p ON p.parcel_id = dc.parcel_id
     JOIN driver d ON d.driver_id = dc.driver_id
     JOIN user u ON u.user_id = d.user_id
     ORDER BY dc.submitted_at DESC
     LIMIT ? OFFSET ?`,
    [limit, offset]
  );
  return { data: rows, total, page, limit, totalPages: Math.ceil(total / limit) };
}

async function getConfirmationById(confirmationId, driverUserId = null) {
  const driverFilter = driverUserId === null ? '' : ' AND u.user_id = ?';
  const params = driverUserId === null ? [confirmationId] : [confirmationId, driverUserId];
  const [rows] = await pool.execute(
    `SELECT ${CONFIRM_COLS}
     FROM delivery_confirmation dc
     JOIN parcel p ON p.parcel_id = dc.parcel_id
     JOIN driver d ON d.driver_id = dc.driver_id
     JOIN user u ON u.user_id = d.user_id
     WHERE dc.confirmation_id = ?${driverFilter}`,
    params
  );
  if (!rows[0]) throw Object.assign(new Error('Confirmation not found'), { status: 404 });
  return rows[0];
}

async function getConfirmationByParcel(parcelId, driverUserId = null) {
  const driverFilter = driverUserId === null ? '' : ' AND u.user_id = ?';
  const params = driverUserId === null ? [parcelId] : [parcelId, driverUserId];
  const [rows] = await pool.execute(
    `SELECT ${CONFIRM_COLS}
     FROM delivery_confirmation dc
     JOIN parcel p ON p.parcel_id = dc.parcel_id
     JOIN driver d ON d.driver_id = dc.driver_id
     JOIN user u ON u.user_id = d.user_id
     WHERE dc.parcel_id = ?${driverFilter}`,
    params
  );
  if (!rows[0]) throw Object.assign(new Error('Confirmation not found for this parcel'), { status: 404 });
  return rows[0];
}

async function createConfirmation(fields, driverUserId, roleName, ipAddress) {
  // Find driver record
  const [driverRows] = await pool.execute(
    'SELECT driver_id FROM driver WHERE user_id = ?', [driverUserId]
  );
  if (!driverRows[0]) throw Object.assign(new Error('Driver profile not found'), { status: 404 });
  const driverId = driverRows[0].driver_id;

  // Verify active assignment
  const [asgn] = await pool.execute(
    `SELECT assignment_id FROM delivery_assignment
     WHERE parcel_id = ? AND driver_id = ? AND is_active = TRUE`,
    [fields.parcel_id, driverId]
  );
  if (!asgn[0]) throw Object.assign(new Error('No active assignment found for this parcel and driver'), { status: 400 });

  // Verify status transition
  const [parcelRows] = await pool.execute('SELECT current_status FROM parcel WHERE parcel_id = ?', [fields.parcel_id]);
  if (!parcelRows[0]) throw Object.assign(new Error('Parcel not found'), { status: 404 });

  const allowed = await isTransitionAllowed(parcelRows[0].current_status, 'delivered', roleName);
  if (!allowed) {
    throw Object.assign(
      new Error(`Cannot confirm delivery — parcel status '${parcelRows[0].current_status}' cannot transition to 'delivered' for role '${roleName}'`),
      { status: 400 }
    );
  }

  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();

    const [result] = await conn.execute(
      `INSERT INTO delivery_confirmation (parcel_id, driver_id, delivered_at, delivery_note)
       VALUES (?, ?, ?, ?)`,
      [fields.parcel_id, driverId, fields.delivered_at || null, fields.delivery_note || null]
    );

    // Update parcel status to delivered
    await conn.execute(
      "UPDATE parcel SET current_status = 'delivered' WHERE parcel_id = ?",
      [fields.parcel_id]
    );

    // Log status history
    await conn.execute(
      `INSERT INTO shipment_status_history (parcel_id, previous_status, new_status, changed_by, remarks)
       VALUES (?, ?, 'delivered', ?, ?)`,
      [fields.parcel_id, parcelRows[0].current_status, driverUserId, fields.delivery_note || 'Delivery confirmed by driver']
    );

    // Mark assignment completed
    await conn.execute(
      "UPDATE delivery_assignment SET assignment_status = 'completed', is_active = FALSE WHERE parcel_id = ? AND driver_id = ? AND is_active = TRUE",
      [fields.parcel_id, driverId]
    );

    // Free up driver
    await conn.execute(
      "UPDATE driver SET driver_status = 'available' WHERE driver_id = ?",
      [driverId]
    );

    await conn.commit();

    const confirmation = await getConfirmationById(result.insertId);
    await writeAuditLog({ userId: driverUserId, action: 'DELIVERY_CONFIRMED', entityType: 'parcel', entityId: fields.parcel_id, newValue: { status: 'delivered' }, ipAddress });
    return confirmation;
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
  }
}

module.exports = { getAllConfirmations, getConfirmationById, getConfirmationByParcel, createConfirmation };
