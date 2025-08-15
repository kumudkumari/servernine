import { Error, modelNames } from "mongoose";
import { Photo } from "../models/product.model.js";

import asyncHandler from "express-async-handler";
import { asyncHandler1 } from "../utils/asyncHandler.js";
console.log(typeof(`'Product',${Photo}`));
console.log(typeof('Product'));
 const toProduct = asyncHandler(async(req,res)=>{
    //ger user details  
    res.status(200).json({
        message:"ok"
    })
    console.log(req.body)
    const {description,name,productImage, avatar ,price ,stock,category,owner} = req.body
    //const user = new User(req.body);
    //console.log(user);
    
    //await user.save();
const product = await Product.create({
        description,name ,productImage,avatar,price,stock,category,owner
    })
    res.send(product);
});
const getProducts = asyncHandler1(async(req,res)=>{    
    try{
    const photos = await Photo.find();
    console.log(products);
    res.send(photos);} 
    catch(error){
        console.log('error')
        res.send('error')
    }
});

export  {toProduct , getProducts };

