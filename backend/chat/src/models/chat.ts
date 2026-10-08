import { Schema } from "mongoose";
import mongoose from "mongoose";
import type { IChat } from "../shared/types/index.js";

const chatSchema:Schema<IChat>=new mongoose.Schema({
  users:[{type:String,required:true}],
  latestMessage:{
    text:String,
    sender:String
  }
},{timestamps:true})

export const Chat=mongoose.model<IChat>("Chat",chatSchema)