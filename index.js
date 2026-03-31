// importar el framework express para crear el servidor
import express from "express";

//importar dotenv para manejar variables de entorno
import dotenv from "dotenv";

//importar la conexion a la base de datos
import conexion from "./config/db.js";

//importar el modelo Usuario
import Usuario from "./models/Usuario.js";

//importar el modelo Pedido
import Pedido from "./models/Pedido.js";

//importar las rutas del servidor desde la carpeta routes
import rutas from "./routes/routes.js";

//importar rutas
import usuarioRoutes from "./routes/usuarioRoutes.js";



//cargar las variables definidas en el archivo .env
dotenv.config();

//crear la aplicacion de express
const app = express();

//middleware para leer JSON
app.use(express.json());

//definir el puerto desde las variables de entorno
//si no existe, se utilizara el puerto 3000 por defecto
const PORT = process.env.PORT || 3000;

// RELACIONES ENTRE MODELOS


//un usuario tiene muchos pedidos
Usuario.hasMany(Pedido,{
    foreignKey:"usuarioId"
});

//un pedido pertenece a un usuario
Pedido.belongsTo(Usuario,{
    foreignKey:"usuarioId"
});

//base de datos
try{
    //force:true borra y crea tablas nuevamente
    await conexion.sync({force:true});

    console.log("Base de datos conectada");

    //crear Usuarios de prueba
    await Usuario.bulkCreate([
        {
            nombre:"Juan",
            email:"juan@gmail.com",
            password:"1234"
        },
        {
            nombre:"Maria",
            email:"maria@gmail.com",
            password: 1234
        },
        {
            nombre: "Pedro",
            email:"pedro@gmail.com",
            password: 12345
        }
    ]);

    console.log("Usuarios de prueba creados");

}catch(error){
    console.error("Error en la base de datos", error);
}

//usar las rutas definidad en el archivo routes.js
//todas las rutas del proyecto se gestionaran desde ese archivco
app.use("/", rutas);

app.use("/", usuarioRoutes);

//middleware para servir archivos estaticos desde la carpeta public
//esto permite accder a archivos HTML, CSS O JS desde el navegador
app.use(express.static("public"));


//iniciar el servidor y dejarlo escuchando en el puerto definido
app.listen(PORT, ()=>{
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});