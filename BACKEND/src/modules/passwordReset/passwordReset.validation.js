'use strict';

const Joi = require('joi');

const forgotSchema = Joi.object({
  email: Joi.string().email().required(),
});

const resetSchema = Joi.object({
  token: Joi.string().required(),
  newPassword: Joi.string()
    .min(8)
    .pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
    .message('newPassword must contain uppercase, lowercase, and a number')
    .required(),
});

module.exports = { forgotSchema, resetSchema };
