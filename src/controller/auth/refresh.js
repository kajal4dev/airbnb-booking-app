import jwt from "jsonwebtoken";

const refresh =async(req,res)=>{
try{
const {refreshToken} = req.body;
if(!refreshToken){
        return res.status(401).json({message:"refresh token is required"});
}

 const decode = jwt.verify(refreshToken,process.env.JWT_REFRESH_SECRATE);

 const accessToken =jwt.sign(
    {userId:decode.userId},
    process.env.JWT_ACCESS_SECRATE,
    {expiresIn:process.env.JWT_ACCESS_EXPIRES_IN}
);
const newRefreshToken =jwt.sign(
    {userId:decode.userId},
    process.env.JWT_REFRESH_SECRATE,
    {expiresIn:process.env.JWT_REFRESH_EXPIRES_IN}
);
    return res.status(200).json({message:"Token generated successfully",accessToken:accessToken,refreshToken:newRefreshToken});

}catch(error){
    console.log(error);
    return res.status(401).json({message:"Unauthorised user"});
}

}
export default refresh;