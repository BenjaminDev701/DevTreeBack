import {Response, Request, NextFunction} from "express"
import { validationResult } from "express-validator";

//* Middleware para manejar la validacion de los datos de entrada de los que estan en body dentro de la carpeta router
export const handleInput = (req: Request, res: Response, next: NextFunction) => {

    let errors = validationResult(req)
        //*Validamos si errores no esta vacio significa que hay errores y accedemos al array de errores
        if(!errors.isEmpty()){
            res.status(400).json({errors:errors.array()});
            return
        }

        next();
}