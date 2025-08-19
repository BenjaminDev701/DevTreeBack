import bcrypt from "bcrypt"


//*tomamos como parametro el password del cliente 
export const hashPassword = async(password : string) =>{
    //*generamos los salt para el hash , seran 10 digitos aleatorios
    const salt = await bcrypt.genSalt(10);
    //*aqui encriptamos el password con el salt generado y lo retornamos
    return await bcrypt.hash(password, salt);
}

//*Comprobamos que el password ingresado es correcto, enteredpassword es el password que ingresa el usuario y hash es el password encriptado que tenemos en la base de datos
export const checkPassword = async(enteredPassword:string, hash:string)=>{

    //*comparamos el password ingresado con el hash de la base de datos
    const result = await bcrypt.compare(enteredPassword, hash);
    return result;
    
    
}