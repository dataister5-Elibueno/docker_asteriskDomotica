/// FRONTEND: frontend/src/App.jsx
import React, { useEffect, useState } from "react";
import Dashboard from "./pages/Dashboard";
import StatusIndicator from "./components/StatusIndicator";
import TopMetrics from "./components/TopMetrics";
import axios from "axios";

function App() {
  const [latest, setLatest] = useState(null);

  useEffect(() => {
    const fetchData= async () => {
    axios.get("http://localhost:3000/api/measurements/latest")
      .then(res => setLatest(res.data))
      .catch(() => {
        setLatest({
          temperature: 25,
          humidity: 60,
          voltage: 220
        });
      });
    };
    // 🔄 Llamar una vez al montar
    fetchData();

    // 🔄 Repetir cada 1 segundo
    const interval = setInterval(fetchData, 1000);

    // Limpiar intervalo al desmontar
    return () => clearInterval(interval);


    }, []);

  return (
    <div>
      {/* Barra superior */}
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "10px 20px",
        backgroundColor: "#f8f9fa",
        borderBottom: "1px solid #ddd"
      }}>
        <h1 style={{ margin: 0 }}>Reutilización de Software   
            L4NA</h1>
        
        <StatusIndicator />
      </div>

      {/* Métricas principales arriba */}
      <div style={{
        display: "flex",
        justifyContent: "center",
        padding: "10px",
        backgroundColor: "#fff",
        borderBottom: "1px solid #eee"
      }}>
        <TopMetrics data={latest} />
      </div>

      {/* Contenido principal */}
      <Dashboard />
    </div>
  );
}

export default App;
