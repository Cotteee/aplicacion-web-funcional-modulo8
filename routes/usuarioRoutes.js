//importar express 
import express from "express";


//importar controladores
import { obtenerUsuarios,
    actualizarUsuario,
    eliminarUsuario,
    crearUsuarioConPedido,
    obtenerUsuariosConPedidos
    
 } from "../controllers/usuarioController.js";

 //crear router
 const router = express.Router();

 //ruta para obtener usuarios
 router.get("/usuarios", obtenerUsuarios);

 //ruta para actualizar usuarios
 router.put("/usuarios/:id", actualizarUsuario);

 //ruta para eliminar usuario
 router.delete("/usuarios/:id", eliminarUsuario);

 //ruta para usuarios con pedido
 router.post("/usuarios-transaccion", crearUsuarioConPedido);

 //ruta para obtener usuarios con pedido
 router.get("/usuarios-pedidos", obtenerUsuariosConPedidos);

 //exportar router
 export default router;