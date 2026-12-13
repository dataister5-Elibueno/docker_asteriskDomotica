// src/controllers/deviceController.js

// Variable simulada en memoria para representar el estado del foco
// false = apagado, true = encendido
let focoEncendido = false;

/**
 * toggleLight
 * Controla el encendido/apagado del foco.
 * - Recibe un JSON en el body con { status: true/false }
 * - Valida que sea booleano (esto lo hace Joi en deviceSchema.js)
 * - Actualiza la variable simulada focoEncendido
 * - Devuelve un mensaje y el estado actual al frontend
 */
exports.toggleLight =  async (req, res) => {
  const { status } = req.body; // Extraemos el campo "status"

  // Actualizamos la variable simulada
  focoEncendido = status;

  // Respondemos al frontend con un estado textual y un mensaje
  res.json({
    estado: status ? "focoEncendido" : "focoApagado", // texto claro
    mensaje: `El foco está ahora ${status ? "encendido" : "apagado"}`
  });
};

/**
 * getLightStatus
 * Devuelve el estado actual del foco.
 */
exports.getLightStatus = (req, res) => {
  res.json({
    estado: focoEncendido ? "focoEncendido" : "focoApagado",
    mensaje: `El foco está ${focoEncendido ? "encendido" : "apagado"}`
  });
};
