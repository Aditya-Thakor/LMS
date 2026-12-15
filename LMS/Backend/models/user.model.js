const mongoose = require('mongoose');


const userSchema  = new mongoose.Schema({
    // username:String,
    // email:String,
    // password:String

    username:{
        type:String,
        required:true,
        trim:true
    },
    email:{
        type:String,
        required:true,
    },
    password:{
        type:String,
        required:true,
        // minLenght:8
        minLenght:[8,"Minimum 8 characters required"]
    }
},
{
    timestamps:true
}


);

const User = mongoose.model("User",userSchema);

module.exports= User;