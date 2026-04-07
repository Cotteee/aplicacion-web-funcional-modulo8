import express from "express";
import { verificarToken } from "../middlewares/authMiddleware.js";
import { permit } from "../middlewares/roleMiddleware.js";

import {
  crearUsuario,
  obtenerUsuarios,
  actualizarUsuario,
  eliminarUsuario,
  crearUsuarioConPedido,
  obtenerUsuariosConPedidos
} from "../controllers/usuarioController.js";

const router = express.Router();

// Obtener usuarios
// ✔ Admin ve todos, usuario normal ve solo su info
router.get("/usuarios", verificarToken, permit("usuario", "admin"), obtenerUsuarios);

// Crear usuario
router.post("/usuarios", crearUsuario);

// Actualizar usuario
router.put("/usuarios/:id", verificarToken, permit("admin"), actualizarUsuario);

// Eliminar usuario (solo admin)
router.delete("/usuarios/:id", verificarToken, permit("admin"), eliminarUsuario);

// Usuarios con pedido
router.post("/usuarios-transaccion", crearUsuarioConPedido);
router.get("/usuarios-pedidos", obtenerUsuariosConPedidos);

export default router;