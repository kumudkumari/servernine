import { Error, modelNames } from "mongoose";
import { Photo } from "../models/product.model.js";

import asyncHandler from "express-async-handler";
import { asyncHandler1 } from "../utils/asyncHandler.js";
console.log(typeof(`'Product',${Photo}`));
 

const getElectricProduct = asyncHandler1(async(req,res)=>{    
    try{
    const photos = await Photo.find();
    console.log(photos);
    res.send(photos);
    } 
    catch(error){
        console.log('error')
        res.send('error')
    }
});

export  {getElectricProduct };




