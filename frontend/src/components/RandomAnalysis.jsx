// FRONTEND: frontend/src/components/RandomAnalysis.jsx
// Puerta de análisis con pluma random y un ícono SVG

import React, { useState, useEffect } from "react";

function RandomAnalysis() {
  const [pos, setPos] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPos(Math.floor(Math.random() * 100));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="card" style={{ textAlign: "center", padding: "15px" }}>
      <h3>Puerta de Análisis</h3>

      {/* Ícono SVG de puerta */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="60"
        height="60"
        viewBox="0 0 24 24"
        fill="brown"
        style={{ marginBottom: "10px" }}
      >
        <path d="M3 2h18v20H3V2zm2 2v16h14V4H5zm8 8a1 1 0 110 2 1 1 0 010-2z"/>
      </svg>

      <p>Pluma posición: {pos}</p>
    </div>
  );
}

export default RandomAnalysis;
