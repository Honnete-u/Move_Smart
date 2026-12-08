'use strict';

const { v4: uuidv4 } = require('uuid');

/**
 * Generate a unique tracking reference.
 * Format: MS-YYYYMMDD-XXXXXXXX  (MS = MoveSmart, 8 uppercase hex chars)
 * Example: MS-20260101-3F9A1B2C
 */
function generateTrackingReference() {
  const date = new Date();
  const datePart = date.toISOString().slice(0, 10).replace(/-/g, '');
  const randomPart = uuidv4().replace(/-/g, '').slice(0, 8).toUpperCase();
  return `MS-${datePart}-${randomPart}`;
}

module.exports = { generateTrackingReference };
