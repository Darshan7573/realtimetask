import mongoose from "mongoose";

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI, {
            dbName: "taskboard", // optional (can remove if included in URI)
        });

        console.log(`✅ MongoDB Connected`);
    } catch (error) {
        console.error("❌ MongoDB Connection Failed:", error.message);
        process.exit(1); // stop server if DB fails
    }
};

export default connectDB;