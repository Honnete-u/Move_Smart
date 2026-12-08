'use strict';

const Joi = require('joi');

const updateLocationSchema = Joi.object({
  latitude:   Joi.number().min(-90).max(90).required(),
  longitude:  Joi.number().min(-180).max(180).required(),
  accuracy_m: Joi.number().positive().allow(null).optional(),
});

module.exports = { updateLocationSchema };
