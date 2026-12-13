const express = require("express");
const router = express.Router();
const deviceController = require("../controllers/deviceController");
const validateRequest = require("../middlewares/validateRequest");
const deviceSchema = require("../validations/deviceSchema");
//ruta PATCH PARA FOCO
router.patch("/light", validateRequest(deviceSchema), deviceController.toggleLight);
router.get('/light', deviceController.getLightStatus);

module.exports = router;
