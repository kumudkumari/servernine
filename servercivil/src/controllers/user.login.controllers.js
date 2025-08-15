import { User } from "../models/user.model1.js";
import bcryptjs from 'bcryptjs'
import bcrypt from 'bcrypt'
import {ApiError} from "../utils/ApiError.js"
import {ApiResponse} from "../utils/ApiResponse.js"
import jwt from 'jsonwebtoken'

import asyncHandler from "express-async-handler";
const secrete1 = process.env.ACCESS_TOKEN_SECRET;
console.log("SECRETE11", secrete1)

import dotenv from 'dotenv';
 const loginUser = asyncHandler(async(req,res)=>{
    console.log(req.body)
    const {username, email, password } = req.body

    if([username,email,password].
        some((item)=> item?.trim() === "") )
        {
        throw new ApiError(400,"all fields are required")       
    } 
    console.log(email) 
    const existingUser = await User.findOne(
        {
            $or: [{username} ,{email}]
        }
    ) 
    if(
        !existingUser
    ){
throw new ApiError(409,"user not  exists")
    }
    console.log(existingUser)  
    const passwordMatch = await bcrypt.compare(password,existingUser.password);
    console.log(passwordMatch)

    if(!passwordMatch){
        throw new ApiError(401, 'Authentication failed')
    }
   

   
   console.log(existingUser.email);
   console.log( process.env.ACCESS_TOKEN_SECRET  )

   //const AccessToken =  jwt.sign( existingUser.email , 
   // process.env.ACCESS_TOKEN_SECRET  )
    const token =  jwt.sign({email_id:existingUser._id},
        process.env.ACCESS_TOKEN_SECRET, {
        expiresIn: '0.2h' // expires in 24 hours
         });
     res
   .status(200)
   .cookie("token", token)
   .json({
    success: true,
        message: "Logged in successfully",
        user:existingUser,
      
        token:token,
        tokenType: 'Bearer'

      }
    );

    


    

      



}); 

   


export  {loginUser};   
