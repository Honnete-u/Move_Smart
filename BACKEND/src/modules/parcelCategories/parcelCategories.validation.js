'use strict';

const Joi = require('joi');

const createSchema = Joi.object({
  name: Joi.string().max(100).required(),
  description: Joi.string().max(500).allow('', null).optional(),
  is_active: Joi.boolean().default(true),
});

const updateSchema = Joi.object({
  name: Joi.string().max(100).optional(),
  description: Joi.string().max(500).allow('', null).optional(),
  is_active: Joi.boolean().optional(),
}).min(1);

module.exports = { createSchema, updateSchema };
