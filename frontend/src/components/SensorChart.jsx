import { useEffect, useState } from "react";
import axios from "axios";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Title,
  Tooltip,
  Legend
);

function SensorChart() {
const [temperatures, setTemperatures] = useState([]);
  const [humidities, setHumidities] = useState([]);
  const [labels, setLabels] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("http://localhost:3000/api/measurements?limit=50");
        const data = res.data;

        // Extraer arrays de temperaturas y humedades
        setTemperatures(data.map(m => parseFloat(m.temperature)));
        setHumidities(data.map(m => parseFloat(m.humidity)));

        // Usar el id o la fecha como etiquetas
        //setLabels(data.map(m => new Date(m.created_at).toLocaleTimeString()));
        setLabels(data.map(m => m.id));
      } catch (error) {
        console.error("Error al obtener historial:", error);
        // Datos de prueba si falla
        setTemperatures([25, 26, 27, 26, 25]);
        setHumidities([60, 62, 61, 63, 60]);
        setLabels(["1", "2", "3", "4", "5"]);
      }
    };

    fetchData();
    // 🔄 Repetir cada 1 segundo
    const interval = setInterval(fetchData, 1000);

    // Limpiar intervalo al desmontar
    return () => clearInterval(interval);    
  }, []);

  const chartData = {
    labels,
    datasets: [
      {
        label: "Temperatura (°C)",
        data: temperatures,
        borderColor: "orange",
        backgroundColor: "rgba(255,165,0,0.2)",
        fill: true,
      },
      {
        label: "Humedad (%)",
        data: humidities,
        borderColor: "blue",
        backgroundColor: "rgba(0,0,255,0.2)",
        fill: true,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: "top" },
      title: { display: true, text: "Gráfico de Sensores" },
    },
  };

  return (
    <div style={{ marginTop: "20px" }}>
      <h2>Histórico de Sensores</h2>
      <Line data={chartData} options={options} />
    </div>
  );
}

export default SensorChart;
