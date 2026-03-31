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
    }
});

//exportamos el modelo
export default Usuario;