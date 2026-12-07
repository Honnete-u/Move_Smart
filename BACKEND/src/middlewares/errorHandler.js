'use strict';

const logger = require('../utils/logger');

/**
 * Central error handler — must be the last middleware registered in app.js.
 */
function errorHandler(err, req, res, next) { // eslint-disable-line no-unused-vars
  // MySQL duplicate entry
  if (err.code === 'ER_DUP_ENTRY') {
    return res.status(409).json({
      success: false,
      message: 'A record with that value already exists',
    });
  }

  // MySQL FK constraint violation
  if (err.code === 'ER_NO_REFERENCED_ROW_2') {
    return res.status(400).json({
      success: false,
      message: 'Referenced resource does not exist',
    });
  }

  logger.error('Unhandled error', {
    error: err.message,
    stack: err.stack,
    path: req.path,
    method: req.method,
  });

  const status = err.status || 500;
  const message = process.env.NODE_ENV === 'production' ? 'Internal server error' : err.message;

  res.status(status).json({ success: false, message });
}

module.exports = { errorHandler };
