const express = require("express");
const cors = require("cors");
const connectDb = require("./config/db.config");
const env = require("dotenv");
const User = require("./models/user.model");
const jwt = require("jsonwebtoken");
env.config();
const app = express();

app.use(cors());
app.use(express.json());
connectDb();
const PORT = 5000;

app.post("/create/user", async (req, res) => {
  try {
    const { username, email, password } = req.body;

    //  const user= await User.create(req.body);
    //  const user= await User.create({username,email,password});
    const user = new User({ username, email, password });

    await user.save();

    res.json({ message: "user created", user });
  } catch (error) {
    res.json({
      msg: "error at creating the user",
      error,
    });
    console.log(error);
  }
});

// userlogin

app.post("/login/user", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.find({ email });

    // if(!user){
    if (user.length === 0) {
      return res.json({
        msg: "User not find please register first",
      });
    }

    const firstUser = user[0];
    if (firstUser.password == password) {
      // create a token
      // let token = 'cdwfwefweewrf5t435435sff43' ;

      const token = jwt.sign(
        {
          username: firstUser.username,
          email: firstUser.email,
          password: firstUser.password,
        },
        "tupiq_LMS-27-x",
        { expiresIn: "1d" },
      );

      return res.status(200).json({
        msg: "login susscess",
        firstUser,
        JWT: token,
      });
    } else {
      return res.json({
        msg: "Invalid Credentials ",
        success: false,
      });
    }

    console.log("User");
    console.log(user);
  } catch (error) {
    console.log(error);
    res.json({
      msg: "Error at login",
      error,
    });
  }
});

// auth
app.post("/auth/user",async(req,res)=>{
console.log("auth hits");

let hdr = req.headers.authorization.split(" "); 
console.log(hdr);//[Bearer,token];

const user= jwt.verify(hdr[1],'tupiq_LMS-27-x');

if(user){
  res.status(200).json(user);
}

})

app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
