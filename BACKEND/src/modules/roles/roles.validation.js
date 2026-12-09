'use strict';

const Joi = require('joi');

const createRoleSchema = Joi.object({
  name: Joi.string().max(100).required(),
  description: Joi.string().max(500).allow('', null).optional(),
});

const updateRoleSchema = Joi.object({
  name: Joi.string().max(100).optional(),
  description: Joi.string().max(500).allow('', null).optional(),
}).min(1);

module.exports = { createRoleSchema, updateRoleSchema };
