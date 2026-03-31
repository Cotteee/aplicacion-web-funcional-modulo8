//importamos el modelo Usuario
import Usuario from "../models/Usuario.js";

//importar conexion para usar transacciones
import conexion from "../config/db.js";

//importar modelo de pedido para la transaccion
import Pedido from "../models/Pedido.js";

//importar fs
import fs from "fs";

//controlador para obtener todos los usuarios
export const obtenerUsuarios = async(req, res)=>{

    try{

        //obtener query params
        const {nombre} = req.query;

        //filtro opcional
        const where = {};

        if(nombre){
            where.nombre = nombre;
        }

        const usuarios = await Usuario.findAll({
            where,
            attributes:{
                exclude:["password"]
            }
        });

        res.json(usuarios);

    }catch(error){

        res.status(500).json({
            mensaje:"Error al obtener usuarios"
        });

    }
};

//controlador para actualizar un usuario
export const actualizarUsuario = async(req, res)=>{
    //obtener el id desde la URL
    const {id} = req.params;

    try{
        //buscar el usuario en la base de datos
        const usuario = await Usuario.findByPk(id);

        //validar si existe 
        if(!usuario){
            return res.status(404).json({
                mensaje:"Usuario no encontrado"
            });
        }

        //actualizar los datos recibidos
        await usuario.update(req.body);
        res.json({
            mensaje:"Usuario actualizado correctamente"
        });
    }catch(error){
        res.status(500).json({
            mensaje:"Error al actualizar usuario"
        });
    }
};

//controlador para eliminar usuario
export const eliminarUsuario = async(req, res)=>{
    const {id} = req.params;

    try{
        //buscar usuario
        const usuario = await Usuario.findByPk(id);

        //validar si existe
        if(!usuario){
            return res.status(404).json({
                mensaje:"Usuario no encontrado"
            });
        }

        //eliminar usuario
        await usuario.destroy();
        res.json({
            mensaje: "Usuario eliminado correctamente"
        });
    }catch(error){
        res.status(500).json({
            mensaje:"Error al eliminar usuario"
        });
    }
};



   //transaccion
//crear usuario y pedido en una sola operacion
export const crearUsuarioConPedido = async (req, res) => {

    //validar datos recibidos
    if(!req.body.nombre || !req.body.email || !req.body.password){
        return res.status(400).json({
            mensaje:"Faltan datos del usuario"
        });
    }

    const transaction = await conexion.transaction();

    try{

        //crear usuario dentro de la transaccion
        const usuario = await Usuario.create({
            nombre: req.body.nombre,
            email: req.body.email,
            password: req.body.password
        }, { transaction });

        //forzar error si no viene producto
        if(!req.body.producto){
            throw new Error("Producto obligatorio");
        }

        //crear pedido asociado
        await Pedido.create({
            producto: req.body.producto,
            precio: req.body.precio,
            usuarioId: usuario.id
        }, { transaction });

        //confirmar cambios
        await transaction.commit();

        res.json({
            mensaje: "Usuario y pedido creados correctamente"
        });

    }catch(error){

        //rollback
        await transaction.rollback();

        //guardar error en archivo log
        fs.appendFileSync(
            "./logs/transacciones.log",
            `Error: ${error.message} - ${new Date().toISOString()}\n`
        );

        res.status(500).json({
            mensaje:"Error en la transaccion"
        });

    }
};

//obtener usuarios con sus pedidos
export const obtenerUsuariosConPedidos = async(req,res)=>{

    try{

        const usuarios = await Usuario.findAll({
            attributes:{
                exclude:["password"]
            },

            include: Pedido

        });

        res.json(usuarios);

    }catch(error){

        res.status(500).json({
            mensaje:"Error al obtener usuarios con pedidos"
        });

    }

};
