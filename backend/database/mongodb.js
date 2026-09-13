import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";
import { DB_URI, NODE_ENV } from "../config/env.js";

let memoryServer;

const connectToDatabase = async () => {
  try {
    let uri;
    let connectOptions = {};

    if (NODE_ENV !== "production") {
      await mongoose.disconnect().catch(() => {});
      if (!memoryServer) {
        memoryServer = await MongoMemoryServer.create({
          instance: { dbName: 'ems-dev' },
        });
      }
      uri = memoryServer.getUri();
      connectOptions = {
        directConnection: true,
        retryWrites: false,
      };
    } else {
      if (!DB_URI) {
        throw new Error('Please define the DB_URI environment variable inside .env.production.local');
      }
      uri = DB_URI;
      connectOptions = {
        useNewUrlParser: true,
        useUnifiedTopology: true,
      };
    }

    await mongoose.connect(uri, connectOptions);
    console.log(`Connected to Database in ${NODE_ENV} mode`);
  } catch (error) {
    console.error("Error connecting to database", error);
    process.exit(1);
  }
};

export default connectToDatabase;