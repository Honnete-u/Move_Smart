'use strict';

/**
 * Sanitize query parameters and body fields to prevent common injection patterns.
 * This runs AFTER body parsing and BEFORE route handlers.
 *
 * We use parameterized queries throughout (mysql2), so SQL injection via
 * query values is already prevented. This middleware adds a defence-in-depth
 * layer that strips null bytes and rejects payloads with suspicious patterns.
 */

const DANGEROUS_PATTERNS = [
  /\0/g,              // null bytes
  /<script\b/i,       // XSS script tags
  /javascript:/i,     // javascript: URIs
  /on\w+\s*=/i,       // inline event handlers (onclick=, onerror=, etc.)
];

function sanitizeValue(value) {
  if (typeof value !== 'string') return value;
  let sanitized = value;
  for (const pattern of DANGEROUS_PATTERNS) {
    sanitized = sanitized.replace(pattern, '');
  }
  return sanitized.trim();
}

function sanitizeObject(obj) {
  if (!obj || typeof obj !== 'object') return obj;
  for (const key of Object.keys(obj)) {
    if (typeof obj[key] === 'string') {
      obj[key] = sanitizeValue(obj[key]);
    } else if (typeof obj[key] === 'object' && obj[key] !== null) {
      sanitizeObject(obj[key]);
    }
  }
  return obj;
}

function sanitize(req, res, next) {
  if (req.body)  sanitizeObject(req.body);
  if (req.query) sanitizeObject(req.query);
  if (req.params) sanitizeObject(req.params);
  next();
}

module.exports = { sanitize };
