// FRONTEND: frontend/src/components/ExportButton.jsx
// Botón estilizado para exportar datos a Excel

import React from "react";
import axios from "axios";

function ExportButton() {
  const handleExport = async () => {
    try {
      const response = await axios.get("http://localhost:3000/api/export/", {
       responseType: "blob"
      });

      // Crear enlace de descarga
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "Reportes_Domotico.xlsx");
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      console.error("Error al exportar a Excel:", error);
    }
  };

  return (
    <div className="card" style={{ textAlign: "center", padding: "15px" }}>
      <h3>Exportar Datos</h3>
      <button
        onClick={handleExport}
        style={{
          backgroundColor: "#28a745",
          color: "white",
          padding: "10px 20px",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
          fontSize: "16px",
          display: "flex",
          alignItems: "center",
          gap: "8px"
        }}
      >
        {/* Ícono de descarga */}
        <span style={{ fontSize: "18px" }}>⬇️</span>
        Exportar a Excel
      </button>
    </div>
  );
}

export default ExportButton;
