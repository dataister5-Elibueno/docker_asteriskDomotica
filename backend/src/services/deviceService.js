const Device = require('../models/Device');

let lightStatus = false; // Simulación del foco

exports.toggleLight = async () => {
  lightStatus = !lightStatus;
  const updated = await Device.query().patchAndFetchById(1, { status: lightStatus });
  return updated;
};

exports.getLightStatus = async () => {
  const device = await Device.query().findById(1);
  return { status: device.status };
};
