// backend/migrations/20260802_create_measurements.js
exports.up = function(knex) {
  return knex.schema.createTable("measurements", table => {
    table.increments("id").primary(); // Identificador único
    table.decimal("temperature", 5, 2).notNullable(); // Temperatura en °C
    table.decimal("humidity", 5, 2).notNullable();    // Humedad en %
    table.decimal("voltage", 6, 2).notNullable();     // Voltaje en V
    table.decimal("current", 6, 2).notNullable();     // Corriente en A
    table.decimal("power", 8, 2).notNullable();       // Potencia en W
    table.boolean("estadoFoco").notNullable();        // Estado del foco (true/false)
    table.timestamp("created_at").defaultTo(knex.fn.now()); // Fecha y hora
  });
};

exports.down = function(knex) {
  return knex.schema.dropTable("measurements");
};
