const express = require('express');
const cors = require('cors');
const connectDb = require('./config/db.config');
const env = require("dotenv");
const User = require('./models/user.model');
env.config();
const app = express();

const PORT = 5200;

app.use(cors());
app.use(express.json());
connectDb();


app.post('/create/user', async(req,res)=>{

    try {
        const {username,email,password}=req.body;

    //  const user= await User.create(req.body);
    //  const user= await User.create({username,email,password});
     const user= new User({username,email,password});

     await user.save();

     res.json({message:"user created",user})


    } catch (error) {
        res.json({
            msg:"error at creating the user",
            error
        });
        console.log(error);
        
    }

})

app.listen(PORT,()=>{
    console.log(`server started on port ${PORT}`);
});