import { DataTypes } from "sequelize";
import conexion from "../config/db.js";

const Archivo = conexion.define("Archivo", {
  nombre: {
    type: DataTypes.STRING,
    allowNull: false
  },
  ruta: {
    type: DataTypes.STRING,
    allowNull: false
  },
  tipo: {
    type: DataTypes.STRING
  },
  usuarioId: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
});

export default Archivo;