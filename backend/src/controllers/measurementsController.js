const db = require("../config/db");
// POST → Registrar nueva medición
exports.addMeasurement = async (req, res) => {
  console.log("Entro en el post")
  if (req.body.humidity>100) return res.status(400).send("La humedad no puede ser mayor a 100");
  try {
    
    const { temperature, humidity, voltage, current, power, estadoFoco } = req.body;
    await db.query(
      "INSERT INTO measurements (temperature, humidity, voltage, current, power, estadoFoco) VALUES (?, ?, ?, ?, ?, ?)",
      [temperature, humidity, voltage, current, power, estadoFoco]
    );
    res.status(201).json({ message: "Medición registrada correctamente" });
  } catch (error) {
    console.error("Error al registrar medición:", error);
    res.status(500).send("Error al registrar medición");
  }
};
// GET → Última medición
exports.getLatestMeasurement = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM measurements ORDER BY id DESC LIMIT 1");
    res.json(rows[0]);
  } catch (error) {
    console.error("Error al obtener última medición:", error);
    res.status(500).send("Error al obtener última medición");
  }
};
// GET → Historial de mediciones
exports.getMeasurementsHistory = async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 50;
    const [rows] = await db.query("SELECT * FROM measurements ORDER BY id DESC LIMIT ?", [limit]);
    res.json(rows);
  } catch (error) {
    console.error("Error al obtener historial de mediciones:", error);
    res.status(500).send("Error al obtener historial de mediciones");
  }
};
