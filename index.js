// IMPORTACIONES
// framework para crear el servidor
import express from "express";

// variables de entorno
import dotenv from "dotenv";

// conexión a base de datos
import conexion from "./config/db.js";

//importar bcrypt
import bcrypt from "bcryptjs";

// modelos
import Usuario from "./models/Usuario.js";
import Pedido from "./models/Pedido.js";
import Archivo from "./models/archivo.js";

// rutas
import rutas from "./routes/routes.js"; // rutas generales
import usuarioRoutes from "./routes/usuarioRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import uploadRoutes from "./routes/uploadRoutes.js";

// middleware para permitir conexión con frontend
import cors from "cors";

// CONFIGURACIÓN INICIAL

// cargar variables de entorno
dotenv.config();

// crear aplicación
const app = express();

// definir puerto
const PORT = process.env.PORT || 3000;

// MIDDLEWARES
// permitir peticiones desde frontend (HTML, Postman, etc)
app.use(cors());

// permitir recibir JSON en las peticiones
app.use(express.json());

// servir archivos estáticos (login.html, dashboard, etc)
app.use(express.static("public"));

// servir archivos subidos (uploads)
app.use("/uploads", express.static("uploads"));


// RELACIONES ENTRE MODELOS

// un usuario tiene muchos pedidos
Usuario.hasMany(Pedido, {
  foreignKey: "usuarioId"
});

// un pedido pertenece a un usuario
Pedido.belongsTo(Usuario, {
  foreignKey: "usuarioId"
});

// relaciones
Usuario.hasMany(Archivo, { foreignKey: "usuarioId" });
Archivo.belongsTo(Usuario, { foreignKey: "usuarioId" });


// CONEXIÓN A BASE DE DATOS

const iniciarDB = async () => {
  try {

    
    await conexion.sync();

    console.log("Base de datos conectada");

// verificar si existe admin
const adminExistente = await Usuario.findOne({
  where: { email: "admin@admin.com"}
});

if (!adminExistente){
  const passwordHash = await bcrypt.hash("admin123",10);

  await Usuario.create({
    nombre: "Admin",
    email: "admin@admin.com",
    password: passwordHash,
    rol: "admin"
  });

  console.log("✅ Admin creado correctamente");
}

//  MOSTRAR SIEMPRE
console.log("\n==============================");
console.log("🔐 CREDENCIALES DE PRUEBA");
console.log("==============================");
console.log("Email: admin@admin.com");
console.log("Password: admin123");
console.log("==============================\n");


    // crear usuarios de prueba
    const usuarios = await Usuario.count();
    if (usuarios === 0) {
    await Usuario.bulkCreate([
      
      {
        nombre: "Juan",
        email: "juan@gmail.com",
        password: await bcrypt.hash("1234", 10),
        rol: "usuario"
      },
      {
        nombre: "Maria",
        email: "maria@gmail.com",
        password: await bcrypt.hash("1234", 10),
        rol:"usuario"
      },
      {
        nombre: "Pedro",
        email: "pedro@gmail.com",
        password: await bcrypt.hash("12345", 10),
        rol: "usuario"
      }
    ]);

    console.log("Usuarios de prueba creados");
    }

  } catch (error) {
    console.error("Error en la base de datos", error);
  }
};

// RUTAS

// rutas base del proyecto (si las usas)
app.use("/", rutas);

// todas las rutas REST bajo /api
app.use("/api", usuarioRoutes); // CRUD usuarios
app.use("/api", authRoutes);    // login JWT
app.use("/api", uploadRoutes);  // subida de archivos

// INICIO DEL SERVIDOR

const iniciarServidor = async () => {
  // primero conectamos la base de datos
  await iniciarDB();

  // luego levantamos el servidor
  app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
  });
};

// ejecutar servidor
iniciarServidor();