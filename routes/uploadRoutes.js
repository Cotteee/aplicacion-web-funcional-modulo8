import express from "express";
import { upload } from "../middlewares/uploadMiddleware.js";
import { verificarToken } from "../middlewares/authMiddleware.js";
import { permit } from "../middlewares/roleMiddleware.js";
import fs from "fs";
import path from "path";
import Usuario from "../models/Usuario.js";
import Archivo from "../models/archivo.js";

const router = express.Router();


// =======================
// SUBIR FOTO DE PERFIL (NO SE TOCA)
// =======================
router.post(
  "/upload/perfil",
  verificarToken,
  permit("usuario", "admin"),
  upload.single("perfil"),
  async (req, res) => {

    if (!req.file) return res.status(400).json({ error: "No se subió ningún archivo" });

    try {
      const usuario = await Usuario.findByPk(req.usuario.id);
      if (!usuario) return res.status(404).json({ error: "Usuario no encontrado" });

      if (usuario.fotoPerfil) {
        const rutaVieja = path.join("public", usuario.fotoPerfil);
        if (fs.existsSync(rutaVieja)) {
          fs.unlinkSync(rutaVieja);
        }
      }

      usuario.fotoPerfil = `/uploads/perfiles/${req.file.filename}`;
      await usuario.save();

      return res.json({
        mensaje: "Foto de perfil subida correctamente",
        archivo: req.file.filename,
        ruta: usuario.fotoPerfil,
        nombreUsuario: usuario.nombre,
        fotoPerfil: usuario.fotoPerfil
      });

    } catch (err) {
      res.status(500).json({ error: "Error al subir foto de perfil" });
    }
  }
);


// =======================
// SUBIR ARCHIVO (🔥 AHORA CON BD)
// =======================
router.post(
  "/upload/archivo",
  verificarToken,
  permit("usuario", "admin"),
  upload.single("archivo"),
  async (req, res) => {

    if (!req.file) return res.status(400).json({ error: "No se subió ningún archivo" });

    try {
      const usuario = await Usuario.findByPk(req.usuario.id);

      const nuevoArchivo = await Archivo.create({
        nombre: req.file.filename,
        ruta: `/uploads/${req.usuario.id}/${req.file.filename}`,
        tipo: req.file.mimetype,
        usuarioId: req.usuario.id
      });

      res.json({
        mensaje: "Archivo subido correctamente",
        archivo: nuevoArchivo
      });

    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Error al guardar archivo" });
    }
  }
);


// =======================
// LISTAR ARCHIVOS (🔥 DESDE BD)
// =======================
router.get(
  "/archivos",
  verificarToken,
  permit("usuario", "admin"),
  async (req, res) => {

    try {

      let archivos;

      if (req.usuario.rol === "admin") {
        archivos = await Archivo.findAll({
          include: {
            model: Usuario,
            attributes: ["id", "nombre", "fotoPerfil"]
          }
        });
      } else {
        archivos = await Archivo.findAll({
          where: { usuarioId: req.usuario.id },
          include: {
            model: Usuario,
            attributes: ["id", "nombre", "fotoPerfil"]
          }
        });
      }

      // mantener formato que tu frontend ya usa
      const resultado = archivos.map(a => ({
        id: a.id,
        usuarioId: a.usuarioId,
        nombreUsuario: a.Usuario.nombre,
        fotoPerfil: a.Usuario.fotoPerfil,
        archivo: a.nombre,
        ruta: a.ruta
      }));

      res.json(resultado);

    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Error al listar archivos" });
    }
  }
);


// =======================
// ELIMINAR ARCHIVO
// =======================
router.delete(
  "/archivos/:id",
  verificarToken,
  permit("usuario", "admin"),
  async (req, res) => {

    try {
      const archivo = await Archivo.findByPk(req.params.id);

      if (!archivo) {
        return res.status(404).json({ error: "Archivo no encontrado" });
      }

      if (
        req.usuario.rol !== "admin" &&
        archivo.usuarioId !== req.usuario.id
      ) {
        return res.status(403).json({ error: "No autorizado" });
      }

      // borrar archivo físico
      const rutaFisica = path.join("uploads", String(archivo.usuarioId), archivo.nombre);

      if (fs.existsSync(rutaFisica)) {
        fs.unlinkSync(rutaFisica);
      }

      // borrar de BD
      await archivo.destroy();

      res.json({ mensaje: "Archivo eliminado" });

    } catch (error) {
      res.status(500).json({ error: "Error al eliminar archivo" });
    }
  }
);


export default router;