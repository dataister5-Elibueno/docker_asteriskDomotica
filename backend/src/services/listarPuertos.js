import { SerialPort } from "serialport";
 
const BAUD_RATE = 9600;
async function listarPuertos() {
    try{
        const puertos=await SerialPort.list();
        if(puertos.length===0){
            console.log("No se encontraron puertos seriales.");
            return;
 
        }
        console.log("Puertos seriales diponibles: ");
        puertos.forEach((puerto,indice)=>{
            console.log("----------------");
            console.log(`Puerto ${indice+1}`);
            console.log(`Ruta:${puerto.path}`);
            console.log(`Fabricante: ${puerto.manufacturer ?? "No disponible"}`);
            console.log(`Número de serie:${puerto.serialNumber ?? "No disponible"}`);
 
 
        }
        );
 
    }catch(error){
        console.error("Error al listar los puertos: ",error.message);
    }
   
}
listarPuertos();
 
import { SerialPort } from "serialport";
import { ReadlineParser } from "@serialport/parser-readline";
 
// Cambiar este puerto según el resultado de npm run ports.
const ARDUINO_PORT = process.env.ARDUINO_PORT || "COM4";
const BAUD_RATE = 9600;
 
export const puertoSerial = new SerialPort({
  path: ARDUINO_PORT,
  baudRate: BAUD_RATE,
  autoOpen: false
});
 
export const parser = puertoSerial.pipe(
  new ReadlineParser({
    delimiter: "\n"
  })
);
 
export function conectarArduino() {
  puertoSerial.open((error) => {
    if (error) {
      console.error("No se pudo conectar con Arduino.");
      console.error(`Puerto configurado: ${ARDUINO_PORT}`);
      console.error(`Detalle: ${error.message}`);
      return;
    }
 
    console.log("--------------------------------");
    console.log("Arduino conectado correctamente");
    console.log(`Puerto: ${ARDUINO_PORT}`);
    console.log(`Velocidad: ${BAUD_RATE} baudios`);
    console.log("--------------------------------");
  });
}
 
puertoSerial.on("error", (error) => {
  console.error("Error en el puerto serial:", error.message);
});
 
puertoSerial.on("close", () => {
  console.log("La conexión con Arduino fue cerrada.");
});
 