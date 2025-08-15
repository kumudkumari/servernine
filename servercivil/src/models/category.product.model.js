import mongoose from "mongoose";
const categoryProductSchema = new mongoose.Schema({
       
    name: {type: String,
        trim: true,
        
        require: true ,    
    }
}
)
const CategoryProduct = mongoose.model('CategoryProduct', categoryProductSchema);

export  { CategoryProduct };

