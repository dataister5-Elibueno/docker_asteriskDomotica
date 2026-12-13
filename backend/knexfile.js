// backend/knexfile.js
//const knex = require("knex");
//const { Model } = require("objection");

//require('dotenv').config();

module.exports = {
  development: {
    client: 'mysql2',
    connection: {
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME
    },
    //migrations: {
     // directory: './migrations'
    //},
   // seeds: {
     // directory: './seeds'
   // }
  }
};
//Model.knex(knex);

//module.exports = knex;
