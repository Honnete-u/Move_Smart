'use strict';

const Joi = require('joi');

const createParcelSchema = Joi.object({
  category_id: Joi.number().integer().positive().required(),
  sender_name: Joi.string().max(160).required(),
  sender_phone: Joi.string().max(30).required(),
  sender_email: Joi.string().email().allow('', null).optional(),
  recipient_name: Joi.string().max(160).required(),
  recipient_phone: Joi.string().max(30).required(),
  pickup_address: Joi.string().required(),
  destination_address: Joi.string().required(),
  pickup_area: Joi.string().max(160).required(),
  destination_area: Joi.string().max(160).required(),
  weight_kg: Joi.number().positive().required(),
  priority: Joi.string().valid('low', 'normal', 'high', 'urgent').default('normal'),
  description: Joi.string().allow('', null).optional(),
  delivery_instructions: Joi.string().allow('', null).optional(),
  internal_notes: Joi.string().allow('', null).optional(),
});

const updateParcelSchema = Joi.object({
  category_id: Joi.number().integer().positive().optional(),
  sender_name: Joi.string().max(160).optional(),
  sender_phone: Joi.string().max(30).optional(),
  sender_email: Joi.string().email().allow('', null).optional(),
  recipient_name: Joi.string().max(160).optional(),
  recipient_phone: Joi.string().max(30).optional(),
  pickup_address: Joi.string().optional(),
  destination_address: Joi.string().optional(),
  pickup_area: Joi.string().max(160).optional(),
  destination_area: Joi.string().max(160).optional(),
  weight_kg: Joi.number().positive().optional(),
  priority: Joi.string().valid('low', 'normal', 'high', 'urgent').optional(),
  description: Joi.string().allow('', null).optional(),
  delivery_instructions: Joi.string().allow('', null).optional(),
  internal_notes: Joi.string().allow('', null).optional(),
}).min(1);

const updateStatusSchema = Joi.object({
  new_status: Joi.string().max(60).required(),
  remarks: Joi.string().max(500).allow('', null).optional(),
});

module.exports = { createParcelSchema, updateParcelSchema, updateStatusSchema };
