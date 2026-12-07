'use strict';

const Joi = require('joi');

const createDriverSchema = Joi.object({
  user_id: Joi.number().integer().positive().required(),
  license_number: Joi.string().max(80).required(),
  vehicle_id: Joi.number().integer().positive().allow(null).optional(),
  driver_status: Joi.string().valid('available', 'on_delivery', 'off_duty').default('available'),
});

const updateDriverSchema = Joi.object({
  license_number: Joi.string().max(80).optional(),
  vehicle_id: Joi.number().integer().positive().allow(null).optional(),
  driver_status: Joi.string().valid('available', 'on_delivery', 'off_duty').optional(),
  is_active: Joi.boolean().optional(),
}).min(1);

module.exports = { createDriverSchema, updateDriverSchema };
