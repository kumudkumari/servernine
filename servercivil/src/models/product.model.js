import mongoose from "mongoose";
const productSchema = new mongoose.Schema({
    description: {
        type: String,
        trim: true,
        require: true,
        
    },    
    name: {type: String,
        trim: true,
        
        require: true ,    
    },
    productImage: {
        data: String,

           
    },

    avatar: {
        type: String,  //cloudinary url 
    },
    
    price: {
        type: Number ,
        default:0,
            
    },
    stock: {
        type: Number ,
        default:0,
            
    },



},
{timestamps:true});

const Photo = mongoose.model('Photo', productSchema);

 //const user =  new User();
/* user.name = 'seema1',
user.email = 'kumud6669@gmail.com' 
user.save(); */
export  { Photo };

