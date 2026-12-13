// FRONTEND: frontend/src/components/MeasurementCard.jsx
function MeasurementCard({ data }) {
  return (
    <div style={{
      border: "1px solid #ccc",
      borderRadius: "8px",
      padding: "16px",
      marginBottom: "20px",
      backgroundColor: "#f9f9f9",
      boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
    }}>
      <h2>Última Medición</h2>
      <p><strong>Temperatura:</strong> {data.temperature} °C</p>
      <p><strong>Humedad:</strong> {data.humidity} %</p>
      <p><strong>Voltaje:</strong> {data.voltage} V</p>
      <p><strong>Corriente:</strong> {data.current} A</p>
      <p><strong>Potencia:</strong> {data.power} W</p>
    </div>
  );
}

export default MeasurementCard;
