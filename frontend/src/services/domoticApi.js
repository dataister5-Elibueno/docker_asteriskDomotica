import axios from "axios";
const API_URL = "http://localhost:3000/api";

export const getLatestMeasurement = async () => {
  console.log("Entro para consultar la api de lates")
  const res = await axios.get(`${API_URL}/measurement/latest`);
  return res.data;
};

export const toggleLight = async (status) => {
  const res = await axios.patch(`${API_URL}/devices/light`, { status });
  return res.data;
};

export const exportExcel = async () => {
  const res = await axios.get(`${API_URL}/measurements/export/excel`, { responseType: "blob" });
  return res.data;
};