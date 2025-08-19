
import jwt, { JwtPayload } from "jsonwebtoken";

export const generateJWT = ( payload : JwtPayload) =>{

    const token = jwt.sign(payload, process.env.JWT_SECRET,{
        //*expira en 180 dias
        expiresIn:"180d"
    } )
    return token;
}