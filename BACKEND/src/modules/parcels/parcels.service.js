'use strict';

const pool = require('../../config/db');
const { writeAuditLog } = require('../../utils/auditLog');
const { generateTrackingReference } = require('../../utils/trackingRef');
const { createNotification } = require('../notifications/notifications.service');

const PARCEL_COLS = `
  p.parcel_id, p.tracking_reference, p.current_status, p.priority,
  p.sender_name, p.sender_phone, p.sender_email,
  p.recipient_name, p.recipient_phone,
  p.pickup_address, p.destination_address,
  p.pickup_area, p.destination_area,
  p.weight_kg, p.description, p.delivery_instructions, p.internal_notes,
  p.created_at, p.updated_at,
  pc.category_id, pc.name AS category_name,
  u.user_id AS registered_by_id, u.full_name AS registered_by_name`;

async function getAllParcels({ page = 1, limit = 20, status = null, priority = null, search = '', area = null }) {
  const offset = (page - 1) * limit;
  const conditions = ['1=1'];
  const params = [];

  if (status)   { conditions.push('p.current_status = ?'); params.push(status); }
  if (priority) { conditions.push('p.priority = ?');       params.push(priority); }
  if (area)     { conditions.push('(p.pickup_area = ? OR p.destination_area = ?)'); params.push(area, area); }
  if (search) {
    conditions.push(`(p.tracking_reference LIKE ? OR p.sender_name LIKE ?
      OR p.recipient_name LIKE ? OR p.sender_phone LIKE ? OR p.recipient_phone LIKE ?)`);
    const like = `%${search}%`;
    params.push(like, like, like, like, like);
  }

  const where = conditions.join(' AND ');

  const [countRows] = await pool.execute(
    `SELECT COUNT(*) AS total FROM parcel p WHERE ${where}`, params
  );
  const total = countRows[0].total;

  const [rows] = await pool.execute(
    `SELECT ${PARCEL_COLS}
     FROM parcel p
     JOIN parcel_category pc ON pc.category_id = p.category_id
     JOIN user u ON u.user_id = p.registered_by
     WHERE ${where}
     ORDER BY p.created_at DESC
     LIMIT ? OFFSET ?`,
    [...params, limit, offset]
  );
  return { data: rows, total, page, limit, totalPages: Math.ceil(total / limit) };
}

async function getParcelById(parcelId, driverUserId = null) {
  const driverFilter = driverUserId === null ? '' : `
       AND EXISTS (
         SELECT 1 FROM delivery_assignment da
         JOIN driver d ON d.driver_id = da.driver_id
         WHERE da.parcel_id = p.parcel_id AND d.user_id = ?
       )`;
  const params = driverUserId === null ? [parcelId] : [parcelId, driverUserId];
  const [rows] = await pool.execute(
    `SELECT ${PARCEL_COLS}
     FROM parcel p
     JOIN parcel_category pc ON pc.category_id = p.category_id
     JOIN user u ON u.user_id = p.registered_by
     WHERE p.parcel_id = ?${driverFilter}`,
    params
  );
  if (!rows[0]) throw Object.assign(new Error('Parcel not found'), { status: 404 });
  return rows[0];
}

async function getParcelByTracking(trackingRef) {
  const [rows] = await pool.execute(
    `SELECT p.parcel_id, p.tracking_reference, p.current_status, p.priority,
            p.pickup_area, p.destination_area, p.created_at, p.updated_at,
            pc.name AS category_name
     FROM parcel p
     JOIN parcel_category pc ON pc.category_id = p.category_id
     WHERE p.tracking_reference = ?`,
    [trackingRef]
  );
  if (!rows[0]) throw Object.assign(new Error('Parcel not found'), { status: 404 });
  return rows[0];
}

async function createParcel(fields, actorId, ipAddress) {
  // Generate unique tracking reference
  let trackingRef;
  let attempts = 0;
  do {
    trackingRef = generateTrackingReference();
    const [existing] = await pool.execute(
      'SELECT parcel_id FROM parcel WHERE tracking_reference = ?', [trackingRef]
    );
    if (existing.length === 0) break;
    attempts++;
  } while (attempts < 5);

  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();

    const [result] = await conn.execute(
      `INSERT INTO parcel
        (category_id, registered_by, tracking_reference, sender_name, sender_phone, sender_email,
         recipient_name, recipient_phone, pickup_address, destination_address,
         pickup_area, destination_area, weight_kg, priority, description,
         delivery_instructions, internal_notes, current_status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'registered')`,
      [
        fields.category_id, actorId, trackingRef,
        fields.sender_name, fields.sender_phone, fields.sender_email || null,
        fields.recipient_name, fields.recipient_phone,
        fields.pickup_address, fields.destination_address,
        fields.pickup_area, fields.destination_area,
        fields.weight_kg, fields.priority || 'normal',
        fields.description || null, fields.delivery_instructions || null, fields.internal_notes || null,
      ]
    );

    // Record initial status history
    await conn.execute(
      `INSERT INTO shipment_status_history (parcel_id, previous_status, new_status, changed_by, remarks)
       VALUES (?, NULL, 'registered', ?, 'Parcel registered')`,
      [result.insertId, actorId]
    );

    await conn.commit();

    const parcel = await getParcelById(result.insertId);
    await writeAuditLog({ userId: actorId, action: 'CREATE', entityType: 'parcel', entityId: result.insertId, newValue: parcel, ipAddress, conn: null });
    return parcel;
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
  }
}

