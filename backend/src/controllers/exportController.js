const ExcelJS = require("exceljs");
const db = require("../config/db");

exports.exportExcel = async (req, res) => {
  try {
    // Obtener últimos 50 registros
    const [rows] = await db.query("SELECT * FROM measurements ORDER BY id DESC LIMIT 50");

    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet("Reporte Domótica");

    // Definir columnas (9 en total)
    sheet.columns = [
      { header: "ID", key: "id", width: 10 },
      { header: "Fecha", key: "fecha", width: 15 },
      { header: "Hora", key: "hora", width: 15 },
      { header: "Temperatura (°C)", key: "temperature", width: 20 },
      { header: "Humedad (%)", key: "humidity", width: 20 },
      { header: "Voltaje (V)", key: "voltage", width: 20 },
      { header: "Amperaje (A)", key: "current", width: 20 },
      { header: "Potencia (W)", key: "power", width: 20 },
      { header: "Estado del foco", key: "estadoFoco", width: 20 }
    ];
    // ✅ Agregar filas transformadas SOLO una vez
    rows.forEach(r => {
      sheet.addRow({
        id: r.id,
        fecha: new Date(r.created_at).toISOString().split("T")[0],
        hora: new Date(r.created_at).toTimeString().split(" ")[0],
        temperature: r.temperature,
        humidity: r.humidity,
        voltage: r.voltage,
        current: r.current,
        power: r.power,
        estadoFoco: r.estadoFoco ? "Encendido" : "Apagado"
      });
    });
   // Configurar headers y enviar archivo
    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );
    res.setHeader("Content-Disposition", "attachment; filename=Reporte_Domotico.xlsx");

    await workbook.xlsx.write(res);
    res.end();
  } catch (error) {
    console.error("Error al exportar Excel:", error);
    res.status(500).send("Error al generar archivo Excel");
  }
};
