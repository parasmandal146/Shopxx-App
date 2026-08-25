import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config({path:"./env/.env"});

const connectDB = async() =>{
try{
    if (!process.env.MONGO_URI) {
        throw new Error("MONGO_URI is not defined in env/.env");
    }

    await mongoose.connect(process.env.MONGO_URI, {
        serverSelectionTimeoutMS: 5000,
    });
    console.log("Connected to MongoDB");
}
catch(err){
    console.log("MongoDB connection failed:", err.message);
    process.exit(1);
}
}

export default connectDB;
