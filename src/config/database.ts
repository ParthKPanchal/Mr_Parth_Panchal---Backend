import mongoose from "mongoose";
const connectDB = async () => {
  try {
    const mongodbURI = process.env.MONGODB_URI;
    if (!mongodbURI) {
      throw new Error("MongoDB is not defined properly");
    }
    await mongoose.connect(mongodbURI);
    console.log("MongoDB is connected successfully!");
  } catch (error) {
    console.error("MongoDB failed to connect", error);
    process.exit(1);
  }
};
export default connectDB;
