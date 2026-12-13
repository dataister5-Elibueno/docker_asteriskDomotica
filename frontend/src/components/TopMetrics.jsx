// FRONTEND: frontend/src/components/TopMetrics.jsx
//import React from "react";
import React, { useState, useEffect } from "react";
function TopMetrics({ data }) {

    const [pos, setPos] = useState(0);   // 1️⃣ Estado inicial en 0

  useEffect(() => {
    // 2️⃣ Configura un intervalo que corre cada 1000 ms (1 segundo)
    const interval = setInterval(() => {
      // 3️⃣ Genera un número aleatorio entre 0 y 99
      setPos(Math.floor(Math.random() * 100));
    }, 1000);

    // 4️⃣ Limpia el intervalo cuando el componente se desmonta
    return () => clearInterval(interval);
  }, []);

  if (!data) return null;
  return (
    <div 
      style={{ 
        border: "1px solid #ccc", 
        borderRadius: "8px", 
        padding: "15px", 
        marginBottom: "20px", 
        backgroundColor: "#f9f9f9" 
      }}
    >
      {/* Título agregado */}
      <h2 style={{ textAlign: "center", marginBottom: "15px", color: "#333" }}>
        Última Medición
      </h2>

      <div style={{ display: "flex", gap: "20px", justifyContent: "center" }}>
        {/* Temperatura */}
        <div style={{ textAlign: "center" }}>
          <span style={{ fontSize: "24px" }}>🌡️</span>
          <p style={{ margin: 0 }}>Temperatura: {data.temperature} °C</p>
        </div>

        {/* Humedad */}
        <div style={{ textAlign: "center" }}>
          <span style={{ fontSize: "24px" }}>💧</span>
          <p style={{ margin: 0 }}>Humedad: {data.humidity} %</p>
        </div>

        {/* Voltaje */}
        <div style={{ textAlign: "center" }}>
          <span style={{ fontSize: "24px" }}>⚡</span>
          <p style={{ margin: 0 }}>Voltaje: {data.voltage} V</p>
        </div>

        {/* Corriente */}
        <div style={{ textAlign: "center" }}>
          <span style={{ fontSize: "24px" }}>🔋</span>
          <p style={{ margin: 0 }}>Corriente: {data.current} A</p>
        </div>

        {/* Potencia */}
        <div style={{ textAlign: "center" }}>
          <span style={{ fontSize: "24px" }}>🔌</span>
          <p style={{ margin: 0 }}>Potencia: {data.power} W</p>
        </div>
      </div>
    </div>
  );
}

export default TopMetrics;
