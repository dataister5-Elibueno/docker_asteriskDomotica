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

function SensorChart({ data }) {
  // Datos de prueba si no hay datos reales
  const labels = ["1", "2", "3", "4", "5"];
  const temperatures = data?.temperatures || [25, 26, 27, 26, 25];
  const humidities = data?.humidities || [60, 62, 61, 63, 60];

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
