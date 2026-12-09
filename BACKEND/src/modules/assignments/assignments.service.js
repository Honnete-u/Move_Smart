'use strict';

const pool = require('../../config/db');
const { writeAuditLog } = require('../../utils/auditLog');
const { createNotification } = require('../notifications/notifications.service');

const ASSIGN_COLS = `
  da.assignment_id, da.assignment_status, da.is_active,
  da.assigned_at, da.acknowledged_at, da.reassign_reason,
  p.parcel_id, p.tracking_reference, p.current_status AS parcel_status,
  p.pickup_area, p.destination_area, p.priority,
  d.driver_id,
  u_driver.full_name AS driver_name, u_driver.phone AS driver_phone,
  u_assigned.user_id AS assigned_by_id, u_assigned.full_name AS assigned_by_name`;

async function getAllAssignments({ page = 1, limit = 20, driver_id = null, assignment_status = null, parcel_id = null }) {
  const offset = (page - 1) * limit;
  const conditions = ['1=1'];
  const params = [];

  if (driver_id)          { conditions.push('da.driver_id = ?');          params.push(driver_id); }
  if (assignment_status)  { conditions.push('da.assignment_status = ?');   params.push(assignment_status); }
  if (parcel_id)          { conditions.push('da.parcel_id = ?');           params.push(parcel_id); }

  const where = conditions.join(' AND ');

  const [countRows] = await pool.execute(
    `SELECT COUNT(*) AS total FROM delivery_assignment da WHERE ${where}`, params
  );
  const total = countRows[0].total;

  const [rows] = await pool.execute(
    `SELECT ${ASSIGN_COLS}
     FROM delivery_assignment da
     JOIN parcel p ON p.parcel_id = da.parcel_id
     JOIN driver d ON d.driver_id = da.driver_id
     JOIN user u_driver ON u_driver.user_id = d.user_id
     JOIN user u_assigned ON u_assigned.user_id = da.assigned_by
     WHERE ${where}
     ORDER BY da.assigned_at DESC
     LIMIT ? OFFSET ?`,
    [...params, limit, offset]
  );
  return { data: rows, total, page, limit, totalPages: Math.ceil(total / limit) };
}

async function getAssignmentById(assignmentId, driverUserId = null) {
  const driverFilter = driverUserId === null ? '' : ' AND d.user_id = ?';
  const params = driverUserId === null ? [assignmentId] : [assignmentId, driverUserId];
  const [rows] = await pool.execute(
    `SELECT ${ASSIGN_COLS}
     FROM delivery_assignment da
     JOIN parcel p ON p.parcel_id = da.parcel_id
     JOIN driver d ON d.driver_id = da.driver_id
     JOIN user u_driver ON u_driver.user_id = d.user_id
     JOIN user u_assigned ON u_assigned.user_id = da.assigned_by
     WHERE da.assignment_id = ?${driverFilter}`,
    params
  );
  if (!rows[0]) throw Object.assign(new Error('Assignment not found'), { status: 404 });
  return rows[0];
}

async function createAssignment(fields, actorId, ipAddress) {
  // Deactivate any existing active assignment for this parcel (re-assignment scenario)
  const [existing] = await pool.execute(
    'SELECT assignment_id FROM delivery_assignment WHERE parcel_id = ? AND is_active = TRUE',
    [fields.parcel_id]
  );

  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();

    if (existing.length > 0) {
      await conn.execute(
        'UPDATE delivery_assignment SET is_active = FALSE, assignment_status = ? WHERE parcel_id = ? AND is_active = TRUE',
        ['cancelled', fields.parcel_id]
      );
    }

    const [result] = await conn.execute(
      `INSERT INTO delivery_assignment (parcel_id, driver_id, assigned_by, reassign_reason)
       VALUES (?, ?, ?, ?)`,
      [fields.parcel_id, fields.driver_id, actorId, fields.reassign_reason || null]
    );

    // Update driver status to on_delivery
    await conn.execute(
      "UPDATE driver SET driver_status = 'on_delivery' WHERE driver_id = ?",
      [fields.driver_id]
    );

    await conn.commit();

    const assignment = await getAssignmentById(result.insertId);
    await writeAuditLog({ userId: actorId, action: 'CREATE', entityType: 'delivery_assignment', entityId: result.insertId, newValue: assignment, ipAddress });

    // Notify the driver about their new assignment
    const [driverUserRows] = await pool.execute(
      'SELECT user_id FROM driver WHERE driver_id = ?', [fields.driver_id]
    );
    if (driverUserRows[0]) {
      await createNotification({
        userId: driverUserRows[0].user_id,
        title: 'New Delivery Assignment',
        body: `You have been assigned parcel ${assignment.tracking_reference} — ${assignment.pickup_area} → ${assignment.destination_area}`,
        type: 'info',
        entityType: 'delivery_assignment',
        entityId: result.insertId,
      });
    }

    return assignment;
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
  }
}

