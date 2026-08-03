import "dotenv/config";
import mongoose from "mongoose";

console.log(process.env.MONGODB_URL);

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URL);
    console.log("✅ mongoDB connection established");
  } catch (err) {
    console.error("❌ mongodb connection faild", err);
    process.exit(1);
  }
};

export default connectDB;
