import { DataTypes } from "sequelize";
import conexion from "../config/db.js";

const Pedido = conexion.define("Pedido",{

    producto:{
        type:DataTypes.STRING
    },

    precio:{
        type:DataTypes.INTEGER
    }

});

export default Pedido;