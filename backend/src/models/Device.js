const { Model } = require('objection');
const knex = require('../db/knex');

Model.knex(knex);

class Device extends Model {
  static get tableName() {
    return 'devices';
  }
}

module.exports = Device;
