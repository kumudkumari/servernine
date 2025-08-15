import mongoose from "mongoose";
const commentSchema = new mongoose.Schema({
        
    user_id: {
        type: mongoose.Schema.Types.ObjectId ,
        ref:"User"
            
    },
    product:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Product"
    },

    comment:{
        type: String,
        required:true
    }

},
{timestamps:true});

const CommentProduct = mongoose.model('CommentProduct', commentSchema)

export  { CommentProduct };

