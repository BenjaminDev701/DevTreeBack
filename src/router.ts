import { Router } from "express";
import { body,  } from "express-validator"
import { createAccount, getUser, login } from "./handlers";
import { handleInput } from "./middleware/validations";
import { authenticate } from "./middleware/auth";

const router = Router()

//TODO: Autenticacion y Registro
router.post("/auth/register", 
    body("handle")
    //*no este vacio
        .notEmpty()
        //*mensaje
        .withMessage("El handle es obligatorio"),
    body("name")
        .notEmpty()
        .withMessage("El nombre es obligatorio"),
    body("password")
    //*el password debe ser minimo de 8 caracteres
        .isLength({min: 8, })
        .withMessage("El password es minimo de 8 caracteres"),
    body("email")
        .notEmpty()
        //*es un email valido
        .isEmail()
        .withMessage("El email es obligatorio"),
handleInput, 
createAccount)

    router.post("/auth/login",
    body("email")
        .isEmail()
        .withMessage("El email no es valido"),
    body("password")
        .notEmpty()
        .withMessage("El password es obligatorio"),
handleInput,
login)


router.get("/user",authenticate , getUser);

export default router;