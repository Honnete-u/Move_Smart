'use strict';

const { v4: uuidv4 } = require('uuid');

/**
 * Attach a unique request ID to every request.
 * Reads X-Request-ID from incoming headers if present (from a proxy/gateway),
 * otherwise generates a new UUID.
 * The ID is set on req.requestId and echoed back in the response header.
 */
function requestId(req, res, next) {
  const id = req.headers['x-request-id'] || uuidv4();
  req.requestId = id;
  res.setHeader('X-Request-ID', id);
  next();
}

module.exports = { requestId };
