'use strict';

/**
 * Joi validation middleware factory.
 * Usage: validate(schema) — validates req.body against the Joi schema.
 * Returns 422 with field-level errors on failure.
 */
function validate(schema) {
  return (req, res, next) => {
    const { error, value } = schema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true,
    });

    if (error) {
      const details = error.details.map((d) => ({
        field: d.path.join('.'),
        message: d.message.replace(/['"]/g, ''),
      }));
      return res.status(422).json({ success: false, message: 'Validation failed', errors: details });
    }

    req.body = value; // Use the sanitized value
    next();
  };
}

module.exports = { validate };
