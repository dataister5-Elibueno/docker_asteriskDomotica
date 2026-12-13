// src/validations/deviceSchema.js
// Usamos Joi para validar que el campo "status" sea booleano
const Joi = require("joi");

const deviceSchema = Joi.object({
  status: Joi.boolean().required() // true = encender, false = apagar
});

module.exports = deviceSchema;
