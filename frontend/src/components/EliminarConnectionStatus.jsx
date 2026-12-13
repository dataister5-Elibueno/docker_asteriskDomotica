import { useEffect, useState } from "react";
import axios from "axios";

function ConnectionStatus() {
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    const checkConnection = async () => {
      try {
        // Llamada simple al backend
        await axios.get("http://localhost:3000/api/health");
        setConnected(true);
      } catch (error) {
        setConnected(false);
      }
    };

    checkConnection();

    // Opcional: volver a verificar cada 5 segundos
    const interval = setInterval(checkConnection, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ marginBottom: "20px" }}>
      <span
        style={{
          display: "inline-block",
          width: "12px",
          height: "12px",
          borderRadius: "50%",
          backgroundColor: connected ? "green" : "red",
          marginRight: "8px",
        }}
      ></span>
      {connected ? "Backend conectado ✅" : "Backend desconectado ❌"}
    </div>
  );
}

export default ConnectionStatus;
