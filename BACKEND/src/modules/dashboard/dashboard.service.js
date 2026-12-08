'use strict';

const pool = require('../../config/db');

/**
 * Overview counts — top-level KPIs for the dashboard header.
 */
async function getOverview() {
  const [[parcels]] = await pool.execute(`
    SELECT
      COUNT(*)                                             AS total_parcels,
      SUM(current_status = 'registered')                  AS registered,
      SUM(current_status = 'pending_pickup')              AS pending_pickup,
      SUM(current_status = 'in_transit')                  AS in_transit,
      SUM(current_status = 'out_for_delivery')            AS out_for_delivery,
      SUM(current_status = 'delivered')                   AS delivered,
      SUM(current_status = 'exception')                   AS exception,
      SUM(current_status = 'cancelled')                   AS cancelled
    FROM parcel
  `);

  const [[drivers]] = await pool.execute(`
    SELECT
      COUNT(*)                               AS total_drivers,
      SUM(driver_status = 'available')       AS available,
      SUM(driver_status = 'on_delivery')     AS on_delivery,
      SUM(driver_status = 'off_duty')        AS off_duty,
      SUM(is_active = TRUE)                  AS active_drivers
    FROM driver
  `);

  const [[vehicles]] = await pool.execute(`
    SELECT
      COUNT(*)               AS total_vehicles,
      SUM(is_active = TRUE)  AS active_vehicles
    FROM vehicle
  `);

  const [[exceptions]] = await pool.execute(`
    SELECT
      COUNT(*)                               AS total_exceptions,
      SUM(exception_status = 'open')         AS open_exceptions,
      SUM(exception_status = 'in_review')    AS in_review,
      SUM(exception_status = 'resolved')     AS resolved
    FROM delivery_exception
  `);

  return { parcels, drivers, vehicles, exceptions };
}

/**
 * Parcel registrations per day for the last N days.
 */
async function getParcelTrend(days = 30) {
  const [rows] = await pool.execute(`
    SELECT
      DATE(created_at)        AS day,
      COUNT(*)                AS total,
      SUM(current_status = 'delivered') AS delivered
    FROM parcel
    WHERE created_at >= DATE_SUB(CURDATE(), INTERVAL ? DAY)
    GROUP BY DATE(created_at)
    ORDER BY day ASC
  `, [days]);
  return rows;
}

/**
 * Delivery performance: delivered vs exception vs cancelled in the last N days.
 */
async function getDeliveryPerformance(days = 30) {
  const [rows] = await pool.execute(`
    SELECT
      DATE(sh.changed_at)   AS day,
      sh.new_status         AS status,
      COUNT(*)              AS count
    FROM shipment_status_history sh
    WHERE sh.new_status IN ('delivered', 'exception', 'cancelled')
      AND sh.changed_at >= DATE_SUB(CURDATE(), INTERVAL ? DAY)
    GROUP BY DATE(sh.changed_at), sh.new_status
    ORDER BY day ASC, sh.new_status
  `, [days]);
  return rows;
}

/**
 * Top drivers by deliveries completed (all time or last N days).
 */
async function getTopDrivers(limit = 10, days = null) {
  const dateFilter = days
    ? `AND dc.submitted_at >= DATE_SUB(CURDATE(), INTERVAL ${parseInt(days)} DAY)`
    : '';

  const [rows] = await pool.execute(`
    SELECT
      d.driver_id,
      u.full_name         AS driver_name,
      u.phone             AS driver_phone,
      v.plate_number,
      COUNT(dc.confirmation_id) AS deliveries_completed
    FROM delivery_confirmation dc
    JOIN driver d  ON d.driver_id  = dc.driver_id
    JOIN user u    ON u.user_id    = d.user_id
    LEFT JOIN vehicle v ON v.vehicle_id = d.vehicle_id
    WHERE 1=1 ${dateFilter}
    GROUP BY d.driver_id, u.full_name, u.phone, v.plate_number
    ORDER BY deliveries_completed DESC
    LIMIT ?
  `, [limit]);
  return rows;
}

/**
 * Parcels by area — top pickup and destination areas.
 */
async function getAreaStats(limit = 10) {
  const [pickup] = await pool.execute(`
    SELECT pickup_area AS area, COUNT(*) AS total
    FROM parcel
    GROUP BY pickup_area
    ORDER BY total DESC
    LIMIT ?
  `, [limit]);

  const [destination] = await pool.execute(`
    SELECT destination_area AS area, COUNT(*) AS total
    FROM parcel
    GROUP BY destination_area
    ORDER BY total DESC
    LIMIT ?
  `, [limit]);

  return { top_pickup_areas: pickup, top_destination_areas: destination };
}

