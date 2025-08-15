import { Error, modelNames } from "mongoose";
import { User } from "../models/user.model1.js";
import {uploadOnCloudinary} from "../utils/cloudinary.js"
import {ApiError} from "../utils/ApiError.js"
import {ApiResponse} from "../utils/ApiResponse.js"

import asyncHandler from "express-async-handler";
import { asyncHandler1 } from "../utils/asyncHandler.js";
import bcryptjs from 'bcryptjs'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
//console.log(typeof(`'User',${User}`));
//console.log(typeof('User'));

 const userSignup = asyncHandler(async(req,res)=>{
    console.log(req.body)
    const {name,username, email,birthday,marriageday, password,role } = req.body
const avatarLocalPath = req.files?.avatar[0]?.path;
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
        existingUser
    ){
throw new ApiError(409,"user already exists")
    }
const salt = bcrypt.genSaltSync(10);

const hasPassword = await bcrypt.hash(password ,salt)
    
 if(!avatarLocalPath){

   throw new ApiError(400, "avatar file is required" )
 }

 console.log(avatarLocalPath,"ok from multer route controller4")

const avatar = await uploadOnCloudinary(avatarLocalPath)

console.log("avatar1",avatar)

const user = await User.create({
    name,
        username: username,
        email,
     avatar: avatar.url,
        birthday,
        marriageday,
        password: hasPassword,
        role
    })

   const token = jwt.sign(
        {id: user._id,email},
       'ravitttt',
       {expiresIn: "1h"}
    );

    user.token = token

    

    const createdUser =await User.findById(user._id)
    .select("-password " )

    if(!createdUser){
        throw new ApiError( 500," something went wrong whileregistering")
        
    }

    return res.status(201).json(
        { message:` User registered with username ${username}`});
        
  
});
const getAllUsers = asyncHandler1(async(req,res)=>{    
    try{
    const users = await User.find();
    console.log(users);
    res.send(users);} 
    catch(error){
        console.log('error')
        res.send('error')
    }
});

export  {userSignup , getAllUsers };




