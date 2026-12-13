const axios = require("axios");
function generarDato() {
  return {
    temperature: (20 + Math.random() * 10).toFixed(2),
    humidity: (40 + Math.random() * 20).toFixed(2),
    voltage: (210 + Math.random() * 20).toFixed(2),
    current: (1 + Math.random() * 5).toFixed(2),
    power: (Math.random() * 1500).toFixed(2),
    estadoFoco: true
  };
}
setInterval(async () => {
  try {
    const data = generarDato();
    await axios.post("http://localhost:3000/api/measurements", data);
    console.log("Dato enviado:", data);
  } catch (err) {
    console.error("Error al enviar dato:", err.message);
  }
}, 5000); // cada 5 segundos
