
import asyncHandler from "express-async-handler";
import {ApiError} from "../utils/ApiError.js"
import {Photo}  from "../models/product.model.js"
import {uploadOnCloudinary} from "../utils/cloudinary.js"
console.log("ok from multer route controller")
const registerElectricProducts =asyncHandler(async(req,res)=>{
 //get products details from frontend
 //validation- not empty
 console.log("ok from multer route controller2")
 //check if user already exist
 //check for images,check for avatar

 const {description,name ,price ,stock,category,owner} = req.body
 console.log("name1 :-",name)
 if(
    [description,name].some((field)=>
    field?.trim() === "")
 ){
throw new ApiError(400, "description , name required")
 }
  const existedProduct = await Photo.findOne({

     name }
 ) 
 console.log("name",name,description,price)
 console.log("req.body.name",req.body.name)

 console.log("existedProductname",existedProduct)
 //const checkUser = await User.findOne({ email });
 //if (checkUser)
 //  return res.json({
 //    success: false,
 //    message: "User Already exists with the same email! Please try again",
 //  });
 
 if(existedProduct){
    throw  new ApiError(409, "product with same name exist")
 }

 //console.log("req.avatar",req.files?.avatar[0]?.path)
 const avatarLocalPath = req.files?.avatar[0]?.path
 //console.log("avatarLocalPath",avatarLocalPath)

 //console.log("req.productImage",req.files?.productImage[0]?.path)
 //const  productImageLocalPath = req.files?.productImage[0]?.path
 //console.log("avatarLocalPath",productImageLocalPath)

 if(!avatarLocalPath){

   throw new ApiError(400, "avatar file is required" )
 }

 console.log(avatarLocalPath,"ok from multer route controller4")

const avatar = await uploadOnCloudinary(avatarLocalPath)

console.log("avatar1",avatar)

//const imageProduct = await uploadOnCloudinary(productImageLocalPath)
const photo = await Photo.create({
   description,
     name,
      avatar: avatar.url,
      price,
      stock
})

 res.send(photo)
})
export {registerElectricProducts, }

