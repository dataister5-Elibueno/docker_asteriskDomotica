// FRONTEND: frontend/src/pages/Dashboard.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";

//import MeasurementCard from "../components/MeasurementCard";
import SensorChart from "../components/SensorChart";
//import Gauge from "../components/Gauge";
import DeviceControl from "../components/DeviceControl";
import RandomAnalysis from "../components/RandomAnalysis";
import ExportButton from "../components/ExportButton";

function Dashboard() {
  const [latest, setLatest] = useState(null);

  const fakeData = {
    temperature: 25,
    humidity: 60,
    voltage: 220,
    current: 5,
    power: 1100
  };

  useEffect(() => {
    axios.get("http://localhost:3000/api/measurements/latest")
      .then(res => setLatest(res.data))
      .catch(err => {
        console.error("Error al obtener datos:", err);
        setLatest(fakeData);
      });
//      const interval = setInterval(() => {
//      window.location.reload();
//    }, 2000);
  }, []);

  return (
    <div id="root">
      {/* Único título global */}
      <h1 className="dashboard-title">Panel Domótica</h1>


      <div className="grid">
        {/* Fila 1 */}
        {/* {latest && <MeasurementCard data={latest} />} */}
        {/* {latest && <Gauge value={latest.voltage} label="Voltaje (V)" />} */}
        {/* {latest && <Gauge value={latest.current * 100} label="Corriente (A)" />} */}
        <SensorChart />

        {/* Fila 2 */}
        <DeviceControl />
        <RandomAnalysis />
        <ExportButton />
        {/* Eliminado “Estado del Backend” y “Otro módulo” */}
      </div>
      {/* Footer */}
      <footer style={{ textAlign: "center", marginTop: "20px", color: "#666" }}>
        © Betty Elisabeth Bueno • email: bety.bueno@ister.edu.ec
      </footer>
    </div>
  );
}

export default Dashboard;