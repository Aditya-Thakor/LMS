const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const connectDB = require("./config/db");
const User = require("./models/user"); 
const app = express();

app.use(cors());
app.use(express.json());
connectDB();

const PORT =  5000;

app.post("/create/user", async (req, res) => {
    try {
        const { username, email, password } = req.body;
         console.log({username});
        const user = new User({ username, email, password });
        await user.save();
        res.json({ message: "User created successfully", user });
      
    } catch (error) {
        res.json({ error: error.message });
    }
});
app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
});
