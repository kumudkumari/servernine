import mongoose from "mongoose";
const UserSchema = new mongoose.Schema({
   name: {type: String,       
        
        require: true },
    username: {
        type: String,
        trim: true,
        require: true,
        unique:true 
    },    
    email: {type: String,
        trim: true,
        unique: true,
        require: true ,    
    },
    password: {type: String,       
        
    require: true },
    birthday: {type: String,       
        
        require: true }, 
    marriageday: {type: String,       
        
        require: true },   
        
     avatar: {
        type: String,  //cloudinary url 
    },   

    role: {
        type: String,

    require: true,
     enum: ["admin","manager","user"]
    },
        
     AccessToken: {type: String,       
        
        default: null },    
   

});
  const User = mongoose.model('User', UserSchema);


export  {User};
