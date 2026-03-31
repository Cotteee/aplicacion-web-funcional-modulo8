//importar express para usar el sistema de rutas
import express from "express";

//importar las funciones que manejaran las respuestas
//desde el controlador
import {home, status} from "../controllers/serverController.js";

//crear un router de express para definir las rutas
const router = express.Router();

//ruta principal del servidor
//cuando el usuario accede a "/", se ejecuta la funcion en home
router.get("/", home);

//ruta de estado del servidor 
//devuelve informacion en formato JSON
router.get("/status", status);

//exportar las rutas para poder utilizarlas en index.js
export default router;
