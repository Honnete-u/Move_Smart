'use strict';

const service = require('./reports.service');
const { sendCSV } = require('../../utils/csvExport');

function getDateParams(query) {
  return {
    dateFrom: query.date_from || null,
    dateTo:   query.date_to   || null,
  };
}

// ── Parcels export ───────────────────────────────────────

async function exportParcels(req, res, next) {
  try {
    const { date_from, date_to, status, priority, format } = req.query;
    const rows = await service.getParcelsForExport({
      dateFrom: date_from || null,
      dateTo: date_to || null,
      status: status || null,
      priority: priority || null,
    });

    if (format === 'csv') {
      return sendCSV(res, rows, 'parcels');
    }
    res.json({ success: true, total: rows.length, data: rows });
  } catch (err) { next(err); }
}

// ── Driver performance report ────────────────────────────

async function driverPerformance(req, res, next) {
  try {
    const { date_from, date_to, format } = req.query;
    const rows = await service.getDriverPerformanceReport({
      dateFrom: date_from || null,
      dateTo: date_to || null,
    });

    if (format === 'csv') {
      return sendCSV(res, rows, 'driver-performance');
    }
    res.json({ success: true, total: rows.length, data: rows });
  } catch (err) { next(err); }
}

// ── Exceptions report ────────────────────────────────────

async function exceptionsReport(req, res, next) {
  try {
    const { date_from, date_to, exception_status, format } = req.query;
    const rows = await service.getExceptionsReport({
      dateFrom: date_from || null,
      dateTo: date_to || null,
      exception_status: exception_status || null,
    });

    if (format === 'csv') {
      return sendCSV(res, rows, 'exceptions');
    }
    res.json({ success: true, total: rows.length, data: rows });
  } catch (err) { next(err); }
}

module.exports = { exportParcels, driverPerformance, exceptionsReport };