async function updateParcel(parcelId, fields, actorId, ipAddress) {
  const old = await getParcelById(parcelId);

  // Only allow edits on parcels that have not left 'registered' status
  if (!['registered', 'pending_pickup'].includes(old.current_status)) {
    throw Object.assign(new Error('Parcel can only be edited while in registered or pending_pickup status'), { status: 409 });
  }

  const updates = [];
  const values = [];

  const allowed = ['category_id','sender_name','sender_phone','sender_email','recipient_name',
    'recipient_phone','pickup_address','destination_address','pickup_area','destination_area',
    'weight_kg','priority','description','delivery_instructions','internal_notes'];

  for (const key of allowed) {
    if (fields[key] !== undefined) {
      updates.push(`${key} = ?`);
      values.push(fields[key]);
    }
  }

  values.push(parcelId);
  await pool.execute(`UPDATE parcel SET ${updates.join(', ')} WHERE parcel_id = ?`, values);

  const updated = await getParcelById(parcelId);
  await writeAuditLog({ userId: actorId, action: 'UPDATE', entityType: 'parcel', entityId: parcelId, oldValue: old, newValue: updated, ipAddress });
  return updated;
}

async function updateParcelStatus(parcelId, newStatus, remarks, actorId, roleName, ipAddress) {
  const conn = await pool.getConnection();
  let fromStatus;
  let parcel;
  try {
    await conn.beginTransaction();

    // Lock the parcel while checking its current state so concurrent updates
    // cannot both validate against the same old status.
    const [parcelRows] = await conn.execute(
      `SELECT p.current_status, p.tracking_reference, p.registered_by
       FROM parcel p
       WHERE p.parcel_id = ? FOR UPDATE`,
      [parcelId]
    );
    if (!parcelRows[0]) throw Object.assign(new Error('Parcel not found'), { status: 404 });
    parcel = parcelRows[0];
    fromStatus = parcel.current_status;

    if (fromStatus === newStatus) {
      throw Object.assign(new Error('Parcel is already in that status'), { status: 400 });
    }

    // A Driver may only move a parcel assigned to their own driver profile.
    // This prevents changing another driver's shipment by guessing its ID.
    if (roleName === 'Driver') {
      const [assignments] = await conn.execute(
        `SELECT da.assignment_id
         FROM delivery_assignment da
         JOIN driver d ON d.driver_id = da.driver_id
         WHERE da.parcel_id = ? AND d.user_id = ? AND da.is_active = TRUE
         LIMIT 1`,
        [parcelId, actorId]
      );
      if (!assignments[0]) {
        throw Object.assign(new Error('You can only update parcels assigned to you'), { status: 403 });
      }
    }

    // Check status_transition table inside the same transaction.
    const [transitions] = await conn.execute(
      `SELECT transition_id FROM status_transition
       WHERE from_status = ? AND to_status = ? AND allowed_role = ?`,
      [fromStatus, newStatus, roleName]
    );
    if (transitions.length === 0) {
      throw Object.assign(
        new Error(`Transition from '${fromStatus}' to '${newStatus}' is not allowed for role '${roleName}'`),
        { status: 400 }
      );
    }

    await conn.execute(
      'UPDATE parcel SET current_status = ? WHERE parcel_id = ?',
      [newStatus, parcelId]
    );

    await conn.execute(
      `INSERT INTO shipment_status_history (parcel_id, previous_status, new_status, changed_by, remarks)
       VALUES (?, ?, ?, ?, ?)`,
      [parcelId, fromStatus, newStatus, actorId, remarks || null]
    );

    await conn.commit();

    const updated = await getParcelById(parcelId);
    await writeAuditLog({
      userId: actorId,
      action: 'STATUS_CHANGE',
      entityType: 'parcel',
      entityId: parcelId,
      oldValue: { status: fromStatus },
      newValue: { status: newStatus },
      ipAddress,
    });

    // Notify the registering user about the status change
    await createNotification({
      userId: parcel.registered_by,
      title: `Parcel ${parcel.tracking_reference} — Status Updated`,
      body: `Status changed from '${fromStatus}' to '${newStatus}'${remarks ? ': ' + remarks : ''}`,
      type: newStatus === 'exception' ? 'warning' : newStatus === 'delivered' ? 'success' : 'info',
      entityType: 'parcel',
      entityId: parcelId,
    });

    return updated;
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
  }
}

module.exports = { getAllParcels, getParcelById, getParcelByTracking, createParcel, updateParcel, updateParcelStatus };
