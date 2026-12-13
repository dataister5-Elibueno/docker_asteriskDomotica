const express = require("express");
const router = express.Router();
const db = require("../config/db");
const measurementController = require("../controllers/measurementsController");

console.log("Entro al route")
console.log(measurementController.getLatestMeasurement)

// POST → Registrar nueva medición
router.post("/", measurementController.addMeasurement);

// GET → Última medición
router.get("/latest", measurementController.getLatestMeasurement);


// GET → Historial de mediciones (limit configurable)
router.get("/", measurementController.getMeasurementsHistory);
//router.get("/export/excel", measurementController.exportMeasurementsExcel);

module.exports = router;
