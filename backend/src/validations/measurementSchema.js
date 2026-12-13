const Joi = require("joi");

const measurementSchema = Joi.object({
  temperature: Joi.number().required(),
  humidity: Joi.number().required(),
  voltage: Joi.number().required(),
  current: Joi.number().required(),
  power: Joi.number().required(),
});

module.exports = measurementSchema;
