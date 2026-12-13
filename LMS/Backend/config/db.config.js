const mongoose = require('mongoose');


const connectDb = async()=>{
    try {
        
        await mongoose.connect(process.env.MONGODB_URL);

        console.log("Database Connected...");
        

    } catch (error) {
        console.log("Error at Conneccting the Db");
        console.log(error);
        console.error(error);
    }
}

module.exports = connectDb;
