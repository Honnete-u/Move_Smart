'use strict';

const Joi = require('joi');

const createUserSchema = Joi.object({
  role_id: Joi.number().integer().positive().required(),
  full_name: Joi.string().max(160).required(),
  email: Joi.string().email().required(),
  phone: Joi.string().max(30).allow('', null).optional(),
  password: Joi.string().min(8)
    .pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
    .message('password must contain uppercase, lowercase, and a number')
    .required(),
  account_status: Joi.string().valid('active', 'suspended', 'inactive').default('active'),
});

const updateUserSchema = Joi.object({
  full_name: Joi.string().max(160).optional(),
  phone: Joi.string().max(30).allow('', null).optional(),
  account_status: Joi.string().valid('active', 'suspended', 'inactive').optional(),
  role_id: Joi.number().integer().positive().optional(),
  is_active: Joi.boolean().optional(),
}).min(1);

module.exports = { createUserSchema, updateUserSchema };
