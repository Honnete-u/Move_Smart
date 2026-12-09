'use strict';

/**
 * Convert an array of flat objects to a CSV string.
 * Handles values that contain commas, quotes, or newlines.
 *
 * @param {object[]} rows
 * @returns {string}
 */
function toCSV(rows) {
  if (!rows || rows.length === 0) return '';

  const headers = Object.keys(rows[0]);

  const escape = (val) => {
    if (val === null || val === undefined) return '';
    const str = String(val);
    // Wrap in quotes if it contains commas, quotes, or newlines
    if (str.includes(',') || str.includes('"') || str.includes('\n')) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };

  const lines = [
    headers.map(escape).join(','),
    ...rows.map((row) => headers.map((h) => escape(row[h])).join(',')),
  ];

  return lines.join('\r\n');
}

/**
 * Send a CSV response with the correct headers.
 *
 * @param {object} res  - Express response
 * @param {object[]} rows
 * @param {string} filename  - e.g. 'parcels-export'
 */
function sendCSV(res, rows, filename) {
  const csv = toCSV(rows);
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', `attachment; filename="${filename}-${Date.now()}.csv"`);
  res.send('\uFEFF' + csv); // BOM for Excel UTF-8 compatibility
}

module.exports = { toCSV, sendCSV };
