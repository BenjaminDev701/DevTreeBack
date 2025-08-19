import app from "./server";
import colors from "colors"


//*Variable de entorno si no utiliza 4000
const port = process.env.PORT || 5000;

console.log("🟢 Iniciando servidor...");


app.listen(port, ()=>{
    console.log(colors.bgGreen.black(`Servidor en el puerto ${port}`));
    
})