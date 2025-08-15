import { ApiError } from "../utils/ApiError.js";
import asyncHandler from "express-async-handler";
import jwt from 'jsonwebtoken';
import { User } from "../models/user.model1.js";
import dotenv from 'dotenv';

const verifyJWT = async(req, res, next)=> {

    const authHeader = req.headers["authorization"];

    
const token = authHeader && authHeader.split(" ")[1]
console.log("token",token)
if (!token) {
    return res.status(401).send("Authorization failed1. No access token.");
  }

  console.log("process",process.env.ACCESS_TOKEN_SECRET)
  //Verifying if the token is valid.
  jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, (err, user) => {
    if (err) {
      
      return res.sendStatus(404);
    }
    req.user = user;
     next();
  });
  
};

 

export  {verifyJWT};