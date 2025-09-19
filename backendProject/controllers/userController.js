import userModel from "../models/userModel.js";
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt'
import validator from 'validator'

const loginUser = async(req,res)=>{
  const {email,password} = req.body;
  try{
    const user = await userModel.findOne({email})
    if(!user){
        return res.json({success:false,message:'user not exist'})
    }

    const isMatch = await bcrypt.compare(password,user.password)
    if(!isMatch){
        return res.json({success:false,message:'wrong credential'})
    }

    const token = createToken(user._id)
    return res.json({success:true,token})
  }
  catch(error){
    console.log(error)
    return res.json({success:false,message:'error'})
  }
}

const createToken = (id)=>{
    return jwt.sign({id},process.env.JWT_SECRET)
}

const registerUser = async(req,res)=>{
  const{name,email,password} = req.body;
  try{
     const exists = await userModel.findOne({email})
     if(exists){
        return res.json({success:false, message:'user already exist'})
     }
       // validate email
     if(!validator.isEmail(email)){
        return res.json({success:false, message:'user email is not valid'})
     }
     
    // validate password strength
     if(password.length<8){
        return res.json({success:false, message:"type strong password"})
     }
      //hash password
     const salt = await bcrypt.genSalt(10);
     const hashPassword = await bcrypt.hash(password,salt);
     
     // create user with real values
     const newUser = new userModel({
        name,
        email,
        password:hashPassword
     })
       // save user in database
     const user = await newUser.save();
         // create JWT
     const token = createToken(user._id);
     return res.json({success:true, token})
        
  }
  catch(error){
    console.log(error);
    return res.json({success:false,message:'error'})
  }
}

export {loginUser,registerUser}