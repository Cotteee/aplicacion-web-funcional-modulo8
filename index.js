// importar el framework express para crear el servidor
import express from "express";

//importar dotenv para manejar variables de entorno
import dotenv from "dotenv";

//importar las rutas del servidor desde la carpeta routes
import rutas from "./routes/routes.js";

//cargar las variables definidas en el archivo .env
dotenv.config();

//crear la aplicacion de express
const app = express();

//definir el puerto desde las variables de entorno
//si no existe, se utilizara el puerto 3000 por defecto
const PORT = process.env.PORT || 3000;

//usar las rutas definidad en el archivo routes.js
//todas las rutas del proyecto se gestionaran desde ese archivco
app.use("/", rutas);

//middleware para servir archivos estaticos desde la carpeta public
//esto permite accder a archivos HTML, CSS O JS desde el navegador
app.use(express.static("public"));


//iniciar el servidor y dejarlo escuchando en el puerto definido
app.listen(PORT, ()=>{
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});