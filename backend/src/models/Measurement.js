const { Model } = require("objection");

class Measurement extends Model {
  static get tableName() {
    return "measurements"; // nombre de la tabla en BD
  }
  static get idColumn() {
    return "id"; // clave primaria
  }
  // Validación de esquema JSON (Objection)
  static get jsonSchema() {
    return {
      type: "object",
      required: ["temperature", "humidity", "voltage", "current", "estadoFoco"],
      properties: {
        id: { type: "integer" },
        temperature: { type: "number" },
        humidity: { type: "number", minimum: 0, maximum: 100 },
        voltage: { type: "number", minimum: 0 },
        current: { type: "number", minimum: 0 },
        power: { type: "number", minimum: 0 },
        estadoFoco: { type: "boolean" },
        created_at: { type: "string", format: "date-time" }
      }
    };
  }
}

module.exports = Measurement;
