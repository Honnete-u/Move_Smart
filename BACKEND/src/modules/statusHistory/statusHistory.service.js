'use strict';

const pool = require('../../config/db');

async function getHistoryByParcel(parcelId) {
  // Verify parcel exists first
  const [parcelCheck] = await pool.execute('SELECT parcel_id FROM parcel WHERE parcel_id = ?', [parcelId]);
  if (!parcelCheck[0]) throw Object.assign(new Error('Parcel not found'), { status: 404 });

  const [rows] = await pool.execute(
    `SELECT
       sh.history_id, sh.previous_status, sh.new_status,
       sh.changed_at, sh.remarks,
       u.user_id, u.full_name AS changed_by_name, r.name AS changed_by_role
     FROM shipment_status_history sh
     JOIN user u ON u.user_id = sh.changed_by
     JOIN role r ON r.role_id = u.role_id
     WHERE sh.parcel_id = ?
     ORDER BY sh.changed_at ASC`,
    [parcelId]
  );
  return rows;
}

async function getAllHistory({ page = 1, limit = 20, new_status = null }) {
  const offset = (page - 1) * limit;
  const conditions = ['1=1'];
  const params = [];

  if (new_status) { conditions.push('sh.new_status = ?'); params.push(new_status); }

  const where = conditions.join(' AND ');

  const [countRows] = await pool.execute(
    `SELECT COUNT(*) AS total FROM shipment_status_history sh WHERE ${where}`, params
  );
  const total = countRows[0].total;

  const [rows] = await pool.execute(
    `SELECT
       sh.history_id, sh.parcel_id, sh.previous_status, sh.new_status,
       sh.changed_at, sh.remarks,
       p.tracking_reference,
       u.full_name AS changed_by_name
     FROM shipment_status_history sh
     JOIN parcel p ON p.parcel_id = sh.parcel_id
     JOIN user u ON u.user_id = sh.changed_by
     WHERE ${where}
     ORDER BY sh.changed_at DESC
     LIMIT ? OFFSET ?`,
    [...params, limit, offset]
  );
  return { data: rows, total, page, limit, totalPages: Math.ceil(total / limit) };
}

module.exports = { getHistoryByParcel, getAllHistory };
