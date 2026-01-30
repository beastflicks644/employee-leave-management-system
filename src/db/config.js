import mongoose from "mongoose";

export const connectDB = async () => {
    try {
        const connectionInstance = await mongoose.connect(`${process.env.MONGO_URI}`)
        console.log(`MongoDB connection successfull !!`);
        console.log(`DB host : ${connectionInstance.connection.host}`)
    } catch (error) {
        console.log(`Error while connecting to MongoDB !!`)
        console.error(`ERROR : ${error.message}`)
        process.exit(1)
    }
    
}