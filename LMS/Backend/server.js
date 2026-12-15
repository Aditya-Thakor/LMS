const express = require('express');
const cors = require('cors');
const connectDb = require('./config/db.config');
const env = require("dotenv");
const User = require('./models/user.model');
env.config();
const app = express();

app.use(cors());
app.use(express.json());
<<<<<<< HEAD
connectDB();

const PORT =  5000;

app.post("/create/user", async (req, res) => {
    try {
        const { username, email, password } = req.body;
         console.log({username});
        const user = new User({ username, email, password });
        await user.save();
        res.json({ message: "User created successfully", user });
      
=======
connectDb();
const PORT = 5000;

app.post('/create/user', async(req,res)=>{

    try {
        const {username,email,password}=req.body;

    //  const user= await User.create(req.body);
    //  const user= await User.create({username,email,password});
     const user= new User({username,email,password});

     await user.save();

     res.json({message:"user created",user})


>>>>>>> c05133e3b799d59261afb4ca7f5cafb5bef8b091
    } catch (error) {
        res.json({
            msg:"error at creating the user",
            error
        });
        console.log(error);
    }
<<<<<<< HEAD
});
=======

})

>>>>>>> c05133e3b799d59261afb4ca7f5cafb5bef8b091
app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
});
