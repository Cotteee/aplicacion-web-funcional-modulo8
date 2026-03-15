//importar la funcion que registra las visitas en el archivo log
import {registrarVisita} from "../middlewares/logger.js";

//controlador para la ruta principal
//devuelve contenido HTML
export async function home(req,res){
    //esperar a que la visita se registre en el log
    await registrarVisita(req.url);

    //enviar una respuesta HTML al navegador
    res.send("<h1>Bienvenido al servidor</h1>");
}

//constrolador para ruta /status
//devuelve informacion en formato JSON 
export async function status(req, res){
    //registrar la ruta visitada en el archivo log
    await registrarVisita(req.url);

    //enviar una respuesta en formato JSON
    res.json({
        status: "ok",
        mensaje: "Servidor funcionando correctamente"
    });
}