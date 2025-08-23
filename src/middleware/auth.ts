
import { Request, Response, NextFunction} from "express"
import User, { IUser } from "../models/User"
import jwt from "jsonwebtoken";

//TODO: sirve para que extender el tipo Request y decir qye puede existir una propiedad user tomando en cuenta tu Interface
declare global{
    namespace Express{
        interface Request{
            user?:IUser
        }
    }
}

export const authenticate = async (req: Request, res:Response, next: NextFunction) =>{

//* Es la autorizacion del frontend Authorization: Bearer <token> Ese header contiene el token que el backend generó cuando el usuario hizo login.
    const bearer = req.headers.authorization

    if(!bearer){
        const error = new Error("No estas autorizado")
        return res.status(401).json({error:error.message})
    }
    //* , “ignora el primer valor y guarda el segundo en token
    const [, token] = bearer.split(" ")
    console.log(token);

    if(!token){
        const error = new Error("No estas autorizado por el token");
        return res.status(401).json({error:error.message});
    }

    try {
        //* verfica el jwt con verify en el cual recibe de parametro el token generado y la firma con la que se hico en env. y tambien verifica que no se haya expirado el token
        const result = jwt.verify(token, process.env.JWT_SECRET);
        //!Cuando nosotrso verificamos nos manda un payload si es valido como: {"id": "68a523b42db42ba81583cca6","iat": 1755656396,"exp": 1771208396}
        //!aqui lo que hacemos es que el result sea un objeto y retornamos el usuario correspondiente
        //!si el resultado es un objecto y tiene un result.id -> buscamos el usuario en la base de datos
        if(typeof result === "object" && result.id){
            //*aqui lo que hacemos es que lo buscamos por el id que da el payload
            //*el select seleciona lo que queremos que nos devuelva de la busqueda que hicimos "name handle email" o eliminar lo que no queremos que envie como 
            const user = await User.findById(result.id).select("-password")
            console.log(user);
            if(!user){
                const error = new Error("El usuario no es existe")
                return res.status(404).json({error:error.message});
            }
            //res.json(user) esto se lo tenemos que mandar a getUser
            //*req.user lo colocamos asi para guardar el usuario obtenido de la DB de la request para usar en los sigguientes endpoints
            req.user = user;
            //*Sirve para que despues de pasar todas las verificaciones avanze 
            next();
        }
    } catch (error) {
        console.log(error);
        
    }



   
}