import mongoose, { Schema } from "mongoose"
import type { IMessage } from "../shared/types/index.js"

const messageSchema=new Schema<IMessage>({
  chatId:{
    type:Schema.Types.ObjectId,
    ref:"Chat",
    required:true
  },
  sender:{
    type:String,
    required:true
  },
  text:String,
  image:{
    url:String,
    publicId:String,
  },
  messageType:{
    type:String,
    enum:["text","image"],
    default:"text"
  },
  seen:{
    type:Boolean,
    default:false
  },
  seenAt:{
    type:Date,
    default:null
  }

},{
  timestamps:true
})

export const Message=mongoose.model<IMessage>("Message",messageSchema)