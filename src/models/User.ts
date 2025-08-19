import mongoose, {Schema} from "mongoose";

//*Definimos la estructura que debe tener nuestro modelo "user" en la bd
export interface IUser {
    
    name: string,
    email: string,
    password: string,
    handle:string
}

const userSchema = new Schema({
    
    name:{
        //* sera de tipo string
        type:String,
        //* obligatorio
        required:true,
        //*elimine los espacios
        trim:true,
    },
    email:{
        type:String,
        required:true,
        trim:true,
        lowercase:true,
        //* que sea unico el email
        unique:true
    },
    password:{
        type:String,
        required:true,
        trim:true
    },
    handle:{
        //* sera de tipo string
        type:String,
        //* obligatorio
        required:true,
        //*Sera el unico handle
        unique:true,
        //*elimine los espacios
        trim:true,
        //*sera en minusculas
        lowercase:true,
        
    }
});

//Todo: conectamos el modelo con model , y recibe de parametro ("nombre de la tabla", " el nombre del schema al que estara asociado")
//* Este modelo va a manejar documentos que tienen esta forma (<IUser>)
const User = mongoose.model<IUser>("User", userSchema);

export default User;