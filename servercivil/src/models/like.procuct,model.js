import mongoose from "mongoose";
const likeProductSchema = new mongoose.Schema({
        
    user_id: {
        type: mongoose.Schema.Types.ObjectId ,
        ref:"User"
            
    },
    product:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Product"
    },
    likeProduct:{
        type: String,        
    }
},
{timestamps:true});
const LikeProduct = mongoose.model('Like',likeProductSchema)
export  { LikeProduct};

