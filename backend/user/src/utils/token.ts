import jwt from "jsonwebtoken"
import { JWT_SECRET } from "../config/env.js"

export const generateToken=(user:any)=>{
  const token=jwt.sign({user},JWT_SECRET as string,{expiresIn:"7d"})
  return token
}