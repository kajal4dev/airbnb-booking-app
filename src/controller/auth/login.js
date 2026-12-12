import User from "../../model/User.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const login =async(req,res)=>{
try{
const{email,password} = req.body;

// if(!email || !password){
//     return res.status(400).json({"message":"Input fields are required"});
// }

const user = await User.findOne({email}).select("+password");

if(!user){
    return res.status(404).json({"message":"User not found"});
}
const hashPassword = user.password;
const  isPasswordValid = bcrypt.compare(password,hashPassword);
if(!isPasswordValid){
    return res.status(401).json({"message":"Invalid Password"});
}

const accessToken = jwt.sign(
        {userId : user._id.toString()},
        process.env.JWT_ACCESS_SECRATE,
        {expiresIn: process.env.JWT_ACCESS_EXPIRES_IN}
);

const refreshToken = jwt.sign(
    {userId:user._id.toString()},
    process.env.JWT_REFRESH_SECRATE,
    {expiresIn:process.env.JWT_REFRESH_EXPIRES_IN}
);

return res.status(200).json({"message":"User loggedIn successfully",accessToken:accessToken,refreshToken:refreshToken});

}catch(error){
    console.log(error.message);
    return res.status(500).json({"message":"Failed to login"});
}
}
export default login;