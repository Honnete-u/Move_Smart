'use strict';

const Joi = require('joi');

const createVehicleSchema = Joi.object({
  plate_number: Joi.string().max(30).required(),
  vehicle_type: Joi.string().max(80).required(),
  capacity_kg: Joi.number().positive().required(),
  is_active: Joi.boolean().default(true),
});

const updateVehicleSchema = Joi.object({
  plate_number: Joi.string().max(30).optional(),
  vehicle_type: Joi.string().max(80).optional(),
  capacity_kg: Joi.number().positive().optional(),
  is_active: Joi.boolean().optional(),
}).min(1);

module.exports = { createVehicleSchema, updateVehicleSchema };
