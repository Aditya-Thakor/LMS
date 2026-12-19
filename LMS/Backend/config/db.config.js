const mongoose = require('mongoose');


const connectDb = async()=>{
    try {
        if (!process.env.MONGODB_URI) {
            throw new Error("MONGODB_URI is not set");
        }

        await mongoose.connect(process.env.MONGODB_URI);

        console.log("Database Connected...");
        

    } catch (error) {
        console.log("Error at Conneccting the Db");
        console.log(error);
        console.error(error);
        throw error;
    }
}

module.exports = connectDb;
