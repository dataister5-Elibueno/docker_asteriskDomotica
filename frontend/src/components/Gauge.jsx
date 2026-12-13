// FRONTEND: frontend/src/components/Gauge.jsx
// Velocímetro simple hecho con SVG y CSS, sin librerías externas

function Gauge({ value, label }) {
  const percent = Math.min(Math.max(value, 0), 100); // limitar 0-100

  return (
    <div className="card" style={{ textAlign: "center" }}>
      <h4>{label}</h4>
      <svg viewBox="0 0 36 18" width="100%">
        {/* arco gris de fondo */}
        <path
          d="M2 18 A16 16 0 0 1 34 18"
          fill="none"
          stroke="#eee"
          strokeWidth="2"
        />
        {/* arco azul que representa el valor */}
        <path
          d="M2 18 A16 16 0 0 1 34 18"
          fill="none"
          stroke="#00f"
          strokeWidth="2"
          strokeDasharray={`${percent},100`}
        />
      </svg>
      <p>{percent}%</p>
    </div>
  );
}

export default Gauge;
