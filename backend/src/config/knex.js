const Knex = require("knex");
const { Model } = require("objection");
const knexConfig = require("../../knexfile"); // ajusta la ruta según tu estructura

// Crear instancia de knex usando el entorno "development"
const knex = Knex(knexConfig.development);

// Vincular Objection con Knex
Model.knex(knex);

module.exports = knex;
