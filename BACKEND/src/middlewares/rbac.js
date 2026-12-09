'use strict';

/**
 * Role-Based Access Control middleware.
 * Usage: authorize('Admin', 'Dispatcher')
 * Accepts one or more role names as arguments.
 */
function authorize(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ success: false, message: 'Not authenticated' });
    }

    if (!allowedRoles.includes(req.user.roleName)) {
      return res.status(403).json({
        success: false,
        message: `Access denied. Required role(s): ${allowedRoles.join(', ')}`,
      });
    }

    next();
  };
}

module.exports = { authorize };
