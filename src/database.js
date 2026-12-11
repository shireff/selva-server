import mongoose from "mongoose";

const connectDB = async () => {
  if (mongoose.connection.readyState === 1) return;

  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI is not set");
  }

  try {
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 15000,
    });
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    // Rethrow instead of exiting the process: a database blip must not take
    // the whole function down, and the caller can answer with a clean error.
    console.error(`Error From database.js: ${error.message}`);
    throw error;
  }
};

export default connectDB;
