// Control del foco con ícono SVG inline (sin necesidad de imagen externa)

import React, { useState } from "react";
import axios from "axios";

function DeviceControl() {
  const [estado, setEstado] = useState(false);

  const toggleLight = async (nuevoEstado) => {
    try {
      await axios.patch("http://localhost:3000/api/devices/light", {
        status: nuevoEstado
      });
      setEstado(nuevoEstado);
    } catch (error) {
      console.error("Error al cambiar estado del foco:", error);
    }
  };

  return (
    <div className="card" style={{ textAlign: "center", padding: "15px" }}>
      <h3>Control del Foco</h3>

      {/* Imagen del foco */}
      <img
        src={estado ? "/img/foco_on.png" : "/img/foco_off.jpg"}
        alt="Estado del foco"
        style={{
          width: "35px",
                   marginBottom: "8px",
          filter: estado ? "drop-shadow(0 0 5px yellow)" : "grayscale(100%)"
        }}
      />

      <p>Estado actual: {estado ? "Encendido" : "Apagado"}</p>

      <div style={{ display: "flex", justifyContent: "center", gap: "10px" }}>
        <button
          className="green"
          style={{ backgroundColor: "green", color: "white" }}
          onClick={() => toggleLight(true)}
        >
          Encender
        </button>
        <button
          className="red"
          style={{ backgroundColor: "red", color: "white" }}
          onClick={() => toggleLight(false)}
        >
          Apagar
        </button>
      </div>
    </div>
  );
}

export default DeviceControl;
