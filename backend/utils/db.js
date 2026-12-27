import mongoose from "mongoose";
const connectDB = async () => {
    if (!process.env.MONGO_URI) {
        console.error("MongoDB connection failed: MONGO_URI is not configured.");
        return;
    }

    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB connected successfully.");
    } catch (error) {
        console.error("MongoDB connection failed:", error.message);
    }
}

export default connectDB;