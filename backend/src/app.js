const express = require("express");
const cors = require("cors");

const app = express();   // primero se crea la instancia

// ✅ Configuración correcta de CORS
// Esto permite que tu frontend (React/Vite en localhost:5173) pueda llamar al backend sin bloqueos
app.use(cors({
  origin: "http://localhost:5173", // cambia si tu frontend corre en otro puerto
  methods: ["GET", "POST", "PATCH", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

// ✅ Middleware para parsear JSON en las peticiones
app.use(express.json());

// Importa y usa rutas DESPUÉS de crear app
const exportRoutes = require("./routes/exportRoutes");
const measurementRoutes = require("./routes/measurementRoutes");
const deviceRoutes = require("./routes/deviceRoutes");

// Usa las rutas
app.use("/api/export", exportRoutes);
app.use("/api/measurements", measurementRoutes);
app.use("/api/devices", deviceRoutes);  // Agrega las rutas de foco 

// Endpoint de prueba
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

module.exports = app;   // exporta la instancia
