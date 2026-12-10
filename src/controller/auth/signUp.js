import bcrypt from "bcrypt";
import User from "../../model/User.model.js";
const signUp = async(req,resp)=>{
    try{
        const {name,email,password,roles} = req.body;
        const emailRegex=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if(!name || !email || !password ){
            return resp.status(400).json({"message":"Input fields are required"});
        }
        if(password.length < 10){
            return resp.status(400).json({"message":"Password length must be greater than 10"});
        }
        if(!emailRegex.test(email.trim())){
            return resp.status(400).json({"message":"envalid email"});

        }
        const hashPassword = await bcrypt.hash(password,10);
        const user = await User.create({
            name,
            email,
            password:hashPassword
        })
        if(user){
            return resp.status(201).json({"message":"User created successfully"});
        }

    }catch(error){
        console.log(error.message);
            return resp.status(500).json({"message":"Failed to create User"});
    }
}
 export default signUp;