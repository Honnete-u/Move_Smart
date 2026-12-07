'use strict';

const Joi = require('joi');

const upsertSettingSchema = Joi.object({
  setting_key: Joi.string().max(120).required(),
  setting_value: Joi.string().allow('', null).optional(),
});

const bulkUpsertSchema = Joi.object({
  settings: Joi.array().items(
    Joi.object({
      setting_key: Joi.string().max(120).required(),
      setting_value: Joi.string().allow('', null).optional(),
    })
  ).min(1).required(),
});

module.exports = { upsertSettingSchema, bulkUpsertSchema };
