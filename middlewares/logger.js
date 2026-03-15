//importar el modulo fs de node.js para trabajar con archivos
import fs from "fs/promises";

//funcion asincronica para registrar visitas
//recibe la ruta accedida y la guarda en el archivo log
export async function registrarVisita(ruta){
    //obtener la fecha y hora actual
    const actual = new Date();

    //formatear fecha y hora para guardarlas en el log
    const fecha = actual.toLocaleDateString();
    const hora = actual.toLocaleTimeString();

    //crear la linea de texto que se entregara al archivo
    const log = `${fecha} - ${hora} - Ruta accedida: ${ruta}\n`;

   try{
    //appendFile agrega texto al archivo sin borrar el contenido existente
    await fs.appendFile("logs/log.txt", log);
   }catch(error){
    console.error("Error al escribir en el log", error);
   }
   
}