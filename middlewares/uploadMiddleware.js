import multer from "multer";
import fs from "fs";
import path from "path";

export const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    if (!req.usuario) return cb(new Error("Usuario no autenticado"));

    // Si es foto de perfil, guardarla en "uploads/perfiles"
    let userDir;
    if (file.fieldname === "perfil") {
      userDir = path.join("uploads", "perfiles");
    } else {
      userDir = path.join("uploads", req.usuario.id.toString());
    }

    if (!fs.existsSync(userDir)) fs.mkdirSync(userDir, { recursive: true });
    cb(null, userDir);
  },
  filename: (req, file, cb) => {
    const filename = file.fieldname === "perfil"
      ? `perfil-${req.usuario.id}${path.extname(file.originalname)}`
      : `${Date.now()}-${file.originalname}`;
    cb(null, filename);
  }
});

export const upload = multer({ storage });