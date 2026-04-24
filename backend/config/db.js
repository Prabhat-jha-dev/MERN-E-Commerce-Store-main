import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";

let memoryServer;
const mongoConnectOptions = {
  serverSelectionTimeoutMS: 5000,
};

const connectDB = async () => {
  const configuredUri = process.env.MONGO_URI;

  try {
    if (!configuredUri) {
      throw new Error("MONGO_URI is not configured");
    }

    await mongoose.connect(configuredUri, mongoConnectOptions);
    process.env.DEMO_MODE = "false";
    console.log("Connected to MongoDB");
    return { inMemoryFallback: false };
  } catch (error) {
    console.warn(
      `MongoDB unavailable (${error.message}). Starting in-memory fallback DB...`
    );

    memoryServer = await MongoMemoryServer.create();
    const memoryUri = memoryServer.getUri();
    await mongoose.connect(memoryUri, mongoConnectOptions);

    process.env.DEMO_MODE = "true";
    process.env.MONGO_URI = memoryUri;

    const shutdown = async () => {
      if (memoryServer) {
        await mongoose.disconnect();
        await memoryServer.stop();
      }
    };

    process.once("SIGINT", shutdown);
    process.once("SIGTERM", shutdown);

    console.log("Connected to in-memory fallback MongoDB");
    return { inMemoryFallback: true };
  }
};

export default connectDB;
