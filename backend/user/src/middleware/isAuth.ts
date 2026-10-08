import type { NextFunction,Response } from "express";
import type { AuthenticatedRequest } from "../shared/types/index.js";
import { JWT_SECRET } from "../config/env.js";
import jwt, { type JwtPayload } from "jsonwebtoken"
import { logger } from "../config/logger.js";



export const isAuth=async(req:AuthenticatedRequest,res:Response,next:NextFunction)=>{
  try{
  const authHeader=req.headers.authorization

  if(!authHeader || !authHeader.startsWith('Bearer')){
  
    res.status(401).json({message:"please login - No auth header"})
    return;
  }
  const token=authHeader.split(" ")[1]
  if(!token){
    throw Error
  }

  const decode=jwt.verify(token,JWT_SECRET as string) as JwtPayload;
if(!decode || !decode.user){
  res.status(401).json({message:"invalid token"})
}

   req.user=decode.user;

next()
  }
  catch(error){
res.status(401).json({message:"please login"})
  }
}