/**
 * Parcel breakdown by category.
 */
async function getParcelsByCategory() {
  const [rows] = await pool.execute(`
    SELECT
      pc.name         AS category,
      COUNT(p.parcel_id)              AS total,
      SUM(p.current_status = 'delivered')  AS delivered,
      SUM(p.current_status = 'exception')  AS exception
    FROM parcel_category pc
    LEFT JOIN parcel p ON p.category_id = pc.category_id
    GROUP BY pc.category_id, pc.name
    ORDER BY total DESC
  `);
  return rows;
}

/**
 * Exception breakdown by reason.
 */
async function getExceptionsByReason() {
  const [rows] = await pool.execute(`
    SELECT
      er.label          AS reason,
      COUNT(de.exception_id)                           AS total,
      SUM(de.exception_status = 'open')                AS open,
      SUM(de.exception_status = 'resolved')            AS resolved
    FROM exception_reason er
    LEFT JOIN delivery_exception de ON de.reason_id = er.reason_id
    GROUP BY er.reason_id, er.label
    ORDER BY total DESC
  `);
  return rows;
}

/**
 * Today's activity snapshot — useful for the ops team at start of day.
 */
async function getTodaySnapshot() {
  const [[today]] = await pool.execute(`
    SELECT
      SUM(current_status = 'registered')      AS new_registrations,
      SUM(current_status = 'pending_pickup')  AS pending_pickup,
      SUM(current_status = 'in_transit')      AS in_transit,
      SUM(current_status = 'out_for_delivery')AS out_for_delivery,
      SUM(current_status = 'delivered')       AS delivered_today,
      SUM(current_status = 'exception')       AS exceptions_today
    FROM parcel
    WHERE DATE(created_at) = CURDATE()
  `);

  const [[deliveredToday]] = await pool.execute(`
    SELECT COUNT(*) AS count
    FROM delivery_confirmation
    WHERE DATE(submitted_at) = CURDATE()
  `);

  const [[openExceptions]] = await pool.execute(`
    SELECT COUNT(*) AS count
    FROM delivery_exception
    WHERE exception_status = 'open'
  `);

  const [[unacknowledgedAssignments]] = await pool.execute(`
    SELECT COUNT(*) AS count
    FROM delivery_assignment
    WHERE assignment_status = 'assigned' AND is_active = TRUE
  `);

  return {
    parcels_registered_today: today.new_registrations,
    parcels_pending_pickup: today.pending_pickup,
    parcels_in_transit: today.in_transit,
    parcels_out_for_delivery: today.out_for_delivery,
    deliveries_confirmed_today: deliveredToday.count,
    open_exceptions: openExceptions.count,
    unacknowledged_assignments: unacknowledgedAssignments.count,
  };
}

/**
 * Priority breakdown of active (non-delivered, non-cancelled) parcels.
 */
async function getActiveParcelsbyPriority() {
  const [rows] = await pool.execute(`
    SELECT
      priority,
      COUNT(*) AS total
    FROM parcel
    WHERE current_status NOT IN ('delivered', 'cancelled')
    GROUP BY priority
    ORDER BY FIELD(priority, 'urgent', 'high', 'normal', 'low')
  `);
  return rows;
}

/**
 * Recent activity feed — last N status changes across all parcels.
 */
async function getRecentActivity(limit = 20) {
  const [rows] = await pool.execute(`
    SELECT
      sh.history_id,
      sh.previous_status,
      sh.new_status,
      sh.changed_at,
      sh.remarks,
      p.tracking_reference,
      p.pickup_area,
      p.destination_area,
      u.full_name     AS changed_by,
      r.name          AS changed_by_role
    FROM shipment_status_history sh
    JOIN parcel p ON p.parcel_id = sh.parcel_id
    JOIN user u   ON u.user_id   = sh.changed_by
    JOIN role r   ON r.role_id   = u.role_id
    ORDER BY sh.changed_at DESC
    LIMIT ?
  `, [limit]);
  return rows;
}

module.exports = {
  getOverview,
  getParcelTrend,
  getDeliveryPerformance,
  getTopDrivers,
  getAreaStats,
  getParcelsByCategory,
  getExceptionsByReason,
  getTodaySnapshot,
  getActiveParcelsbyPriority,
  getRecentActivity,
};
