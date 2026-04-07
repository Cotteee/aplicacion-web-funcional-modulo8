import jwt from "jsonwebtoken";

export const verificarToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  if (!authHeader) {
    return res.status(403).json({ error: "Token requerido" });
  }

  // Extraer token si viene con "Bearer "
  const token = authHeader.startsWith("Bearer ")
    ? authHeader.slice(7, authHeader.length)
    : authHeader;

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "secreto123");
    req.usuario = decoded; // contiene id, email y rol
    next();
  } catch (error) {
    return res.status(401).json({ error: "Token inválido" });
  }
};