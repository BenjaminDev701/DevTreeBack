import mongoose from "mongoose";
import colors from "colors"

//*se utiliza el async ya que es un proceso en el cual se espera que entable conection con la base de datos
export const connectDB = async () =>{
    try {
        const url = process.env.MONGO_URI;
        const {connection} = await mongoose.connect(url)
        const url2 = ` ${connection.host} : ${connection.port}`
        console.log(colors.yellow.bold(`Servidor corriendo en ${url2}`));
        
        
    } catch (error) {
    
        console.log(colors.bgRed.black(error.message));

        //! Termina la ejecucion si hay un error
        process.exit(1)
        
    }
}