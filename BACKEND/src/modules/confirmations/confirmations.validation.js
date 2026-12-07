'use strict';

const Joi = require('joi');

const createConfirmationSchema = Joi.object({
  parcel_id: Joi.number().integer().positive().required(),
  delivered_at: Joi.date().iso().allow(null).optional(),
  delivery_note: Joi.string().max(500).allow('', null).optional(),
});

module.exports = { createConfirmationSchema };
