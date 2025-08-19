import express from "express"
import router from "./router";
import cors from "cors";
import { connectDB } from "./config/db";
import "dotenv/config"
import { corsConfig } from "./config/cors";


//*conexion de la base de datos

connectDB();

const app = express();

//*Cors
app.use(cors(corsConfig));

//*Leer los datos del formulario (json)
app.use(express.json());

//* request es la peticion que estamos realizando
//* response es la respuesta de la peticion
app.use("/", router)

//! mongodb+srv://BenAdmin:password777@democluster.fyghz.mongodb.net/Db-Express-Curse
export default app;