const mongoose = require("mongoose");

const connectDb = async () => {
    try {
        if (!process.env.MONGODB_URI) {
            throw new Error("MONGODB_URI is not set in .env file");
        }

        await mongoose.connect(process.env.MONGODB_URI);

        console.log("Database Connected...");

    } catch (error) {
        console.error("Error Connecting to Database:", error.message);
        throw error;
    }
};

module.exports = connectDb;