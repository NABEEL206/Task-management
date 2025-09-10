const users =require('../models/userModel')
const jwt = require('jsonwebtoken')

// register

exports.registerController = async (req,res)=>{
    console.log("inside register controller");
    console.log(req.body);
    const {username,email,password} = req.body
    try{
        const existingUser = await users.findOne({email})
        if(existingUser){   
            
            res.status(406).json("Already existing user.. Please login!!!")
        }
        else{
            const newUser = new users({
                username,email,password,github:"",linkedin:"",profilePic:""
            })
            await newUser.save()
            res.status(200).json(newUser)
        }
    }catch(err){
        res.status(401).json(err)
    }
    
}

// login

exports.loginController = async (req,res)=>{
    console.log("inside login controller");
    const {email,password} = req.body
    console.log(email,password);
    
    try{
        const existingUser = await users.findOne({email,password})
        if(existingUser){
            // token genertion 
            const token = jwt.sign({userid:existingUser._id},process.env.JWTPASSWORD)
            res.status(200).json({user:existingUser,token})
        }else{
            res.status(404).json("incorrect email/password")
        }

    }catch(err){
        res.status(401).json(err)
    }
}
