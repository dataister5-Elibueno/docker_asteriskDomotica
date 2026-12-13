// FRONTEND: frontend/src/components/StatusIndicator.jsx
// Indicador de estado de conexión al backend usando /api/measurements/latest

import React, { useEffect, useState } from "react";
import axios from "axios";

function StatusIndicator() {
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    const checkConnection = async () => {
      try {
        await axios.get("http://localhost:3000/api/health");
        setConnected(true);
      } catch (error) {
        setConnected(false);
      }
    };

    checkConnection();
    const interval = setInterval(checkConnection, 5000); // revisa cada 5s
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="card" style={{ textAlign: "center", padding: "15px" }}>
      <h3>Estado del Backend</h3>
      <p style={{ fontSize: "18px" }}>
        {connected ? "Conectado ✅" : "Desconectado ❌"}
      </p>
    </div>
  );
}

export default StatusIndicator;
