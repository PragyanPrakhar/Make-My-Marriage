import "server-only";
import mongoose from "mongoose";

const cache = globalThis as typeof globalThis & {
  mmmMongoConnection?: Promise<typeof mongoose>;
};

export function connectDatabase() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is required.");

  cache.mmmMongoConnection ??= mongoose.connect(uri, {
    autoCreate: false,
    autoIndex: false,
    serverSelectionTimeoutMS: 5000,
  }).catch((error: unknown) => {
    delete cache.mmmMongoConnection;
    throw error;
  });

  return cache.mmmMongoConnection;
}
