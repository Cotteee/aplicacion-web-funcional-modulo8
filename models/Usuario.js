//importar tipos de datos sequelize
import { DataTypes } from "sequelize";

//importar la conexion a la base de datos
import conexion from "../config/db.js";

//definir el modelo usuario
const Usuario = conexion.define("Usuario",{
    //campo nombre
    nombre:{
        type: DataTypes.STRING,
        allowNull:false
    },

    rol: {
  type: DataTypes.STRING,
  defaultValue: "usuario" // por defecto
},

    //campo email
    email:{
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },

    //campo password
    password:{
        type: DataTypes.STRING,
        allowNull: false
    },
     fotoPerfil: {
    type: DataTypes.STRING,  // ruta de la foto
    allowNull: true
  }
});


//exportamos el modelo
export default Usuario;