async function acknowledgeAssignment(assignmentId, driverUserId, ipAddress) {
  // Confirm this driver owns the assignment
  const [rows] = await pool.execute(
    `SELECT da.assignment_id, da.assignment_status, da.driver_id
     FROM delivery_assignment da
     JOIN driver d ON d.driver_id = da.driver_id
     WHERE da.assignment_id = ? AND d.user_id = ?`,
    [assignmentId, driverUserId]
  );
  if (!rows[0]) throw Object.assign(new Error('Assignment not found or not yours'), { status: 404 });
  if (rows[0].assignment_status !== 'assigned') {
    throw Object.assign(new Error('Assignment can only be acknowledged when in assigned status'), { status: 400 });
  }

  await pool.execute(
    "UPDATE delivery_assignment SET assignment_status = 'acknowledged', acknowledged_at = NOW() WHERE assignment_id = ?",
    [assignmentId]
  );

  await writeAuditLog({ userId: driverUserId, action: 'ACKNOWLEDGE', entityType: 'delivery_assignment', entityId: assignmentId, ipAddress });
  return getAssignmentById(assignmentId);
}

async function updateAssignment(assignmentId, fields, actorId, ipAddress) {
  const old = await getAssignmentById(assignmentId);
  const updates = [];
  const values = [];

  if (fields.assignment_status !== undefined) { updates.push('assignment_status = ?'); values.push(fields.assignment_status); }
  if (fields.reassign_reason !== undefined)   { updates.push('reassign_reason = ?');   values.push(fields.reassign_reason); }
  if (fields.is_active !== undefined)         { updates.push('is_active = ?');          values.push(fields.is_active); }

  values.push(assignmentId);
  await pool.execute(`UPDATE delivery_assignment SET ${updates.join(', ')} WHERE assignment_id = ?`, values);

  const updated = await getAssignmentById(assignmentId);
  await writeAuditLog({ userId: actorId, action: 'UPDATE', entityType: 'delivery_assignment', entityId: assignmentId, oldValue: old, newValue: updated, ipAddress });
  return updated;
}

async function getMyAssignments(driverUserId, { page = 1, limit = 20, assignment_status = null }) {
  const offset = (page - 1) * limit;
  const conditions = ['d.user_id = ?', 'da.is_active = TRUE'];
  const params = [driverUserId];

  if (assignment_status) { conditions.push('da.assignment_status = ?'); params.push(assignment_status); }

  const where = conditions.join(' AND ');

  const [countRows] = await pool.execute(
    `SELECT COUNT(*) AS total
     FROM delivery_assignment da
     JOIN driver d ON d.driver_id = da.driver_id
     WHERE ${where}`, params
  );
  const total = countRows[0].total;

  const [rows] = await pool.execute(
    `SELECT ${ASSIGN_COLS}
     FROM delivery_assignment da
     JOIN parcel p ON p.parcel_id = da.parcel_id
     JOIN driver d ON d.driver_id = da.driver_id
     JOIN user u_driver ON u_driver.user_id = d.user_id
     JOIN user u_assigned ON u_assigned.user_id = da.assigned_by
     WHERE ${where}
     ORDER BY da.assigned_at DESC
     LIMIT ? OFFSET ?`,
    [...params, limit, offset]
  );
  return { data: rows, total, page, limit, totalPages: Math.ceil(total / limit) };
}

module.exports = { getAllAssignments, getAssignmentById, createAssignment, acknowledgeAssignment, updateAssignment, getMyAssignments };
