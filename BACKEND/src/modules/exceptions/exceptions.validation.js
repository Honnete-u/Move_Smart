'use strict';

const Joi = require('joi');

const createExceptionSchema = Joi.object({
  parcel_id: Joi.number().integer().positive().required(),
  reason_id: Joi.number().integer().positive().required(),
  details: Joi.string().max(1000).allow('', null).optional(),
  next_action: Joi.string().max(500).allow('', null).optional(),
});

const resolveExceptionSchema = Joi.object({
  next_action: Joi.string().max(500).allow('', null).optional(),
  details: Joi.string().max(1000).allow('', null).optional(),
});

const updateExceptionSchema = Joi.object({
  exception_status: Joi.string().valid('open', 'in_review', 'resolved', 'closed').optional(),
  next_action: Joi.string().max(500).allow('', null).optional(),
  details: Joi.string().max(1000).allow('', null).optional(),
}).min(1);

module.exports = { createExceptionSchema, resolveExceptionSchema, updateExceptionSchema };
