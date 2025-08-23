import {Request, Response} from "express";
import jwt from "jsonwebtoken";
import User from "../models/User";
import { checkPassword, hashPassword } from "../utils/auth";
import slugify from "slugify";
import { generateJWT } from "../utils/jwt";

export const createAccount = async(req: Request, res: Response) => {
    
    
    //*Creamos un usuario instanciando el modelo User
    const { email, password} = req.body;

    //*Buscaremos si ya existe un usuario con el mismo email
    const userExists = await User.findOne({email});
    if(userExists){
        const error = new Error(`El email ${email} ya esta en uso!`);
        return res.status(409).json({error:error.message});
    }

    //*Creamos el handle del usuario
    const handle = slugify(req.body.handle, "_")

    //*Buscamos si no existe el handel que quieres crear
    const handleExists = await User.findOne({handle});
    if(handleExists){
        const error = new Error(`El handle ${handle} ya esta uso`);
        return res.status(409).json({error:error.message});
    }
    
    //*creamos un nuevo usuario con los datos del cuerpo de la peticion req.body 
    const user = new User(req.body);
    //*Encriptamos el password del usuario y lo hacemos con wait ya que es una funcion asincrona
    user.password = await hashPassword(password)

    user.handle = handle;

    console.log(slugify(handle,"_"));

    //! Guardamos el usuario en la bd
    await user.save();

    res.status(201).send("Usuario creado correctamente");
    
}


export const login = async(req: Request, res:Response) => {

    //*Aplicamos destructuring para obtener el email y password del cuerpo de la peticion en el loogin
    const {email, password} = req.body;

    //*Buscamos si existe el usuario con el email mandado
    const user = await User.findOne({email});
    if(!user){
        const error = new Error("El usuario no existe");
        return res.status(404).json({error:error.message});
    }

    //*Comprobar el password   y el user.password es el de la bd 
    const isPasswordCorrect = await checkPassword(password, user.password);
    //*Si el password es incorrecto retornamos un error
    if(!isPasswordCorrect){
        const error = new Error("El password es incorrecto");
        return res.status(401).json({error:error.message});
    }
//*le pasamos la funcion para que genere un token y se lo mandamos con un objeto el user para que no de error
//*el token solo toma el id del usuario para nomostrar datos del usuario por seguridad el id es de la bd de mongo en este caso
    const token = generateJWT({id: user._id})

    //*si todo esta correcto retornamos el mensaje de autenticacion correcta
    res.send(token);
    
    
}


export const getUser = async(req : Request, res : Response) => {
    console.log("Desde getUser");
    //*Aqui cargarmos el req.user que cargamos en el middleware
    res.json(req.user);
    
}