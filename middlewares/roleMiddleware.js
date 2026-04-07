// middleware para controlar roles dinámicamente
export const permit = (...rolesPermitidos) => {

  return (req, res, next) => {

    // verificar si el usuario tiene rol permitido
    if (!rolesPermitidos.includes(req.usuario.rol)) {
      return res.status(403).json({
        error: "No tienes permisos para esta acción"
      });
    }

    next();
  };

};