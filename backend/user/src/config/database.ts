import mongoose from "mongoose";
import { logger } from "./logger.js";
import { MONGODB_URI } from "./env.js";


export const connectDB=async()=>{
    try{
        await mongoose.connect(MONGODB_URI as string);
        logger.info("mongoDB connect successfully")
    }
    catch(err){
        logger.error(err,"failed to connect db");
        process.exit(1);
    } 
  }