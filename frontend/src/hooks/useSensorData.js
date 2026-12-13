import { useEffect, useState } from "react";
import { getLatestMeasurement } from "../services/domoticApi";

export default function useSensorData() {

  const [measurement, setMeasurement] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      const data = await getLatestMeasurement();
      setMeasurement(data);
    };
    fetchData();
  }, []);

  return measurement;
}
