import jwt from "jsonwebtoken";
const authentication = async(req,res,next) =>{
try{
    const authHeader = req.headers.authorization;

    if( !authHeader || !authHeader.startsWith("Bearer ")){
        return res.status(401).json({"message":"Token is required"});
    }

    const token = authHeader.split(' ')[1];

    if(!process.env.JWT_ACCESS_SECRET
){
    throw new Error("Jwt access secret environment variable is missing");
}
    const decode = jwt.verify(token, process.env.JWT_ACCESS_SECRET);
    req.userId = decode.userId;

    if(!token){

    }
    
    next();
    }catch(error){
        if(error === "jsonwebTokenError"|| error === "TimeExpiredError"){
            return res.status(401).json({"message":"Invalid Token or token expired"});
        } 
            return res.status(401).json({"message":"Authentication failed"}) 
    }
}
export default authentication;