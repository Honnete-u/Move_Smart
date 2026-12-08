'use strict';

const Joi = require('joi');

const createSchema = Joi.object({
  from_status: Joi.string().max(60).required(),
  to_status: Joi.string().max(60).required(),
  allowed_role: Joi.string().max(100).required(),
  description: Joi.string().max(500).allow('', null).optional(),
});

const updateSchema = Joi.object({
  from_status: Joi.string().max(60).optional(),
  to_status: Joi.string().max(60).optional(),
  allowed_role: Joi.string().max(100).optional(),
  description: Joi.string().max(500).allow('', null).optional(),
}).min(1);

module.exports = { createSchema, updateSchema };
