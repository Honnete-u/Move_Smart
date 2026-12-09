'use strict';

const Joi = require('joi');

const createAssignmentSchema = Joi.object({
  parcel_id: Joi.number().integer().positive().required(),
  driver_id: Joi.number().integer().positive().required(),
  reassign_reason: Joi.string().max(500).allow('', null).optional(),
});

const updateAssignmentSchema = Joi.object({
  assignment_status: Joi.string()
    .valid('assigned', 'acknowledged', 'in_progress', 'completed', 'cancelled')
    .optional(),
  reassign_reason: Joi.string().max(500).allow('', null).optional(),
  is_active: Joi.boolean().optional(),
}).min(1);

module.exports = { createAssignmentSchema, updateAssignmentSchema };
