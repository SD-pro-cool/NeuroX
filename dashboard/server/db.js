import mongoose from "mongoose";
import { getConfig } from "./config.js";

globalThis.__NeuroXDashboardMongoose ??= undefined;

export async function connectDatabase() {
  const config = getConfig();
  if (!config.mongoUri) {
    throw new Error("MONGODB_URI is not configured for the dashboard.");
  }

  if (!globalThis.__NeuroXDashboardMongoose) {
    globalThis.__NeuroXDashboardMongoose = mongoose.connect(config.mongoUri);
  }

  return globalThis.__NeuroXDashboardMongoose;
}
